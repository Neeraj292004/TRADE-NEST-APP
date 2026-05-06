import React from 'react';
import { useNotification } from '../context/NotificationContext';
import { X, Bell, Info, AlertTriangle, CheckCircle } from 'lucide-react';

const NotificationDropdown = ({ onClose }) => {
  const { notifications, removeNotification } = useNotification();

  return (
    <div className="glass-card" style={{
      position: 'absolute', top: '100%', right: '0', marginTop: '0.5rem',
      width: '320px', maxHeight: '450px', overflowY: 'auto',
      zIndex: 1000, padding: '1rem', border: '1px solid var(--border)',
      boxShadow: '0 10px 40px rgba(0,0,0,0.5)', borderRadius: '15px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 className="text-sm font-bold flex items-center gap-2">
          <Bell size={16} /> Notifications
        </h3>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <X size={16} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {notifications.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            No new notifications
          </div>
        ) : (
          notifications.map(n => (
            <div key={n.id} style={{
              padding: '0.75rem', borderRadius: 'var(--radius-md)',
              background: n.type === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255, 255, 255, 0.03)',
              border: `1px solid ${n.type === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'var(--border)'}`,
              display: 'flex', gap: '0.75rem', position: 'relative'
            }}>
              <div style={{ flexShrink: 0, marginTop: '2px' }}>
                {n.type === 'error' ? <AlertTriangle size={16} color="#ef4444" /> : 
                 n.type === 'success' ? <CheckCircle size={16} color="#10b981" /> : 
                 <Info size={16} color="#3b82f6" />}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)', lineHeight: '1.4' }}>{n.message}</p>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  {new Date(n.id).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <button 
                onClick={() => removeNotification(n.id)}
                style={{
                  background: 'transparent', border: 'none', color: 'var(--text-secondary)',
                  cursor: 'pointer', opacity: 0.6, padding: '0.2rem'
                }}
              >
                <X size={12} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;
