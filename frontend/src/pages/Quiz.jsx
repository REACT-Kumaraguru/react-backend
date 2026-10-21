import React from 'react';

/** The quiz itself is a self-contained static page (its own styles/script) —
 * served from public/quiz-content.html and embedded here rather than ported
 * into a React component, so its logic runs exactly as authored. */
export default function Quiz() {
  return (
    <iframe
      src="/quiz-content.html"
      title="Quiz"
      style={{ display: 'block', width: '100vw', height: '100vh', border: 'none' }}
    />
  );
}
