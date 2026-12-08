import { Fragment, useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import { ChevronDown, ChevronRight, Download, FileText, Search, Trash2 } from 'lucide-react';
import {
  fetchInternshipApplications,
  internshipResumeUrl,
  deleteInternshipApplication,
} from '../../api/internshipApi';

const LEVELS = ['Undergraduate', 'Postgraduate'];

function formatDate(v) {
  if (!v) return '';
  return new Date(v).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function AdminInternshipPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    fetchInternshipApplications()
      .then(setRows)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c = {};
    rows.forEach((r) => {
      c[r.level] = (c[r.level] || 0) + 1;
    });
    return c;
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (levelFilter && r.level !== levelFilter) return false;
      if (!q) return true;
      return [r.name, r.email, r.phone, r.institution, r.degree, r.domain_first, r.domain_second].some((v) =>
        String(v || '').toLowerCase().includes(q),
      );
    });
  }, [rows, query, levelFilter]);

  /** Resume cells link to the admin-only download (opens while logged in). */
  function exportExcel() {
    const data = filtered.map((r) => ({
      'Submitted At': formatDate(r.created_at),
      Name: r.name,
      Email: r.email,
      Phone: r.phone,
      Level: r.level,
      'College / university': r.institution,
      'Degree and branch': r.degree,
      'Year of study': r.year_of_study,
      'Domain (1st choice)': r.domain_first,
      'Domain (2nd choice)': r.domain_second || '',
      'Why this internship': r.motivation,
      'Relevant experience': r.experience || '',
      Availability: r.availability,
      LinkedIn: r.linkedin || '',
      Portfolio: r.portfolio || '',
      Resume: r.has_resume ? r.resume_original_name || 'PDF' : '',
      Consent: r.consent ? 'Yes' : 'No',
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const resumeCol = Object.keys(data[0] || {}).indexOf('Resume');
    filtered.forEach((r, i) => {
      if (!r.has_resume || resumeCol === -1) return;
      const cell = ws[XLSX.utils.encode_cell({ r: i + 1, c: resumeCol })];
      cell.v = `Open resume (${r.resume_original_name || 'PDF'})`;
      cell.l = {
        Target: new URL(internshipResumeUrl(r.id), window.location.origin).href,
        Tooltip: 'Opens the resume (log in to the admin first)',
      };
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Internship applications');
    XLSX.writeFile(wb, `riact-internship-${new Date().toLocaleDateString('en-CA')}.xlsx`);
  }

  async function handleDelete(r) {
    if (!window.confirm(`Delete the application from ${r.name}? This also deletes their resume.`)) return;
    try {
      await deleteInternshipApplication(r.id);
      setRows((prev) => prev.filter((x) => x.id !== r.id));
    } catch (e) {
      alert(e.message);
    }
  }

  if (loading) return <div className="p-8 text-center text-gray-500">Loading applications...</div>;

  return (
    <div className="p-6">
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <h1 className="text-xl font-bold text-[#2D334A]">Internship applications</h1>
        <span className="bg-blue-100 text-blue-700 text-xs py-0.5 px-2 rounded-full">{rows.length}</span>
        <a href="/internships-ki" target="_blank" rel="noreferrer" className="text-sm text-[#007DB5] underline">
          Open form
        </a>
        <div className="ml-auto flex flex-wrap gap-2">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, college, domain"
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

      <div role="tablist" aria-label="Filter by level of study" className="flex flex-wrap gap-2 mb-4">
        {['', ...LEVELS].map((value) => {
          const active = levelFilter === value;
          const count = value ? counts[value] || 0 : rows.length;
          return (
            <button
              key={value || 'all'}
              role="tab"
              aria-selected={active}
              onClick={() => setLevelFilter(value)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#2D334A] border-[#2D334A] text-white'
                  : 'bg-white border-gray-200 text-[#2D334A]/80 hover:bg-gray-50'
              }`}
            >
              {value || 'All'}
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
              {['', 'Submitted', 'Name', 'Contact', 'College', 'Level / year', 'Domain', 'Resume', ''].map((h, i) => (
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
                  {rows.length ? 'No applications match.' : 'No applications yet.'}
                </td>
              </tr>
            ) : (
              filtered.map((r) => {
                const open = openId === r.id;
                return (
                  <Fragment key={r.id}>
                    <tr
                      onClick={() => setOpenId(open ? null : r.id)}
                      className="border-t border-gray-100 hover:bg-gray-50/60 align-top cursor-pointer"
                    >
                      <td className="pl-3 py-2.5 text-gray-400">
                        {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap text-gray-500">{formatDate(r.created_at)}</td>
                      <td className="px-3 py-2.5 font-medium text-gray-900">{r.name}</td>
                      <td className="px-3 py-2.5">
                        <a
                          href={`mailto:${r.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[#007DB5] hover:underline"
                        >
                          {r.email}
                        </a>
                        <span className="block text-xs text-gray-500">{r.phone}</span>
                      </td>
                      <td className="px-3 py-2.5">
                        {r.institution}
                        <span className="block text-xs text-gray-500">{r.degree}</span>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        {r.level}
                        <span className="block text-xs text-gray-500">{r.year_of_study}</span>
                      </td>
                      <td className="px-3 py-2.5">
                        {r.domain_first}
                        {r.domain_second && (
                          <span className="block text-xs text-gray-500">2nd: {r.domain_second}</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5">
                        {r.has_resume ? (
                          <a
                            href={internshipResumeUrl(r.id)}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[#007DB5] hover:underline"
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
                          title="Delete application"
                          aria-label={`Delete application from ${r.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                    {open && (
                      <tr className="bg-gray-50/60">
                        <td />
                        <td colSpan={8} className="px-3 pb-4 pt-1">
                          <dl className="grid gap-3 md:grid-cols-2 text-sm">
                            {[
                              ['Why this internship', r.motivation],
                              ['Relevant experience', r.experience],
                              ['Availability', r.availability],
                              ['LinkedIn', r.linkedin],
                              ['Portfolio', r.portfolio],
                            ].map(([label, value]) => (
                              <div key={label}>
                                <dt className="font-semibold text-gray-700">{label}</dt>
                                <dd className="text-gray-700 whitespace-pre-wrap break-words">
                                  {value && /^https?:\/\//i.test(value) ? (
                                    <a href={value} target="_blank" rel="noreferrer" className="text-[#007DB5] hover:underline">
                                      {value}
                                    </a>
                                  ) : (
                                    value || '—'
                                  )}
                                </dd>
                              </div>
                            ))}
                          </dl>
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
