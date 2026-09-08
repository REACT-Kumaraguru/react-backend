import { useEffect } from 'react';

export default function TheEngineersFrame() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "The Engineer's Frame — Photography Contest, Engineering Day 2026";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <iframe
      src="/the-engineers-frame.html"
      title="The Engineer's Frame — Photography Contest, Engineering Day 2026"
      style={{ display: 'block', width: '100%', height: '100vh', border: 0 }}
    />
  );
}
