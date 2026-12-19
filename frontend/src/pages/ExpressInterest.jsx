import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';

/**
 * Express interest (/apply). Lists every programme with its real status (docs/website-standards.md,
 * sections 4 and 5). Only the MSW is open, for Express Interest. Whether other programmes open this
 * cycle is a decision for Brathikan (section 11); until then they show "Opening dates to be announced".
 */

const NAVY = '#0F2A44';
const CORAL = '#E76758';

const PROGRAMMES = [
  {
    title: 'Master of Social Work (MSW)',
    where: 'Kumaraguru College of Liberal Arts and Science (KCLAS)',
    status: 'Open for Express Interest',
    open: true,
    action: { label: 'Express interest', to: '/contact' },
  },
  {
    title: 'Diploma in Social Innovation',
    where: 'Two years, with a partner degree at Kumaraguru Institutions',
    status: 'Opening dates to be announced',
    action: { label: 'Learn more', to: '/programmes' },
  },
  {
    title: 'Diploma in Social Entrepreneurship',
    where: 'One year, full-time',
    status: 'Opening dates to be announced',
    action: { label: 'Learn more', to: '/programmes' },
  },
  {
    title: 'Certification in Social Innovation',
    where: 'One semester',
    status: 'Opening dates to be announced',
    action: { label: 'Learn more', to: '/programmes' },
  },
  {
    title: 'Field Internship',
    where: 'Variable duration',
    status: 'Rolling intake, write to us',
    action: { label: 'Write to us', href: 'mailto:info.riact@kct.ac.in' },
  },
];

function Action({ action, primary }) {
  const cls = `inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-colors ${
    primary ? 'bg-[#0F2A44] text-white hover:bg-[#153a5d]' : 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50'
  }`;
  const inner = (
    <>
      {action.label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </>
  );
  return action.href ? (
    <a href={action.href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link to={action.to} className={cls}>
      {inner}
    </Link>
  );
}

export default function ExpressInterest() {
  usePageMeta({
    name: 'Express interest',
    path: '/apply',
    description:
      'Express interest in RIACT programmes at Kumaraguru Institutions. The Master of Social Work at KCLAS is open now; other programme dates will be announced.',
  });

  return (
    <main className="bg-white px-6 pb-24 pt-32 text-slate-900 sm:pt-40">
      <div className="mx-auto max-w-4xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: CORAL }}>
          RIACT · Kumaraguru Institutions, Coimbatore
        </p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl" style={{ color: NAVY }}>
          Express interest
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
          Every RIACT programme follows one methodology. Here is where each one stands today. The Master of Social Work
          is open now; we will announce dates for the others on this page.
        </p>

        <ul className="mt-12 space-y-4">
          {PROGRAMMES.map((p) => (
            <li
              key={p.title}
              className={`flex flex-col gap-5 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${
                p.open ? 'border-[#E76758]/30 bg-[#FFF7F5]' : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    p.open ? 'bg-[#E76758] text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {p.status}
                </span>
                <h2 className="mt-3 text-xl font-semibold sm:text-2xl" style={{ color: NAVY }}>
                  {p.title}
                </h2>
                <p className="mt-1 text-slate-600">{p.where}</p>
              </div>
              <Action action={p.action} primary={p.open} />
            </li>
          ))}
        </ul>

        <p className="mt-10 text-slate-600">
          Not sure which fits?{' '}
          <Link to="/contact" className="font-semibold underline underline-offset-4" style={{ color: NAVY }}>
            Talk to us
          </Link>
        </p>
      </div>
    </main>
  );
}
