import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const notify = useCallback((message, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [{ id, message, type }, ...prev].slice(0, 5));
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  }, []);

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ notifications, notify, removeNotification }}>
      {children}
      
      {/* Toast Container */}
      <div style={{
        position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 10000,
        display: 'flex', flexDirection: 'column', gap: '0.75rem',
        pointerEvents: 'none'
      }}>
        {notifications.map(n => (
          <div key={n.id} style={{
            padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)',
            background: n.type === 'error' ? 'var(--danger)' : 'var(--bg-secondary)',
            color: 'white', border: `1px solid ${n.type === 'error' ? 'transparent' : 'var(--accent-primary)'}`,
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)', minWidth: '280px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            pointerEvents: 'auto', animation: 'modalIn 0.3s ease'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '1.2rem' }}>{n.type === 'error' ? '🚫' : '✅'}</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{n.message}</span>
            </div>
            <button onClick={() => removeNotification(n.id)} style={{
              background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.6)',
              cursor: 'pointer', fontSize: '1.2rem', padding: '0.2rem'
            }}>×</button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};
