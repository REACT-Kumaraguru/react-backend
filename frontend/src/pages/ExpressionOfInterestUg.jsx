import { useEffect } from 'react';

export default function ExpressionOfInterestUg() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Expression of Interest – UG Internship (REACT)';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <iframe
      src="/expression-of-interest-ug.html"
      title="Expression of Interest – UG Internship (REACT)"
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  );
}
