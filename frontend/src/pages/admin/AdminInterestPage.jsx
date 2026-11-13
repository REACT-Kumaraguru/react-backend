import { useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import { Download, FileText, Search, Trash2 } from 'lucide-react';
import {
  fetchInterestSubmissions,
  interestResumeUrl,
  deleteInterestSubmission,
} from '../../api/interestApi';

function formatDate(v) {
  if (!v) return '';
  return new Date(v).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function AdminInterestPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchInterestSubmissions()
      .then(setRows)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      [r.name, r.email, r.phone, r.affiliation, r.interest_role].some((v) => String(v || '').toLowerCase().includes(q)),
    );
  }, [rows, query]);

  function exportExcel() {
    const data = filtered.map((r) => ({
      'Submitted At': formatDate(r.created_at),
      Name: r.name,
      Phone: r.phone,
      Email: r.email,
      LinkedIn: r.linkedin,
      Affiliation: r.affiliation,
      'Current Student': r.is_student ? 'Yes' : 'No',
      'Involvement': r.interest_role || '',
      Resume: r.has_resume ? r.resume_original_name || 'Yes' : '',
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Interest');
    XLSX.writeFile(wb, `interest-submissions-${new Date().toISOString().slice(0, 10)}.xlsx`);
  }

  async function handleDelete(r) {
    if (!window.confirm(`Delete the submission from ${r.name}? This also deletes their resume.`)) return;
    try {
      await deleteInterestSubmission(r.id);
      setRows((prev) => prev.filter((x) => x.id !== r.id));
    } catch (e) {
      alert(e.message);
    }
  }

  if (loading) return <div className="p-8 text-center text-gray-500">Loading submissions...</div>;

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <h1 className="text-xl font-bold text-[#2D334A]">Interest form</h1>
        <span className="bg-blue-100 text-blue-700 text-xs py-0.5 px-2 rounded-full">{rows.length}</span>
        <a
          href="/register-interest"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-[#0f766e] underline"
        >
          Open public form
        </a>
        <div className="ml-auto flex gap-2">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, affiliation"
              className="border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm w-64"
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

      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

      <div className="overflow-x-auto bg-white border border-gray-200 rounded-xl">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              {['Submitted', 'Name', 'Phone', 'Email', 'LinkedIn', 'Affiliation', 'Student', 'Involvement', 'Resume', ''].map(
                (h) => (
                  <th key={h} className="px-3 py-2.5 font-semibold whitespace-nowrap">
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={10}className="px-3 py-10 text-center text-gray-500">
                  {rows.length ? 'No submissions match your search.' : 'No submissions yet.'}
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id} className="border-t border-gray-100 hover:bg-gray-50/60">
                  <td className="px-3 py-2.5 whitespace-nowrap text-gray-500">{formatDate(r.created_at)}</td>
                  <td className="px-3 py-2.5 font-medium text-gray-900">{r.name}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{r.phone}</td>
                  <td className="px-3 py-2.5">
                    <a href={`mailto:${r.email}`} className="text-[#0f766e] hover:underline">
                      {r.email}
                    </a>
                  </td>
                  <td className="px-3 py-2.5">
                    <a href={r.linkedin} target="_blank" rel="noreferrer" className="text-[#0f766e] hover:underline">
                      Profile
                    </a>
                  </td>
                  <td className="px-3 py-2.5">{r.affiliation}</td>
                  <td className="px-3 py-2.5">{r.is_student ? 'Yes' : 'No'}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{r.interest_role || '—'}</td>
                  <td className="px-3 py-2.5">
                    {r.has_resume ? (
                      <a
                        href={interestResumeUrl(r.id)}
                        className="inline-flex items-center gap-1 text-[#0f766e] hover:underline"
                      >
                        <FileText className="h-4 w-4" aria-hidden />
                        Download
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-3 py-2.5">
                    <button
                      onClick={() => handleDelete(r)}
                      className="text-gray-400 hover:text-red-600"
                      title="Delete submission"
                      aria-label={`Delete submission from ${r.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
