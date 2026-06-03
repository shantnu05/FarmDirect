import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB', warmWhite: '#FAFAF7' };

const statusColors = { pending: '#F59E0B', confirmed: '#3B82F6', dispatched: '#8B5CF6', delivered: '#10B981', cancelled: '#EF4444' };

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [announcement, setAnnouncement] = useState('');
  const [annMsg, setAnnMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      api.get('/orders'),
      api.get('/products'),
      api.get('/customers'),
      api.get('/settings/announcements'),
    ]).then(([o, p, c, a]) => {
      if (o.status === 'fulfilled') setOrders(o.value.data);
      if (p.status === 'fulfilled') setProducts(p.value.data);
      if (c.status === 'fulfilled') setCustomers(c.value.data);
      if (a.status === 'fulfilled' && a.value.data.length > 0) {
        const active = a.value.data.find(x => x.is_active);
        if (active) setAnnouncement(active.message);
      }
    }).finally(() => setLoading(false));
  }, []);

  const today = new Date().toDateString();
  const todayOrders = orders.filter(o => new Date(o.created_at).toDateString() === today);
  const thisMonth = orders.filter(o => {
    const d = new Date(o.created_at);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const revenue = thisMonth.reduce((s, o) => s + o.total_amount, 0);

  const postAnnouncement = async () => {
    if (!annMsg.trim()) return;
    try {
      await api.post('/settings/announcements', { message: annMsg });
      setAnnouncement(annMsg);
      setAnnMsg('');
      alert('Announcement posted!');
    } catch (err) { alert('Failed'); }
  };

  const deleteAnn = async () => {
    try {
      const res = await api.get('/settings/announcements');
      const active = res.data.find(x => x.is_active);
      if (active) {
        await api.delete(`/settings/announcements/${active.id}`);
        setAnnouncement('');
      }
    } catch (err) { alert('Failed'); }
  };

  if (loading) return <div style={{ padding: 40, color: C.muted, textAlign: 'center' }}>Loading dashboard...</div>;

  const stats = [
    { label: 'Total Products', value: products.length, icon: '🥦', color: C.green, sub: 'in catalogue' },
    { label: "Today's Orders", value: todayOrders.length, icon: '📦', color: '#3B82F6', sub: 'orders placed' },
    { label: 'Partner Businesses', value: customers.length, icon: '🏪', color: C.gold, sub: 'active partners' },
    { label: 'Monthly Revenue', value: `₹${revenue.toLocaleString('en-IN')}`, icon: '💰', color: '#10B981', sub: 'this month' },
  ];

  return (
    <div style={{ padding: '32px 32px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 28, color: C.dark, margin: 0, letterSpacing: '-0.5px' }}>Dashboard</h1>
        <p style={{ color: C.muted, margin: '6px 0 0', fontSize: 15 }}>Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 32 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: '#fff', borderRadius: 16, padding: '24px', border: `1px solid ${C.border}`, boxShadow: '0 2px 12px rgba(45,106,79,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 13, color: C.muted, fontWeight: 500, marginBottom: 4 }}>{s.label}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 30, color: C.dark, letterSpacing: '-0.5px' }}>{s.value}</div>
              </div>
              <div style={{ width: 48, height: 48, background: `${s.color}18`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{s.icon}</div>
            </div>
            <div style={{ fontSize: 12, color: s.color, fontWeight: 600 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Announcement */}
      <div style={{ background: '#fff', borderRadius: 16, padding: '24px', border: `1px solid ${C.border}`, marginBottom: 24, boxShadow: '0 2px 12px rgba(45,106,79,0.06)' }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 16 }}>📢 Announcement Banner</div>
        {announcement && (
          <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 10, padding: '12px 16px', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, color: '#92400E' }}>Active: {announcement}</span>
            <button onClick={deleteAnn} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', fontSize: 18 }}>×</button>
          </div>
        )}
        <div style={{ display: 'flex', gap: 10 }}>
          <input value={annMsg} onChange={e => setAnnMsg(e.target.value)} placeholder="e.g. Mango season is here! Limited stock available."
            style={{ flex: 1, padding: '10px 14px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontFamily: "'Inter', sans-serif", fontSize: 14, outline: 'none' }} />
          <button onClick={postAnnouncement} style={{ background: C.green, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 20px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>Post</button>
        </div>
      </div>

      {/* Quick links */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        {[
          { label: '+ Add Product', to: '/admin/products', color: C.green },
          { label: '+ Add Customer', to: '/admin/customers', color: '#3B82F6' },
          { label: 'View All Orders', to: '/admin/orders', color: C.gold },
        ].map(q => (
          <button key={q.label} onClick={() => navigate(q.to)} style={{ background: q.color, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 20px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>{q.label}</button>
        ))}
      </div>

      {/* Recent orders */}
      <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`, overflow: 'hidden', boxShadow: '0 2px 12px rgba(45,106,79,0.06)' }}>
        <div style={{ padding: '20px 24px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark }}>Recent Orders</div>
          <button onClick={() => navigate('/admin/orders')} style={{ background: 'none', border: 'none', color: C.green, fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>View all →</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: C.greenPale }}>
                {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date'].map(h => (
                  <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 10).map(order => (
                <tr key={order.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 700, color: C.dark }}>#{order.id}</td>
                  <td style={{ padding: '14px 20px', fontSize: 14 }}>
                    <div style={{ fontWeight: 600, color: C.dark }}>{order.customer_name}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>{order.business_name}</div>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 14, color: C.muted }}>{order.items?.length || 0} items</td>
                  <td style={{ padding: '14px 20px', fontSize: 14, fontWeight: 700, color: C.dark }}>₹{order.total_amount?.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{ background: `${statusColors[order.status]}18`, color: statusColors[order.status], borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 700, textTransform: 'capitalize' }}>{order.status}</span>
                  </td>
                  <td style={{ padding: '14px 20px', fontSize: 13, color: C.muted }}>{new Date(order.created_at).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={6} style={{ padding: '32px', textAlign: 'center', color: C.muted }}>No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
