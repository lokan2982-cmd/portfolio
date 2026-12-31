import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../data/projects';

export function ManufacturingTransformation() {
  return (
    <section
      id="transformation"
      className="section-band-glow relative bg-transparent py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="section-label">Manufacturing Transformation</span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Featured Executive Case Studies
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slatecorp dark:text-slate-400 sm:text-base">
            Documented transformation initiatives spanning AGV internal logistics, international greenfield setup, Lean/TPM/SMED excellence, and workforce innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {caseStudies.map((cs, idx) => (
            <motion.article
              key={cs.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="executive-card group flex flex-col overflow-hidden rounded-2xl shadow-card"
            >
              <div className="relative h-44 w-full overflow-hidden bg-navy-900">
                <img
                  src={cs.image}
                  alt={cs.imageAlt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-gold/40 bg-navy-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-md">
                    {cs.number}
                  </span>
                  <span className="rounded-full border border-white/15 bg-navy-950/75 px-3 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-md">
                    {cs.category}
                  </span>
                </div>
                <p className="absolute bottom-3 right-4 text-[10px] uppercase tracking-wider text-slate-300/80">
                  Illustrative Visual
                </p>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between text-xs text-slatecorp dark:text-slate-400">
                  <span className="font-semibold text-corporate dark:text-gold">
                    {cs.organization}
                  </span>
                  <span className="font-stats font-semibold">{cs.period}</span>
                </div>

                <h3 className="mt-2 font-heading text-xl font-extrabold text-navy-900 dark:text-white">
                  {cs.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cs.overview}
                </p>

                {/* Documented Impact Pills */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {cs.impacts.slice(0, 2).map((imp) => (
                    <div
                      key={imp.label}
                      className="rounded-xl border border-slate-200/80 bg-offwhite px-3.5 py-2.5 dark:border-white/10 dark:bg-navy-900/70"
                    >
                      <p className="font-stats text-lg font-extrabold text-success">{imp.value}</p>
                      <p className="text-[11px] text-slatecorp dark:text-slate-400">{imp.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-corporate dark:bg-corporate dark:hover:bg-corporate-hover"
                  >
                    View Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
