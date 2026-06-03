import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };
const CATS = ['all', 'vegetables', 'fruits', 'dry_fruits', 'mushrooms', 'leafy'];
const CAT_LABELS = { all: 'All', vegetables: 'Vegetables', fruits: 'Fruits', dry_fruits: 'Dry Fruits', mushrooms: 'Mushrooms', leafy: 'Leafy Greens' };

const emptyForm = { name: '', category: 'vegetables', price_per_kg: '', min_qty_kg: 5, max_qty_kg: 100, description: '', is_seasonal: false, is_available: true, image_url: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [cat, setCat] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  const load = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (e) {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setImageFile(null); setShowModal(true); };
  const openEdit = (p) => {
    setForm({ name: p.name, category: p.category, price_per_kg: p.price_per_kg, min_qty_kg: p.min_qty_kg, max_qty_kg: p.max_qty_kg, description: p.description || '', is_seasonal: !!p.is_seasonal, is_available: !!p.is_available, image_url: p.image_url || '' });
    setEditId(p.id); setImageFile(null); setShowModal(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v ? '1' : v === false ? '0' : v));
      if (imageFile) fd.append('image', imageFile);
      if (editId) await api.put(`/products/${editId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/products', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setShowModal(false); load();
    } catch (err) { alert(err.response?.data?.error || 'Error saving'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try { await api.delete(`/products/${id}`); load(); } catch (e) { alert('Error'); }
  };

  const handleToggle = async (id) => {
    try { await api.patch(`/products/${id}/toggle`); load(); } catch (e) {}
  };

  const ProductImage = ({ p }) => p.image_url ? (
    <img src={p.image_url.startsWith('http') ? p.image_url : `http://localhost:5000${p.image_url}`} alt={p.name}
      style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 8 }} onError={e => { e.target.style.display = 'none'; }} />
  ) : (
    <div style={{ width: 44, height: 44, background: C.greenPale, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: C.green }}>{p.name[0]}</div>
  );

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: C.dark, margin: 0, letterSpacing: '-0.3px' }}>Products</h1>
          <p style={{ color: C.muted, margin: '4px 0 0', fontSize: 14 }}>{products.length} products in catalogue</p>
        </div>
        <button onClick={openAdd} style={{ background: C.green, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 20px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>+ Add Product</button>
      </div>

      {/* Category tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{
            padding: '7px 16px', borderRadius: 20, border: 'none', cursor: 'pointer', fontSize: 13, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, transition: 'all 0.2s',
            background: cat === c ? C.green : '#fff', color: cat === c ? '#fff' : C.muted, border: `1.5px solid ${cat === c ? C.green : C.border}`,
          }}>{CAT_LABELS[c]}</button>
        ))}
      </div>

      {loading ? <div style={{ textAlign: 'center', padding: 40, color: C.muted }}>Loading...</div> : (
        <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: C.greenPale }}>
                {['Product', 'Category', 'Price/kg', 'Min/Max', 'Seasonal', 'Available', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} style={{ borderBottom: `1px solid ${C.border}` }}>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <ProductImage p={p} />
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: C.dark }}>{p.name}</div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}><span style={{ background: C.greenPale, color: C.green, borderRadius: 20, padding: '3px 10px', fontSize: 12, fontWeight: 600, textTransform: 'capitalize' }}>{CAT_LABELS[p.category] || p.category}</span></td>
                  <td style={{ padding: '12px 16px', fontWeight: 700, color: C.dark, fontSize: 14 }}>₹{p.price_per_kg}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: C.muted }}>{p.min_qty_kg}kg – {p.max_qty_kg}kg</td>
                  <td style={{ padding: '12px 16px' }}>{p.is_seasonal ? <span style={{ background: '#FEF3C7', color: '#D97706', borderRadius: 20, padding: '3px 10px', fontSize: 12, fontWeight: 600 }}>Seasonal</span> : <span style={{ color: C.muted, fontSize: 12 }}>—</span>}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <button onClick={() => handleToggle(p.id)} style={{ background: p.is_available ? '#D1FAE5' : '#FEE2E2', color: p.is_available ? '#065F46' : '#991B1B', border: 'none', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>{p.is_available ? 'Active' : 'Inactive'}</button>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => openEdit(p)} style={{ background: C.greenPale, color: C.green, border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Edit</button>
                      <button onClick={() => handleDelete(p.id)} style={{ background: '#FEE2E2', color: '#991B1B', border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} style={{ padding: '32px', textAlign: 'center', color: C.muted }}>No products found</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: '#fff', borderRadius: 20, padding: '32px', width: '100%', maxWidth: 520, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 22, color: C.dark, margin: 0 }}>{editId ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: C.muted }}>×</button>
            </div>
            {[
              { label: 'Product Name', key: 'name', type: 'text', placeholder: 'e.g. Tomato' },
              { label: 'Price per kg (₹)', key: 'price_per_kg', type: 'number', placeholder: '40' },
              { label: 'Min Quantity (kg)', key: 'min_qty_kg', type: 'number', placeholder: '5' },
              { label: 'Max Quantity (kg)', key: 'max_qty_kg', type: 'number', placeholder: '100' },
              { label: 'Image URL (Unsplash or other)', key: 'image_url', type: 'text', placeholder: 'https://...' },
              { label: 'Description', key: 'description', type: 'textarea' },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 6 }}>{f.label}</label>
                {f.type === 'textarea' ? (
                  <textarea value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} rows={3}
                    style={{ width: '100%', padding: '10px 12px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 14, fontFamily: "'Inter', sans-serif", outline: 'none', boxSizing: 'border-box', resize: 'vertical' }} />
                ) : (
                  <input type={f.type} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder}
                    style={{ width: '100%', padding: '10px 12px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 14, fontFamily: "'Inter', sans-serif", outline: 'none', boxSizing: 'border-box' }} />
                )}
              </div>
            ))}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 6 }}>Category</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 14, fontFamily: "'Inter', sans-serif", outline: 'none', background: '#fff' }}>
                {CATS.filter(c => c !== 'all').map(c => <option key={c} value={c}>{CAT_LABELS[c]}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 6 }}>Upload Image File</label>
              <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])}
                style={{ width: '100%', padding: '8px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 13 }} />
            </div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14, fontWeight: 600, color: C.dark }}>
                <input type="checkbox" checked={form.is_seasonal} onChange={e => setForm({ ...form, is_seasonal: e.target.checked })} /> Seasonal
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14, fontWeight: 600, color: C.dark }}>
                <input type="checkbox" checked={form.is_available} onChange={e => setForm({ ...form, is_available: e.target.checked })} /> Available
              </label>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: '12px', background: C.greenPale, color: C.green, border: 'none', borderRadius: 10, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 15 }}>Cancel</button>
              <button onClick={handleSave} disabled={saving} style={{ flex: 1, padding: '12px', background: C.green, color: '#fff', border: 'none', borderRadius: 10, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 15 }}>{saving ? 'Saving...' : 'Save Product'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
