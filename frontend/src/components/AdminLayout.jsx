import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB', warmWhite: '#FAFAF7' };

const navItems = [
  { to: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/admin/products', icon: '🥦', label: 'Products' },
  { to: '/admin/orders', icon: '📦', label: 'Orders' },
  { to: '/admin/customers', icon: '🏪', label: 'Customers' },
  { to: '/admin/settings', icon: '⚙️', label: 'Settings' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  const Sidebar = () => (
    <div style={{ width: 240, background: '#fff', borderRight: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0, flexShrink: 0 }}>
      <div style={{ padding: '24px 20px 20px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 38, height: 38, background: C.green, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🌿</div>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: C.dark, letterSpacing: '-0.3px' }}>FarmDirect</div>
            <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Admin Panel</div>
          </div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: '12px 12px' }}>
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 10,
            marginBottom: 4, textDecoration: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600, fontSize: 14, transition: 'all 0.2s',
            background: isActive ? C.greenPale : 'transparent',
            color: isActive ? C.green : C.muted,
            borderLeft: isActive ? `3px solid ${C.green}` : '3px solid transparent',
          })}>
            <span style={{ fontSize: 18 }}>{item.icon}</span> {item.label}
          </NavLink>
        ))}
      </nav>
      <div style={{ padding: '16px 12px', borderTop: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 10, marginBottom: 8 }}>
          <div style={{ width: 34, height: 34, background: `linear-gradient(135deg, ${C.green}, ${C.greenLight})`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 14 }}>{user?.name?.[0]}</div>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: C.dark }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: C.muted }}>Administrator</div>
          </div>
        </div>
        <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, background: 'none', border: 'none', cursor: 'pointer', width: '100%', color: '#DC2626', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 13 }}>
          🚪 Logout
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.warmWhite }}>
      {/* Desktop sidebar */}
      <div style={{ display: 'none' }} className="desktop-sidebar" />
      <Sidebar />
      {/* Main */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </div>
    </div>
  );
}
