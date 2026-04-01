"""Tests for salary_calculator.py"""
import pytest
from salary_calculator import calculate_salary


def test_india_10_percent_tds():
    result = calculate_salary(100_000, "India")
    assert result["tds"] == 10_000
    assert result["net"] == 90_000


def test_us_12_percent_tds():
    result = calculate_salary(100_000, "United States")
    assert result["tds"] == 12_000
    assert result["net"] == 88_000


def test_other_country_no_deductions():
    result = calculate_salary(80_000, "Germany")
    assert result["tds"] == 0
    assert result["net"] == 80_000


def test_result_includes_gross_and_country():
    result = calculate_salary(50_000, "India")
    assert result["gross"] == 50_000
    assert result["country"] == "India"
