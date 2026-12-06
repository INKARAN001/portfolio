import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PROFILE } from './data/portfolioData';

const DEFAULT_GITHUB_STATS = {
  public_repos: 9,
  followers: 5,
};

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [githubStats, setGithubStats] = useState(DEFAULT_GITHUB_STATS);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setGithubStats({
            public_repos: data.public_repos,
            followers: data.followers ?? DEFAULT_GITHUB_STATS.followers,
          });
        }
      })
      .catch(() => {
        // Keep static fallback stats when offline or rate-limited
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-slate-900 transition-colors duration-200 dark:bg-[#08091a] dark:text-slate-100">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <Hero githubStats={githubStats} />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
