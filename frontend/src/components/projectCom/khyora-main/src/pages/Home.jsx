import Chrome from '../components/Chrome.jsx';
import Nav from '../components/Nav.jsx';
import HomeHero from '../sections/HomeHero.jsx';
import HomeIntro from '../sections/HomeIntro.jsx';
import HomeSolution from '../sections/HomeSolution.jsx';
import Footer from '../sections/Footer.jsx';

export default function Home() {
  return (
    <Chrome>
      <Nav />
      <main id="top">
        <HomeHero />
        <HomeIntro />
        <HomeSolution />
        <Footer />
      </main>
    </Chrome>
  );
}
