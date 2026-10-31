import { useEffect } from 'react';

export default function ExpressionOfInterest() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Expression of Interest – Internship (REACT)';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <iframe
      src="/expression-of-interest.html"
      title="Expression of Interest – Internship (REACT)"
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  );
}
