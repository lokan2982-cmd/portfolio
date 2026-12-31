import { motion } from 'framer-motion';
import { Compass, CheckCircle2, Globe2, Award } from 'lucide-react';
import { profile } from '../data/profile';

export function About() {
  return (
    <section id="about" className="relative bg-transparent py-24 overflow-hidden">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Illustrative Command Center Visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-navy-800 shadow-executive dark:border-white/10 dark:shadow-executive-dark">
                <div className="h-52 w-full overflow-hidden sm:h-56">
                  <img
                    src={profile.aboutImage}
                    alt="Illustrative modern manufacturing operations command center overlooking an automated production floor"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-white/10 bg-navy-900/95 px-4 py-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <Globe2 className="h-3.5 w-3.5 text-gold" />
                    India &amp; Vietnam Operations
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400">
                    Illustrative Visual
                  </span>
                </div>
              </div>

              {/* Supporting Credential Strip */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="executive-card rounded-xl p-4">
                  <Award className="h-4 w-4 text-corporate dark:text-gold" />
                  <p className="mt-2 font-stats text-lg font-extrabold text-navy-900 dark:text-white">
                    2 Sectors
                  </p>
                  <p className="text-xs text-slatecorp dark:text-slate-400">
                    Automotive &amp; Semiconductor
                  </p>
                </div>
                <div className="executive-card rounded-xl p-4">
                  <Compass className="h-4 w-4 text-corporate dark:text-gold" />
                  <p className="mt-2 font-stats text-lg font-extrabold text-navy-900 dark:text-white">
                    End-to-End
                  </p>
                  <p className="text-xs text-slatecorp dark:text-slate-400">
                    PPC, Supply Chain &amp; Industry 4.0
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Executive Profile Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            <span className="section-label">Professional Profile</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
              Building Excellence Through Leadership, Innovation &amp; Technology
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Mission Box */}
            <div className="relative mt-8 overflow-hidden rounded-2xl border border-gold/30 border-l-4 border-l-gold bg-white p-6 shadow-card dark:bg-navy-800/85">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-0 font-heading text-8xl font-extrabold leading-none text-gold/10 select-none"
              >
                &rdquo;
              </span>
              <p className="relative text-[11px] font-bold uppercase tracking-[0.2em] text-corporate dark:text-gold">
                Professional Mission
              </p>
              <p className="relative mt-2 text-sm font-medium leading-relaxed text-navy-900 dark:text-slate-100 sm:text-base">
                &ldquo;{profile.mission}&rdquo;
              </p>
            </div>

            {/* Focus Areas */}
            <div className="mt-8">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slatecorp dark:text-slate-400">
                Professional Focus
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {profile.focusAreas.map((focus) => (
                  <div
                    key={focus}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm font-medium text-navy-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
