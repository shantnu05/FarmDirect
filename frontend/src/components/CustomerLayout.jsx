import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB', warmWhite: '#FAFAF7' };

const navItems = [
  { to: '/customer/dashboard', icon: '🏠', label: 'Dashboard' },
  { to: '/customer/products', icon: '🥦', label: 'Order Now' },
  { to: '/customer/orders', icon: '📦', label: 'My Orders' },
  { to: '/customer/profile', icon: '👤', label: 'Profile' },
];

export default function CustomerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: C.warmWhite }}>
      {/* Top nav */}
      <nav style={{ background: '#fff', borderBottom: `1px solid ${C.border}`, padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 2px 16px rgba(45,106,79,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, background: C.green, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🌿</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: C.dark, letterSpacing: '-0.3px' }}>FarmDirect</div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 9,
              textDecoration: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600, fontSize: 13, transition: 'all 0.2s',
              background: isActive ? C.greenPale : 'transparent',
              color: isActive ? C.green : C.muted,
            })}>
              <span>{item.icon}</span>
              <span style={{ display: 'none' }} className="nav-label">{item.label}</span>
              <span style={{ display: 'inline' }}>{item.label}</span>
            </NavLink>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ textAlign: 'right', display: 'none' }} className="user-info">
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: C.dark }}>{user?.business_name || user?.name}</div>
            <div style={{ fontSize: 11, color: C.muted }}>Partner</div>
          </div>
          <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${C.green}, ${C.greenLight})`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 14 }}>{user?.name?.[0]}</div>
          <button onClick={() => { logout(); navigate('/login'); }} style={{ background: 'none', border: `1px solid ${C.border}`, borderRadius: 8, padding: '6px 12px', cursor: 'pointer', color: C.muted, fontSize: 13, fontWeight: 600 }}>Logout</button>
        </div>
      </nav>
      <div>
        <Outlet />
      </div>
    </div>
  );
}
