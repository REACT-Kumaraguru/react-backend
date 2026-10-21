import { useEffect } from 'react';

export default function HostelHackathon() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Lights On — Hostel Hackathon at Kumaraguru';

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <iframe
      src="/hostel-hackathon.html"
      title="Lights On — Hostel Hackathon at Kumaraguru"
      style={{ display: 'block', width: '100%', height: '100vh', border: 0 }}
    />
  );
}
