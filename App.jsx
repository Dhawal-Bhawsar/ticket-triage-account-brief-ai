import { useState } from 'react';
import { usePanel } from './hooks/usePanel';
import MetricsPanel from './components/MetricsPanel';
import FilterBar from './components/FilterBar';
import DataGrid from './components/DataGrid';
import RespondentDrawer from './components/RespondentDrawer';
import AddRespondentModal from './components/AddRespondentModal';
import ReferralLinkPanel from './components/ReferralLinkPanel';

export default function App() {
  const {
    panel, filtered, metrics,
    search, setSearch,
    cityFilter, setCityFilter,
    categoryFilter, setCategoryFilter,
    statusFilter, setStatusFilter,
    selectedRow, setSelectedRow,
    addRespondent, updateNotes,
  } = usePanel();

  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Topbar */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0 32px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#fff', fontSize: 14, fontWeight: 800 }}>C</span>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', letterSpacing: '-0.01em' }}>Concave Insights</div>
            <div style={{ fontSize: 10, color: '#9ca3af', fontWeight: 500, marginTop: -2 }}>Consumer Panel System</div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: '#6b7280' }}>
          {filtered.length} of {panel.length} respondents shown
        </div>
      </div>

      {/* Main */}
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '28px 32px' }}>
        <MetricsPanel metrics={metrics} />
        <ReferralLinkPanel panel={panel} />
        <FilterBar
          search={search} setSearch={setSearch}
          cityFilter={cityFilter} setCityFilter={setCityFilter}
          categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter}
          statusFilter={statusFilter} setStatusFilter={setStatusFilter}
          filtered={filtered}
          onAddNew={() => setShowAddModal(true)}
        />
        <DataGrid data={filtered} onRowClick={setSelectedRow} />
      </div>

      {/* Drawer */}
      {selectedRow && (
        <>
          <div onClick={() => setSelectedRow(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.15)', zIndex: 999 }} />
          <RespondentDrawer
            respondent={selectedRow}
            onClose={() => setSelectedRow(null)}
            onUpdateNotes={updateNotes}
          />
        </>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <AddRespondentModal
          onClose={() => setShowAddModal(false)}
          onAdd={(form) => { addRespondent(form); setShowAddModal(false); }}
        />
      )}
    </div>
  );
}
