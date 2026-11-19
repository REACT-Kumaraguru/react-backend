import { useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import { Download, Search, Trash2 } from 'lucide-react';
import { fetchVisitors, deleteVisitor } from '../../api/visitorApi';
import { CONNECT_OPTIONS } from '../../data/aquabyteVisitorForm';

function formatDate(v) {
  if (!v) return '';
  return new Date(v).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

const CONNECT_SHORT = {
  [CONNECT_OPTIONS[0]]: 'Yes',
  [CONNECT_OPTIONS[1]]: 'Maybe later',
  [CONNECT_OPTIONS[2]]: 'No',
};
const CONNECT_BADGE = {
  Yes: 'bg-emerald-100 text-emerald-700',
  'Maybe later': 'bg-amber-100 text-amber-700',
  No: 'bg-gray-100 text-gray-600',
};

export default function AdminVisitorsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [connectFilter, setConnectFilter] = useState('');

  useEffect(() => {
    fetchVisitors()
      .then(setRows)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c = {};
    rows.forEach((r) => {
      c[r.connect] = (c[r.connect] || 0) + 1;
    });
    return c;
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (connectFilter && r.connect !== connectFilter) return false;
      if (!q) return true;
      return [r.name, r.company, r.designation, r.email, r.phone].some((v) =>
        String(v || '').toLowerCase().includes(q),
      );
    });
  }, [rows, query, connectFilter]);

  function exportExcel() {
    const data = filtered.map((r) => ({
      'Submitted At': formatDate(r.created_at),
      Event: r.event,
      Name: r.name,
      'Company / organisation': r.company,
      'Role / designation': r.designation || '',
      Email: r.email || '',
      'Phone / WhatsApp': r.phone || '',
      'Wants to connect': r.connect,
      Interests: (r.interests || []).join(', '),
      Note: r.note || '',
      Consent: r.consent ? 'Yes' : 'No',
    }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data), 'Aquabyte visitors');
    XLSX.writeFile(wb, `aquabyte-visitors-${new Date().toLocaleDateString('en-CA')}.xlsx`);
  }

  async function handleDelete(r) {
    if (!window.confirm(`Delete the entry from ${r.name}?`)) return;
    try {
      await deleteVisitor(r.id);
      setRows((prev) => prev.filter((x) => x.id !== r.id));
    } catch (e) {
      alert(e.message);
    }
  }

  if (loading) return <div className="p-8 text-center text-gray-500">Loading visitors...</div>;

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <h1 className="text-xl font-bold text-[#2D334A]">Aquabyte – event visitors</h1>
        <span className="bg-blue-100 text-blue-700 text-xs py-0.5 px-2 rounded-full">{rows.length}</span>
        <a href="/aquabyte-connect" target="_blank" rel="noreferrer" className="text-sm text-[#168795] underline">
          Open visitor form
        </a>
        <div className="ml-auto flex flex-wrap gap-2">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, company, email"
              className="border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm w-60"
            />
          </div>
          <button
            onClick={exportExcel}
            disabled={!filtered.length}
            className="flex items-center gap-1.5 bg-[#2D334A] text-white text-sm px-3 py-2 rounded-lg disabled:opacity-50"
          >
            <Download className="h-4 w-4" aria-hidden />
            Export Excel
          </button>
        </div>
      </div>

      <div role="tablist" aria-label="Filter by wants to connect" className="flex flex-wrap gap-2 mb-4">
        {['', ...CONNECT_OPTIONS].map((value) => {
          const active = connectFilter === value;
          const count = value ? counts[value] || 0 : rows.length;
          return (
            <button
              key={value || 'all'}
              role="tab"
              aria-selected={active}
              onClick={() => setConnectFilter(value)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#2D334A] border-[#2D334A] text-white'
                  : 'bg-white border-gray-200 text-[#2D334A]/80 hover:bg-gray-50'
              }`}
            >
              {value ? `Connect: ${CONNECT_SHORT[value]}` : 'All'}
              <span
                className={`rounded-full px-2 text-xs ${active ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

      <div className="overflow-x-auto bg-white border border-gray-200 rounded-xl">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              {['Submitted', 'Name', 'Company', 'Email', 'Phone', 'Connect', 'Interests', 'Note', ''].map((h, i) => (
                <th key={i} className="px-3 py-2.5 font-semibold whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-3 py-10 text-center text-gray-500">
                  {rows.length ? 'No visitors match.' : 'No visitors yet.'}
                </td>
              </tr>
            ) : (
              filtered.map((r) => {
                const short = CONNECT_SHORT[r.connect] || r.connect;
                return (
                  <tr key={r.id} className="border-t border-gray-100 hover:bg-gray-50/60 align-top">
                    <td className="px-3 py-2.5 whitespace-nowrap text-gray-500">{formatDate(r.created_at)}</td>
                    <td className="px-3 py-2.5 font-medium text-gray-900">{r.name}</td>
                    <td className="px-3 py-2.5">
                      {r.company}
                      {r.designation && <span className="block text-xs text-gray-500">{r.designation}</span>}
                    </td>
                    <td className="px-3 py-2.5">
                      {r.email ? (
                        <a href={`mailto:${r.email}`} className="text-[#168795] hover:underline">
                          {r.email}
                        </a>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">{r.phone || '—'}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${CONNECT_BADGE[short] || ''}`}>
                        {short}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-gray-700">{(r.interests || []).join(', ') || '—'}</td>
                    <td className="px-3 py-2.5 text-gray-700 max-w-xs whitespace-pre-wrap">{r.note || '—'}</td>
                    <td className="px-3 py-2.5">
                      <button
                        onClick={() => handleDelete(r)}
                        className="text-gray-400 hover:text-red-600"
                        title="Delete entry"
                        aria-label={`Delete entry from ${r.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
