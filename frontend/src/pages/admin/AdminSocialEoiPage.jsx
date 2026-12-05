import { Fragment, useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import { ChevronDown, ChevronRight, Download, FileText, Search, Trash2 } from 'lucide-react';
import {
  fetchSocialEoiSubmissions,
  socialEoiResumeUrl,
  deleteSocialEoiSubmission,
} from '../../api/socialEoiApi';

function formatDate(v) {
  if (!v) return '';
  return new Date(v).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

/** [label, value] pairs shared by the expanded row and the Excel export. */
function detailPairs(r) {
  return [
    ['Educational qualification', r.qualification],
    ['College / University', r.college],
    ['Year of graduation', r.graduation_year],
    ['Area of interest', (r.areas || []).join(', ')],
    ['Availability to join', r.available_from],
    ['Preferred duration', r.duration],
    ['LinkedIn', r.linkedin],
    ['Relevant experience', r.experience],
    ['Why interested', r.motivation],
  ];
}

function Details({ r }) {
  return (
    <dl className="grid md:grid-cols-2 gap-x-6 gap-y-3 p-4 bg-gray-50/70">
      {detailPairs(r).map(([label, value]) => (
        <div key={label} className={label === 'Relevant experience' || label === 'Why interested' ? 'md:col-span-2' : ''}>
          <dt className="text-xs text-gray-500">{label}</dt>
          <dd className="text-sm text-gray-900 whitespace-pre-wrap">
            {label === 'LinkedIn' && value ? (
              <a href={value} target="_blank" rel="noreferrer" className="text-[#0f766e] hover:underline">
                {value}
              </a>
            ) : (
              value || '—'
            )}
          </dd>
        </div>
      ))}
      <p className="text-xs text-gray-500 md:col-span-2">Declaration accepted: {r.declaration ? 'Yes' : 'No'}</p>
    </dl>
  );
}

export default function AdminSocialEoiPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    fetchSocialEoiSubmissions()
      .then(setRows)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      [r.full_name, r.email, r.phone, r.location, r.college].some((v) => String(v || '').toLowerCase().includes(q)),
    );
  }, [rows, query]);

  /** CV cells link to the admin-only download (opens while logged in). */
  function exportExcel() {
    const data = filtered.map((r) => ({
      'Submitted At': formatDate(r.created_at),
      'Full name': r.full_name,
      Email: r.email,
      'Contact number': r.phone,
      'Current location': r.location,
      ...Object.fromEntries(detailPairs(r)),
      CV: r.has_resume ? r.resume_original_name || 'Yes' : '',
      Declaration: r.declaration ? 'Yes' : 'No',
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const cvCol = Object.keys(data[0] || {}).indexOf('CV');
    filtered.forEach((r, i) => {
      if (!r.has_resume || cvCol === -1) return;
      const cell = ws[XLSX.utils.encode_cell({ r: i + 1, c: cvCol })];
      cell.l = {
        Target: new URL(socialEoiResumeUrl(r.id), window.location.origin).href,
        Tooltip: 'Opens the CV (log in to the admin first)',
      };
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Social work EOI');
    XLSX.writeFile(wb, `social-work-eoi-${new Date().toLocaleDateString('en-CA')}.xlsx`);
  }

  async function handleDelete(r) {
    if (!window.confirm(`Delete the submission from ${r.full_name}? This also deletes their CV.`)) return;
    try {
      await deleteSocialEoiSubmission(r.id);
      setRows((prev) => prev.filter((x) => x.id !== r.id));
    } catch (e) {
      alert(e.message);
    }
  }

  if (loading) return <div className="p-8 text-center text-gray-500">Loading submissions...</div>;

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <h1 className="text-xl font-bold text-[#2D334A]">Social Work &amp; Project Management – EOI</h1>
        <span className="bg-blue-100 text-blue-700 text-xs py-0.5 px-2 rounded-full">{rows.length}</span>
        <a href="/expression-of-interest-social-work" target="_blank" rel="noreferrer" className="text-sm text-[#0f766e] underline">
          Open public form
        </a>
        <div className="ml-auto flex flex-wrap gap-2">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, college"
              className="border border-gray-200 rounded-lg pl-8 pr-3 py-2 text-sm w-56"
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
              {['', 'Submitted', 'Name', 'Qualification', 'Phone', 'Email', 'Location', 'Duration', 'CV', ''].map((h, i) => (
                <th key={i} className="px-3 py-2.5 font-semibold whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-3 py-10 text-center text-gray-500">
                  {rows.length ? 'No submissions match.' : 'No submissions yet.'}
                </td>
              </tr>
            ) : (
              filtered.map((r) => {
                const open = openId === r.id;
                return (
                  <Fragment key={r.id}>
                    <tr
                      className="border-t border-gray-100 hover:bg-gray-50/60 cursor-pointer"
                      onClick={() => setOpenId(open ? null : r.id)}
                    >
                      <td className="pl-3 py-2.5 text-gray-400">
                        <button aria-label={open ? 'Hide answers' : 'View answers'} aria-expanded={open}>
                          {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap text-gray-500">{formatDate(r.created_at)}</td>
                      <td className="px-3 py-2.5 font-medium text-gray-900">{r.full_name}</td>
                      <td className="px-3 py-2.5">{r.qualification}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{r.phone}</td>
                      <td className="px-3 py-2.5">
                        <a href={`mailto:${r.email}`} onClick={(e) => e.stopPropagation()} className="text-[#0f766e] hover:underline">
                          {r.email}
                        </a>
                      </td>
                      <td className="px-3 py-2.5">{r.location}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{r.duration}</td>
                      <td className="px-3 py-2.5">
                        {r.has_resume ? (
                          <a
                            href={socialEoiResumeUrl(r.id)}
                            onClick={(e) => e.stopPropagation()}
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
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(r);
                          }}
                          className="text-gray-400 hover:text-red-600"
                          title="Delete submission"
                          aria-label={`Delete submission from ${r.full_name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                    {open && (
                      <tr className="border-t border-gray-100">
                        <td colSpan={10}>
                          <Details r={r} />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
