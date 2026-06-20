import { useState } from 'react';
import { X } from 'lucide-react';
import { CITIES, CATEGORIES } from '../data/mockData';

const EMPTY = { name: '', phone: '', city: '', category: '', notes: '' };

export default function AddRespondentModal({ onClose, onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.city) e.city = 'Select a city';
    if (!form.category) e.category = 'Select a category';
    return e;
  }

  function handleSubmit() {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    onAdd(form);
    setDone(true);
    setTimeout(onClose, 1000);
  }

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#fff', borderRadius: 14, width: '90%', maxWidth: 460, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        {done ? (
          <div style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 40 }}>✅</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginTop: 12 }}>Respondent Added!</div>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 22px 14px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>Add New Respondent</div>
              <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}>
                <X size={17} color="#9ca3af" />
              </button>
            </div>

            <div style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 13 }}>
              <Field label="Full Name *" error={errors.name}>
                <input value={form.name} onChange={set('name')} placeholder="e.g. Priya Sharma" style={inp(errors.name)} />
              </Field>
              <Field label="Phone *" error={errors.phone}>
                <input value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" style={inp(errors.phone)} />
              </Field>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <Field label="City *" error={errors.city}>
                  <select value={form.city} onChange={set('city')} style={inp(errors.city)}>
                    <option value="">Select…</option>
                    {CITIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Category *" error={errors.category}>
                  <select value={form.category} onChange={set('category')} style={inp(errors.category)}>
                    <option value="">Select…</option>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Notes (optional)">
                <textarea value={form.notes} onChange={set('notes')} rows={2} placeholder="Background, profession, interests…" style={{ ...inp(), resize: 'vertical', fontFamily: 'inherit', height: 'auto', paddingTop: 8 }} />
              </Field>

              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <button onClick={onClose} style={{ flex: 1, height: 38, background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, cursor: 'pointer', color: '#374151', fontWeight: 600 }}>Cancel</button>
                <button onClick={handleSubmit} style={{ flex: 1, height: 38, background: '#6366f1', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer', color: '#fff' }}>Add Respondent</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label style={{ fontSize: 11, fontWeight: 700, color: '#374151', display: 'block', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</label>
      {children}
      {error && <div style={{ fontSize: 11, color: '#dc2626', marginTop: 3 }}>{error}</div>}
    </div>
  );
}

function inp(hasErr) {
  return {
    width: '100%',
    height: 36,
    padding: '0 10px',
    border: `1px solid ${hasErr ? '#fca5a5' : '#d1d5db'}`,
    borderRadius: 7,
    fontSize: 13,
    color: '#111827',
    outline: 'none',
    background: hasErr ? '#fef2f2' : '#fff',
    boxSizing: 'border-box',
  };
}
