import KLink from '../khyoraBase.jsx';

/* Navbar/footer section links always route to that section's dedicated
   page (URL gets the section's slug), regardless of which page you're on. */
export default function SectionLink({ path, className, children, ...rest }) {
  return <KLink to={path} className={className} {...rest}>{children}</KLink>;
}
