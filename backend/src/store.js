// In-memory store for employees
let employees = [];
let nextId = 1;

const store = {
  getAll: () => [...employees],

  getById: (id) => employees.find((e) => e.id === id) || null,

  create: (data) => {
    const employee = { id: String(nextId++), ...data };
    employees.push(employee);
    return employee;
  },

  update: (id, data) => {
    const index = employees.findIndex((e) => e.id === id);
    if (index === -1) return null;
    employees[index] = { ...employees[index], ...data };
    return employees[index];
  },

  delete: (id) => {
    const index = employees.findIndex((e) => e.id === id);
    if (index === -1) return false;
    employees.splice(index, 1);
    return true;
  },

  // Used in tests to reset state
  _reset: () => {
    employees = [];
    nextId = 1;
  },
};

module.exports = store;
