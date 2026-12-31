import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Cpu,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Monitor,
  Phone,
  Settings,
} from 'lucide-react';
import { profile } from '../data/profile';

const roles = [
  'Manufacturing Leader.',
  'PPC & Supply Chain Expert.',
  'Industry 4.0 Strategist.',
  'Operational Excellence Driver.',
  'AI & Analytics Enthusiast.',
];

function TypewriterRole() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, displayed.length + 1);
          setDisplayed(next);
          if (next === current) {
            setTimeout(() => setDeleting(true), 1600);
          }
        } else {
          const next = current.slice(0, displayed.length - 1);
          setDisplayed(next);
          if (next.length === 0) {
            setDeleting(false);
            setRoleIdx((prev) => (prev + 1) % roles.length);
          }
        }
      },
      deleting ? 34 : 62
    );
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <span className="inline-flex items-center text-mint">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="animate-caret ml-0.5 inline-block h-[1.05em] w-[2px] bg-mint/90 align-middle"
      />
    </span>
  );
}

export function Hero() {
  const [imgError, setImgError] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-transparent text-navy-900 dark:text-white"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Clean Reference Hero Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-mint sm:text-[13px]">
              Welcome to my space
            </p>

            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-900 dark:text-white sm:text-5xl lg:text-[4rem]">
              Hi, I&apos;m{' '}
              <span className="text-teal-600 dark:text-mint">N. Lokesh</span>
            </h1>

            <p className="mt-4 min-h-[2.2rem] font-heading text-xl font-bold text-slate-700 dark:text-slate-300 sm:text-2xl lg:text-[1.75rem]">
              I am a <TypewriterRole />
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[17px]">
              Results-driven PPC &amp; Manufacturing Leader with 19+ years across automotive and
              semiconductor industries. Driving operational excellence, greenfield profitability,
              Industry 4.0 automation, and data-driven analytics.
            </p>

            {/* 3 Matching Reference Action Controls */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={profile.resumePath}
                download="N-Lokesh-Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-full bg-mint px-7 py-3.5 text-sm font-bold text-[#061214] shadow-[0_8px_28px_rgba(30,209,161,0.35)] transition hover:-translate-y-0.5 hover:bg-mint-soft focus:outline-none focus:ring-2 focus:ring-mint/60"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-300 bg-white/85 px-7 py-3.5 text-sm font-semibold text-navy-900 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-mint hover:text-teal-600 dark:border-white/15 dark:bg-[#101828]/85 dark:text-white dark:hover:border-mint/50 dark:hover:text-mint focus:outline-none focus:ring-2 focus:ring-mint/50"
              >
                <Monitor className="h-4 w-4" />
                View Projects
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group inline-flex items-center gap-2 border-b-2 border-mint px-1 py-2 text-sm font-semibold text-navy-900 transition hover:text-teal-600 dark:text-white dark:hover:text-mint focus:outline-none focus:ring-2 focus:ring-mint/40 rounded"
              >
                <Mail className="h-4 w-4 transition group-hover:scale-110" />
                Contact Me
              </button>
            </div>

            {/* Subtle Verified Contact / Social Row */}
            <div className="mt-10 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-mint/60 hover:text-mint"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-mint/60 hover:text-mint"
                >
                  <Github className="h-4 w-4" />
                </a>
              ) : (
                <span
                  title="GitHub profile URL pending"
                  className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.015] text-slate-600"
                >
                  <Github className="h-4 w-4" />
                </span>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-slate-300 transition hover:border-mint/60 hover:text-mint"
              >
                <Mail className="h-3.5 w-3.5 text-mint" />
                <span className="hidden sm:inline">{profile.email}</span>
              </a>
              <a
                href={profile.phoneHref}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-slate-300 transition hover:border-mint/60 hover:text-mint"
              >
                <Phone className="h-3.5 w-3.5 text-mint" />
                <span className="hidden sm:inline">{profile.phone}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Larger Tall Executive Portrait with Emerald Glow & Orbiting Pill Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-[360px] items-center justify-center lg:col-span-5 lg:ml-auto lg:mr-2 lg:max-w-[440px]"
          >
            {/* Outer Soft Emerald Glow Aura */}
            <div className="pointer-events-none absolute h-[106%] w-[108%] rounded-[999px] bg-[radial-gradient(ellipse_at_center,rgba(30,209,161,0.38)_0%,rgba(20,184,166,0.12)_48%,transparent_72%)] blur-2xl" />

            {/* Taller Executive Portrait Frame (Full Longer Portrait Silhouette) */}
            <div className="relative aspect-[11/16] w-[290px] overflow-hidden rounded-[999px] border-2 border-white/15 bg-navy-900 shadow-[0_0_70px_rgba(30,209,161,0.3)] sm:w-[340px] lg:w-[375px]">
              {!imgError ? (
                <img
                  src={profile.profileImage}
                  alt="Executive portrait of N. Lokesh"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-navy-900 font-heading text-6xl font-extrabold text-mint">
                  NL
                </div>
              )}
            </div>

            {/* Orbiting Pill Badge 1 — Top Left */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="animate-float-slow absolute -left-2 top-[14%] inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0F1729]/95 px-4 py-2 text-xs font-bold text-white shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-md sm:-left-6"
            >
              <Settings className="h-3.5 w-3.5 text-mint" />
              <span>PPC Leader</span>
            </motion.div>

            {/* Orbiting Pill Badge 2 — Bottom Left */}
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="animate-float-slower absolute -left-1 bottom-[14%] inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0F1729]/95 px-4 py-2 text-xs font-bold text-white shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-md sm:-left-5"
            >
              <Cpu className="h-3.5 w-3.5 text-mint" />
              <span>Industry 4.0</span>
            </motion.div>

            {/* Orbiting Pill Badge 3 — Right Middle */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="animate-float-slow absolute -right-2 top-[60%] inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0F1729]/95 px-4 py-2 text-xs font-bold text-white shadow-[0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-md sm:-right-6"
            >
              <Briefcase className="h-3.5 w-3.5 text-mint" />
              <span>19+ Yrs Exp</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
