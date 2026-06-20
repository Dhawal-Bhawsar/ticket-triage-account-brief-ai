import { Search, X, Download, FileSpreadsheet, PlusCircle } from 'lucide-react';
import { CITIES, CATEGORIES } from '../data/mockData';
import { exportCSV, exportExcel } from '../utils/exportUtils';

export default function FilterBar({
  search, setSearch,
  cityFilter, setCityFilter,
  categoryFilter, setCategoryFilter,
  statusFilter, setStatusFilter,
  filtered, onAddNew,
}) {
  const selStyle = {
    height: 36,
    padding: '0 10px',
    border: '1px solid #d1d5db',
    borderRadius: 7,
    fontSize: 13,
    color: '#374151',
    background: '#fff',
    cursor: 'pointer',
    outline: 'none',
  };

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 12 }}>
      {/* Search */}
      <div style={{ position: 'relative', flex: '1 1 200px' }}>
        <Search size={14} color="#9ca3af" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
        <input
          type="text"
          placeholder="Search name, ID, city, phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            height: 36,
            paddingLeft: 30,
            paddingRight: search ? 30 : 10,
            border: '1px solid #d1d5db',
            borderRadius: 7,
            fontSize: 13,
            color: '#111827',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        {search && (
          <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex' }}>
            <X size={13} color="#9ca3af" />
          </button>
        )}
      </div>

      <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} style={selStyle}>
        <option value="All">All Cities</option>
        {CITIES.map((c) => <option key={c}>{c}</option>)}
      </select>

      <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} style={selStyle}>
        <option value="All">All Categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>

      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={selStyle}>
        <option value="All">All Statuses</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
        <option value="Cooloff">Cooloff</option>
      </select>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
        <button onClick={() => exportCSV(filtered)} style={btnSt('#f9fafb', '#374151')}>
          <Download size={13} />&nbsp;CSV
        </button>
        <button onClick={() => exportExcel(filtered)} style={btnSt('#f0fdf4', '#15803d')}>
          <FileSpreadsheet size={13} />&nbsp;Excel
        </button>
        <button onClick={onAddNew} style={btnSt('#6366f1', '#fff', true)}>
          <PlusCircle size={13} />&nbsp;Add Respondent
        </button>
      </div>
    </div>
  );
}

function btnSt(bg, color, filled = false) {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    height: 36,
    padding: '0 12px',
    background: bg,
    color,
    border: filled ? 'none' : '1px solid #e5e7eb',
    borderRadius: 7,
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    gap: 4,
  };
}
