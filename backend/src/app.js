const express = require("express");
const cors = require("cors");
const employeeRoutes = require("./employeeRoutes");
const metricsRoutes = require("./metricsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/employees", employeeRoutes);
app.use("/metrics", metricsRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

module.exports = app;
