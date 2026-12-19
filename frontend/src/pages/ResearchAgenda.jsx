import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import atlas from '../data/researchAtlas.json';
import { AGENDA_LEAD, CORAL, NAVY, SectionLabel, agendaPath, docsForTheme, themeByKey } from './research/atlasShared.jsx';
import './research/researchDoc.css';

/**
 * One subtheme research agenda (/research/W-WH). The full document loads on demand from
 * src/data/research-agendas/<code>.json so it stays out of every other page's bundle.
 */
const AGENDA_FILES = import.meta.glob('../data/research-agendas/*.json');

/** First sentence of the abstract, kept within the 160-character description limit (section 8). */
function describe(abstract) {
  const first = abstract.split(/(?<=\.)\s/)[0];
  if (first.length <= 160) return first;
  return `${first.slice(0, 157).replace(/\s+\S*$/, '')}…`;
}

/**
 * Prepare the document before it renders: give every statement an id (e.g. "W.WH.1.1") so links can
 * land on it, give each section heading an id, and style the "Open problem" label.
 */
function prepare(rawHtml, doc) {
  const root = new DOMParser().parseFromString(`<div>${rawHtml}</div>`, 'text/html').body.firstChild;
  const ids = new Set();
  root.querySelectorAll('tr').forEach((tr) => {
    const local = tr.querySelector('td')?.textContent.trim();
    if (local && /^\d+\.\d+$/.test(local)) {
      tr.id = `${doc.code}.${local}`;
      ids.add(tr.id);
    }
  });
  doc.stmts.forEach((s) => {
    if (ids.has(s.id)) return;
    const el = [...root.querySelectorAll('h3, h4, p, li')].find((n) => !n.id && n.textContent.includes(s.id));
    if (el) {
      el.id = s.id;
      ids.add(s.id);
    }
  });
  const toc = [...root.querySelectorAll('h2')].map((h, i) => {
    h.id = `section-${i + 1}`;
    return { id: h.id, text: h.textContent };
  });
  root.querySelectorAll('p strong').forEach((n) => {
    if (/Open problem, seeking a lead/.test(n.textContent)) n.classList.add('label-open');
  });
  // Tables scroll sideways on narrow screens instead of squeezing words letter by letter.
  root.querySelectorAll('table').forEach((table) => {
    const wrap = root.ownerDocument.createElement('div');
    wrap.className = 'table-scroll';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'Table, scrolls sideways');
    table.replaceWith(wrap);
    wrap.appendChild(table);
  });
  return { html: root.innerHTML, toc };
}

