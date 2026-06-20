import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export function exportCSV(rows, filename = 'panel_export.csv') {
  const flat = rows.map(({ referrals, ...rest }) => rest);
  const csv = Papa.unparse(flat);
  download(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), filename);
}

export function exportExcel(rows, filename = 'panel_export.xlsx') {
  const flat = rows.map(({ referrals, ...rest }) => rest);
  const ws = XLSX.utils.json_to_sheet(flat);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Panel');
  const buf = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
  download(new Blob([buf], { type: 'application/octet-stream' }), filename);
}

function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
