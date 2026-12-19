import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import atlas from '../data/researchAtlas.json';
import {
  AGENDA_LEAD,
  CARD_SHADOW,
  CORAL,
  NAVY,
  SectionLabel,
  agendaPath,
  docsForTheme,
  totalReferences,
  totalStatements,
} from './research/atlasShared.jsx';

/**
 * RIACT Research Atlas (/research). Data: src/data/researchAtlas.json (RIACT Research Atlas, December 2026).
 * Figures are computed from the data and must match section 4 of docs/website-standards.md.
 */

const STATS = [
  [String(atlas.themes.length), 'themes mapped so far'],
  [String(atlas.docs.length), 'subtheme research agendas'],
  [String(totalStatements), 'problem statements'],
  [String(totalReferences), 'checked references'],
];

const LEVELS = [
  ['Theme', 'A broad area of city life, such as waste or mobility.'],
  ['Subtheme', 'A focused field within it, each with its own research agenda and evidence base.'],
  ['Research problem', 'Five per subtheme, each a cluster of questions that belong together.'],
  [
    'Problem statement',
    'A single answerable question, explained with why it matters here, how to study it and who would use the answer.',
  ],
];

/** The atlas research standard ("How we research"). */
const STANDARD = [
  [
    'Checked evidence',
    'Every agenda carries 15 or more references, at least half peer-reviewed or official, each opened and checked against the sentence it supports. Links and DOIs are listed in full.',
  ],
  [
    'Coimbatore first',
    'Each agenda searches deeply for local data, then states plainly where none exists. Gaps in local evidence become problem statements.',
  ],
  [
    'Explained statements',
    'About fourteen statements per subtheme, each with why it matters here, a method and who would use the answer.',
  ],
  [
    'Low-risk first studies',
    'Two priority studies per subtheme use public data or consented institutional data, so work can begin before ethics approval for surveys.',
  ],
  [
    'Care for people and places',
    'No data collection before ethics approval and consent. No residential area is named or ranked, no person is named without agreement, and agencies are written about without judgement.',
  ],
  [
    'Open problems, honest labels',
    'Every statement is marked as an open problem seeking a lead, and none is claimed as finished RIACT work. A full three-reviewer review comes before publication.',
  ],
];

const IN_PREPARATION = [
  ['Food and agriculture', 'Next in the atlas. Farm incomes, water for crops, markets and food safety around Coimbatore.'],
  ['Health', 'Follows food and agriculture. Heat, air, lead, sanitation and the health threads already running through every theme.'],
];

const JUMPS = [
  ['Themes', '#themes'],
  ['Problem statements', '#problems'],
  ['Kumaraguru ecosystem', '#ecosystem'],
  ['How we research', '#method'],
];

/** Every statement with its agenda, for search. */
const ALL_STATEMENTS = atlas.docs.flatMap((d) => d.stmts.map((s) => ({ ...s, doc: d })));
const PAGE_SIZE = 40;

