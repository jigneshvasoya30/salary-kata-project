const BASE = 'http://localhost:3001';

async function req(method, path, body) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${BASE}${path}`, opts);
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  employees: {
    list: () => req('GET', '/employees'),
    get: (id) => req('GET', `/employees/${id}`),
    create: (data) => req('POST', '/employees', data),
    update: (id, data) => req('PUT', `/employees/${id}`, data),
    delete: (id) => req('DELETE', `/employees/${id}`),
    salary: (id) => req('GET', `/employees/${id}/salary`),
  },
  metrics: {
    byCountry: (country) => req('GET', `/metrics/country/${encodeURIComponent(country)}`),
    byTitle: (title) => req('GET', `/metrics/title/${encodeURIComponent(title)}`),
  },
};
