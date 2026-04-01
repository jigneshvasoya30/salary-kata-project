const REQUIRED_FIELDS = ["fullName", "jobTitle", "country", "salary"];

function validateEmployee(req, res, next) {
  const body = req.body;
  const missing = REQUIRED_FIELDS.filter(
    (f) => body[f] === undefined || body[f] === null || body[f] === ""
  );

  if (missing.length > 0) {
    return res
      .status(400)
      .json({ error: `Missing required fields: ${missing.join(", ")}` });
  }

  const salary = Number(body.salary);
  if (isNaN(salary) || salary < 0) {
    return res
      .status(400)
      .json({ error: "salary must be a non-negative number" });
  }

  req.body.salary = salary;
  next();
}

module.exports = { validateEmployee };
