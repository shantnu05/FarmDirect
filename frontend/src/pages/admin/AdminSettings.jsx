import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const C = { green: '#2D6A4F', greenLight: '#52B788', greenPale: '#F0FAF4', gold: '#F4A228', dark: '#1A1A2E', muted: '#6B7280', border: '#E8F0EB' };

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    business_name: '', tagline: '', phone: '', email: '', address: '',
    delivery_charge: '', free_delivery_above: '', min_order_value: ''
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/settings').then(res => setSettings(s => ({ ...s, ...res.data }))).catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.post('/settings', settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) { alert('Error saving'); }
    finally { setSaving(false); }
  };

  const Field = ({ label, k, placeholder, type = 'text', prefix }) => (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 6 }}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', border: `1.5px solid ${C.border}`, borderRadius: 10, overflow: 'hidden', background: '#fff' }}>
        {prefix && <span style={{ padding: '10px 12px', background: C.greenPale, color: C.green, fontWeight: 700, fontSize: 14, borderRight: `1px solid ${C.border}` }}>{prefix}</span>}
        <input type={type} value={settings[k] || ''} onChange={e => setSettings({ ...settings, [k]: e.target.value })}
          placeholder={placeholder}
          style={{ flex: 1, padding: '10px 12px', border: 'none', fontSize: 14, fontFamily: "'Inter', sans-serif", outline: 'none' }} />
      </div>
    </div>
  );

  return (
    <div style={{ padding: '32px', maxWidth: 700 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: C.dark, margin: 0 }}>Settings</h1>
        <p style={{ color: C.muted, margin: '4px 0 0', fontSize: 14 }}>Configure your business details and delivery settings</p>
      </div>

      {saved && (
        <div style={{ background: '#D1FAE5', border: '1px solid #6EE7B7', borderRadius: 10, padding: '12px 16px', marginBottom: 20, color: '#065F46', fontWeight: 600 }}>✅ Settings saved successfully!</div>
      )}

      <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`, padding: '28px', marginBottom: 20 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 20, paddingBottom: 12, borderBottom: `1px solid ${C.border}` }}>🏢 Business Information</div>
        <Field label="Business Name" k="business_name" placeholder="FarmDirect" />
        <Field label="Tagline" k="tagline" placeholder="From the Farm. To Your Door." />
        <Field label="Phone Number" k="phone" placeholder="+91 98765 43210" />
        <Field label="Email Address" k="email" placeholder="hello@farmdirect.in" />
        <Field label="Address / City" k="address" placeholder="Bengaluru, Karnataka" />
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: `1px solid ${C.border}`, padding: '28px', marginBottom: 24 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: C.dark, marginBottom: 20, paddingBottom: 12, borderBottom: `1px solid ${C.border}` }}>🚚 Delivery & Order Settings</div>
        <Field label="Flat Delivery Charge" k="delivery_charge" prefix="₹" type="number" placeholder="50" />
        <Field label="Free Delivery Above" k="free_delivery_above" prefix="₹" type="number" placeholder="2000" />
        <Field label="Minimum Order Value" k="min_order_value" prefix="₹" type="number" placeholder="500" />
        <div style={{ background: C.greenPale, borderRadius: 10, padding: '12px 16px', fontSize: 13, color: C.muted }}>
          💡 Orders above the "Free Delivery" threshold will not be charged the flat delivery fee.
        </div>
      </div>

      <button onClick={handleSave} disabled={saving} style={{
        background: C.green, color: '#fff', border: 'none', borderRadius: 12, padding: '14px 36px',
        fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, cursor: saving ? 'not-allowed' : 'pointer',
        opacity: saving ? 0.7 : 1
      }}>{saving ? 'Saving...' : '💾 Save Settings'}</button>
    </div>
  );
}
