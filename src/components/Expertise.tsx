import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Boxes,
  BrainCircuit,
  CalendarClock,
  ChevronDown,
  Cpu,
  Truck,
} from 'lucide-react';
import { competencies } from '../data/skills';

const iconMap = {
  calendar: CalendarClock,
  boxes: Boxes,
  truck: Truck,
  cpu: Cpu,
  award: Award,
  brain: BrainCircuit,
};

export function Expertise() {
  const [expandedId, setExpandedId] = useState<string | null>('ppc');

  return (
    <section
      id="expertise"
      className="section-band-glow relative bg-transparent py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="section-label">Core Competencies</span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Integrated Manufacturing &amp; Supply Chain Expertise
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slatecorp dark:text-slate-400 sm:text-base">
            Six executive capability pillars spanning production scheduling, inventory control, warehouse logistics, automation, operational excellence, and emerging AI analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {competencies.map((item, idx) => {
            const Icon = iconMap[item.iconKey];
            const isOpen = expandedId === item.id;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="executive-card flex flex-col overflow-hidden rounded-2xl shadow-card"
              >
                {/* Card Header Image */}
                <div className="relative h-36 w-full overflow-hidden bg-navy-800">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-navy-900/80 text-gold backdrop-blur-md">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/15 bg-navy-950/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-200 backdrop-blur-md">
                      {item.items.length} Capabilities
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="relative flex flex-1 flex-col p-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-3 font-stats text-5xl font-extrabold leading-none text-slate-900/[0.04] dark:text-white/[0.04] select-none"
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="relative font-heading text-lg font-bold text-navy-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slatecorp dark:text-slate-400">
                    {item.shortDesc}
                  </p>

                  {/* Preview Pills */}
                  {!isOpen && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.items.slice(0, 3).map((cap) => (
                        <span
                          key={cap}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {cap}
                        </span>
                      ))}
                      {item.items.length > 3 && (
                        <span className="rounded-md bg-corporate/10 px-2 py-1 text-[11px] font-semibold text-corporate dark:bg-gold/15 dark:text-gold">
                          +{item.items.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  {/* Expandable Full List */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-4 text-xs text-slate-700 dark:border-white/10 dark:text-slate-300">
                          {item.items.map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-corporate dark:bg-gold" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Toggle Footer */}
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="inline-flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-corporate hover:text-corporate dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-gold/50 dark:hover:text-gold"
                    >
                      <span>{isOpen ? 'Hide Detailed Scope' : 'View Full Competency Scope'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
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
      </div>
    </section>
  );
}
