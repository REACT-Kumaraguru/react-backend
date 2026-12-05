import { useEffect } from 'react';

export default function IntakeA() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'RIACT — Lead Something';

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <iframe
      src="/intake-a.html"
      title="RIACT — Lead Something"
      style={{ display: 'block', width: '100%', height: '100vh', border: 0 }}
    />
  );
}
