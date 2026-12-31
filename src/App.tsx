import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ScrollProgress } from './components/ScrollProgress';
import { ParticleNetworkBackground } from './components/ParticleNetworkBackground';
import { Home } from './pages/Home';
import { ProjectDetails } from './pages/ProjectDetails';
import { CaseStudyDetails } from './pages/CaseStudyDetails';
import { NotFound } from './pages/NotFound';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename="/portfolio">
        <div className="relative min-h-screen text-navy-900 dark:text-slate-100">
          {/* Unified First-Page Constellation Background Across ALL Pages & Sections */}
          <ParticleNetworkBackground theme={theme} />

          <div className="relative z-10">
            <ScrollProgress />
            <Navbar theme={theme} onToggleTheme={toggleTheme} />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetails />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
            <BackToTop />
          </div>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
