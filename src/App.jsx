import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StackBand from './components/StackBand';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-night text-bone">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-turmeric focus:px-4 focus:py-2 focus:text-night"
      >
        Skip to content
      </a>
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
