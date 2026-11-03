import { useEffect } from 'react';

export default function Conference() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'SWSTEAM 2027 — First International Conference';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <iframe
      src="/conference.html"
      title="SWSTEAM 2027 — First International Conference"
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  );
}
