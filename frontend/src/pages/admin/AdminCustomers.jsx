import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };
const emptyForm = { name: '', email: '', phone: '', business_name: '', address: '', city: '' };

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [createdPassword, setCreatedPassword] = useState('');

  const load = async () => {
    try { const res = await api.get('/customers'); setCustomers(res.data); }
    catch (e) {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setCreatedPassword(''); setShowModal(true); };
  const openEdit = (c) => { setForm({ name: c.name, email: c.email, phone: c.phone || '', business_name: c.business_name || '', address: c.address || '', city: c.city || '' }); setEditId(c.id); setCreatedPassword(''); setShowModal(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editId) {
        await api.put(`/customers/${editId}`, form);
        setShowModal(false); load();
      } else {
        const res = await api.post('/customers', form);
        setCreatedPassword(res.data.default_password);
        load();
      }
    } catch (err) { alert(err.response?.data?.error || 'Error'); }
    finally { setSaving(false); }
  };

  const handleToggle = async (id) => {
    try { await api.patch(`/customers/${id}/toggle`); load(); } catch (e) {}
  };

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: C.dark, margin: 0 }}>Customers</h1>
          <p style={{ color: C.muted, margin: '4px 0 0', fontSize: 14 }}>{customers.length} registered partners</p>
        </div>
        <button onClick={openAdd} style={{ background: C.green, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 20px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>+ Add Customer</button>
      </div>

      {loading ? <div style={{ textAlign:'center',padding:40,color:C.muted }}>Loading...</div> : (
        <div style={{ background:'#fff', borderRadius:16, border:`1px solid ${C.border}`, overflow:'hidden' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:C.greenPale }}>
                {['Business','Contact','City','Orders','Status','Actions'].map(h => (
                  <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:11, fontWeight:700, color:C.muted, textTransform:'uppercase', letterSpacing:'0.5px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.id} style={{ borderBottom:`1px solid ${C.border}` }}>
                  <td style={{ padding:'14px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:38, height:38, background:`linear-gradient(135deg, ${C.green}, ${C.greenLight})`, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:16 }}>{c.name[0]}</div>
                      <div>
                        <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:700, fontSize:14, color:C.dark }}>{c.name}</div>
                        <div style={{ fontSize:12, color:C.muted }}>{c.business_name}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:'14px 16px', fontSize:13 }}>
                    <div style={{ color:C.dark }}>{c.email}</div>
                    <div style={{ color:C.muted }}>{c.phone}</div>
                  </td>
                  <td style={{ padding:'14px 16px', fontSize:13, color:C.muted }}>{c.city || '—'}</td>
                  <td style={{ padding:'14px 16px', fontSize:14, fontWeight:700, color:C.dark, textAlign:'center' }}>{c.order_count}</td>
                  <td style={{ padding:'14px 16px' }}>
                    <button onClick={() => handleToggle(c.id)} style={{ background: c.is_active ? '#D1FAE5' : '#FEE2E2', color: c.is_active ? '#065F46' : '#991B1B', border:'none', borderRadius:20, padding:'4px 12px', fontSize:12, fontWeight:700, cursor:'pointer' }}>{c.is_active ? 'Active' : 'Inactive'}</button>
                  </td>
                  <td style={{ padding:'14px 16px' }}>
                    <button onClick={() => openEdit(c)} style={{ background:C.greenPale, color:C.green, border:'none', borderRadius:8, padding:'6px 12px', cursor:'pointer', fontSize:13, fontWeight:600 }}>Edit</button>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && <tr><td colSpan={6} style={{ padding:'32px', textAlign:'center', color:C.muted }}>No customers yet</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:'20px' }}>
          <div style={{ background:'#fff', borderRadius:20, padding:'32px', width:'100%', maxWidth:480, maxHeight:'90vh', overflowY:'auto' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
              <h2 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:800, fontSize:22, color:C.dark, margin:0 }}>{editId ? 'Edit Customer' : 'Add Customer'}</h2>
              <button onClick={() => setShowModal(false)} style={{ background:'none', border:'none', cursor:'pointer', fontSize:22, color:C.muted }}>×</button>
            </div>

            {createdPassword && (
              <div style={{ background:'#D1FAE5', border:'1px solid #6EE7B7', borderRadius:10, padding:'12px 16px', marginBottom:20 }}>
                <div style={{ fontWeight:700, color:'#065F46', marginBottom:4 }}>✅ Customer Created!</div>
                <div style={{ fontSize:13, color:'#065F46' }}>Default password: <strong>{createdPassword}</strong> (last 4 digits of phone)</div>
              </div>
            )}

            {[
              { label:'Full Name', key:'name', placeholder:'Ramesh Kumar' },
              { label:'Email', key:'email', placeholder:'ramesh@store.com', type:'email' },
              { label:'Phone', key:'phone', placeholder:'9876543210' },
              { label:'Business Name', key:'business_name', placeholder:'Ramesh Kirana Store' },
              { label:'Address', key:'address', placeholder:'12, MG Road' },
              { label:'City', key:'city', placeholder:'Bangalore' },
            ].map(f => (
              <div key={f.key} style={{ marginBottom:14 }}>
                <label style={{ display:'block', fontSize:13, fontWeight:600, color:C.dark, marginBottom:5 }}>{f.label}</label>
                <input type={f.type || 'text'} value={form[f.key]} onChange={e => setForm({...form, [f.key]:e.target.value})} placeholder={f.placeholder}
                  style={{ width:'100%', padding:'10px 12px', border:`1.5px solid ${C.border}`, borderRadius:10, fontSize:14, fontFamily:"'Inter',sans-serif", outline:'none', boxSizing:'border-box' }} />
              </div>
            ))}
            {!editId && <div style={{ fontSize:12, color:C.muted, marginBottom:16, background:C.greenPale, padding:'8px 12px', borderRadius:8 }}>💡 Default password will be the last 4 digits of the phone number.</div>}
            <div style={{ display:'flex', gap:12 }}>
              <button onClick={() => setShowModal(false)} style={{ flex:1, padding:'12px', background:C.greenPale, color:C.green, border:'none', borderRadius:10, fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:700, cursor:'pointer', fontSize:15 }}>Cancel</button>
              <button onClick={handleSave} disabled={saving} style={{ flex:1, padding:'12px', background:C.green, color:'#fff', border:'none', borderRadius:10, fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:700, cursor:'pointer', fontSize:15 }}>{saving ? 'Saving...' : (editId ? 'Update' : 'Create Customer')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
