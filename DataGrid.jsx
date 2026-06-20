import { useState } from 'react';
import { ChevronUp, ChevronDown, ChevronRight } from 'lucide-react';

const STATUS_PILL = {
  Active:   { background: '#dcfce7', color: '#15803d' },
  Inactive: { background: '#f3f4f6', color: '#6b7280' },
  Cooloff:  { background: '#fef3c7', color: '#92400e' },
};

const COLS = [
  { key: 'id',               label: 'Panel ID',   w: 110 },
  { key: 'name',             label: 'Name',        w: 160 },
  { key: 'phone',            label: 'Phone',       w: 140 },
  { key: 'city',             label: 'City',        w: 110 },
  { key: 'category',         label: 'Category',    w: 120 },
  { key: 'status',           label: 'Status',      w: 90  },
  { key: 'joinDate',         label: 'Joined',      w: 100 },
  { key: 'totalReferrals',   label: 'Referrals',   w: 85  },
  { key: 'totalEarnings',    label: 'Earnings',    w: 90  },
];

const PAGE_SIZE = 15;

export default function DataGrid({ data, onRowClick }) {
  const [sortKey, setSortKey] = useState('joinDate');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(0);

  function toggleSort(key) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
    setPage(0);
  }

  const sorted = [...data].sort((a, b) => {
    const av = a[sortKey] ?? '';
    const bv = b[sortKey] ?? '';
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const paged = sorted.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  return (
    <div>
      <div style={{ overflowX: 'auto', border: '1px solid #e5e7eb', borderRadius: 10, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              {COLS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => toggleSort(col.key)}
                  style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600, color: '#374151', fontSize: 11, cursor: 'pointer', whiteSpace: 'nowrap', userSelect: 'none', width: col.w, letterSpacing: '0.04em', textTransform: 'uppercase' }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {col.label}
                    {sortKey === col.key
                      ? sortDir === 'asc' ? <ChevronUp size={12} color="#6366f1" /> : <ChevronDown size={12} color="#6366f1" />
                      : <ChevronDown size={12} color="#d1d5db" />}
                  </span>
                </th>
              ))}
              <th style={{ width: 36 }} />
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 ? (
              <tr>
                <td colSpan={COLS.length + 1} style={{ padding: 48, textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>
                  No respondents match your current filters.
                </td>
              </tr>
            ) : paged.map((row, i) => (
              <tr
                key={row.id}
                onClick={() => onRowClick(row)}
                style={{ borderBottom: '1px solid #f3f4f6', cursor: 'pointer', background: i % 2 === 0 ? '#fff' : '#fafafa' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#eef2ff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = i % 2 === 0 ? '#fff' : '#fafafa'; }}
              >
                <td style={{ padding: '9px 14px', fontFamily: 'monospace', color: '#6366f1', fontWeight: 700, fontSize: 12 }}>{row.id}</td>
                <td style={{ padding: '9px 14px', fontWeight: 600, color: '#111827' }}>{row.name}</td>
                <td style={{ padding: '9px 14px', color: '#6b7280', fontSize: 12 }}>{row.phone}</td>
                <td style={{ padding: '9px 14px', color: '#374151' }}>{row.city}</td>
                <td style={{ padding: '9px 14px', color: '#374151' }}>{row.category}</td>
                <td style={{ padding: '9px 14px' }}>
                  <span style={{ ...STATUS_PILL[row.status], padding: '2px 9px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
                    {row.status}
                  </span>
                </td>
                <td style={{ padding: '9px 14px', color: '#6b7280', fontSize: 12 }}>{row.joinDate}</td>
                <td style={{ padding: '9px 14px', textAlign: 'center', fontWeight: 600, color: row.totalReferrals > 0 ? '#6366f1' : '#d1d5db' }}>
                  {row.totalReferrals}
                </td>
                <td style={{ padding: '9px 14px', fontWeight: 600, color: row.totalEarnings > 0 ? '#059669' : '#d1d5db' }}>
                  {row.totalEarnings > 0 ? `₹${row.totalEarnings}` : '—'}
                </td>
                <td style={{ padding: '9px 10px' }}>
                  <ChevronRight size={14} color="#d1d5db" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, fontSize: 12, color: '#6b7280' }}>
        <span>
          {data.length > 0
            ? `Showing ${safePage * PAGE_SIZE + 1}–${Math.min((safePage + 1) * PAGE_SIZE, data.length)} of ${data.length}`
            : '0 results'}
        </span>
        <div style={{ display: 'flex', gap: 5 }}>
          {['«','‹'].map((sym, idx) => (
            <PagBtn key={sym} onClick={() => setPage(idx === 0 ? 0 : safePage - 1)} disabled={safePage === 0}>{sym}</PagBtn>
          ))}
          <span style={{ padding: '3px 10px', background: '#6366f1', color: '#fff', borderRadius: 6, fontWeight: 700, fontSize: 12 }}>{safePage + 1}</span>
          {['›','»'].map((sym, idx) => (
            <PagBtn key={sym} onClick={() => setPage(idx === 0 ? safePage + 1 : totalPages - 1)} disabled={safePage >= totalPages - 1}>{sym}</PagBtn>
          ))}
        </div>
      </div>
    </div>
  );
}

function PagBtn({ children, onClick, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding: '3px 9px',
      background: disabled ? '#f9fafb' : '#fff',
      border: '1px solid #e5e7eb',
      borderRadius: 6,
      cursor: disabled ? 'not-allowed' : 'pointer',
      color: disabled ? '#d1d5db' : '#374151',
      fontSize: 13,
    }}>
      {children}
    </button>
  );
}
