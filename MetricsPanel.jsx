import { Users, UserCheck, UserX, Clock, Link2, CheckCircle2, IndianRupee } from 'lucide-react';

export default function MetricsPanel({ metrics }) {
  const cards = [
    { label: 'Total Panel', value: metrics.total, icon: Users, color: '#6366f1', bg: '#eef2ff' },
    { label: 'Active', value: metrics.active, icon: UserCheck, color: '#10b981', bg: '#ecfdf5' },
    { label: 'On Cooloff', value: metrics.cooloff, icon: Clock, color: '#f59e0b', bg: '#fffbeb' },
    { label: 'Inactive', value: metrics.inactive, icon: UserX, color: '#6b7280', bg: '#f3f4f6' },
    { label: 'Total Referrals', value: metrics.totalReferrals, icon: Link2, color: '#8b5cf6', bg: '#f5f3ff' },
    { label: 'Completed', value: metrics.successfulReferrals, icon: CheckCircle2, color: '#059669', bg: '#ecfdf5' },
    { label: 'Total Payout', value: `₹${metrics.totalPayout.toLocaleString('en-IN')}`, icon: IndianRupee, color: '#0ea5e9', bg: '#f0f9ff' },
  ];

  return (
    <div style={{ marginBottom: 20 }}>
      <h2 style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
        System Overview
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
        {cards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} style={{
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 10,
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
          }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={16} color={color} />
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#111827', lineHeight: 1.1 }}>{value}</div>
              <div style={{ fontSize: 10, color: '#9ca3af', marginTop: 2, fontWeight: 600 }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
        <MiniBreakdown title="By City" data={metrics.byCity} total={metrics.total} />
        <MiniBreakdown title="By Category" data={metrics.byCategory} total={metrics.total} />
      </div>
    </div>
  );
}

const BAR_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#8b5cf6', '#0ea5e9', '#ef4444', '#ec4899', '#14b8a6'];

function MiniBreakdown({ title, data, total }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 10, padding: '12px 14px', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {data.slice(0, 5).map(([name, count], i) => (
          <div key={name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
              <span style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>{name}</span>
              <span style={{ fontSize: 12, color: '#6b7280' }}>{count}</span>
            </div>
            <div style={{ height: 4, background: '#f3f4f6', borderRadius: 2 }}>
              <div style={{ height: '100%', width: `${(count / total) * 100}%`, background: BAR_COLORS[i % BAR_COLORS.length], borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
