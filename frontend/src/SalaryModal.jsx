import { useEffect, useState } from 'react';
import { api } from './api';

const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function SalaryModal({ employee, onClose }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => {
    api.employees.salary(employee.id)
      .then(setData)
      .catch(e => setErr(e.message))
      .finally(() => setLoading(false));
  }, [employee.id]);

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <div>
            <div style={styles.tag}>SALARY BREAKDOWN</div>
            <div style={styles.name}>{employee.fullName}</div>
            <div style={styles.sub}>{employee.jobTitle} · {employee.country}</div>
          </div>
          <button onClick={onClose} style={styles.close}>✕</button>
        </div>

        {loading && <div style={styles.msg}>Calculating...</div>}
        {err && <div style={{ ...styles.msg, color: 'var(--red)' }}>{err}</div>}

        {data && (
          <div style={styles.body}>
            <Row label="GROSS SALARY" value={data.breakdown.gross} accent />
            <div style={styles.divider} />
            <Row label="TDS DEDUCTION" value={data.breakdown.tds} negative />
            <Row label="TOTAL DEDUCTIONS" value={data.breakdown.totalDeductions} negative />
            <div style={styles.divider} />
            <Row label="NET SALARY" value={data.breakdown.net} big />

            {data.breakdown.tds === 0 && (
              <div style={styles.badge}>
                ✓ No deductions applicable for {employee.country}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, accent, negative, big }) {
  const color = negative ? 'var(--red)' : accent ? 'var(--accent)' : 'var(--text-primary)';
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
      <span style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
        {label}
      </span>
      <span style={{ fontFamily: 'var(--mono)', fontSize: big ? 22 : 16, color, fontWeight: big ? 500 : 400 }}>
        {negative && value > 0 ? '−' : ''} ₹{value.toLocaleString()}
      </span>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200,
    backdropFilter: 'blur(4px)',
  },
  modal: {
    background: 'var(--bg-panel)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    width: '100%', maxWidth: 480,
    overflow: 'hidden',
    animation: 'modalIn 0.2s ease',
  },
  header: {
    padding: '24px 28px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    background: 'var(--bg-card)',
  },
  tag: {
    fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.12em',
    color: 'var(--accent)', marginBottom: 6,
  },
  name: { fontFamily: 'var(--display)', fontSize: 28, letterSpacing: '0.04em' },
  sub: { fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 },
  close: {
    background: 'transparent', color: 'var(--text-secondary)',
    fontSize: 16, padding: '4px 8px',
  },
  body: { padding: '20px 28px 28px' },
  divider: { height: 1, background: 'var(--border)', margin: '4px 0' },
  msg: { padding: 28, fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--text-secondary)' },
  badge: {
    marginTop: 16,
    padding: '10px 14px',
    background: 'rgba(90,173,126,0.1)',
    border: '1px solid rgba(90,173,126,0.3)',
    borderRadius: 4,
    fontFamily: 'var(--mono)',
    fontSize: 12,
    color: 'var(--green)',
  },
};
