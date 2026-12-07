import csv
import hashlib
import io
import json
import re
from datetime import date
from pathlib import Path


SOURCE_IDS = (
    "github_organization", "github_project", "github_package_adoption", "ga4",
    "jfrog", "jira", "figma", "ci_chromatic", "scorecard",
)


def normalize_date(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        raise ValueError("Dates must use ISO 8601 YYYY-MM-DD")
    try:
        return date.fromisoformat(value).isoformat()
    except ValueError as error:
        raise ValueError("Dates must use ISO 8601 YYYY-MM-DD") from error


def load_config(path):
    config_path = Path(path).resolve()
    with config_path.open(encoding="utf-8") as source:
        config = json.load(source)
    if not isinstance(config, dict) or not isinstance(config.get("sources"), dict):
        raise ValueError("Configuration must contain a sources object")
    unknown = set(config["sources"]) - set(SOURCE_IDS)
    if unknown:
        raise ValueError(f"Unknown sources: {', '.join(sorted(unknown))}")
    if not isinstance(config.get("minimum_segment_size", 5), int) or isinstance(config.get("minimum_segment_size", 5), bool) or config.get("minimum_segment_size", 5) < 2:
        raise ValueError("minimum_segment_size must be an integer of at least 2")
    if config.get("as_of"):
        normalize_date(config["as_of"])
    for source_id, specification in config["sources"].items():
        if not isinstance(specification, dict):
            raise ValueError(f"{source_id}: expected a source object")
        if specification.get("mode", "local") not in ("local", "api"):
            raise ValueError(f"{source_id}: unsupported mode")
        if "freshness_days" in specification and (not isinstance(specification["freshness_days"], int) or isinstance(specification["freshness_days"], bool) or specification["freshness_days"] < 0):
            raise ValueError(f"{source_id}: freshness_days must be a non-negative integer")
        if specification.get("mode", "local") == "local" and specification.get("path"):
            if not isinstance(specification["path"], str) or Path(specification["path"]).suffix.lower() not in (".csv", ".json"):
                raise ValueError(f"{source_id}: local path must be a CSV or JSON file")
        for field in ("extracted_at", "period_start", "period_end"):
            if specification.get(field):
                normalize_date(specification[field])
        if specification.get("period_start") and specification.get("period_end") and specification["period_start"] > specification["period_end"]:
            raise ValueError(f"{source_id}: period_start must not follow period_end")
    return config, config_path.parent


class LocalFileAdapter:
    def __init__(self, base_directory):
        self.base_directory = Path(base_directory)

    def read(self, source_id, specification):
        path = (self.base_directory / specification["path"]).resolve()
        try:
            content = path.read_bytes()
        except OSError:
            return {"source": source_id, "status": "inaccessible", "reason": "file_unavailable"}, []
        try:
            text = content.decode("utf-8-sig")
            if path.suffix.lower() == ".csv":
                reader = csv.DictReader(io.StringIO(text, newline=""))
                if not reader.fieldnames or any(not name for name in reader.fieldnames) or len(set(reader.fieldnames)) != len(reader.fieldnames):
                    raise ValueError("Invalid CSV header")
                rows = list(reader)
                if any(None in row for row in rows):
                    raise ValueError("Invalid CSV row")
            else:
                rows = json.loads(text)
                if not isinstance(rows, list) or not all(isinstance(row, dict) for row in rows):
                    raise ValueError("JSON must contain an array of objects")
        except (UnicodeError, ValueError, csv.Error, json.JSONDecodeError):
            return {"source": source_id, "status": "inaccessible", "reason": "invalid_format"}, []
        identifier = specification.get("id_column")
        if identifier and any(identifier not in row for row in rows):
            return {"source": source_id, "status": "partial", "reason": "missing_id_column"}, []
        seen = set()
        duplicates = 0
        for row in rows:
            value = str(row.get(identifier, "")).strip() if identifier else ""
            if value and value in seen:
                duplicates += 1
            elif value:
                seen.add(value)
        status = {
            "source": source_id,
            "status": "accessible",
            "reason": "local_import",
            "sha256": hashlib.sha256(content).hexdigest(),
            "row_count": len(rows),
            "duplicate_ids": duplicates,
            "extracted_at": specification.get("extracted_at"),
            "period_start": specification.get("period_start"),
            "period_end": specification.get("period_end"),
            "freshness": "not_assessed",
        }
        return status, rows


def inspect_sources(config, base_directory):
    adapter = LocalFileAdapter(base_directory)
    statuses = []
    datasets = {}
    for source_id in SOURCE_IDS:
        specification = config["sources"].get(source_id)
        if specification is None:
            statuses.append({"source": source_id, "status": "not_configured", "freshness": "not_assessed"})
        elif specification.get("mode", "local") == "api":
            statuses.append({"source": source_id, "status": "unsupported", "reason": "api_not_implemented", "freshness": "not_assessed"})
        elif not specification.get("path"):
            statuses.append({"source": source_id, "status": "configured_not_tested", "freshness": "not_assessed"})
        else:
            status, rows = adapter.read(source_id, specification)
            status.setdefault("freshness", "not_assessed")
            if status["status"] == "accessible" and config.get("as_of") and specification.get("extracted_at") and "freshness_days" in specification:
                age = (date.fromisoformat(config["as_of"]) - date.fromisoformat(specification["extracted_at"])).days
                status["freshness"] = "future_date" if age < 0 else "stale" if age > specification["freshness_days"] else "current"
            statuses.append(status)
            if status["status"] == "accessible":
                datasets[source_id] = rows
    return statuses, datasets


def resolve_entity(source_id, source_key, mappings):
    matches = {entry["product_id"] for entry in mappings if entry.get("source") == source_id and entry.get("source_key") == source_key and entry.get("status") == "validated" and entry.get("product_id")}
    return next(iter(matches)) if len(matches) == 1 else None
