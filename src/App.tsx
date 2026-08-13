import { MotionConfig } from 'framer-motion';
import CursorGlow from './components/CursorGlow';
import NoiseOverlay from './components/NoiseOverlay';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { StripeDivider } from './components/Section';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Games from './sections/Games';
import Ugc from './sections/Ugc';
import About from './sections/About';
import Contact from './sections/Contact';

export default function App() {
  return (
    // reducedMotion="user" - Framer sam wylacza animacje transformacji,
    // gdy system prosi o ograniczenie ruchu.
    <MotionConfig reducedMotion="user">
      <a
        href="#games"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-ctl focus:border focus:border-white/20 focus:bg-void focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <NoiseOverlay />
      <CursorGlow />
      <Navbar />

      <main>
        <Hero />
        <StripeDivider />
        <Stats />
        <StripeDivider />
        <Games />
        <StripeDivider />
        <Ugc />
        <StripeDivider />
        <About />
        <StripeDivider />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
