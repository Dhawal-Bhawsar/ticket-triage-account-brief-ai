import { useState } from 'react';
import { X, Link2, Clock, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';

const STATUS_PILL = {
  Active:   { background: '#dcfce7', color: '#15803d' },
  Inactive: { background: '#f3f4f6', color: '#6b7280' },
  Cooloff:  { background: '#fef3c7', color: '#92400e' },
};

const STAGE_STYLE = {
  Lead:       { background: '#ede9fe', color: '#6d28d9', Icon: Link2 },
  Fit:        { background: '#dbeafe', color: '#1d4ed8', Icon: Clock },
  Completion: { background: '#dcfce7', color: '#15803d', Icon: CheckCircle2 },
};

export default function RespondentDrawer({ respondent, onClose, onUpdateNotes }) {
  const [notes, setNotes] = useState(respondent.notes || '');
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  async function handleAISuggest() {
    if (!notes.trim()) return;
    setAiLoading(true);
    setAiResult(null);
    setAiError('');
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: `You are a market research categorization assistant.
Given notes about a survey participant, suggest the best industry category from:
Healthcare, Finance, Retail, Technology, Education, FMCG, Automobile, Real Estate.

Respond ONLY with valid JSON, no markdown:
{"category":"CategoryName","confidence":"High|Medium|Low","reason":"One sentence"}`,
          messages: [{ role: 'user', content: `Participant notes: "${notes}"` }],
        }),
      });
      const data = await res.json();
      const text = data.content?.find((b) => b.type === 'text')?.text || '';
      setAiResult(JSON.parse(text.trim()));
    } catch {
      setAiError('AI suggestion failed. Verify your network or API key.');
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <div style={{
      position: 'fixed', top: 0, right: 0, bottom: 0, width: 440,
      background: '#fff', boxShadow: '-4px 0 30px rgba(0,0,0,0.12)',
      zIndex: 1000, display: 'flex', flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{ padding: '18px 22px 14px', borderBottom: '1px solid #e5e7eb', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 10, color: '#9ca3af', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 3 }}>Respondent Profile</div>
            <div style={{ fontSize: 19, fontWeight: 700, color: '#111827' }}>{respondent.name}</div>
            <div style={{ fontSize: 12, color: '#6366f1', fontFamily: 'monospace', fontWeight: 700, marginTop: 1 }}>{respondent.id}</div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, marginTop: 2 }}>
            <X size={18} color="#9ca3af" />
          </button>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
          <Pill style={STATUS_PILL[respondent.status]}>{respondent.status}</Pill>
          <Pill style={{ background: '#f3f4f6', color: '#374151' }}>{respondent.category}</Pill>
          <Pill style={{ background: '#f0f9ff', color: '#0369a1' }}>{respondent.city}</Pill>
        </div>
      </div>

      {/* Scrollable body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 22px' }}>
        {/* Info grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
          {[
            ['Phone', respondent.phone],
            ['Joined', respondent.joinDate],
            ['Last Active', respondent.lastActive],
            ['Cooloff Until', respondent.cooloffUntil || '—'],
            ['Total Referrals', respondent.totalReferrals],
            ['Earnings', respondent.totalEarnings > 0 ? `₹${respondent.totalEarnings}` : '—'],
          ].map(([label, val]) => (
            <div key={label} style={{ background: '#f9fafb', borderRadius: 8, padding: '9px 11px' }}>
              <div style={{ fontSize: 10, color: '#9ca3af', fontWeight: 700, marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
              <div style={{ fontSize: 13, color: '#111827', fontWeight: 600 }}>{val}</div>
            </div>
          ))}
        </div>

        {/* Referral summary */}
        <div style={{ background: '#f5f3ff', borderRadius: 10, padding: '12px 14px', marginBottom: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#7c3aed', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Referral Summary</div>
          <div style={{ display: 'flex', gap: 20 }}>
            {[
              ['Sent', respondent.totalReferrals],
              ['Successful', respondent.successfulReferrals],
              ['Pending', respondent.totalReferrals - respondent.successfulReferrals],
            ].map(([lbl, val]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#6d28d9' }}>{val}</div>
                <div style={{ fontSize: 10, color: '#7c3aed', fontWeight: 600 }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Referral history */}
        {respondent.referrals.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Referral History</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {respondent.referrals.map((ref) => {
                const s = STAGE_STYLE[ref.stage] || STAGE_STYLE.Lead;
                return (
                  <div key={ref.id} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '9px 11px', display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                    <div style={{ width: 26, height: 26, borderRadius: 6, background: s.background, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <s.Icon size={13} color={s.color} />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{ref.referredName}</div>
                      <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 1 }}>Survey {ref.surveyId} · {ref.date}</div>
                      <div style={{ marginTop: 5, display: 'flex', gap: 5 }}>
                        <span style={{ ...s, fontSize: 10, padding: '1px 7px', borderRadius: 20, fontWeight: 700 }}>{ref.stage}</span>
                        {ref.bonusAmount > 0 && (
                          <span style={{ background: '#dcfce7', color: '#15803d', fontSize: 10, padding: '1px 7px', borderRadius: 20, fontWeight: 700 }}>₹{ref.bonusAmount}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* AI categorization */}
        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <Sparkles size={13} color="#6366f1" />
            <span style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em' }}>AI Category Suggestion</span>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes about this participant — profession, interests, demographics…"
            rows={3}
            style={{ width: '100%', padding: '9px 11px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 13, resize: 'vertical', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', color: '#374151' }}
          />
          <div style={{ display: 'flex', gap: 7, marginTop: 7 }}>
            <button
              onClick={() => onUpdateNotes(respondent.id, notes)}
              style={{ flex: 1, height: 34, background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: 'pointer', color: '#374151' }}
            >
              Save Notes
            </button>
            <button
              onClick={handleAISuggest}
              disabled={!notes.trim() || aiLoading}
              style={{
                flex: 1, height: 34, border: 'none', borderRadius: 7, fontSize: 12, fontWeight: 700,
                cursor: notes.trim() && !aiLoading ? 'pointer' : 'not-allowed',
                background: notes.trim() && !aiLoading ? '#6366f1' : '#e0e7ff',
                color: notes.trim() && !aiLoading ? '#fff' : '#a5b4fc',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
              }}
            >
              {aiLoading
                ? <><Loader2 size={12} style={{ animation: 'spin 1s linear infinite' }} /> Analysing…</>
                : <><Sparkles size={12} /> Suggest Category</>}
            </button>
          </div>

          {aiError && (
            <div style={{ marginTop: 8, padding: '8px 11px', background: '#fef2f2', borderRadius: 7, fontSize: 12, color: '#dc2626', display: 'flex', gap: 6, alignItems: 'center' }}>
              <AlertCircle size={13} /> {aiError}
            </div>
          )}

          {aiResult && (
            <div style={{ marginTop: 8, padding: '11px 13px', background: '#f5f3ff', border: '1px solid #ddd6fe', borderRadius: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                <div style={{ fontSize: 17, fontWeight: 800, color: '#6d28d9' }}>{aiResult.category}</div>
                <span style={{
                  fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20,
                  background: aiResult.confidence === 'High' ? '#dcfce7' : aiResult.confidence === 'Medium' ? '#fef3c7' : '#fee2e2',
                  color: aiResult.confidence === 'High' ? '#15803d' : aiResult.confidence === 'Medium' ? '#92400e' : '#dc2626',
                }}>
                  {aiResult.confidence} Confidence
                </span>
              </div>
              <div style={{ fontSize: 12, color: '#7c3aed' }}>{aiResult.reason}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Pill({ children, style }) {
  return (
    <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, ...style }}>
      {children}
    </span>
  );
}
