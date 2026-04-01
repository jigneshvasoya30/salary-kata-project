import { useState, useEffect, useCallback } from 'react';
import { api } from './api';
import EmployeeForm from './EmployeeForm';
import SalaryModal from './SalaryModal';
import MetricsPanel from './MetricsPanel';
import { useToastInit, Toasts, toast } from './Toast';

export default function App() {
  const toasts = useToastInit();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [salaryTarget, setSalaryTarget] = useState(null);
  const [activeTab, setActiveTab] = useState('employees');

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try { setEmployees(await api.employees.list()); }
    catch (e) { toast.error('Failed to load employees'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchEmployees(); }, [fetchEmployees]);

  const handleCreate = async (data) => {
    setFormLoading(true);
    try {
      await api.employees.create(data);
      toast.success('Employee created');
      fetchEmployees();
    } catch (e) { toast.error(e.message); }
    finally { setFormLoading(false); }
  };

  const handleUpdate = async (data) => {
    setFormLoading(true);
    try {
      await api.employees.update(editing.id, data);
      toast.success('Employee updated');
      setEditing(null);
      fetchEmployees();
    } catch (e) { toast.error(e.message); }
    finally { setFormLoading(false); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete ${name}?`)) return;
    try {
      await api.employees.delete(id);
      toast.success('Employee deleted');
      fetchEmployees();
    } catch (e) { toast.error(e.message); }
  };

  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoAccent}>SM</span>
          <span style={styles.logoText}>SALARY MANAGER</span>
        </div>
        <div style={styles.statusDot}>
          <span style={styles.dot} />
          <span style={styles.statusText}>LIVE</span>
        </div>
      </header>

      <nav style={styles.nav}>
        {['employees', 'metrics'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            style={{ ...styles.navTab, ...(activeTab === tab ? styles.navTabActive : {}) }}>
            {tab.toUpperCase()}
          </button>
        ))}
      </nav>

      <main style={styles.main}>
        {activeTab === 'employees' ? (
          <div style={styles.grid}>
            <div style={styles.sidebar}>
              <div style={styles.panelHead}>{editing ? 'EDIT EMPLOYEE' : 'NEW EMPLOYEE'}</div>
              <EmployeeForm
                initial={editing}
                onSubmit={editing ? handleUpdate : handleCreate}
                onCancel={editing ? () => setEditing(null) : null}
                loading={formLoading}
              />
            </div>

            <div style={styles.tableWrap}>
              <div style={styles.tableHeader}>
                <div style={styles.panelHead}>
                  EMPLOYEES
                  <span style={styles.countBadge}>{employees.length}</span>
                </div>
              </div>

              {loading ? (
                <div style={styles.empty}>Loading...</div>
              ) : employees.length === 0 ? (
                <div style={styles.empty}>No employees yet. Create one to get started.</div>
              ) : (
                <table style={styles.table}>
                  <thead>
                    <tr>
                      {['NAME', 'TITLE', 'COUNTRY', 'SALARY', 'ACTIONS'].map(h => (
                        <th key={h} style={styles.th}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((emp, i) => (
                      <tr key={emp.id} style={{
                        ...styles.tr,
                        animationDelay: `${i * 30}ms`,
                        background: editing?.id === emp.id ? 'var(--accent-glow)' : undefined,
                      }}>
                        <td style={styles.td}>
                          <div style={styles.empName}>{emp.fullName}</div>
                          <div style={styles.empId}>#{emp.id}</div>
                        </td>
                        <td style={styles.td}>
                          <span style={styles.pill}>{emp.jobTitle}</span>
                        </td>
                        <td style={{ ...styles.td, fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-secondary)' }}>
                          {emp.country}
                        </td>
                        <td style={{ ...styles.td, fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--accent)' }}>
                          ₹{emp.salary.toLocaleString()}
                        </td>
                        <td style={styles.td}>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <ActionBtn onClick={() => setSalaryTarget(emp)} color="var(--green)">₹</ActionBtn>
                            <ActionBtn onClick={() => setEditing(emp)} color="var(--accent)">✎</ActionBtn>
                            <ActionBtn onClick={() => handleDelete(emp.id, emp.fullName)} color="var(--red)">✕</ActionBtn>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <MetricsPanel employees={employees} />
          </div>
        )}
      </main>

      {salaryTarget && (
        <SalaryModal employee={salaryTarget} onClose={() => setSalaryTarget(null)} />
      )}
      <Toasts toasts={toasts} />

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:none; } }
        @keyframes modalIn { from { opacity:0; transform:scale(0.96); } to { opacity:1; transform:none; } }
        tbody tr { animation: fadeUp 0.2s ease both; }
      `}</style>
    </div>
  );
}

function ActionBtn({ onClick, color, children }) {
  return (
    <button onClick={onClick} style={{
      background: 'transparent',
      border: `1px solid ${color}44`,
      color, width: 28, height: 28,
      borderRadius: 4, fontSize: 13,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}
      onMouseEnter={e => e.currentTarget.style.background = `${color}22`}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      {children}
    </button>
  );
}

const styles = {
  root: { display: 'flex', flexDirection: 'column', minHeight: '100vh' },
  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 32px', height: 60,
    borderBottom: '1px solid var(--border)',
    background: 'var(--bg-panel)',
  },
  logo: { display: 'flex', alignItems: 'center', gap: 10 },
  logoAccent: { fontFamily: 'var(--display)', fontSize: 28, color: 'var(--accent)', letterSpacing: '0.05em' },
  logoText: { fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--text-secondary)' },
  statusDot: { display: 'flex', alignItems: 'center', gap: 6 },
  dot: { width: 7, height: 7, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 6px var(--green)', display: 'inline-block' },
  statusText: { fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.1em', color: 'var(--text-secondary)' },
  nav: { display: 'flex', borderBottom: '1px solid var(--border)', padding: '0 32px', background: 'var(--bg-panel)' },
  navTab: { background: 'transparent', color: 'var(--text-secondary)', fontSize: 11, letterSpacing: '0.1em', padding: '14px 20px', borderBottom: '2px solid transparent', marginBottom: -1 },
  navTabActive: { color: 'var(--accent)', borderBottomColor: 'var(--accent)' },
  main: { flex: 1, padding: 32 },
  grid: { display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24, maxWidth: 1100, margin: '0 auto' },
  sidebar: { background: 'var(--bg-panel)', border: '1px solid var(--border)', borderRadius: 8, padding: 24, display: 'flex', flexDirection: 'column', gap: 16, alignSelf: 'start' },
  tableWrap: { background: 'var(--bg-panel)', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' },
  tableHeader: { padding: '16px 24px', borderBottom: '1px solid var(--border)', background: 'var(--bg-card)' },
  panelHead: { fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 8 },
  countBadge: { background: 'var(--accent-glow)', border: '1px solid var(--accent-dim)', color: 'var(--accent)', borderRadius: 10, padding: '1px 8px', fontSize: 10 },
  empty: { padding: 48, textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-muted)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.12em', color: 'var(--text-muted)', textAlign: 'left', padding: '10px 24px', borderBottom: '1px solid var(--border)', background: 'var(--bg-card)' },
  tr: { borderBottom: '1px solid var(--border)' },
  td: { padding: '14px 24px', verticalAlign: 'middle' },
  empName: { fontWeight: 500, fontSize: 14 },
  empId: { fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--text-muted)', marginTop: 2 },
  pill: { fontFamily: 'var(--mono)', fontSize: 11, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 3, padding: '3px 8px', color: 'var(--text-secondary)', whiteSpace: 'nowrap' },
};
