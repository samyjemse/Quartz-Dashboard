import math


def _numeric(value):
    if value is None or isinstance(value, bool) or str(value).strip() == "":
        return None
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    return number if math.isfinite(number) else None


def satisfaction(values, minimum, maximum):
    if not math.isfinite(minimum) or not math.isfinite(maximum) or minimum >= maximum:
        raise ValueError("Satisfaction scale must have finite, increasing bounds")
    present = [value for value in values if value is not None and str(value).strip() != ""]
    numbers = [_numeric(value) for value in present]
    valid = [number for number in numbers if number is not None and minimum <= number <= maximum]
    return {
        "value": sum(valid) / len(valid) if valid else None,
        "numerator": sum(valid) if valid else None,
        "denominator": len(valid),
        "invalid": len(present) - len(valid),
        "missing": len(values) - len(present),
        "scale": [minimum, maximum],
    }


def nps(values, *, question_type, minimum, maximum):
    if question_type != "recommendation" or minimum != 0 or maximum != 10:
        raise ValueError("NPS requires an explicitly mapped recommendation question on a 0-10 scale")
    present = [value for value in values if value is not None and str(value).strip() != ""]
    numbers = [_numeric(value) for value in present]
    valid = [number for number in numbers if number is not None and number.is_integer() and 0 <= number <= 10]
    promoters = sum(number >= 9 for number in valid)
    detractors = sum(number <= 6 for number in valid)
    return {
        "value": 100 * (promoters - detractors) / len(valid) if valid else None,
        "numerator": promoters - detractors,
        "denominator": len(valid),
        "promoters": promoters,
        "passives": len(valid) - promoters - detractors,
        "detractors": detractors,
        "invalid": len(present) - len(valid),
        "missing": len(values) - len(present),
    }
