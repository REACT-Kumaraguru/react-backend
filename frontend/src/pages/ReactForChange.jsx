import { useEffect } from 'react';

export default function ReactForChange() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'REACT for Change | A collaborative platform for change';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <iframe
      src="/reactforchange.html"
      title="REACT for Change"
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  );
}
