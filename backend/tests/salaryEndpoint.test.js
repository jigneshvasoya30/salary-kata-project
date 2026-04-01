const request = require("supertest");
const app = require("../src/app");
const store = require("../src/store");

beforeEach(() => {
  store._reset();
});

describe("GET /employees/:id/salary", () => {
  const createEmployee = (overrides = {}) =>
    request(app)
      .post("/employees")
      .send({
        fullName: "Test User",
        jobTitle: "Engineer",
        country: "India",
        salary: 100000,
        ...overrides,
      });

  it("returns salary breakdown for India (10% TDS)", async () => {
    const emp = await createEmployee({ country: "India", salary: 100000 });
    const res = await request(app).get(`/employees/${emp.body.id}/salary`);

    expect(res.status).toBe(200);
    expect(res.body.breakdown.gross).toBe(100000);
    expect(res.body.breakdown.tds).toBe(10000);
    expect(res.body.breakdown.net).toBe(90000);
  });

  it("returns salary breakdown for United States (12% TDS)", async () => {
    const emp = await createEmployee({
      country: "United States",
      salary: 100000,
    });
    const res = await request(app).get(`/employees/${emp.body.id}/salary`);

    expect(res.status).toBe(200);
    expect(res.body.breakdown.tds).toBe(12000);
    expect(res.body.breakdown.net).toBe(88000);
  });

  it("returns no deductions for other countries", async () => {
    const emp = await createEmployee({ country: "Germany", salary: 80000 });
    const res = await request(app).get(`/employees/${emp.body.id}/salary`);

    expect(res.status).toBe(200);
    expect(res.body.breakdown.tds).toBe(0);
    expect(res.body.breakdown.net).toBe(80000);
  });

  it("includes employee info in response", async () => {
    const emp = await createEmployee();
    const res = await request(app).get(`/employees/${emp.body.id}/salary`);

    expect(res.body.employee).toBeDefined();
    expect(res.body.employee.fullName).toBe("Test User");
  });

  it("returns 404 for non-existent employee", async () => {
    const res = await request(app).get("/employees/999/salary");
    expect(res.status).toBe(404);
  });
});
