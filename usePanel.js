import { useState, useMemo, useCallback } from 'react';
import { panelData } from '../data/mockData';

export function usePanel() {
  const [panel, setPanel] = useState(panelData);
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRow, setSelectedRow] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return panel.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.phone.includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchCity = cityFilter === 'All' || p.city === cityFilter;
      const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;
      return matchSearch && matchCity && matchCat && matchStatus;
    });
  }, [panel, search, cityFilter, categoryFilter, statusFilter]);

  const metrics = useMemo(() => {
    const total = panel.length;
    const active = panel.filter((p) => p.status === 'Active').length;
    const cooloff = panel.filter((p) => p.status === 'Cooloff').length;
    const inactive = panel.filter((p) => p.status === 'Inactive').length;
    const totalReferrals = panel.reduce((s, p) => s + p.totalReferrals, 0);
    const successfulReferrals = panel.reduce((s, p) => s + p.successfulReferrals, 0);
    const totalPayout = panel.reduce((s, p) => s + p.totalEarnings, 0);

    const byCityMap = {};
    const byCategoryMap = {};
    panel.forEach((p) => {
      byCityMap[p.city] = (byCityMap[p.city] || 0) + 1;
      byCategoryMap[p.category] = (byCategoryMap[p.category] || 0) + 1;
    });

    return {
      total, active, cooloff, inactive,
      totalReferrals, successfulReferrals, totalPayout,
      byCity: Object.entries(byCityMap).sort((a, b) => b[1] - a[1]),
      byCategory: Object.entries(byCategoryMap).sort((a, b) => b[1] - a[1]),
    };
  }, [panel]);

  const addRespondent = useCallback((form) => {
    const newId = `CP${String(panel.length + 1001).padStart(5, '0')}`;
    const today = new Date().toISOString().split('T')[0];
    const newMember = {
      ...form,
      id: newId,
      status: 'Active',
      joinDate: today,
      lastActive: today,
      cooloffUntil: null,
      totalReferrals: 0,
      successfulReferrals: 0,
      totalEarnings: 0,
      notes: form.notes || '',
      referrals: [],
    };
    setPanel((prev) => [newMember, ...prev]);
    return newMember;
  }, [panel.length]);

  const updateNotes = useCallback((id, notes) => {
    setPanel((prev) => prev.map((p) => (p.id === id ? { ...p, notes } : p)));
    setSelectedRow((prev) => (prev && prev.id === id ? { ...prev, notes } : prev));
  }, []);

  return {
    panel, filtered, metrics,
    search, setSearch,
    cityFilter, setCityFilter,
    categoryFilter, setCategoryFilter,
    statusFilter, setStatusFilter,
    selectedRow, setSelectedRow,
    addRespondent, updateNotes,
  };
}
