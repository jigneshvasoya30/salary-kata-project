/**
 * Salary calculation rules by country.
 * Returns deductions and net salary for a given gross and country.
 */

const DEDUCTION_RULES = {
  India: { tds: 0.1 },
  "United States": { tds: 0.12 },
};

/**
 * @param {number} gross - Gross salary
 * @param {string} country - Employee's country
 * @returns {{ gross, tds, totalDeductions, net, country }}
 */
function calculateSalary(gross, country) {
  const rule = DEDUCTION_RULES[country];

  if (!rule) {
    return {
      gross,
      country,
      tds: 0,
      totalDeductions: 0,
      net: gross,
    };
  }

  const tds = parseFloat((gross * rule.tds).toFixed(2));
  const totalDeductions = tds;
  const net = parseFloat((gross - totalDeductions).toFixed(2));

  return { gross, country, tds, totalDeductions, net };
}

module.exports = { calculateSalary, DEDUCTION_RULES };
