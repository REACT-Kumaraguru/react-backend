import React, { useEffect } from 'react';
import KhyoraApp from '../khyora-main/src/App.jsx';
import { KhyoraBaseProvider } from '../khyora-main/src/khyoraBase.jsx';
import '../khyora-main/src/styles/khyora.css';

/* Embeds the standalone Khyora site (khyora-main) into react-backend.
   khyora-main/src/main.jsx and index.css are the standalone entry points and
   are deliberately NOT imported here — index.css carries `@import "tailwindcss"`
   plus global body rules the host app already provides. We pull in only the
   design system, which is scoped to `.khyora-page` (the wrapper div KhyoraApp
   renders), so none of Khyora's tokens, reset, or `cursor:none` escape onto the
   rest of the site.

   Mounted under <Route path="/projects/khyora/*">; KhyoraApp's own route paths
   are relative, and BASE prefixes its internal links. */
const BASE = '/projects/khyora';

export const Khyora = () => {
  /* Khyora's fluid type scale assumes a 100% root font size; the host sets
     html{font-size:118%}. Scoped in time to this page — reverted on unmount. */
  useEffect(() => {
    document.documentElement.classList.add('khyora-embed');
    return () => document.documentElement.classList.remove('khyora-embed');
  }, []);

  return (
    <KhyoraBaseProvider base={BASE}>
      <KhyoraApp />
    </KhyoraBaseProvider>
  );
};

export default Khyora;
