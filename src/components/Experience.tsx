import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ChevronDown, Globe2, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';

export function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>('renault-group');

  return (
    <section
      id="experience"
      className="section-band-glow relative bg-transparent py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="section-label">Career Timeline</span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            A Journey of Leadership, Growth &amp; Manufacturing Excellence
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slatecorp dark:text-slate-400 sm:text-base">
            From foundational chassis line training to leading international greenfield semiconductor operations and automotive Futuready transformation programs.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative space-y-8 before:absolute before:left-[18px] before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-gold before:via-corporate/50 before:to-slate-300/30 dark:before:to-white/10 md:before:left-8">
          {experiences.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="relative pl-12 md:pl-20"
              >
                {/* Timeline Node */}
                <div
                  className={`absolute left-0 top-6 flex h-9 w-9 items-center justify-center rounded-full border-2 text-[11px] font-stats font-extrabold transition md:left-[14px] md:h-10 md:w-10 ${
                    idx === 0
                      ? 'border-gold bg-navy-900 text-gold shadow-gold'
                      : exp.isInternational
                      ? 'border-corporate bg-corporate text-white'
                      : 'border-slate-300 bg-white text-navy-900 dark:border-white/25 dark:bg-navy-800 dark:text-slate-200'
                  }`}
                >
                  {exp.order}
                </div>

                {/* Company Card */}
                <div className="executive-card overflow-hidden rounded-2xl shadow-card">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Visual Column */}
                    <div className="relative h-44 w-full overflow-hidden bg-navy-900 lg:col-span-3 lg:h-full lg:min-h-[190px]">
                      <img
                        src={exp.image}
                        alt={exp.imageAlt}
                        className="h-full w-full object-cover transition duration-700 hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-navy-950/20 lg:to-navy-950/75" />

                      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/20 bg-navy-950/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                          {exp.industryTag}
                        </span>
                        {exp.isInternational && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-gold/50 bg-gold/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-950">
                            <Globe2 className="h-3 w-3" />
                            International
                          </span>
                        )}
                      </div>

                      <p className="absolute bottom-3 left-4 text-[10px] font-medium uppercase tracking-wider text-slate-300/85">
                        Illustrative Industry Visual
                      </p>
                    </div>

                    {/* Content Column */}
                    <div className="flex flex-col p-6 sm:p-7 lg:col-span-9">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-corporate dark:text-gold">
                            Experience {exp.order}
                          </p>
                          <h3 className="mt-1 font-heading text-xl font-extrabold text-navy-900 dark:text-white sm:text-2xl">
                            {exp.company}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                            {exp.designation}
                          </p>
                        </div>

                        <div className="flex flex-col items-start gap-1 text-xs sm:items-end">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-stats font-bold text-navy-900 dark:border-white/15 dark:bg-white/[0.05] dark:text-white">
                            <Calendar className="h-3.5 w-3.5 text-corporate dark:text-gold" />
                            {exp.period}
                          </span>
                          <span className="inline-flex items-center gap-1 text-slatecorp dark:text-slate-400">
                            <MapPin className="h-3.5 w-3.5" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {exp.summary}
                      </p>

                      {/* Key Metric Strip */}
                      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {exp.keyMetrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-slate-200/80 bg-offwhite px-3 py-2.5 dark:border-white/10 dark:bg-navy-900/70"
                          >
                            <p className="font-stats text-base font-extrabold text-navy-900 dark:text-white">
                              {m.value}
                            </p>
                            <p className="text-[10px] font-medium uppercase tracking-wider text-slatecorp dark:text-slate-400">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Key Highlights */}
                      <ul className="mt-5 space-y-2">
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Expandable Full Responsibilities */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 border-t border-slate-200/80 pt-5 dark:border-white/10">
                              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-slatecorp dark:text-slate-400">
                                Full Responsibilities &amp; Deliverables
                              </p>
                              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {exp.responsibilities.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-corporate dark:bg-gold" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? null : exp.id)}
                          aria-expanded={isOpen}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy-900 transition hover:border-corporate hover:text-corporate dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-gold/60 dark:hover:text-gold"
                        >
                          <span>{isOpen ? 'Show Less' : 'View Full Experience'}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
