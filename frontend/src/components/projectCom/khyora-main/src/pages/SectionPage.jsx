import Chrome from '../components/Chrome.jsx';
import Nav from '../components/Nav.jsx';
import Footer from '../sections/Footer.jsx';

/* Shared shell for the dedicated section pages: nav + that section's
   content + the site footer, matching Home's structure. */
export default function SectionPage({ children, closingStatement }) {
  return (
    <Chrome>
      <Nav />
      <main id="top">
        {children}
        <Footer closingStatement={closingStatement} />
      </main>
    </Chrome>
  );
}