function jumpTo(e, hash) {
  e.preventDefault();
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function ThemeCard({ theme }) {
  const [open, setOpen] = useState(false);
  const docs = docsForTheme(theme.key);
  const statements = docs.reduce((n, d) => n + d.stmts.length, 0);
  const panelId = `theme-${theme.prefix}-subthemes`;
  return (
    <article className={`flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 ${CARD_SHADOW}`}>
      <div className="flex items-center justify-between">
        <span
          className="flex h-10 min-w-10 items-center justify-center rounded-lg bg-slate-100 px-2 text-sm font-bold"
          style={{ color: NAVY }}
        >
          {theme.prefix}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          {docs.length} subthemes
        </span>
      </div>
      <h3 className="mt-6 text-2xl font-semibold" style={{ color: NAVY }}>
        {theme.name}
      </h3>
      <p className="mt-3 leading-relaxed text-slate-600">{theme.blurb}</p>

      {open ? (
        <ul id={panelId} className="mt-5 space-y-1 border-t border-slate-100 pt-4">
          {docs.map((d) => (
            <li key={d.code}>
              <Link
                to={agendaPath(d.code)}
                className="flex gap-3 rounded-md py-1 text-[15px] text-slate-800 hover:text-[#E76758]"
              >
                <code className="w-12 shrink-0 font-mono text-[11px] leading-6 text-slate-500">{d.code}</code>
                <span className="flex-1">{d.short}</span>
                <span className="text-xs leading-6 text-slate-400">{d.stmts.length}</span>
              </Link>
            </li>
          ))}
          <li className="pt-2 text-xs text-slate-500">{AGENDA_LEAD}</li>
        </ul>
      ) : (
        <ul id={panelId} className="mt-5 flex flex-wrap gap-1.5" aria-label={`${theme.name} subthemes`}>
          {docs.map((d) => (
            <li
              key={d.code}
              title={d.short}
              className="rounded-full border border-slate-200 px-2.5 py-1 font-mono text-[10px] text-slate-500"
            >
              <span aria-hidden="true">{d.code}</span>
              <span className="sr-only">{d.short}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex items-center justify-between pt-6">
        <p className="text-[15px] text-slate-600">{statements} problem statements</p>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group inline-flex items-center gap-1 rounded-md text-[15px] font-medium"
          style={{ color: CORAL }}
        >
          {open ? 'Close' : 'Open'}
          <span className="sr-only"> {theme.name} subthemes</span>
          <ArrowRight
            className={`h-4 w-4 transition-transform ${open ? '-rotate-90' : 'group-hover:translate-x-0.5'}`}
            aria-hidden
          />
        </button>
      </div>
    </article>
  );
}

function ProblemStatements() {
  const [query, setQuery] = useState('');
  const [themeKey, setThemeKey] = useState('all');
  const [limit, setLimit] = useState(PAGE_SIZE);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_STATEMENTS.filter(
      (s) =>
        (themeKey === 'all' || s.doc.theme === themeKey) &&
        (!q || `${s.q} ${s.doc.short} ${s.id}`.toLowerCase().includes(q)),
    );
  }, [query, themeKey]);

  const filters = [['all', 'All'], ...atlas.themes.map((t) => [t.key, t.name])];

  return (
    <section id="problems" className="scroll-mt-28 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-[1080px]">
        <SectionLabel>Problem statements</SectionLabel>
        <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: NAVY }}>
          All {totalStatements} problem statements
        </h2>
        <p className="mt-3 max-w-2xl text-[17px] text-slate-600">
          Search every explained question in the atlas. Each one is an open problem seeking a lead; open it to read why
          it matters here, how to study it and who would use the answer.
        </p>

        <label htmlFor="atlas-search" className="mt-8 block text-sm font-semibold" style={{ color: NAVY }}>
          Search problem statements
        </label>
        <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input
              id="atlas-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder="For example lead, buses, flood, solar"
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-[15px] outline-none focus:border-[#E76758] focus:ring-2 focus:ring-[#E76758]/20"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by theme">
            {filters.map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={themeKey === key}
                onClick={() => {
                  setThemeKey(key);
                  setLimit(PAGE_SIZE);
                }}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  themeKey === key
                    ? 'border-[#14233F] bg-[#14233F] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-500" aria-live="polite">
          {rows.length} of {totalStatements} statements
        </p>
        <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          {rows.slice(0, limit).map((s) => (
            <li key={s.id}>
              <Link
                to={`${agendaPath(s.doc.code)}#${s.id}`}
                className="grid gap-1 px-5 py-4 transition-colors hover:bg-slate-50 sm:grid-cols-[6.5rem_1fr_12rem] sm:gap-4"
              >
                <code className="font-mono text-xs leading-6 text-slate-500">{s.id}</code>
                <span className="text-[15px] leading-relaxed text-slate-800">{s.q}</span>
                <span className="text-sm leading-6 text-slate-500 sm:text-right">{s.doc.short}</span>
              </Link>
            </li>
          ))}
          {!rows.length && <li className="px-5 py-10 text-center text-slate-500">No statements match.</li>}
        </ul>
        {rows.length > limit && (
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE * 2)}
            className="mt-5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[15px] font-medium hover:border-slate-300"
            style={{ color: NAVY }}
          >
            Show more ({rows.length - limit} left)
          </button>
        )}
      </div>
    </section>
  );
}

function EcoCard({ e }) {
  return (
    <article className={`flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 ${CARD_SHADOW}`}>
      <h3 className="text-lg font-semibold leading-snug" style={{ color: NAVY }}>
        {e.unit}
      </h3>
      <p className="mt-3 leading-relaxed text-slate-600">{e.what}</p>
      {e.src && (
        <a
          href={e.src}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-medium hover:underline"
          style={{ color: CORAL }}
        >
          Source <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          <span className="sr-only">for {e.unit} (opens in a new tab)</span>
        </a>
      )}
    </article>
  );
}

export default function Research() {
  usePageMeta({
    name: 'Research atlas',
    path: '/research',
    description:
      'An open map of problems in Coimbatore, from five themes and 28 research agendas to 404 problem statements, each based on checked evidence and seeking a lead.',
  });

  return (
    <main className="overflow-x-clip bg-white text-slate-900">
      {/* Hero */}
      <section className="relative px-6 pb-20 pt-32 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-20 h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(231,103,88,0.16), transparent 65%)' }}
        />
        <div className="relative mx-auto max-w-[1080px]">
          <SectionLabel>RIACT Research Atlas · Coimbatore</SectionLabel>
          <h1
            className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl"
            style={{ color: NAVY }}
          >
            Choosing the right problem, before anyone builds a solution.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
            An open map of the problems that matter most in Coimbatore, broken down from themes to subthemes, research
            problems and explained problem statements. Every statement rests on checked evidence and waits for a lead.
          </p>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2.5">
            {JUMPS.map(([label, hash]) => (
              <a
                key={hash}
                href={hash}
                onClick={(e) => jumpTo(e, hash)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[15px] font-medium transition-colors hover:border-slate-300 hover:bg-slate-50"
                style={{ color: NAVY }}
              >
                {label}
              </a>
            ))}
          </nav>

          <dl className="relative mt-11 grid grid-cols-2 gap-y-8 border-t border-slate-200 pt-10 sm:grid-cols-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-16 top-0 h-56 w-56 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(100,116,139,0.10), transparent 70%)' }}
            />
            {STATS.map(([n, label]) => (
              <div key={label} className="relative flex flex-col-reverse">
                <dt className="mt-1 text-[15px] text-slate-500">{label}</dt>
                <dd className="text-5xl font-extrabold tracking-tight sm:text-[3.4rem]" style={{ color: NAVY }}>
                  {n}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How the atlas is built */}
      <section className="px-6 pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1080px]">
          <SectionLabel>How the atlas is built</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: NAVY }}>
            Four levels, from a theme to a question someone can answer
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEVELS.map(([title, text], i) => (
              <li key={title} className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: CORAL }}>
                  Level {i + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold" style={{ color: NAVY }}>
                  {title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Themes */}
      <section id="themes" className="scroll-mt-28 bg-slate-50 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1080px]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Themes</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: NAVY }}>
                Where the atlas stands
              </h2>
              <p className="mt-3 text-[17px] text-slate-600">Five themes are mapped. Two more follow in order.</p>
            </div>
            <a
              href="#problems"
              onClick={(e) => jumpTo(e, '#problems')}
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[15px] font-medium transition-colors hover:border-[#E76758]/40 sm:self-auto"
              style={{ color: CORAL }}
            >
              Browse all {totalStatements} statements
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {atlas.themes.map((t) => (
              <ThemeCard key={t.key} theme={t} />
            ))}
            {IN_PREPARATION.map(([name, text]) => (
              <article key={name} className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 sm:p-7">
                <span className="inline-block rounded-full bg-slate-200/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                  In preparation
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-slate-600">{name}</h3>
                <p className="mt-3 leading-relaxed text-slate-500">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProblemStatements />

      {/* Kumaraguru ecosystem */}
      <section id="ecosystem" className="scroll-mt-28 bg-slate-50 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1080px]">
          <SectionLabel>Kumaraguru ecosystem</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: NAVY }}>
            Who is already working on these problems
          </h2>
          <p className="mt-3 max-w-2xl text-[17px] text-slate-600">{atlas.ki.note}</p>

          <h3 className="mt-10 text-xl font-semibold" style={{ color: NAVY }}>
            Across every theme
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {atlas.ki.cross.map((e) => (
              <EcoCard key={e.unit} e={e} />
            ))}
          </div>

          {atlas.themes.map((t) =>
            atlas.ki.themes[t.key]?.length ? (
              <div key={t.key}>
                <h3 className="mt-12 text-xl font-semibold" style={{ color: NAVY }}>
                  Already working in {t.name.toLowerCase()}
                </h3>
                <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {atlas.ki.themes[t.key].map((e) => (
                    <EcoCard key={e.unit} e={e} />
                  ))}
                </div>
              </div>
            ) : null,
          )}

          <h3 className="mt-12 text-xl font-semibold" style={{ color: NAVY }}>
            Beyond the atlas so far
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {atlas.ki.beyond.map((e) => (
              <EcoCard key={e.unit} e={e} />
            ))}
          </div>
        </div>
      </section>

      {/* How we research */}
      <section id="method" className="scroll-mt-28 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-[1080px]">
          <SectionLabel>How we research</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl" style={{ color: NAVY }}>
            One standard for every subtheme
          </h2>
          <p className="mt-3 max-w-2xl text-[17px] text-slate-600">
            The atlas follows one standard for every subtheme, so that a reader can trust each statement and a lead can
            start work from it.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {STANDARD.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
                <h3 className="text-lg font-semibold" style={{ color: NAVY }}>
                  {title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to lead */}
      <section
        className="px-6 py-20 text-white sm:py-24"
        style={{ background: 'linear-gradient(135deg, #1B2A47 0%, #2A4675 100%)' }}
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            Every statement here is an open problem, seeking a lead.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Students, faculty, partners and funders can take one up. RIACT names a lead researcher for each agenda as
            people join; until then the lead is marked as to be named.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#problems"
              onClick={(e) => jumpTo(e, '#problems')}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold transition-transform hover:-translate-y-0.5"
              style={{ color: NAVY }}
            >
              Find a problem to lead
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href="#method"
              onClick={(e) => jumpTo(e, '#method')}
              className="inline-flex items-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Read our research standard
            </a>
          </div>
          <p className="mt-8 text-sm text-white/70">
            Want to take one up?{' '}
            <Link to="/contact" className="font-semibold text-white underline underline-offset-4">
              Talk to us
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-10">
        <p className="mx-auto max-w-[1080px] text-sm leading-relaxed text-slate-500">
          Research Institute for Applied Collaborative Transformation (RIACT), Kumaraguru Institutions, Coimbatore.
          <br />
          Research versions, December 2026. Full three-reviewer review precedes publication.
        </p>
      </section>
    </main>
  );
}
