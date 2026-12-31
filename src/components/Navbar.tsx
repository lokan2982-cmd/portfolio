import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Theme } from '../hooks/useTheme';
import { useActiveSection } from '../hooks/useActiveSection';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const sectionIds = navLinks.map((n) => n.id);

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(sectionIds, 140);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isHomePage = location.pathname === '/';

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled || !isHomePage
          ? 'border-b border-slate-200/80 bg-white/92 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1220]/95'
          : 'border-b border-white/[0.06] bg-[#0B1220]/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Clean Bold Mint Name (Matches Reference) */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-heading text-xl font-extrabold tracking-tight text-mint transition hover:text-mint-soft focus:outline-none focus:ring-2 focus:ring-mint/50 rounded-md"
          aria-label="Go to top — N. Lokesh Portfolio"
        >
          N. Lokesh
        </button>

        {/* Center: Clean Horizontal Links with Mint Active Underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = isHomePage && activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative py-2 text-[14px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-mint/40 rounded ${
                  isActive
                    ? scrolled || !isHomePage
                      ? 'text-navy-900 dark:text-white'
                      : 'text-white'
                    : scrolled || !isHomePage
                    ? 'text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-mint shadow-[0_0_8px_rgba(30,209,161,0.6)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Circular Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition focus:outline-none focus:ring-2 focus:ring-mint/50 ${
              scrolled || !isHomePage
                ? 'border-slate-300 bg-slate-50 text-navy-900 hover:border-mint hover:text-teal-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-mint dark:hover:text-mint'
                : 'border-white/15 bg-white/[0.04] text-white hover:border-mint hover:text-mint'
            }`}
          >
            {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition lg:hidden ${
              scrolled || !isHomePage
                ? 'border-slate-300 bg-slate-50 text-navy-900 dark:border-white/15 dark:bg-white/[0.04] dark:text-white'
                : 'border-white/15 bg-white/[0.04] text-white'
            }`}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-slate-200 bg-white/98 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1220]/98 lg:hidden"
          >
            <div className="space-y-1 px-4 pb-5 pt-3">
              {navLinks.map((link) => {
                const isActive = isHomePage && activeId === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-mint/10 text-teal-700 dark:text-mint'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
