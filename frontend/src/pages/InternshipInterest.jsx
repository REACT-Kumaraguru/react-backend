import { useEffect } from 'react';

/** RIACT internship expression of interest — standalone page in public/, posts to /api/internship. */
export default function InternshipInterest() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'RIACT Internships | Kumaraguru Institutions';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <iframe
      src="/riact-internship.html"
      title="RIACT Internships – Expression of Interest"
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  );
}
