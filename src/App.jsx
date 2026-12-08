import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StackBand from './components/StackBand';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import NotFound from './components/NotFound';
import { ProximityController } from './components/ProximityText';

export default function App() {
  const isHome = window.location.pathname === '/' || window.location.pathname === '/index.html';

  // Smooth, weighted scrolling (skipped for people who prefer reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -72 }, autoRaf: true });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  if (!isHome) {
    document.title = 'Page not found | Inkaran Kanagalingam';
    return (
      <div className="min-h-screen bg-night text-bone">
        <NotFound />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-night text-bone">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-turmeric focus:px-4 focus:py-2 focus:text-night"
      >
        Skip to content
      </a>
      <ProximityController />
      <CommandPalette />
      <Navbar />
      <main>
        <Hero />
        <StackBand />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
