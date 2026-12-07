import csv
import hashlib
import html
import json
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

from . import __version__
from .analysis import survey_metrics
from .sources import inspect_sources, load_config


def write_json(path, value):
    with path.open("x", encoding="utf-8", newline="\n") as output:
        json.dump(value, output, ensure_ascii=False, indent=2, allow_nan=False)
        output.write("\n")


def execute(config_path, output_directory, demo=False):
    config, base_directory = load_config(config_path)
    statuses, datasets = inspect_sources(config, base_directory)
    warnings = []
    metrics = {"status": "unavailable", "metrics": {}, "quality": {}}
    if "scorecard" in datasets:
        metrics = survey_metrics(datasets["scorecard"], config.get("survey_mapping"), config.get("minimum_segment_size", 5))
    else:
        warnings.append("Scorecard unavailable; survey metrics not calculated.")
    source = next(item for item in statuses if item["source"] == "scorecard")
    insights = []
    for metric_id, metric in metrics["metrics"].items():
        if metric["status"] != "available":
            continue
        insights.append({
            "insight_id": f"survey-{metric_id}",
            "title": f"Survey {metric_id}",
            "observation": f"{metric_id}: {metric['value']:.2f} from {metric['denominator']} valid responses.",
            "metric_ids": [metric_id],
            "source_references": [{"source": "scorecard", "sha256": source.get("sha256")}],
            "period": {"start": source.get("period_start"), "end": source.get("period_end")},
            "scope": "All uniquely identified responses in the local import",
            "sample_size": metric["denominator"],
            "limitations": ["Survey respondents may not represent all users.", "No source-level causality or product-level mapping established."],
            "hypothesis": "Not established.",
            "confidence_level": "limited",
            "confidence_rationale": "Valid responses are counted; representativeness and freshness are not verified.",
            "recommended_action": "Review the distribution and survey coverage before prioritizing action.",
            "success_metric": "Coverage of eligible respondents, once the eligible population is known.",
            "priority": "To be validated; no business threshold configured.",
            "missing_information": ["Eligible population", "Respondent representativeness"],
        })
    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ") + "-" + uuid4().hex[:12]
    output_root = Path(output_directory).resolve()
    output_root.mkdir(parents=True, exist_ok=True)
    run = output_root / run_id
    run.mkdir()
    artifacts = ["source-audit.json", "metrics.json", "insights.json", "summary.md", "action-plan.csv", "manifest.json"]
    manifest = {
        "run_id": run_id,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "code_version": __version__,
        "metric_definition_version": "1.0.0",
        "configuration": {"minimum_segment_size": config.get("minimum_segment_size", 5), "as_of": config.get("as_of"), "demo": demo, "sha256": hashlib.sha256(Path(config_path).read_bytes()).hexdigest()},
        "sources": statuses,
        "quality_checks": metrics["quality"],
        "artifacts": artifacts,
        "warnings": warnings + ["Cross-source analyses and API adapters are not implemented."],
    }
    write_json(run / "source-audit.json", statuses)
    write_json(run / "metrics.json", metrics)
    write_json(run / "insights.json", insights)
    write_json(run / "manifest.json", manifest)
    heading = "# Synthetic data - demonstration only\n\n" if demo else "# Quartz Intelligence analysis\n\n"
    lines = [heading, "## Survey\n\n"]
    if not insights:
        lines.append("No publishable survey metric is available.\n")
    for insight in insights:
        lines.append(f"- {insight['observation']} {insight['confidence_rationale']}\n")
    lines.append("\n## Limitations\n\n- Cross-source analysis and live APIs are not implemented.\n- Freshness is assessed only when explicitly configured; representativeness is not verified.\n")
    with (run / "summary.md").open("x", encoding="utf-8", newline="\n") as output:
        output.writelines(lines)
    with (run / "action-plan.csv").open("x", encoding="utf-8", newline="") as output:
        writer = csv.DictWriter(output, fieldnames=["insight_id", "action", "success_metric", "priority"])
        writer.writeheader()
        for insight in insights:
            writer.writerow({"insight_id": insight["insight_id"], "action": insight["recommended_action"], "success_metric": insight["success_metric"], "priority": insight["priority"]})
    return run


