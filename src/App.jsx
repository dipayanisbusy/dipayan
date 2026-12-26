import { MotionConfig, motion, useScroll } from 'framer-motion';
import Loader from './components/Loader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Work from './components/Work.jsx';
import Tools from './components/Tools.jsx';
import ClientPortal from './components/ClientPortal.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const { scrollYProgress } = useScroll();
  return (
    // reducedMotion="user" respects the visitor's accessibility setting
    <MotionConfig reducedMotion="user">
      <Loader />
      <a className="skip" href="#main">Skip to content</a>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Work />
        <Tools />
        <ClientPortal />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
