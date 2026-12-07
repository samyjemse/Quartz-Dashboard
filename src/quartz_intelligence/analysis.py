from collections import Counter

from .metrics import nps, satisfaction


def survey_metrics(rows, mapping, minimum_segment_size):
    if not isinstance(mapping, dict) or not isinstance(mapping.get("id_column"), str) or not mapping["id_column"]:
        raise ValueError("Survey mapping must specify id_column")
    if not isinstance(minimum_segment_size, int) or isinstance(minimum_segment_size, bool) or minimum_segment_size < 2:
        raise ValueError("minimum_segment_size must be an integer of at least 2")
    identifier = mapping["id_column"]
    mappings = {name: mapping[name] for name in ("nps", "satisfaction") if name in mapping}
    if not mappings:
        raise ValueError("Survey mapping must define nps or satisfaction")
    required = {identifier}
    for metric_id, definition in mappings.items():
        if not isinstance(definition, dict) or not isinstance(definition.get("column"), str) or not definition["column"]:
            raise ValueError(f"{metric_id}: column is required")
        if any(isinstance(definition.get(field), bool) or not isinstance(definition.get(field), (int, float)) for field in ("minimum", "maximum")):
            raise ValueError(f"{metric_id}: numeric minimum and maximum are required")
        if metric_id == "nps":
            nps([], question_type=definition.get("type"), minimum=definition["minimum"], maximum=definition["maximum"])
        else:
            satisfaction([], minimum=definition["minimum"], maximum=definition["maximum"])
        required.add(definition["column"])
    if not rows:
        return {"status": "no_data", "metrics": {}, "quality": {"rows": 0}}
    if any(not required.issubset(row) for row in rows):
        raise ValueError("Survey data is missing mapped fields")
    identifiers = [str(row[identifier]).strip() if row[identifier] is not None else "" for row in rows]
    frequencies = Counter(identifier for identifier in identifiers if identifier)
    eligible = [row for row, identifier in zip(rows, identifiers) if identifier and frequencies[identifier] == 1]
    quality = {
        "rows": len(rows),
        "missing_id_rows": sum(not identifier for identifier in identifiers),
        "duplicate_id_rows_excluded": sum(count for count in frequencies.values() if count > 1),
    }
    output = {}
    for metric_id, definition in mappings.items():
        values = [row[definition["column"]] for row in eligible]
        if metric_id == "nps":
            result = nps(values, question_type=definition.get("type"), minimum=definition["minimum"], maximum=definition["maximum"])
        else:
            result = satisfaction(values, minimum=definition["minimum"], maximum=definition["maximum"])
        if result["denominator"] < minimum_segment_size:
            output[metric_id] = {"status": "suppressed", "reason": "small_sample"}
        else:
            output[metric_id] = {"status": "available", **result}
    return {"status": "analyzed", "metrics": output, "quality": quality}
