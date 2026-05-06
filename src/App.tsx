import { useState, useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
import { useLenis } from './hooks/useLenis';
import GradientMesh from './components/GradientMesh';
import Navigation from './components/Navigation';
import FloatingSocials from './components/FloatingSocials';
import PageLoader from './components/PageLoader';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Learning from './sections/Learning';
import Contact from './sections/Contact';

export default function App() {
  const { isDark, toggle } = useTheme();
  const [loaded, setLoaded] = useState(false);
  useLenis();

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <PageLoader onComplete={handleLoadComplete} />
      <GradientMesh />
      <Navigation isDark={isDark} toggleTheme={toggle} />
      <FloatingSocials />

      <main
        className="relative"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        <Hero />
        <div style={{ marginTop: 'var(--section-gap)' }}>
          <About />
        </div>
        <div style={{ marginTop: 'var(--section-gap)' }}>
          <Skills />
        </div>
        <div style={{ marginTop: 'var(--section-gap)' }}>
          <Projects />
        </div>
        <div style={{ marginTop: 'var(--section-gap)' }}>
          <Experience />
        </div>
        <div style={{ marginTop: 'var(--section-gap)' }}>
          <Learning />
        </div>
        <div style={{ marginTop: 'var(--section-gap)' }}>
          <Contact />
        </div>
      </main>
    </>
  );
}
