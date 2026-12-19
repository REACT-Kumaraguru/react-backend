import { useEffect } from 'react';

/**
 * Per-page title, description, canonical and link-preview tags (docs/website-standards.md, section 8).
 * Title pattern: "Page name, RIACT, Kumaraguru Institutions". Description: 140 to 160 characters.
 * Restores the previous head when the page unmounts.
 */
const SITE = 'https://riact.in';
const IMAGE = `${SITE}/logo.png`;

function upsert(selector, create) {
  let el = document.head.querySelector(selector);
  const existed = !!el;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return { el, existed };
}

export function usePageMeta({ name, description, path }) {
  useEffect(() => {
    const title = `${name}, RIACT, Kumaraguru Institutions`;
    const url = `${SITE}${path}`;
    const tags = [
      ['meta[name="description"]', { name: 'description' }, description],
      ['meta[property="og:title"]', { property: 'og:title' }, title],
      ['meta[property="og:description"]', { property: 'og:description' }, description],
      ['meta[property="og:url"]', { property: 'og:url' }, url],
      ['meta[property="og:image"]', { property: 'og:image' }, IMAGE],
      ['meta[name="twitter:title"]', { name: 'twitter:title' }, title],
      ['meta[name="twitter:description"]', { name: 'twitter:description' }, description],
      ['meta[name="twitter:image"]', { name: 'twitter:image' }, IMAGE],
    ];

    const previousTitle = document.title;
    document.title = title;

    const restore = tags.map(([selector, attrs, content]) => {
      const { el, existed } = upsert(selector, () => Object.assign(document.createElement('meta'), attrs));
      if (attrs.property) el.setAttribute('property', attrs.property);
      const previous = el.getAttribute('content');
      el.setAttribute('content', content);
      return () => (existed ? el.setAttribute('content', previous) : el.remove());
    });

    const { el: canonical, existed: hadCanonical } = upsert('link[rel="canonical"]', () =>
      Object.assign(document.createElement('link'), { rel: 'canonical' }),
    );
    const previousHref = canonical.getAttribute('href');
    canonical.setAttribute('href', url);

    return () => {
      document.title = previousTitle;
      restore.forEach((fn) => fn());
      if (hadCanonical) canonical.setAttribute('href', previousHref);
      else canonical.remove();
    };
  }, [name, description, path]);
}
