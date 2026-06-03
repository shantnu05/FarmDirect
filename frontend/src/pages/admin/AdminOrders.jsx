import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };
const STATUS_COLORS = { pending: '#F59E0B', confirmed: '#3B82F6', dispatched: '#8B5CF6', delivered: '#10B981', cancelled: '#EF4444' };
const STATUSES = ['all', 'pending', 'confirmed', 'dispatched', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (e) {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const updateStatus = async (id, status) => {
    try { await api.patch(`/orders/${id}/status`, { status }); load(); } catch (e) { alert('Error'); }
  };

  const printInvoice = (order) => {
    const w = window.open('', '_blank');
    w.document.write(`
      <html><head><title>Invoice #${order.id}</title>
      <style>body{font-family:sans-serif;padding:40px;max-width:600px;margin:0 auto} table{width:100%;border-collapse:collapse} td,th{padding:8px 12px;border:1px solid #ddd;text-align:left} .total{font-weight:bold;font-size:1.1em}</style>
      </head><body>
      <h1 style="color:#2D6A4F">🌿 FarmDirect Invoice</h1>
      <p><strong>Order #${order.id}</strong> | Date: ${new Date(order.created_at).toLocaleDateString('en-IN')}</p>
      <p><strong>Customer:</strong> ${order.customer_name} (${order.business_name})</p>
      <p><strong>Phone:</strong> ${order.phone || 'N/A'}</p>
      <p><strong>Delivery Address:</strong> ${order.delivery_address || 'N/A'}</p>
      <h3>Items</h3>
      <table><tr><th>Product</th><th>Qty (kg)</th><th>Price/kg</th><th>Subtotal</th></tr>
      ${order.items?.map(i => `<tr><td>${i.product_name}</td><td>${i.quantity_kg}</td><td>₹${i.price_per_kg}</td><td>₹${i.subtotal}</td></tr>`).join('')}
      <tr class="total"><td colspan="3">Grand Total</td><td>₹${order.total_amount?.toLocaleString('en-IN')}</td></tr>
      </table>
      <p style="margin-top:40px;color:#999;font-size:12px">Thank you for choosing FarmDirect | hello@farmdirect.in</p>
      <script>window.print()</script>
      </body></html>
    `);
  };

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: C.dark, margin: 0, letterSpacing: '-0.3px' }}>Orders</h1>
        <p style={{ color: C.muted, margin: '4px 0 0', fontSize: 14 }}>{orders.length} total orders</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {STATUSES.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: '7px 16px', borderRadius: 20, border: `1.5px solid ${filter === s ? (STATUS_COLORS[s] || C.green) : C.border}`,
            background: filter === s ? (STATUS_COLORS[s] || C.green) : '#fff',
            color: filter === s ? '#fff' : C.muted, cursor: 'pointer', fontSize: 13,
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, textTransform: 'capitalize',
          }}>{s === 'all' ? 'All Orders' : s} {s !== 'all' && `(${orders.filter(o => o.status === s).length})`}</button>
        ))}
      </div>

      {loading ? <div style={{ textAlign: 'center', padding: 40, color: C.muted }}>Loading...</div> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(order => (
            <div key={order.id} style={{ background: '#fff', borderRadius: 14, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', cursor: 'pointer' }} onClick={() => setExpanded(expanded === order.id ? null : order.id)}>
                <div style={{ minWidth: 70 }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, color: C.dark }}>#{order.id}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{new Date(order.created_at).toLocaleDateString('en-IN')}</div>
                </div>
                <div style={{ flex: 1, minWidth: 150 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.dark }}>{order.customer_name}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>{order.business_name}</div>
                </div>
                <div style={{ fontSize: 13, color: C.muted }}>{order.items?.length || 0} items</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: C.dark }}>₹{order.total_amount?.toLocaleString('en-IN')}</div>
                <span style={{ background: `${STATUS_COLORS[order.status]}1A`, color: STATUS_COLORS[order.status], borderRadius: 20, padding: '4px 14px', fontSize: 12, fontWeight: 700, textTransform: 'capitalize' }}>{order.status}</span>
                <select value={order.status} onClick={e => e.stopPropagation()} onChange={e => updateStatus(order.id, e.target.value)}
                  style={{ padding: '6px 10px', borderRadius: 8, border: `1.5px solid ${C.border}`, fontSize: 13, fontFamily: "'Inter', sans-serif", outline: 'none', cursor: 'pointer' }}>
                  {['pending','confirmed','dispatched','delivered','cancelled'].map(s => <option key={s} value={s} style={{ textTransform: 'capitalize' }}>{s}</option>)}
                </select>
                <button onClick={e => { e.stopPropagation(); printInvoice(order); }} style={{ background: C.greenPale, color: C.green, border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>🖨️ Invoice</button>
                <span style={{ color: C.muted, fontSize: 18 }}>{expanded === order.id ? '▲' : '▼'}</span>
              </div>
              {expanded === order.id && (
                <div style={{ borderTop: `1px solid ${C.border}`, padding: '16px 20px', background: C.greenPale }}>
                  <div style={{ marginBottom: 8, fontSize: 13, fontWeight: 600, color: C.muted }}>ORDER ITEMS</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead><tr>{['Product','Category','Qty (kg)','Price/kg','Subtotal'].map(h => <th key={h} style={{ padding:'6px 10px', textAlign:'left', fontSize:12, color:C.muted, fontWeight:600 }}>{h}</th>)}</tr></thead>
                    <tbody>
                      {order.items?.map((item, i) => (
                        <tr key={i} style={{ borderTop: `1px solid ${C.border}` }}>
                          <td style={{ padding:'8px 10px', fontSize:14, fontWeight:600, color:C.dark }}>{item.product_name}</td>
                          <td style={{ padding:'8px 10px', fontSize:13, color:C.muted, textTransform:'capitalize' }}>{item.category}</td>
                          <td style={{ padding:'8px 10px', fontSize:14, fontWeight:700 }}>{item.quantity_kg} kg</td>
                          <td style={{ padding:'8px 10px', fontSize:14 }}>₹{item.price_per_kg}</td>
                          <td style={{ padding:'8px 10px', fontSize:14, fontWeight:700, color:C.dark }}>₹{item.subtotal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {order.notes && <div style={{ marginTop:12, fontSize:13, color:C.muted }}><strong>Notes:</strong> {order.notes}</div>}
                  {order.delivery_address && <div style={{ marginTop:4, fontSize:13, color:C.muted }}><strong>Delivery Address:</strong> {order.delivery_address}</div>}
                </div>
              )}
            </div>
          ))}
          {filtered.length === 0 && <div style={{ textAlign:'center', padding:40, color:C.muted, background:'#fff', borderRadius:14 }}>No orders found</div>}
        </div>
      )}
    </div>
  );
}
