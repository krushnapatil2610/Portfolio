import { useEffect, useMemo } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { navLinks } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { ScrollProgress } from './components/ScrollProgress';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Leadership } from './components/Leadership';
import { CodingJourney } from './components/CodingJourney';
import { DesignGallery } from './components/DesignGallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { NotFound } from './pages/NotFound';

function PortfolioHome() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo || location.hash?.slice(1);
    if (!targetId) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.state, location.hash]);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Leadership />
      <CodingJourney />
      <DesignGallery />
      <Contact />
    </>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="app-shell">
      <CursorGlow />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      <main id="main-content" className="app-main">
        <Routes>
          <Route path="/" element={<PortfolioHome />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
