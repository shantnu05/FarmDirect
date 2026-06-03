import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [tab, setTab] = useState('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      if (res.data.user.role === 'admin') navigate('/admin/dashboard');
      else navigate('/customer/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    if (tab === 'admin') { setEmail('admin@farmdirect.com'); setPassword('admin123'); }
    else { setEmail('demo@store.com'); setPassword('1234'); }
  };

  return (
    <div style={{ minHeight: '100vh', background: `linear-gradient(135deg, #1a3d2b 0%, #2D6A4F 50%, #1a5c3a 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      {/* BG decoration */}
      <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'rgba(82,183,136,0.1)', borderRadius: '50%' }} />
      <div style={{ position: 'absolute', bottom: -80, left: -80, width: 300, height: 300, background: 'rgba(244,162,40,0.07)', borderRadius: '50%' }} />

      <div style={{ background: '#fff', borderRadius: 24, padding: '40px', width: '100%', maxWidth: 420, boxShadow: '0 24px 80px rgba(0,0,0,0.25)', position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: C.green, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, margin: '0 auto 12px' }}>🌿</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 24, color: C.dark, letterSpacing: '-0.5px' }}>FarmDirect</div>
          <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>Sign in to your account</div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', background: C.greenPale, borderRadius: 12, padding: 4, marginBottom: 28 }}>
          {[['customer', '🏪 Partner Login'], ['admin', '⚙️ Admin Login']].map(([key, label]) => (
            <button key={key} onClick={() => { setTab(key); setEmail(''); setPassword(''); setError(''); }} style={{
              flex: 1, padding: '10px', borderRadius: 9, border: 'none', cursor: 'pointer', fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700, fontSize: 13, transition: 'all 0.2s',
              background: tab === key ? C.green : 'transparent',
              color: tab === key ? '#fff' : C.muted,
            }}>{label}</button>
          ))}
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 6 }}>Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              placeholder={tab === 'admin' ? 'admin@farmdirect.com' : 'your@store.com'}
              style={{ width: '100%', padding: '12px 14px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 15, fontFamily: "'Inter', sans-serif", outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
              onFocus={e => e.target.style.borderColor = C.green}
              onBlur={e => e.target.style.borderColor = C.border} />
          </div>
          <div style={{ marginBottom: 8 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 6 }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
              placeholder={tab === 'admin' ? 'Enter password' : 'Last 4 digits of phone'}
              style={{ width: '100%', padding: '12px 14px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 15, fontFamily: "'Inter', sans-serif", outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
              onFocus={e => e.target.style.borderColor = C.green}
              onBlur={e => e.target.style.borderColor = C.border} />
          </div>

          {error && <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 16 }}>⚠️ {error}</div>}

          <button type="button" onClick={fillDemo} style={{ display: 'block', width: '100%', background: 'none', border: 'none', color: C.greenLight, fontSize: 12, cursor: 'pointer', textAlign: 'center', padding: '4px 0 16px', fontWeight: 600 }}>
            Use demo credentials →
          </button>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px', background: loading ? C.muted : C.green, color: '#fff',
            border: 'none', borderRadius: 12, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700,
            fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.2s',
          }}>{loading ? 'Signing in...' : `Sign In as ${tab === 'admin' ? 'Admin' : 'Partner'} →`}</button>
        </form>

        <div style={{ marginTop: 24, padding: '16px', background: C.greenPale, borderRadius: 10, fontSize: 13, color: C.muted, textAlign: 'center', lineHeight: 1.6 }}>
          Don't have an account?<br />
          <span style={{ color: C.green, fontWeight: 600 }}>Contact us to become a partner.</span>
        </div>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <a href="/" style={{ color: C.muted, fontSize: 13, textDecoration: 'none' }}>← Back to Home</a>
        </div>
      </div>
    </div>
  );
}
