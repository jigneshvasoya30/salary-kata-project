import { useState } from 'react';
import { api } from './api';

export default function MetricsPanel({ employees }) {
  const [mode, setMode] = useState('country');
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const countries = [...new Set(employees.map(e => e.country))];
  const titles = [...new Set(employees.map(e => e.jobTitle))];

  const search = async () => {
    if (!query) return;
    setLoading(true); setErr(''); setResult(null);
    try {
      const data = mode === 'country'
        ? await api.metrics.byCountry(query)
        : await api.metrics.byTitle(query);
      setResult(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.panel}>
      <div style={styles.heading}>SALARY METRICS</div>

      <div style={styles.tabs}>
        {['country', 'title'].map(m => (
          <button key={m} onClick={() => { setMode(m); setResult(null); setQuery(''); }}
            style={{ ...styles.tab, ...(mode === m ? styles.tabActive : {}) }}>
            BY {m.toUpperCase()}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <select value={query} onChange={e => setQuery(e.target.value)} style={{ flex: 1 }}>
          <option value="">Select {mode}...</option>
          {(mode === 'country' ? countries : titles).map(v => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
        <button onClick={search} disabled={loading || !query} style={styles.btn}>
          {loading ? '...' : 'QUERY'}
        </button>
      </div>

      {err && <div style={styles.err}>{err}</div>}

      {result && (
        <div style={styles.result}>
          <div style={styles.resultLabel}>
            {mode === 'country' ? result.country : result.jobTitle}
            <span style={styles.count}>{result.count} employee{result.count !== 1 ? 's' : ''}</span>
          </div>
          <div style={styles.stats}>
            {mode === 'country' ? (
              <>
                <Stat label="MIN" value={result.min} />
                <Stat label="MAX" value={result.max} color="var(--accent)" />
                <Stat label="AVG" value={result.avg} color="var(--green)" />
              </>
            ) : (
              <Stat label="AVG SALARY" value={result.avg} color="var(--green)" big />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, color, big }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: big ? 20 : 16, color: color || 'var(--text-primary)', fontWeight: 500 }}>
        ₹{value?.toLocaleString()}
      </div>
    </div>
  );
}

const styles = {
  panel: {
    background: 'var(--bg-panel)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  heading: {
    fontFamily: 'var(--mono)',
    fontSize: 10,
    letterSpacing: '0.12em',
    color: 'var(--accent)',
  },
  tabs: { display: 'flex', gap: 4 },
  tab: {
    background: 'transparent',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    fontSize: 10,
    letterSpacing: '0.1em',
    padding: '6px 12px',
    borderRadius: 4,
  },
  tabActive: {
    background: 'var(--accent-glow)',
    borderColor: 'var(--accent)',
    color: 'var(--accent)',
  },
  btn: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    fontSize: 10,
    letterSpacing: '0.1em',
    padding: '0 16px',
    borderRadius: 4,
    whiteSpace: 'nowrap',
  },
  err: {
    fontFamily: 'var(--mono)',
    fontSize: 12,
    color: 'var(--red)',
    padding: '10px 14px',
    background: 'rgba(224,82,82,0.08)',
    borderRadius: 4,
    border: '1px solid rgba(224,82,82,0.2)',
  },
  result: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    padding: 16,
  },
  resultLabel: {
    fontFamily: 'var(--display)',
    fontSize: 20,
    letterSpacing: '0.04em',
    marginBottom: 16,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  count: {
    fontFamily: 'var(--mono)',
    fontSize: 11,
    color: 'var(--text-secondary)',
    fontWeight: 400,
  },
  stats: {
    display: 'flex',
    gap: 24,
    justifyContent: 'space-around',
  },
};
