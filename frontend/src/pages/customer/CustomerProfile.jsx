import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };

export default function CustomerProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const Row = ({ label, value }) => (
    <div style={{ display: 'flex', padding: '14px 0', borderBottom: `1px solid ${C.border}`, gap: 12 }}>
      <div style={{ width: 160, fontSize: 13, color: C.muted, fontWeight: 500, flexShrink: 0 }}>{label}</div>
      <div style={{ fontSize: 14, color: C.dark, fontWeight: 600 }}>{value || '—'}</div>
    </div>
  );

  return (
    <div style={{ padding: '28px 5%', maxWidth: 700, margin: '0 auto' }}>
      <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: C.dark, margin: '0 0 24px' }}>My Profile</h1>

      <div style={{ background: `linear-gradient(135deg, ${C.green}, #1a5c3a)`, borderRadius: 20, padding: '28px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 72, height: 72, background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 32, flexShrink: 0 }}>{user?.name?.[0]}</div>
        <div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 22, color: '#fff', marginBottom: 4 }}>{user?.name}</div>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>{user?.business_name}</div>
          <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.2)', color: '#fff', borderRadius: 20, padding: '3px 12px', fontSize: 12, fontWeight: 700, marginTop: 8 }}>Partner Business</div>
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`, padding: '24px 28px', marginBottom: 20 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 4 }}>Account Information</div>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>Contact your admin to update these details.</div>
        <Row label="Full Name" value={user?.name} />
        <Row label="Business Name" value={user?.business_name} />
        <Row label="Role" value="Partner Business" />
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`, padding: '24px 28px', marginBottom: 24 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 16 }}>Quick Actions</div>
        {[
          { icon: '🛒', label: 'Place a New Order', action: () => navigate('/customer/products'), color: C.green },
          { icon: '📦', label: 'View Order History', action: () => navigate('/customer/orders'), color: '#3B82F6' },
        ].map(a => (
          <button key={a.label} onClick={a.action} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '14px 16px', background: C.greenPale, border: 'none', borderRadius: 10, cursor: 'pointer', marginBottom: 10, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 14, color: C.dark, textAlign: 'left' }}>
            <span style={{ fontSize: 22 }}>{a.icon}</span> {a.label}
          </button>
        ))}
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`, padding: '24px 28px', marginBottom: 24 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 16 }}>Contact Support</div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 200, background: C.greenPale, borderRadius: 12, padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>📞</div>
            <div style={{ fontWeight: 700, fontSize: 13, color: C.dark }}>Call Us</div>
            <div style={{ fontSize: 13, color: C.green, fontWeight: 600 }}>+91 98765 43210</div>
          </div>
          <div style={{ flex: 1, minWidth: 200, background: C.greenPale, borderRadius: 12, padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>✉️</div>
            <div style={{ fontWeight: 700, fontSize: 13, color: C.dark }}>Email Us</div>
            <div style={{ fontSize: 13, color: C.green, fontWeight: 600 }}>hello@farmdirect.in</div>
          </div>
        </div>
      </div>

      <button onClick={handleLogout} style={{ width: '100%', padding: '14px', background: '#FEE2E2', color: '#991B1B', border: 'none', borderRadius: 12, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>🚪 Logout</button>
    </div>
  );
}
