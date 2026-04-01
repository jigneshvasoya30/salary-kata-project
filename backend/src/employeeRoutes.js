const express = require("express");
const router = express.Router();
const store = require("./store");
const { validateEmployee } = require("./validators");
const { calculateSalary } = require("./salaryCalculator");

// GET /employees — list all
router.get("/", (req, res) => {
  res.json(store.getAll());
});

// GET /employees/:id — get one
router.get("/:id", (req, res) => {
  const employee = store.getById(req.params.id);
  if (!employee) return res.status(404).json({ error: "Employee not found" });
  res.json(employee);
});

// POST /employees — create
router.post("/", validateEmployee, (req, res) => {
  const { fullName, jobTitle, country, salary } = req.body;
  const employee = store.create({ fullName, jobTitle, country, salary });
  res.status(201).json(employee);
});

// PUT /employees/:id — update
router.put("/:id", validateEmployee, (req, res) => {
  const { fullName, jobTitle, country, salary } = req.body;
  const updated = store.update(req.params.id, {
    fullName,
    jobTitle,
    country,
    salary,
  });
  if (!updated) return res.status(404).json({ error: "Employee not found" });
  res.json(updated);
});

// DELETE /employees/:id — delete
router.delete("/:id", (req, res) => {
  const deleted = store.delete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Employee not found" });
  res.status(204).send();
});

// GET /employees/:id/salary — salary breakdown
router.get("/:id/salary", (req, res) => {
  const employee = store.getById(req.params.id);
  if (!employee) return res.status(404).json({ error: "Employee not found" });

  const breakdown = calculateSalary(employee.salary, employee.country);
  res.json({ employee, breakdown });
});

module.exports = router;
