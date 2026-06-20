import { useState } from 'react';
import { Link, Copy, CheckCheck } from 'lucide-react';

const SURVEYS = [
  { id: 'SRV0101', title: 'Urban Consumer Habits' },
  { id: 'SRV0102', title: 'Healthcare Perception Study' },
  { id: 'SRV0104', title: 'FMCG Loyalty Survey' },
];

export default function ReferralLinkPanel({ panel }) {
  const [selectedPanelist, setSelectedPanelist] = useState('');
  const [selectedSurvey, setSelectedSurvey] = useState('');
  const [copied, setCopied] = useState(false);

  const activePanelists = Array.isArray(panel) ? panel.filter((p) => p.status === 'Active') : [];
  const selectedMember = activePanelists.find((p) => p.id === selectedPanelist);

  const link =
    selectedPanelist && selectedSurvey
      ? `https://concaveinsights.com/join?ref=${selectedPanelist}&survey=${selectedSurvey}`
      : '';

  function handleCopy() {
    if (!link) return;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const selectStyle = {
    width: '100%',
    height: 36,
    padding: '0 10px',
    border: '1px solid #d1d5db',
    borderRadius: 7,
    fontSize: 13,
    background: '#fff',
    color: '#374151',
    outline: 'none',
  };

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e5e7eb',
      borderRadius: 10,
      padding: '18px 20px',
      marginBottom: 16,
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <Link size={15} color="#6366f1" />
        <span style={{ fontSize: 13, fontWeight: 600, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Referral Link Generator
        </span>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div style={{ flex: '1 1 180px', minWidth: 160 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 4 }}>Panelist</label>
          <select value={selectedPanelist} onChange={(e) => setSelectedPanelist(e.target.value)} style={selectStyle}>
            <option value="">Select panelist…</option>
            {activePanelists.map((p) => (
              <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
            ))}
          </select>
        </div>

        <div style={{ flex: '1 1 180px', minWidth: 160 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 4 }}>Survey</label>
          <select value={selectedSurvey} onChange={(e) => setSelectedSurvey(e.target.value)} style={selectStyle}>
            <option value="">Select survey…</option>
            {SURVEYS.map((s) => (
              <option key={s.id} value={s.id}>{s.id} — {s.title}</option>
            ))}
          </select>
        </div>

        {link && (
          <div style={{ flex: '2 1 300px', display: 'flex', gap: 8 }}>
            <div style={{
              flex: 1,
              background: '#f5f3ff',
              border: '1px solid #ddd6fe',
              borderRadius: 7,
              padding: '0 12px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 11,
              color: '#6d28d9',
              fontFamily: 'monospace',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              height: 36,
            }}>
              {link}
            </div>
            <button onClick={handleCopy} style={{
              height: 36,
              padding: '0 14px',
              background: copied ? '#dcfce7' : '#6366f1',
              border: 'none',
              borderRadius: 7,
              cursor: 'pointer',
              color: copied ? '#15803d' : '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}>
              {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        )}
      </div>

      {link && selectedMember && (
        <div style={{ marginTop: 10, fontSize: 11, color: '#9ca3af' }}>
          Share this link via WhatsApp. Referrals are auto-attributed to{' '}
          <strong style={{ color: '#6366f1' }}>{selectedMember.name}</strong> ({selectedMember.id}).
        </div>
      )}
    </div>
  );
}
