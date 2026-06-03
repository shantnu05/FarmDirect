import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };
const CATS = ['all', 'vegetables', 'fruits', 'dry_fruits', 'mushrooms', 'leafy', 'seasonal'];
const CAT_LABELS = { all: 'All', vegetables: 'Vegetables 🥦', fruits: 'Fruits 🍎', dry_fruits: 'Dry Fruits 🥜', mushrooms: 'Mushrooms 🍄', leafy: 'Leafy Greens 🥬', seasonal: '⭐ Seasonal' };
const CAT_COLORS = { vegetables: '#22C55E', fruits: '#F97316', dry_fruits: '#A16207', mushrooms: '#8B5CF6', leafy: '#14B8A6' };

export default function CustomerProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [cat, setCat] = useState('all');
  const [cart, setCart] = useState({});
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [settings, setSettings] = useState({});
  const [notes, setNotes] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    Promise.allSettled([
      api.get('/products'),
      api.get('/settings'),
    ]).then(([p, s]) => {
      if (p.status === 'fulfilled') {
        setProducts(p.value.data);
        const initQty = {};
        p.value.data.forEach(prod => { initQty[prod.id] = prod.min_qty_kg || 5; });
        setQuantities(initQty);
      }
      if (s.status === 'fulfilled') setSettings(s.value.data);
    }).finally(() => setLoading(false));
  }, []);

  const filtered = cat === 'all' ? products :
    cat === 'seasonal' ? products.filter(p => p.is_seasonal) :
    products.filter(p => p.category === cat);

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const p = products.find(x => x.id === parseInt(id));
    return p ? { ...p, qty, subtotal: p.price_per_kg * qty } : null;
  }).filter(Boolean);

  const cartTotal = cartItems.reduce((s, i) => s + i.subtotal, 0);
  const deliveryCharge = parseFloat(settings.delivery_charge || 50);
  const freeAbove = parseFloat(settings.free_delivery_above || 2000);
  const finalDelivery = cartTotal >= freeAbove ? 0 : (cartItems.length > 0 ? deliveryCharge : 0);
  const grandTotal = cartTotal + finalDelivery;

  const updateQty = (id, val) => {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const min = p.min_qty_kg || 5; const max = p.max_qty_kg || 100;
    const clamped = Math.max(min, Math.min(max, Math.round(val / 5) * 5 || min));
    setQuantities(q => ({ ...q, [id]: clamped }));
  };

  const addToCart = (p) => {
    const qty = quantities[p.id] || p.min_qty_kg || 5;
    setCart(c => ({ ...c, [p.id]: qty }));
  };

  const removeFromCart = (id) => {
    const newCart = { ...cart }; delete newCart[id]; setCart(newCart);
  };

  const placeOrder = async () => {
    if (!cartItems.length) return;
    setPlacingOrder(true);
    try {
      const items = cartItems.map(i => ({ product_id: i.id, quantity_kg: i.qty }));
      await api.post('/orders', { items, notes });
      setCart({}); setNotes(''); setOrderSuccess(true); setShowCart(false);
      setTimeout(() => { setOrderSuccess(false); navigate('/customer/orders'); }, 2500);
    } catch (err) { alert(err.response?.data?.error || 'Error placing order'); }
    finally { setPlacingOrder(false); }
  };

  const ProductImg = ({ p }) => p.image_url ? (
    <img src={p.image_url.startsWith('http') ? p.image_url : `http://localhost:5000${p.image_url}`} alt={p.name}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
  ) : null;

  if (orderSuccess) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div style={{ fontSize: 80, marginBottom: 20 }}>✅</div>
      <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 28, color: C.dark, margin: '0 0 10px' }}>Order Placed!</h2>
      <p style={{ color: C.muted, fontSize: 16 }}>We'll confirm and deliver your order soon. Redirecting...</p>
    </div>
  );

  return (
    <div style={{ padding: '28px 3%', maxWidth: 1300, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 24, color: C.dark, margin: 0 }}>Order Fresh Produce</h1>
          <p style={{ color: C.muted, margin: '4px 0 0', fontSize: 13 }}>Minimum order: {settings.min_qty_kg || 5}kg per product</p>
        </div>
        <button onClick={() => setShowCart(true)} style={{
          background: cartItems.length > 0 ? C.green : '#fff', color: cartItems.length > 0 ? '#fff' : C.muted,
          border: `2px solid ${cartItems.length > 0 ? C.green : C.border}`, borderRadius: 12, padding: '10px 20px',
          fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 14,
          display: 'flex', alignItems: 'center', gap: 8, position: 'relative',
        }}>
          🛒 Cart {cartItems.length > 0 && <span style={{ background: C.gold, color: C.dark, borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800 }}>{cartItems.length}</span>}
          {cartItems.length > 0 && <span style={{ fontSize: 13 }}>₹{grandTotal.toLocaleString('en-IN')}</span>}
        </button>
      </div>

      {/* Category tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{
            padding: '8px 16px', borderRadius: 20, border: 'none', cursor: 'pointer', fontSize: 13,
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, transition: 'all 0.2s',
            background: cat === c ? C.green : '#fff', color: cat === c ? '#fff' : C.muted,
            border: `1.5px solid ${cat === c ? C.green : C.border}`,
          }}>{CAT_LABELS[c]}</button>
        ))}
      </div>

      {loading ? <div style={{ textAlign: 'center', padding: 60, color: C.muted }}>Loading products...</div> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
          {filtered.map(p => {
            const inCart = !!cart[p.id];
            const qty = quantities[p.id] || p.min_qty_kg || 5;
            const subtotal = p.price_per_kg * qty;
            return (
              <div key={p.id} style={{ background: '#fff', borderRadius: 18, overflow: 'hidden', border: `${inCart ? '2px solid' + C.green : `1px solid ${C.border}`}`, boxShadow: inCart ? `0 4px 20px rgba(45,106,79,0.15)` : '0 2px 12px rgba(0,0,0,0.04)', transition: 'all 0.2s' }}>
                {/* Image */}
                <div style={{ height: 160, background: `${CAT_COLORS[p.category] || C.green}18`, position: 'relative', overflow: 'hidden' }}>
                  <ProductImg p={p} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 56, color: CAT_COLORS[p.category] || C.green, opacity: 0.3 }}>{p.name[0]}</div>
                  {p.is_seasonal && <div style={{ position: 'absolute', top: 10, left: 10, background: C.gold, color: C.dark, borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>⭐ Seasonal</div>}
                  {inCart && <div style={{ position: 'absolute', top: 10, right: 10, background: C.green, color: '#fff', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>✓ In Cart</div>}
                </div>
                <div style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark }}>{p.name}</div>
                    <span style={{ background: `${CAT_COLORS[p.category] || C.green}18`, color: CAT_COLORS[p.category] || C.green, borderRadius: 20, padding: '2px 9px', fontSize: 11, fontWeight: 700, textTransform: 'capitalize', whiteSpace: 'nowrap', marginLeft: 6 }}>{p.category.replace('_',' ')}</span>
                  </div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 20, color: C.green, marginBottom: 14 }}>₹{p.price_per_kg}<span style={{ fontSize: 13, fontWeight: 500, color: C.muted }}>/kg</span></div>

                  {/* Qty controls */}
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 12, color: C.muted, fontWeight: 500, marginBottom: 6 }}>Quantity (min {p.min_qty_kg}kg, step 5kg)</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button onClick={() => updateQty(p.id, qty - 5)} style={{ width: 32, height: 32, background: C.greenPale, color: C.green, border: 'none', borderRadius: 8, fontWeight: 800, fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>−</button>
                      <input type="number" value={qty} step={5} min={p.min_qty_kg || 5} max={p.max_qty_kg || 100}
                        onChange={e => updateQty(p.id, parseInt(e.target.value))}
                        style={{ flex: 1, textAlign: 'center', padding: '6px', border: `1.5px solid ${C.border}`, borderRadius: 8, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: C.dark, outline: 'none' }} />
                      <span style={{ fontSize: 13, color: C.muted, fontWeight: 500, whiteSpace: 'nowrap' }}>kg</span>
                      <button onClick={() => updateQty(p.id, qty + 5)} style={{ width: 32, height: 32, background: C.greenPale, color: C.green, border: 'none', borderRadius: 8, fontWeight: 800, fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>+</button>
                    </div>
                    <div style={{ fontSize: 12, color: C.muted, marginTop: 5, fontWeight: 500 }}>= <span style={{ color: C.dark, fontWeight: 700 }}>₹{subtotal.toLocaleString('en-IN')}</span></div>
                  </div>

                  <button onClick={() => inCart ? removeFromCart(p.id) : addToCart(p)} style={{
                    width: '100%', padding: '10px', border: 'none', borderRadius: 10, cursor: 'pointer',
                    fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, transition: 'all 0.2s',
                    background: inCart ? '#FEE2E2' : C.green, color: inCart ? '#991B1B' : '#fff',
                  }}>{inCart ? '✕ Remove from Cart' : '+ Add to Cart'}</button>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: C.muted }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🥬</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, color: C.dark }}>No products in this category</div>
            </div>
          )}
        </div>
      )}

      {/* Cart sidebar */}
      {showCart && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 300, display: 'flex', justifyContent: 'flex-end' }} onClick={() => setShowCart(false)}>
          <div style={{ width: '100%', maxWidth: 420, background: '#fff', height: '100%', overflowY: 'auto', padding: '28px 24px', boxShadow: '-8px 0 40px rgba(0,0,0,0.15)' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 22, color: C.dark, margin: 0 }}>Your Cart 🛒</h2>
              <button onClick={() => setShowCart(false)} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: C.muted }}>×</button>
            </div>

            {cartItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: C.muted }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
                <div style={{ fontWeight: 600 }}>Your cart is empty</div>
              </div>
            ) : (
              <>
                {cartItems.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '14px 0', borderBottom: `1px solid ${C.border}` }}>
                    <div style={{ width: 44, height: 44, background: C.greenPale, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 20, color: C.green, flexShrink: 0 }}>{item.name[0]}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: C.dark }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: C.muted }}>{item.qty}kg × ₹{item.price_per_kg}</div>
                    </div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, color: C.dark }}>₹{item.subtotal.toLocaleString('en-IN')}</div>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: '#FEE2E2', color: '#991B1B', border: 'none', borderRadius: 6, width: 24, height: 24, cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
                  </div>
                ))}

                <div style={{ marginTop: 20, padding: '16px', background: C.greenPale, borderRadius: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: C.muted, marginBottom: 8 }}><span>Subtotal</span><span>₹{cartTotal.toLocaleString('en-IN')}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: C.muted, marginBottom: 8 }}>
                    <span>Delivery</span>
                    <span style={{ color: finalDelivery === 0 ? '#10B981' : C.muted }}>{finalDelivery === 0 ? '🎉 FREE' : `₹${finalDelivery}`}</span>
                  </div>
                  {finalDelivery > 0 && <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>Add ₹{(freeAbove - cartTotal).toFixed(0)} more for free delivery</div>}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: C.dark, paddingTop: 10, borderTop: `1px solid ${C.border}` }}><span>Total</span><span>₹{grandTotal.toLocaleString('en-IN')}</span></div>
                </div>

                <div style={{ marginTop: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 6 }}>Order Notes (optional)</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. Deliver before 8am, call on arrival..."
                    rows={2} style={{ width: '100%', padding: '10px 12px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 13, fontFamily: "'Inter', sans-serif", outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
                </div>

                <button onClick={placeOrder} disabled={placingOrder} style={{
                  width: '100%', marginTop: 16, padding: '14px', background: placingOrder ? C.muted : C.green, color: '#fff',
                  border: 'none', borderRadius: 12, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800,
                  fontSize: 16, cursor: placingOrder ? 'not-allowed' : 'pointer',
                }}>{placingOrder ? 'Placing Order...' : `✓ Place Order — ₹${grandTotal.toLocaleString('en-IN')}`}</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
