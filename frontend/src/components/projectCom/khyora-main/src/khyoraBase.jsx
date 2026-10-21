import { createContext, useContext } from 'react';
import { Link } from 'react-router-dom';

/* Khyora ships two ways: as its own site (served at "/") and mounted inside
   react-backend at "/projects/khyora". Every internal link is written as the
   standalone path ("/products/flushable-tissue") and gets the mount point
   prefixed here, so neither build needs its own copy of the link targets. */
const KhyoraBaseContext = createContext('');

export function KhyoraBaseProvider({ base = '', children }) {
  return <KhyoraBaseContext.Provider value={base}>{children}</KhyoraBaseContext.Provider>;
}

export function useKhyoraBase() {
  return useContext(KhyoraBaseContext);
}

export function withBase(base, path) {
  const suffix = path === '/' ? '' : path;
  return `${base}${suffix}` || '/';
}

/* Drop-in for react-router's <Link> that resolves against the mount point. */
export default function KLink({ to, children, ...rest }) {
  const base = useKhyoraBase();
  return <Link to={withBase(base, to)} {...rest}>{children}</Link>;
}
