import { Fragment, useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import { zipSync } from 'fflate';
import { ChevronDown, ChevronRight, Download, FileArchive, FileText, Search, Trash2 } from 'lucide-react';
import { fetchDefaults } from '../../api/workplaceApi';
import {
  fetchInterestSubmissions,
  interestResumeUrl,
  deleteInterestSubmission,
} from '../../api/interestApi';
import {
  APPLICANT_TYPES,
  SECTIONS,
  COMMON_SECTION,
  applicantTypeLabel,
  formatAnswer,
} from '../../data/nilgiriInterestForm';

function formatDate(v) {
  if (!v) return '';
  return new Date(v).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

const textQuestions = (qs) => qs.filter((q) => q.type !== 'file');

function Details({ r }) {
  const branch = SECTIONS[r.applicant_type];
  const groups = [
    branch && { title: branch.title, qs: textQuestions(branch.questions) },
    { title: COMMON_SECTION.title, qs: textQuestions(COMMON_SECTION.questions) },
  ].filter(Boolean);

  return (
    <div className="grid md:grid-cols-2 gap-6 p-4 bg-gray-50/70">
      {groups.map((g) => (
        <dl key={g.title} className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">{g.title}</p>
          {g.qs.map((q) => (
            <div key={q.key}>
              <dt className="text-xs text-gray-500">{q.label}</dt>
              <dd className="text-sm text-gray-900 whitespace-pre-wrap">
                {q.type === 'url' && r.answers?.[q.key] ? (
                  <a href={r.answers[q.key]} target="_blank" rel="noreferrer" className="text-[#0f766e] hover:underline">
                    {r.answers[q.key]}
                  </a>
                ) : (
                  formatAnswer(q, r.answers) || '—'
                )}
              </dd>
            </div>
          ))}
        </dl>
      ))}
      <p className="text-xs text-gray-500 md:col-span-2">Consent to be contacted: {r.consent ? 'Yes' : 'No'}</p>
    </div>
  );
}

export default function AdminInterestPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [openId, setOpenId] = useState(null);
  const [zipProgress, setZipProgress] = useState('');

  useEffect(() => {
    fetchInterestSubmissions()
      .then(setRows)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c = {};
    rows.forEach((r) => {
      c[r.applicant_type] = (c[r.applicant_type] || 0) + 1;
    });
    return c;
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (typeFilter && r.applicant_type !== typeFilter) return false;
      if (!q) return true;
      return [r.name, r.email, r.phone, r.city].some((v) => String(v || '').toLowerCase().includes(q));
    });
  }, [rows, query, typeFilter]);

  /** `cvLinks` maps submission id → { target, tooltip } for the CV cell. */
  function buildWorkbook(cvLinks) {
    const sectionCols = Object.values(SECTIONS).flatMap((s) =>
      textQuestions(s.questions).map((q) => ({ q, header: `${s.title} – ${q.short}` })),
    );
    const commonCols = textQuestions(COMMON_SECTION.questions).map((q) => ({ q, header: q.short }));
    const data = filtered.map((r) => {
      const out = {
        'Submitted At': formatDate(r.created_at),
        'Applying as': applicantTypeLabel(r.applicant_type),
        Name: r.name,
        'Phone (WhatsApp)': r.phone,
        Email: r.email,
        'City / district': r.city || '',
      };
      sectionCols.forEach(({ q, header }) => {
        out[header] = formatAnswer(q, r.answers);
      });
      commonCols.forEach(({ q, header }) => {
        out[header] = formatAnswer(q, r.answers);
      });
      out.CV = r.has_resume ? r.resume_original_name || 'Yes' : '';
      out.Consent = r.consent ? 'Yes' : 'No';
      return out;
    });
    const ws = XLSX.utils.json_to_sheet(data);

    const cvCol = Object.keys(data[0] || {}).indexOf('CV');
    filtered.forEach((r, i) => {
      const link = cvLinks[r.id];
      if (!link || cvCol === -1) return;
      const cell = ws[XLSX.utils.encode_cell({ r: i + 1, c: cvCol })];
      cell.v = `Open CV (${r.resume_original_name || 'PDF'})`;
      cell.l = { Target: link.target, Tooltip: link.tooltip };
    });

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Nilgiri interest');
    return wb;
  }

  const exportName = () => `nilgiri-interest-${new Date().toLocaleDateString('en-CA')}`;

  /** Excel only — CV cells link to the admin-only download (opens while logged in). */
  function exportExcel() {
    const links = {};
    filtered.forEach((r) => {
      if (r.has_resume) {
        links[r.id] = {
          target: new URL(interestResumeUrl(r.id), window.location.origin).href,
          tooltip: 'Opens the CV (log in to the admin first)',
        };
      }
    });
    XLSX.writeFile(buildWorkbook(links), `${exportName()}.xlsx`);
  }

  /** ZIP with the Excel file + a CVs/ folder; CV cells link to the PDFs next to the workbook. */
  async function exportZip() {
    const withCv = filtered.filter((r) => r.has_resume);
    setZipProgress(`0/${withCv.length}`);
    try {
      const files = {};
      const links = {};
      let done = 0;
      for (const r of withCv) {
        const res = await fetch(interestResumeUrl(r.id), { ...fetchDefaults() });
        if (res.ok) {
          const safeName = String(r.name || 'cv').replace(/[^\w .-]+/g, '').trim().slice(0, 60) || 'cv';
          const path = `CVs/${String(r.id).padStart(3, '0')} - ${safeName}.pdf`;
          files[path] = new Uint8Array(await res.arrayBuffer());
          links[r.id] = { target: path, tooltip: 'Opens the CV from the CVs folder' };
        }
        done += 1;
        setZipProgress(`${done}/${withCv.length}`);
      }
      const name = exportName();
      files[`${name}.xlsx`] = new Uint8Array(XLSX.write(buildWorkbook(links), { type: 'array', bookType: 'xlsx' }));
      // PDFs are already compressed; level 0 keeps zipping fast.
      const zipped = zipSync(files, { level: 0 });
      const url = URL.createObjectURL(new Blob([zipped], { type: 'application/zip' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `${name}.zip`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      const missing = withCv.length - Object.keys(links).length;
      if (missing) alert(`${missing} CV(s) could not be downloaded and are not in the ZIP.`);
    } catch (e) {
      alert(e.message || 'Could not create the ZIP');
    } finally {
      setZipProgress('');
    }
  }

  async function handleDelete(r) {
    if (!window.confirm(`Delete the submission from ${r.name}? This also deletes their CV.`)) return;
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
        <h1 className="text-xl font-bold text-[#2D334A]">Nilgiri Innovation Challenge – interest</h1>
        <span className="bg-blue-100 text-blue-700 text-xs py-0.5 px-2 rounded-full">{rows.length}</span>
        <a href="/register-interest" target="_blank" rel="noreferrer" className="text-sm text-[#0f766e] underline">
          Open public form
        </a>
        <div className="ml-auto flex flex-wrap gap-2">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, city"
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
          <button
            onClick={exportZip}
            disabled={!filtered.length || !!zipProgress}
            title="One ZIP with the Excel file and every CV in a CVs folder"
            className="flex items-center gap-1.5 bg-[#0f766e] text-white text-sm px-3 py-2 rounded-lg disabled:opacity-50"
          >
            <FileArchive className="h-4 w-4" aria-hidden />
            {zipProgress ? `Preparing CVs ${zipProgress}…` : 'Excel + CVs (ZIP)'}
          </button>
        </div>
      </div>

      <div role="tablist" aria-label="Filter by applying as" className="flex flex-wrap gap-2 mb-4">
        {[{ value: '', label: 'All' }, ...APPLICANT_TYPES].map((t) => {
          const active = typeFilter === t.value;
          const count = t.value ? counts[t.value] || 0 : rows.length;
          return (
            <button
              key={t.value || 'all'}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setTypeFilter(t.value);
                setOpenId(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#2D334A] border-[#2D334A] text-white'
                  : 'bg-white border-gray-200 text-[#2D334A]/80 hover:bg-gray-50'
              }`}
            >
              {t.label}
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
              {['', 'Submitted', 'Name', 'Applying as', 'Phone', 'Email', 'City', 'CV', ''].map((h, i) => (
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
                      <td className="px-3 py-2.5 font-medium text-gray-900">{r.name}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{applicantTypeLabel(r.applicant_type) || '—'}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{r.phone}</td>
                      <td className="px-3 py-2.5">
                        <a href={`mailto:${r.email}`} onClick={(e) => e.stopPropagation()} className="text-[#0f766e] hover:underline">
                          {r.email}
                        </a>
                      </td>
                      <td className="px-3 py-2.5">{r.city || '—'}</td>
                      <td className="px-3 py-2.5">
                        {r.has_resume ? (
                          <a
                            href={interestResumeUrl(r.id)}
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
                          aria-label={`Delete submission from ${r.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                    {open && (
                      <tr className="border-t border-gray-100">
                        <td colSpan={9}>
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
