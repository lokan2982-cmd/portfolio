import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { professionalDevelopment } from '../data/education';

export function ProfessionalDevelopment() {
  return (
    <section
      id="development"
      className="section-band-glow relative bg-transparent py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="executive-card overflow-hidden rounded-3xl shadow-card"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative h-48 overflow-hidden bg-navy-900 lg:col-span-4 lg:h-auto lg:min-h-[240px]">
              <img
                src={professionalDevelopment.image}
                alt={professionalDevelopment.imageAlt}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/90 via-navy-950/35 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-navy-950/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  {professionalDevelopment.status}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-300">
                  Illustrative Visual
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-9 lg:col-span-8">
              <span className="section-label">Continuous Learning</span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
                {professionalDevelopment.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                <span className="font-bold text-corporate dark:text-gold">
                  {professionalDevelopment.institution}
                </span>
                <span className="text-slate-400">•</span>
                <span className="font-stats font-semibold text-slate-700 dark:text-slate-300">
                  {professionalDevelopment.duration}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {professionalDevelopment.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {professionalDevelopment.focusPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-navy-900 dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
