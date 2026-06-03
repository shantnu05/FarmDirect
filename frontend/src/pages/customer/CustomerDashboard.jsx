import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };
const STATUS_COLORS = { pending: '#F59E0B', confirmed: '#3B82F6', dispatched: '#8B5CF6', delivered: '#10B981', cancelled: '#EF4444' };

export default function CustomerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [announcement, setAnnouncement] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      api.get('/orders'),
      api.get('/settings/announcements/active'),
    ]).then(([o, a]) => {
      if (o.status === 'fulfilled') setOrders(o.value.data);
      if (a.status === 'fulfilled' && a.value.data) setAnnouncement(a.value.data.message);
    }).finally(() => setLoading(false));
  }, []);

  const thisMonth = orders.filter(o => {
    const d = new Date(o.created_at); const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const totalSpent = orders.reduce((s, o) => s + (o.total_amount || 0), 0);
  const lastOrder = orders[0];

  return (
    <div style={{ padding: '32px 5%', maxWidth: 1100, margin: '0 auto' }}>
      {/* Welcome */}
      <div style={{ background: `linear-gradient(135deg, ${C.green} 0%, #1a5c3a 100%)`, borderRadius: 20, padding: '32px', marginBottom: 24, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -60, right: 60, width: 160, height: 160, background: 'rgba(244,162,40,0.08)', borderRadius: '50%' }} />
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 500, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Welcome back</div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(22px,3vw,32px)', color: '#fff', margin: '0 0 6px', letterSpacing: '-0.3px' }}>
              {user?.business_name || user?.name} 👋
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', margin: 0, fontSize: 14 }}>Ready to place your next order?</p>
          </div>
          <button onClick={() => navigate('/customer/products')} style={{
            background: C.gold, color: C.dark, border: 'none', borderRadius: 12, padding: '14px 28px',
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(244,162,40,0.4)',
          }}>🛒 Place New Order →</button>
        </div>
      </div>

      {/* Announcement */}
      {announcement && (
        <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 12, padding: '14px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 20 }}>📢</span>
          <span style={{ color: '#92400E', fontWeight: 600, fontSize: 14 }}>{announcement}</span>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        {[
          { icon: '📦', label: 'Orders This Month', value: thisMonth.length, color: C.green },
          { icon: '💰', label: 'Total Spent', value: `₹${totalSpent.toLocaleString('en-IN')}`, color: '#3B82F6' },
          { icon: '🗓️', label: 'Last Order', value: lastOrder ? new Date(lastOrder.created_at).toLocaleDateString('en-IN') : 'None yet', color: C.gold },
        ].map(s => (
          <div key={s.label} style={{ background: '#fff', borderRadius: 14, padding: '20px', border: `1px solid ${C.border}`, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 48, height: 48, background: `${s.color}18`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 12, color: C.muted, fontWeight: 500, marginBottom: 2 }}>{s.label}</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 20, color: C.dark }}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}` }}>
        <div style={{ padding: '18px 22px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark }}>Recent Orders</div>
          <button onClick={() => navigate('/customer/orders')} style={{ background: 'none', border: 'none', color: C.green, fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>View all →</button>
        </div>
        {loading ? <div style={{ padding: '32px', textAlign: 'center', color: C.muted }}>Loading...</div> : (
          <div>
            {orders.slice(0, 5).map(order => (
              <div key={order.id} style={{ padding: '16px 22px', borderBottom: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: C.dark }}>Order #{order.id}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>{new Date(order.created_at).toLocaleDateString('en-IN')} · {order.items?.length || 0} items</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: C.dark }}>₹{order.total_amount?.toLocaleString('en-IN')}</div>
                  <span style={{ background: `${STATUS_COLORS[order.status]}1A`, color: STATUS_COLORS[order.status], borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 700, textTransform: 'capitalize' }}>{order.status}</span>
                </div>
              </div>
            ))}
            {orders.length === 0 && (
              <div style={{ padding: '40px', textAlign: 'center' }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 8 }}>No orders yet</div>
                <div style={{ color: C.muted, fontSize: 14, marginBottom: 20 }}>Place your first order to get started!</div>
                <button onClick={() => navigate('/customer/products')} style={{ background: C.green, color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>Browse Products →</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
