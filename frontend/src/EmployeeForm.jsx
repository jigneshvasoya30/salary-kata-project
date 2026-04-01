import { useState, useEffect } from 'react';

const COUNTRIES = [
  'India', 'United States', 'Germany', 'Canada', 'United Kingdom',
  'Australia', 'France', 'Japan', 'Singapore', 'UAE',
];

const EMPTY = { fullName: '', jobTitle: '', country: 'India', salary: '' };

export default function EmployeeForm({ initial, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initial || EMPTY);

  useEffect(() => { setForm(initial || EMPTY); }, [initial]);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, salary: Number(form.salary) });
  };

  const isEdit = !!initial?.id;

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={styles.row}>
        <label style={styles.label}>FULL NAME</label>
        <input value={form.fullName} onChange={set('fullName')} placeholder="e.g. Ravi Patel" required />
      </div>
      <div style={styles.row}>
        <label style={styles.label}>JOB TITLE</label>
        <input value={form.jobTitle} onChange={set('jobTitle')} placeholder="e.g. Software Engineer" required />
      </div>
      <div style={styles.row}>
        <label style={styles.label}>COUNTRY</label>
        <select value={form.country} onChange={set('country')} required>
          {COUNTRIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div style={styles.row}>
        <label style={styles.label}>GROSS SALARY</label>
        <input
          type="number" min="0" step="0.01"
          value={form.salary} onChange={set('salary')}
          placeholder="e.g. 120000" required
        />
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <button type="submit" disabled={loading} style={styles.btnPrimary}>
          {loading ? '...' : isEdit ? 'UPDATE EMPLOYEE' : 'CREATE EMPLOYEE'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} style={styles.btnGhost}>
            CANCEL
          </button>
        )}
      </div>
    </form>
  );
}

const styles = {
  row: { display: 'flex', flexDirection: 'column', gap: 4 },
  label: {
    fontFamily: 'var(--mono)',
    fontSize: 10,
    letterSpacing: '0.1em',
    color: 'var(--text-secondary)',
  },
  btnPrimary: {
    background: 'var(--accent)',
    color: '#000',
    fontWeight: 500,
    fontSize: 11,
    letterSpacing: '0.1em',
    padding: '10px 20px',
    borderRadius: 4,
    flex: 1,
  },
  btnGhost: {
    background: 'transparent',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    fontSize: 11,
    letterSpacing: '0.1em',
    padding: '10px 16px',
    borderRadius: 4,
  },
};
