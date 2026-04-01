const { calculateSalary } = require("../src/salaryCalculator");

describe("calculateSalary", () => {
  describe("India", () => {
    it("deducts 10% TDS from gross salary", () => {
      const result = calculateSalary(100000, "India");
      expect(result.tds).toBe(10000);
      expect(result.totalDeductions).toBe(10000);
      expect(result.net).toBe(90000);
    });

    it("handles decimal gross correctly", () => {
      const result = calculateSalary(50000.5, "India");
      expect(result.tds).toBe(5000.05);
      expect(result.net).toBe(45000.45);
    });
  });

  describe("United States", () => {
    it("deducts 12% TDS from gross salary", () => {
      const result = calculateSalary(100000, "United States");
      expect(result.tds).toBe(12000);
      expect(result.totalDeductions).toBe(12000);
      expect(result.net).toBe(88000);
    });
  });

  describe("Other countries", () => {
    it("applies no deductions for Germany", () => {
      const result = calculateSalary(80000, "Germany");
      expect(result.tds).toBe(0);
      expect(result.totalDeductions).toBe(0);
      expect(result.net).toBe(80000);
    });

    it("applies no deductions for Canada", () => {
      const result = calculateSalary(60000, "Canada");
      expect(result.net).toBe(60000);
    });
  });

  it("always includes country in the result", () => {
    const result = calculateSalary(50000, "India");
    expect(result.country).toBe("India");
    expect(result.gross).toBe(50000);
  });
});
