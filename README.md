# Salary Management Kata — Incubyte

A full-stack salary management API built with TDD, featuring React frontend, Node.js/Express backend, and a minimal Python utility.

---

## Stack

| Layer    | Tech                      |
|----------|---------------------------|
| Backend  | Node.js · Express         |
| Frontend | React · Vite              |
| Python   | Pure utility (no DB deps) |
| Tests    | Jest · Supertest · pytest |
| Storage  | In-memory (no database)   |

---

## Getting Started

### Backend

```bash
cd backend
npm install
npm start          # http://localhost:3001
npm test           # run all 35 tests
```

### Frontend

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

### Python Utility

```bash
cd python
python salary_calculator.py          # demo output
python -m pytest test_salary_calculator.py -v
```

---

## API Reference

### Employees

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/employees` | List all employees |
| `POST` | `/employees` | Create employee |
| `GET` | `/employees/:id` | Get one employee |
| `PUT` | `/employees/:id` | Update employee |
| `DELETE` | `/employees/:id` | Delete employee |
| `GET` | `/employees/:id/salary` | Salary breakdown with deductions |

### Metrics

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/metrics/country/:country` | Min, max, avg salary for a country |
| `GET` | `/metrics/title/:jobTitle` | Average salary for a job title |

### Employee shape

```json
{
  "fullName": "Ravi Patel",
  "jobTitle": "Software Engineer",
  "country": "India",
  "salary": 120000
}
```

### Salary deduction rules

| Country       | TDS   |
|---------------|-------|
| India         | 10%   |
| United States | 12%   |
| All others    | 0%    |

---

## TDD Approach

This project follows strict TDD: **red → green → refactor**.

### Test structure

```
backend/tests/
  salaryCalculator.test.js   # Pure unit tests — no HTTP, just logic
  employees.test.js          # CRUD integration tests via supertest
  salaryEndpoint.test.js     # Salary breakdown endpoint tests
  metrics.test.js            # Metrics endpoints + edge cases
```

### TDD commit progression

1. `test: red — salary calculator unit tests`
2. `feat: green — implement calculateSalary`
3. `test: red — employee CRUD endpoint tests`
4. `feat: green — implement employee CRUD routes`
5. `test: red — salary endpoint tests`
6. `feat: green — implement salary breakdown endpoint`
7. `test: red — metrics endpoint tests`
8. `feat: green — implement metrics routes`
9. `refactor: extract validation middleware`
10. `feat: React frontend with full CRUD + metrics UI`

---

## Implementation Details

### AI Usage

- **Tools used**: Claude (Anthropic)
- **How AI was used**:
  - Scaffolded the Express project structure and test file skeletons
  - Generated comprehensive test cases for edge cases (decimal salaries, single-employee countries, mixed job titles)
  - Drafted the README template
  - Helped design the React component architecture
- **What was done manually**:
  - All business logic decisions (deduction rules, validation constraints)
  - TDD sequencing and commit order
  - API contract design
  - UI/UX aesthetic direction

### Key decisions

- **No database**: In-memory store with a `_reset()` helper for clean test isolation. The kata is about TDD, not persistence.
- **Pure functions for logic**: `salaryCalculator.js` has zero side effects — makes unit testing trivial and the Python port straightforward.
- **Supertest for integration**: Tests spin up the express app without actually starting a server — fast and deterministic.
- **Python kept minimal**: One file, four functions, mirrors backend logic — used for batch/validation scenarios.
