const request = require("supertest");
const app = require("../src/app");
const store = require("../src/store");

beforeEach(() => {
  store._reset();
});

const seed = async (employees) => {
  for (const e of employees) {
    await request(app).post("/employees").send(e);
  }
};

describe("GET /metrics/country/:country", () => {
  it("returns min, max, avg for a country", async () => {
    await seed([
      {
        fullName: "A",
        jobTitle: "Dev",
        country: "India",
        salary: 50000,
      },
      {
        fullName: "B",
        jobTitle: "Dev",
        country: "India",
        salary: 100000,
      },
      {
        fullName: "C",
        jobTitle: "Dev",
        country: "India",
        salary: 150000,
      },
    ]);

    const res = await request(app).get("/metrics/country/India");
    expect(res.status).toBe(200);
    expect(res.body.min).toBe(50000);
    expect(res.body.max).toBe(150000);
    expect(res.body.avg).toBe(100000);
    expect(res.body.count).toBe(3);
  });

  it("works with a single employee in a country", async () => {
    await seed([
      {
        fullName: "Solo",
        jobTitle: "Manager",
        country: "Japan",
        salary: 75000,
      },
    ]);

    const res = await request(app).get("/metrics/country/Japan");
    expect(res.status).toBe(200);
    expect(res.body.min).toBe(75000);
    expect(res.body.max).toBe(75000);
    expect(res.body.avg).toBe(75000);
  });

  it("returns correct avg for decimal result", async () => {
    await seed([
      {
        fullName: "X",
        jobTitle: "Dev",
        country: "Canada",
        salary: 100000,
      },
      {
        fullName: "Y",
        jobTitle: "Dev",
        country: "Canada",
        salary: 100001,
      },
    ]);

    const res = await request(app).get("/metrics/country/Canada");
    expect(res.body.avg).toBe(100000.5);
  });

  it("does not mix employees from different countries", async () => {
    await seed([
      {
        fullName: "India Guy",
        jobTitle: "Dev",
        country: "India",
        salary: 50000,
      },
      {
        fullName: "US Guy",
        jobTitle: "Dev",
        country: "United States",
        salary: 200000,
      },
    ]);

    const res = await request(app).get("/metrics/country/India");
    expect(res.body.count).toBe(1);
    expect(res.body.max).toBe(50000);
  });

  it("returns 404 for country with no employees", async () => {
    const res = await request(app).get("/metrics/country/Antarctica");
    expect(res.status).toBe(404);
  });
});

describe("GET /metrics/title/:jobTitle", () => {
  it("returns average salary for a job title", async () => {
    await seed([
      {
        fullName: "Dev1",
        jobTitle: "Software Engineer",
        country: "India",
        salary: 80000,
      },
      {
        fullName: "Dev2",
        jobTitle: "Software Engineer",
        country: "United States",
        salary: 120000,
      },
    ]);

    const res = await request(app).get(
      "/metrics/title/Software Engineer"
    );
    expect(res.status).toBe(200);
    expect(res.body.avg).toBe(100000);
    expect(res.body.count).toBe(2);
  });

  it("returns correct avg for a single employee with title", async () => {
    await seed([
      {
        fullName: "Solo PM",
        jobTitle: "Product Manager",
        country: "Germany",
        salary: 90000,
      },
    ]);

    const res = await request(app).get("/metrics/title/Product Manager");
    expect(res.status).toBe(200);
    expect(res.body.avg).toBe(90000);
  });

  it("does not mix different job titles", async () => {
    await seed([
      {
        fullName: "Dev",
        jobTitle: "Software Engineer",
        country: "India",
        salary: 80000,
      },
      {
        fullName: "Mgr",
        jobTitle: "Manager",
        country: "India",
        salary: 200000,
      },
    ]);

    const res = await request(app).get("/metrics/title/Software Engineer");
    expect(res.body.count).toBe(1);
    expect(res.body.avg).toBe(80000);
  });

  it("returns 404 for job title with no employees", async () => {
    const res = await request(app).get("/metrics/title/Astronaut");
    expect(res.status).toBe(404);
  });
});
