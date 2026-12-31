import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, CheckCircle2, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { aiProjects } from '../data/projects';

export function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="projects"
      className="section-band-glow relative bg-transparent py-24 overflow-hidden"
    >

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="section-label">Intelligent Manufacturing</span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Bridging Manufacturing Expertise with Artificial Intelligence
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slatecorp dark:text-slate-400 sm:text-base">
            Applied machine learning initiatives connecting 19+ years of shop-floor operational understanding with data-driven equipment reliability and quality analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {aiProjects.map((project, idx) => {
            const isOpen = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="executive-card group flex flex-col overflow-hidden rounded-2xl shadow-card"
              >
                <div className="relative h-48 w-full overflow-hidden bg-navy-900">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-navy-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-md">
                      <BrainCircuit className="h-3 w-3" />
                      {project.number}
                    </span>
                  </div>
                  <p className="absolute bottom-3 left-4 text-[10px] uppercase tracking-wider text-slate-300/80">
                    Illustrative Sensor / Inspection Visual
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-corporate dark:text-gold">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 font-heading text-2xl font-extrabold text-navy-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  {/* Skills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-corporate/25 bg-corporate/10 px-3 py-1 text-xs font-semibold text-corporate dark:border-gold/30 dark:bg-gold/10 dark:text-gold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Objectives */}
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
                            Project Objectives
                          </p>
                          <ul className="space-y-2">
                            {project.objectives.map((obj) => (
                              <li
                                key={obj}
                                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-corporate px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-corporate-hover"
                    >
                      View Project Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : project.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-corporate hover:text-corporate dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-gold/60 dark:hover:text-gold"
                    >
                      <span>{isOpen ? 'Hide Objectives' : 'Expand Objectives'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-slatecorp dark:text-slate-400">
          Note: Project summaries intentionally omit unpublished datasets, model metrics, or repository URLs until supplied and verified.
        </p>
      </div>
    </section>
  );
}
