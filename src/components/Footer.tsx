import { Github, Linkedin, Mail } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';

const quickLinks = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLink = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-mint/25 bg-white/75 text-slate-600 backdrop-blur-md dark:bg-[#060A14]/75 dark:text-slate-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-70" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(37,99,235,0.16),transparent_70%)] blur-2xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-gold/50 bg-navy-900 font-heading text-base font-extrabold text-white">
                NL
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <div>
                <p className="font-heading text-lg font-extrabold tracking-wide text-navy-900 dark:text-white">
                  {profile.name}
                </p>
                <p className="text-[11px] font-medium text-teal-600 dark:text-gold">
                  Executive Portfolio
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm font-medium text-slate-800 dark:text-slate-200">
              {profile.designation}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Manufacturing Excellence | Operational Leadership | Industry 4.0 | Artificial Intelligence
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              Quick Links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleLink(link.id)}
                    className="text-slate-600 transition hover:text-teal-600 dark:text-slate-300 dark:hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
              Connect
            </p>
            <div className="mt-4 flex items-center gap-3">
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-corporate-light hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-corporate-light hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
              ) : (
                <span
                  title="GitHub URL pending"
                  className="inline-flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-slate-600"
                >
                  <Github className="h-4 w-4" />
                </span>
              )}
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              {profile.email}
              <br />
              {profile.phone}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {year} N. Lokesh. All Rights Reserved.</p>
          <p className="text-[11px] text-slate-500">
            Factual portfolio built strictly from verified resume credentials.
          </p>
        </div>
      </div>
    </footer>
  );
}
