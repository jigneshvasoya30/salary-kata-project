const express = require("express");
const router = express.Router();
const store = require("./store");

// GET /metrics/country/:country — min, max, avg salary for a country
router.get("/country/:country", (req, res) => {
  const country = req.params.country;
  const employees = store.getAll().filter((e) => e.country === country);

  if (employees.length === 0) {
    return res
      .status(404)
      .json({ error: `No employees found for country: ${country}` });
  }

  const salaries = employees.map((e) => e.salary);
  const min = Math.min(...salaries);
  const max = Math.max(...salaries);
  const avg = parseFloat(
    (salaries.reduce((a, b) => a + b, 0) / salaries.length).toFixed(2)
  );

  res.json({ country, count: employees.length, min, max, avg });
});

// GET /metrics/title/:jobTitle — avg salary for a job title
router.get("/title/:jobTitle", (req, res) => {
  const jobTitle = req.params.jobTitle;
  const employees = store.getAll().filter((e) => e.jobTitle === jobTitle);

  if (employees.length === 0) {
    return res
      .status(404)
      .json({ error: `No employees found for job title: ${jobTitle}` });
  }

  const salaries = employees.map((e) => e.salary);
  const avg = parseFloat(
    (salaries.reduce((a, b) => a + b, 0) / salaries.length).toFixed(2)
  );

  res.json({ jobTitle, count: employees.length, avg });
});

module.exports = router;
