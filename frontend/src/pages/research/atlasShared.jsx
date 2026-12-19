import atlas from '../../data/researchAtlas.json';

/** Shared by the Research atlas page and the agenda pages. */

export const NAVY = '#14233F';
export const CORAL = '#E76758';
export const CARD_SHADOW = 'shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)]';

/** Shown on every agenda until a lead is appointed (section 7). Title per section 4. */
export const AGENDA_LEAD = 'Lead researcher, to be named · Brathikan, Founding Head, RIACT';

export const totalStatements = atlas.docs.reduce((n, d) => n + d.stmts.length, 0);
export const totalReferences = atlas.docs.reduce((n, d) => n + d.nrefs, 0);

/** "W.WH" → "/research/W-WH" */
export const agendaPath = (code) => `/research/${code.replace(/\./g, '-')}`;
export const docsForTheme = (key) => atlas.docs.filter((d) => d.theme === key);
export const themeByKey = (key) => atlas.themes.find((t) => t.key === key);

export const SectionLabel = ({ children }) => (
  <p className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: CORAL }}>
    {children}
  </p>
);
