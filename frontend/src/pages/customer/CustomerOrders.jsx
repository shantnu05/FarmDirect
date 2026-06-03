import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };
const STATUS_COLORS = { pending: '#F59E0B', confirmed: '#3B82F6', dispatched: '#8B5CF6', delivered: '#10B981', cancelled: '#EF4444' };
const STATUS_STEPS = ['pending', 'confirmed', 'dispatched', 'delivered'];

export default function CustomerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    api.get('/orders').then(res => setOrders(res.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const StatusTracker = ({ status }) => {
    if (status === 'cancelled') return <div style={{ color: '#EF4444', fontWeight: 700, fontSize: 13 }}>❌ Order Cancelled</div>;
    const current = STATUS_STEPS.indexOf(status);
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
        {STATUS_STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: i <= current ? C.green : C.border, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: i <= current ? '#fff' : C.muted, fontWeight: 700 }}>{i <= current ? '✓' : i + 1}</div>
              <div style={{ fontSize: 9, color: i <= current ? C.green : C.muted, fontWeight: 600, textTransform: 'capitalize', whiteSpace: 'nowrap' }}>{s}</div>
            </div>
            {i < STATUS_STEPS.length - 1 && <div style={{ width: 24, height: 2, background: i < current ? C.green : C.border, marginBottom: 14, flexShrink: 0 }} />}
          </React.Fragment>
        ))}
      </div>
    );
  };

  if (loading) return <div style={{ padding: '60px', textAlign: 'center', color: C.muted }}>Loading orders...</div>;

  return (
    <div style={{ padding: '28px 5%', maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: C.dark, margin: 0 }}>My Orders</h1>
        <p style={{ color: C.muted, margin: '4px 0 0', fontSize: 14 }}>{orders.length} orders placed</p>
      </div>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px', background: '#fff', borderRadius: 20, border: `1px solid ${C.border}` }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>📦</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 22, color: C.dark, margin: '0 0 8px' }}>No orders yet</h2>
          <p style={{ color: C.muted, marginBottom: 24 }}>Browse our fresh catalogue and place your first order!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {orders.map(order => (
            <div key={order.id} style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
              {/* Header */}
              <div style={{ padding: '18px 22px', cursor: 'pointer', display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: 'space-between' }}
                onClick={() => setExpanded(expanded === order.id ? null : order.id)}>
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: C.dark }}>Order #{order.id}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · {order.items?.length || 0} items</div>
                </div>
                <StatusTracker status={order.status} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: C.dark }}>₹{order.total_amount?.toLocaleString('en-IN')}</span>
                  <span style={{ background: `${STATUS_COLORS[order.status]}1A`, color: STATUS_COLORS[order.status], borderRadius: 20, padding: '4px 14px', fontSize: 12, fontWeight: 700, textTransform: 'capitalize' }}>{order.status}</span>
                  <span style={{ color: C.muted }}>{expanded === order.id ? '▲' : '▼'}</span>
                </div>
              </div>

              {/* Items */}
              {expanded === order.id && (
                <div style={{ borderTop: `1px solid ${C.border}`, padding: '18px 22px', background: C.greenPale }}>
                  <div style={{ fontWeight: 600, fontSize: 12, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 12 }}>Order Items</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {order.items?.map((item, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', borderRadius: 10, padding: '10px 14px' }}>
                        <div>
                          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: C.dark }}>{item.product_name}</div>
                          <div style={{ fontSize: 12, color: C.muted }}>{item.quantity_kg}kg × ₹{item.price_per_kg}/kg</div>
                        </div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, color: C.dark }}>₹{item.subtotal.toLocaleString('en-IN')}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: C.dark }}>Total: ₹{order.total_amount?.toLocaleString('en-IN')}</div>
                  </div>
                  {order.notes && <div style={{ marginTop: 10, fontSize: 13, color: C.muted }}><strong>Notes:</strong> {order.notes}</div>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
