"""
salary_calculator.py
Minimal Python utility for salary deduction calculations.
Mirrors the backend logic — useful for batch processing or data validation.
"""


DEDUCTION_RATES = {
    "India": {"tds": 0.10},
    "United States": {"tds": 0.12},
}


def calculate_salary(gross: float, country: str) -> dict:
    """
    Calculate net salary after deductions.

    Args:
        gross: Gross salary amount
        country: Employee's country

    Returns:
        dict with gross, country, tds, totalDeductions, net
    """
    rule = DEDUCTION_RATES.get(country)

    if rule is None:
        return {
            "gross": gross,
            "country": country,
            "tds": 0.0,
            "totalDeductions": 0.0,
            "net": gross,
        }

    tds = round(gross * rule["tds"], 2)
    total_deductions = tds
    net = round(gross - total_deductions, 2)

    return {
        "gross": gross,
        "country": country,
        "tds": tds,
        "totalDeductions": total_deductions,
        "net": net,
    }


if __name__ == "__main__":
    examples = [
        (100_000, "India"),
        (100_000, "United States"),
        (80_000, "Germany"),
    ]

    print(f"{'Country':<20} {'Gross':>12} {'TDS':>12} {'Net':>12}")
    print("-" * 58)
    for gross, country in examples:
        result = calculate_salary(gross, country)
        print(
            f"{country:<20} {result['gross']:>12,.2f} "
            f"{result['tds']:>12,.2f} {result['net']:>12,.2f}"
        )
