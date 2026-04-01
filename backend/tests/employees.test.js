const request = require("supertest");
const app = require("../src/app");
const store = require("../src/store");

beforeEach(() => {
  store._reset();
});

describe("Employee CRUD", () => {
  const validEmployee = {
    fullName: "Ravi Patel",
    jobTitle: "Software Engineer",
    country: "India",
    salary: 120000,
  };

  // --- CREATE ---
  describe("POST /employees", () => {
    it("creates a new employee with all required fields", async () => {
      const res = await request(app).post("/employees").send(validEmployee);
      expect(res.status).toBe(201);
      expect(res.body).toMatchObject(validEmployee);
      expect(res.body.id).toBeDefined();
    });

    it("returns 400 when fullName is missing", async () => {
      const { fullName, ...rest } = validEmployee;
      const res = await request(app).post("/employees").send(rest);
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/fullName/);
    });

    it("returns 400 when jobTitle is missing", async () => {
      const { jobTitle, ...rest } = validEmployee;
      const res = await request(app).post("/employees").send(rest);
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/jobTitle/);
    });

    it("returns 400 when country is missing", async () => {
      const { country, ...rest } = validEmployee;
      const res = await request(app).post("/employees").send(rest);
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/country/);
    });

    it("returns 400 when salary is missing", async () => {
      const { salary, ...rest } = validEmployee;
      const res = await request(app).post("/employees").send(rest);
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/salary/);
    });

    it("returns 400 when salary is negative", async () => {
      const res = await request(app)
        .post("/employees")
        .send({ ...validEmployee, salary: -5000 });
      expect(res.status).toBe(400);
    });
  });

  // --- READ ---
  describe("GET /employees", () => {
    it("returns empty array when no employees exist", async () => {
      const res = await request(app).get("/employees");
      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });

    it("returns all created employees", async () => {
      await request(app).post("/employees").send(validEmployee);
      await request(app)
        .post("/employees")
        .send({ ...validEmployee, fullName: "Anita Shah" });

      const res = await request(app).get("/employees");
      expect(res.body).toHaveLength(2);
    });
  });

  describe("GET /employees/:id", () => {
    it("returns the correct employee by id", async () => {
      const created = await request(app)
        .post("/employees")
        .send(validEmployee);
      const id = created.body.id;

      const res = await request(app).get(`/employees/${id}`);
      expect(res.status).toBe(200);
      expect(res.body.fullName).toBe("Ravi Patel");
    });

    it("returns 404 for unknown id", async () => {
      const res = await request(app).get("/employees/999");
      expect(res.status).toBe(404);
    });
  });

  // --- UPDATE ---
  describe("PUT /employees/:id", () => {
    it("updates an existing employee", async () => {
      const created = await request(app)
        .post("/employees")
        .send(validEmployee);
      const id = created.body.id;

      const res = await request(app)
        .put(`/employees/${id}`)
        .send({ ...validEmployee, salary: 150000 });

      expect(res.status).toBe(200);
      expect(res.body.salary).toBe(150000);
    });

    it("returns 404 for unknown id", async () => {
      const res = await request(app)
        .put("/employees/999")
        .send(validEmployee);
      expect(res.status).toBe(404);
    });

    it("returns 400 when required fields are missing in update", async () => {
      const created = await request(app)
        .post("/employees")
        .send(validEmployee);
      const res = await request(app)
        .put(`/employees/${created.body.id}`)
        .send({ fullName: "Only Name" });
      expect(res.status).toBe(400);
    });
  });

  // --- DELETE ---
  describe("DELETE /employees/:id", () => {
    it("deletes an existing employee", async () => {
      const created = await request(app)
        .post("/employees")
        .send(validEmployee);
      const id = created.body.id;

      const deleteRes = await request(app).delete(`/employees/${id}`);
      expect(deleteRes.status).toBe(204);

      const getRes = await request(app).get(`/employees/${id}`);
      expect(getRes.status).toBe(404);
    });

    it("returns 404 for unknown id", async () => {
      const res = await request(app).delete("/employees/999");
      expect(res.status).toBe(404);
    });
  });
});
