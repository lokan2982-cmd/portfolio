import { motion } from 'framer-motion';
import {
  BarChart3,
  Brain,
  Building2,
  Code2,
  Database,
  Factory,
  Layers,
  PieChart,
  Wrench,
} from 'lucide-react';
import { linkedinTopSkills, technicalSkills } from '../data/skills';

const iconMap = {
  code: Code2,
  brain: Brain,
  chart: BarChart3,
  library: Layers,
  database: Database,
  dashboard: PieChart,
  tool: Wrench,
  building: Building2,
  factory: Factory,
};

export function TechnicalSkills() {
  return (
    <section id="skills" className="section-band-glow relative bg-transparent py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="section-label">Technical Ecosystem</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
              Digital, Analytics &amp; Enterprise Tools
            </h2>
          </div>
          <p className="max-w-md text-sm text-slatecorp dark:text-slate-400">
            Verified technical toolkit complementing deep shop-floor PPC and manufacturing leadership — presented accurately without arbitrary self-scored percentages.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-2.5 rounded-2xl border border-gold/30 bg-gold/[0.06] px-5 py-3.5 dark:bg-gold/[0.08]">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark dark:text-gold">
            LinkedIn Top Skills
          </span>
          {linkedinTopSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-gold/35 bg-white px-3 py-1 text-xs font-semibold text-navy-900 dark:bg-navy-900 dark:text-gold"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technicalSkills.map((group, idx) => {
            const Icon = iconMap[group.iconKey];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="executive-card rounded-2xl p-6 shadow-card"
              >
                <div className="flex items-center gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-corporate/10 text-corporate dark:bg-gold/15 dark:text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-navy-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-navy-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
