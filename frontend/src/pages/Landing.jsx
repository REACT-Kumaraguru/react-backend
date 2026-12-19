import React from 'react';
import HomeLanding from '../components/Landing Components/HomeLanding';
import { usePageMeta } from '../lib/usePageMeta';

/** Site home (`/`) — full landing experience */
export const Landing = () => {
  usePageMeta({
    name: 'Home',
    path: '/',
    description:
      'RIACT, the Research Institute for Applied Collaborative Transformation at Kumaraguru Institutions, Coimbatore, works on choosing the right problem first.',
  });
  return <HomeLanding />;
};
