import { useState, useCallback, useEffect } from 'react';

let toastFn = null;

export function useToastInit() {
  const [toasts, setToasts] = useState([]);

  toastFn = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  return toasts;
}

export const toast = {
  success: (msg) => toastFn?.(msg, 'success'),
  error: (msg) => toastFn?.(msg, 'error'),
  info: (msg) => toastFn?.(msg, 'info'),
};

export function Toasts({ toasts }) {
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 1000,
      display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: t.type === 'error' ? '#2a1414' : t.type === 'success' ? '#142a1e' : '#1e1e1e',
          border: `1px solid ${t.type === 'error' ? '#e05252' : t.type === 'success' ? '#5aad7e' : '#444'}`,
          color: t.type === 'error' ? '#e05252' : t.type === 'success' ? '#5aad7e' : '#f0ede8',
          padding: '10px 16px',
          borderRadius: 4,
          fontFamily: 'var(--mono)',
          fontSize: 12,
          animation: 'slideIn 0.2s ease',
          maxWidth: 320,
        }}>
          {t.msg}
        </div>
      ))}
      <style>{`@keyframes slideIn { from { opacity:0; transform:translateX(20px); } to { opacity:1; transform:none; } }`}</style>
    </div>
  );
}