def render_dashboard(run_directory):
    run = Path(run_directory).resolve()
    manifest = json.loads((run / "manifest.json").read_text(encoding="utf-8"))
    metrics = json.loads((run / "metrics.json").read_text(encoding="utf-8"))
    insights = json.loads((run / "insights.json").read_text(encoding="utf-8"))
    escape = lambda value: html.escape(str(value), quote=True)
    demo = "<strong lang='fr'>Données synthétiques — démonstration uniquement</strong>" if manifest["configuration"].get("demo") else ""
    metric_rows = "".join(f"<tr><th scope='row'>{escape(name)}</th><td>{escape(item.get('value', 'Unavailable'))}</td><td>{escape(item.get('denominator', 'Suppressed'))}</td><td>{escape(item['status'])}</td></tr>" for name, item in metrics["metrics"].items())
    source_rows = "".join(f"<tr><th scope='row'>{escape(item['source'])}</th><td>{escape(item['status'])}</td><td>{escape(item.get('extracted_at') or 'Unknown')}</td><td>{escape(item.get('freshness', 'not_assessed'))}</td></tr>" for item in manifest["sources"])
    insight_items = "".join(f"<li>{escape(item['observation'])} {escape(item['recommended_action'])}</li>" for item in insights)
    document = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Quartz Intelligence report</title><style>body{{font-family:Georgia,serif;color:#202524;background:#f7f8f6;line-height:1.55;margin:0}}main{{max-width:70rem;margin:auto;padding:2rem}}h1,h2{{color:#173d32}}section{{padding:1rem 0;border-bottom:1px solid #aeb8b3}}table{{border-collapse:collapse;width:100%;text-align:left}}th,td{{padding:.5rem;border-bottom:1px solid #aeb8b3;overflow-wrap:anywhere}}a{{color:#005a45}}.scroll{{overflow-x:auto}}</style></head>
<body><main><h1>Quartz Intelligence</h1>{demo}<p>Run {escape(manifest['run_id'])}</p>
<nav aria-label="Report sections"><a href="#survey">Survey metrics</a> | <a href="#insights">Insights</a> | <a href="#sources">Sources</a> | <a href="#limitations">Limitations</a></nav>
<section id="survey"><h2>Survey metrics</h2><p>Denominators count valid, unique responses; small samples are suppressed.</p><div class="scroll"><table><thead><tr><th scope="col">Metric</th><th scope="col">Value</th><th scope="col">Valid responses</th><th scope="col">Status</th></tr></thead><tbody>{metric_rows}</tbody></table></div></section>
<section id="insights"><h2>Insights and actions</h2><ul>{insight_items}</ul></section>
<section id="sources"><h2>Source availability</h2><div class="scroll"><table><thead><tr><th scope="col">Source</th><th scope="col">Integration status</th><th scope="col">Extraction date</th><th scope="col">Freshness</th></tr></thead><tbody>{source_rows}</tbody></table></div></section>
<section id="limitations"><h2>Limitations</h2><p>Cross-source analysis, product mappings and API integrations are not implemented. Freshness is assessed only when explicitly configured. Respondent representativeness is unknown. A missing value is not zero.</p></section></main></body></html>"""
    path = run / "dashboard.html"
    with path.open("x", encoding="utf-8", newline="\n") as output:
        output.write(document)
    manifest["artifacts"].append("dashboard.html")
    temporary_manifest = run / f".manifest-{uuid4().hex}.tmp"
    write_json(temporary_manifest, manifest)
    temporary_manifest.replace(run / "manifest.json")
    return path