export default function ResearchAgenda() {
  const { code: slug = '' } = useParams();
  const { hash } = useLocation();
  const code = slug.replace(/-/g, '.');
  const doc = atlas.docs.find((d) => d.code === code);
  const theme = doc && themeByKey(doc.theme);
  const [html, setHtml] = useState('');
  const [toc, setToc] = useState([]);

  usePageMeta({
    name: doc ? `${doc.short} research agenda` : 'Research agenda',
    path: doc ? agendaPath(doc.code) : '/research',
    description: doc ? describe(doc.abstract) : 'A research agenda from the RIACT Research Atlas.',
  });

  useEffect(() => {
    setHtml('');
    const load = doc && AGENDA_FILES[`../data/research-agendas/${slug}.json`];
    if (!load) return;
    let live = true;
    load().then((m) => {
      if (!live) return;
      const prepared = prepare((m.default || m).html, doc);
      setToc(prepared.toc);
      setHtml(prepared.html);
    });
    return () => {
      live = false;
    };
  }, [doc, slug]);

  useEffect(() => {
    if (!html) return;
    document.querySelectorAll('.research-doc .is-target').forEach((n) => n.classList.remove('is-target'));
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.classList.add('is-target');
        requestAnimationFrame(() => target.scrollIntoView({ block: 'center' }));
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [html, hash]);

  const related = useMemo(
    () => (doc ? Object.values(atlas.ki.themes).flat().filter((e) => (e.links || []).includes(doc.code)) : []),
    [doc],
  );
  const siblings = doc ? docsForTheme(doc.theme) : [];

  if (!doc) {
    return (
      <main className="px-6 pb-24 pt-40">
        <div className="mx-auto max-w-[1080px]">
          <h1 className="text-3xl font-semibold" style={{ color: NAVY }}>
            Agenda not found
          </h1>
          <p className="mt-4 text-slate-600">
            There is no research agenda at this address.{' '}
            <Link to="/research" className="font-medium underline" style={{ color: CORAL }}>
              Back to the research atlas
            </Link>
          </p>
        </div>
      </main>
    );
  }

  const stats = [
    [doc.probs.length, 'research problems'],
    [doc.stmts.length, 'problem statements'],
    [doc.nrefs, 'references'],
    [doc.studies.length, 'priority studies'],
  ];

  return (
    <main className="overflow-x-clip bg-white text-slate-900">
      <section className="border-b border-slate-200 px-6 pb-12 pt-32 sm:pt-36">
        <div className="mx-auto max-w-[1080px]">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <Link to="/research" className="hover:underline">
              Research atlas
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/research#themes" className="hover:underline">
              {theme.name}
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{doc.code}</span>
          </nav>
          <div className="mt-6">
            <SectionLabel>
              {doc.code} · {theme.name} subtheme {doc.num}
            </SectionLabel>
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl" style={{ color: NAVY }}>
            {doc.title}
          </h1>
          <p className="mt-4 text-sm text-slate-500">{AGENDA_LEAD}</p>
          <dl className="mt-8 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
            {stats.map(([n, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="text-3xl font-extrabold" style={{ color: NAVY }}>
                  {n}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1080px] gap-12 px-6 py-12 lg:grid-cols-[14rem_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-8 text-sm">
            {toc.length > 0 && (
              <nav aria-label="On this page">
                <p className="font-semibold" style={{ color: NAVY }}>
                  On this page
                </p>
                <ul className="mt-3 space-y-2 border-l border-slate-200">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="-ml-px block border-l border-transparent pl-3 text-slate-600 hover:border-slate-400 hover:text-slate-900"
                      >
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {related.length > 0 && (
              <div>
                <p className="font-semibold" style={{ color: NAVY }}>
                  Related at Kumaraguru
                </p>
                <ul className="mt-3 space-y-2 text-slate-600">
                  {related.map((e) => (
                    <li key={e.unit}>{e.unit}</li>
                  ))}
                </ul>
                <Link to="/research#ecosystem" className="mt-3 inline-block font-medium" style={{ color: CORAL }}>
                  Full ecosystem map
                </Link>
              </div>
            )}
          </div>
        </aside>

        <div className="min-w-0">
          {html ? (
            // Atlas content: plain paragraphs, headings, lists, tables and external links only (checked on import).
            <article className="research-doc" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <p className="text-slate-500" aria-live="polite">
              Loading the agenda…
            </p>
          )}

          {related.length > 0 && (
            <section className="mt-14 border-t border-slate-200 pt-10 lg:hidden">
              <h2 className="text-xl font-semibold" style={{ color: NAVY }}>
                Related at Kumaraguru
              </h2>
              <ul className="mt-4 space-y-4">
                {related.map((e) => (
                  <li key={e.unit}>
                    <p className="font-medium text-slate-800">{e.unit}</p>
                    <p className="text-slate-600">{e.what}</p>
                    {e.src && (
                      <a href={e.src} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium" style={{ color: CORAL }}>
                        Source <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                        <span className="sr-only">for {e.unit} (opens in a new tab)</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="text-xl font-semibold" style={{ color: NAVY }}>
              Other {theme.name.toLowerCase()} agendas
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {siblings
                .filter((d) => d.code !== doc.code)
                .map((d) => (
                  <li key={d.code}>
                    <Link to={agendaPath(d.code)} className="flex gap-3 rounded-lg border border-slate-200 px-4 py-3 hover:border-slate-300 hover:bg-slate-50">
                      <code className="font-mono text-xs leading-6 text-slate-500">{d.code}</code>
                      <span className="text-slate-800">{d.short}</span>
                    </Link>
                  </li>
                ))}
            </ul>
            <Link to="/research#problems" className="mt-8 inline-flex items-center gap-2 font-medium" style={{ color: CORAL }}>
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All problem statements
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
