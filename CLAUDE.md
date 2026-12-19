# RIACT website (riact.in)

## Website standards

`docs/website-standards.md` is the standard for every change to public pages. Before writing or changing any copy, name, title, number or status:

- Take facts only from section 4 (source of truth). A fact that is not there becomes a visible `TEAM TO SUPPLY` gap, never a likely value.
- Leave items marked **Decision needed** (section 11) as they are, unless the log at the end of the report records Brathikan's decision.
- Write in the house style (section 10): British English, no em dashes, no colons in headings, positive framing, RIACT is "RIACT" or "the institute", never a centre; "fellowship" only for the RIACT Fellowship honour.
- Health, safety, environmental and performance claims need evidence beside them, or are worded as the design aim.
- Fix a fault in the shared component or template, then check every page that uses it (section 15).
- Run `npm run check:standards` before committing copy changes, and don't add new hits.
- Every page calls `usePageMeta` (`frontend/src/lib/usePageMeta.js`) with its own name, path and a 140 to 160 character description, and has exactly one h1.
- Every new or rebuilt page gets a row in the **Page quality register** in `docs/website-standards.md`, checked against the section 12 launch checklist. Update the row when the page changes.
- Check layout at a real 360-pixel phone width (headless Chrome can't go below 512 pixels; emulate a mobile viewport with puppeteer instead), plus tablet and desktop.
- When Brathikan gives a written instruction that changes the report, apply it and add a row to the log at the end of `docs/website-standards.md`.

## Research atlas

- Data lives in `frontend/src/data/researchAtlas.json` (themes, agendas, statements, ecosystem) and `frontend/src/data/research-agendas/<code>.json` (one full document per agenda). Update the atlas by replacing these files, never by editing figures into page code; the Research page computes its figures from the data.
- After an update, check the totals still match section 4 of the standards and that every statement still has a link target on its agenda page.

## Running and deploying

- Local copy of the whole site: `docker compose -f docker-compose.local.yml up -d --build`, then open http://localhost:8080 (local admin login is in that file).
- Pushing to `main` deploys to the live VPS through `.github/workflows/deploy.yml`.
