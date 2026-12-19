#!/usr/bin/env node
/**
 * Runs the section 15 searches from docs/website-standards.md over the site source.
 * Report only: every hit needs a fix or a written reason to keep it.
 *
 *   npm run check:standards              summary + first 5 hits per pattern
 *   npm run check:standards -- --all     every hit
 *   npm run check:standards -- P2 P6     only those patterns
 *   npm run check:standards -- src/pages/About.jsx   only files whose path contains this
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCAN = ['frontend/src', 'frontend/public', 'frontend/index.html'];
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git']);
const EXTS = new Set(['.js', '.jsx', '.ts', '.tsx', '.html', '.md', '.json', '.css']);

const PATTERNS = [
  ['P1', 'Internal notes', /placeholder|finali[sz]e|TBD|TODO|lorem|\(team|XXX/],
  ['P2', 'Old name and addresses', /\bREACT\b|react\.kumaraguru|reactfellowship|react\.kct|react\.tribe|react-ki|Centre for RIACT|RIACT Centre/],
  ['P3', 'Admissions shown as open', /Apply Now|applications are open|[Cc]ohort|intake opens/],
  ['P4', '"Fellow" for programmes', /[Ff]ellow/],
  ['P6', 'Em dashes', /—/],
  ['P7', 'Figures with no source', /[0-9][0-9.,]*\s?(%|B\b|billion|million|lakh|crore|°C|kg|x\b)/],
  ['P8', 'Absolute or hype claims', /\b(ever|never|zero|eliminates|world's|next generation|breakthrough|revolutionary|aerospace|truly|rash-free|waste-free)\b/i],
  ['P9', 'Sample data shown as live', /LIVE|real-time|tracked/],
  ['P12', 'Personal email addresses', /@gmail\.com|@yahoo|@hotmail/],
  ['P14', 'American spelling', /\b[Pp]rogram\b|organization|\bcenter\b/],
  ['P5', 'Copy from other projects', /Green Loop|leap forward|renewable thinking/],
];

const args = process.argv.slice(2);
const showAll = args.includes('--all');
const onlyIds = args.filter((a) => /^P\d+$/.test(a));
const pathFilters = args.filter((a) => !a.startsWith('--') && !/^P\d+$/.test(a)).map((a) => a.replace(/\\/g, '/'));
const active = PATTERNS.filter(([id]) => !onlyIds.length || onlyIds.includes(id));

function* walk(p) {
  const full = path.join(root, p);
  if (!fs.existsSync(full)) return;
  const stat = fs.statSync(full);
  if (stat.isFile()) {
    if (EXTS.has(path.extname(p))) yield p;
    return;
  }
  for (const name of fs.readdirSync(full)) {
    if (SKIP_DIRS.has(name)) continue;
    yield* walk(path.posix.join(p, name));
  }
}

const hits = new Map(active.map(([id]) => [id, []]));
for (const dir of SCAN) {
  for (const file of walk(dir)) {
    if (pathFilters.length && !pathFilters.some((f) => file.includes(f))) continue;
    const lines = fs.readFileSync(path.join(root, file), 'utf8').split(/\r?\n/);
    lines.forEach((raw, i) => {
      if (raw.length > 2000) return; // minified or embedded data
      // Ignore styling code (Tailwind classes, inline styles), which is not page copy.
      const line = raw
        .replace(/className=("[^"]*"|\{`[^`]*`\})/g, '')
        .replace(/style=\{\{.*?\}\}/g, '')
        .replace(/(linear|radial)-gradient\([^;'"]*\)/g, '');
      for (const [id, , re] of active) {
        if (re.test(line)) hits.get(id).push(`${file}:${i + 1}  ${raw.trim().slice(0, 140)}`);
      }
    });
  }
}

let total = 0;
for (const [id, label] of active) {
  const list = hits.get(id);
  total += list.length;
  console.log(`\n${id}  ${label}: ${list.length} hit${list.length === 1 ? '' : 's'}`);
  for (const h of showAll ? list : list.slice(0, 5)) console.log(`   ${h}`);
  if (!showAll && list.length > 5) console.log(`   … ${list.length - 5} more (use --all)`);
}
console.log(`\n${total} hits in total. Rules: docs/website-standards.md, section 15.`);
