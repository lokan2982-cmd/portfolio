import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';

export function Education() {
  return (
    <section id="education" className="section-band-glow relative bg-transparent py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="section-label">Academic Foundation</span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Education
          </h2>
          <p className="mt-3 text-sm text-slatecorp dark:text-slate-400">
            Progressive mechanical engineering journey from hands-on technical foundation to degree qualification.
          </p>
        </div>

        {/* Desktop Connecting Timeline Bar */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-[26px] hidden h-[2px] bg-gradient-to-r from-gold via-corporate/60 to-gold/30 md:block"
          />

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
            {educationList.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="executive-card relative flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold/35 bg-navy-900 text-gold shadow-sm dark:bg-gold/15">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-stats text-xs font-bold text-navy-900 dark:border-gold/30 dark:bg-gold/10 dark:text-gold">
                    {edu.period}
                  </span>
                </div>

                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slatecorp dark:text-slate-400">
                  {edu.level}
                </p>
                <h3 className="mt-1 font-heading text-lg font-extrabold text-navy-900 dark:text-white">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {edu.institution}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
