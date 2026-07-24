import { useState, useEffect } from 'react';
import ThreeBackground from './components/ThreeBackground';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import FloatingNav from './components/FloatingNav';
import Loader from './components/Loader';
import Footer from './components/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import TechStack from './components/sections/TechStack';
import Projects from './components/sections/Projects';
import GitHubSection from './components/sections/GitHubSection';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';
import { useLenis } from './hooks/useLenis';
import { ThemeProvider } from './hooks/useTheme';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useLenis();

  // Keyboard shortcut for command palette is handled inside FloatingNav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        // delegate to nav by clicking its button
        document.querySelector<HTMLButtonElement>('[data-cmd-trigger]')?.click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-bg text-ink noise">
        <Loader onDone={() => setLoaded(true)} />
      <ThreeBackground />
      <CustomCursor />
      <ScrollProgress />
      <FloatingNav />

      <main
        className={`transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <TechStack />
        <Projects />
        <GitHubSection />
        <Achievements />
        <Contact />
        <Footer />
      </main>
      </div>
    </ThemeProvider>
  );
}
