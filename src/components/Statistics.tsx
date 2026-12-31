import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  Gauge,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { professionalStats, type StatItem } from '../data/achievements';

const iconMap = {
  briefcase: Briefcase,
  shield: ShieldCheck,
  check: CheckCircle2,
  gauge: Gauge,
  trending: TrendingUp,
  users: Users,
  rocket: Rocket,
};

function AnimatedCounter({
  target,
  suffix,
  active,
  featured,
}: {
  target: number;
  suffix: string;
  active: boolean;
  featured?: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1250;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span
      className={`font-stats font-extrabold tracking-tight ${
        featured
          ? 'text-5xl text-white sm:text-6xl'
          : 'text-3xl text-navy-900 dark:text-white sm:text-4xl'
      }`}
    >
      {value}
      <span className={featured ? 'text-gold' : 'text-corporate dark:text-gold'}>{suffix}</span>
    </span>
  );
}

function StatCard({
  stat,
  index,
  active,
  featured,
}: {
  stat: StatItem;
  index: number;
  active: boolean;
  featured?: boolean;
}) {
  const Icon = iconMap[stat.iconKey];

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-7 text-white shadow-executive-dark lg:row-span-2 lg:p-8"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.28),transparent_70%)] transition duration-500 group-hover:scale-125" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.22),transparent_70%)]" />

        <div className="relative">
          <div className="flex items-center justify-between">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/40 bg-gold/15 text-gold">
              <Icon className="h-6 w-6" />
            </div>
            <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
              Signature Track
            </span>
          </div>

          <div className="mt-8">
            <AnimatedCounter target={stat.target} suffix={stat.suffix} active={active} featured />
          </div>
          <h3 className="mt-3 font-heading text-xl font-bold text-white">{stat.label}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{stat.description}</p>
        </div>

        <div className="relative mt-8 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Global Footprint</span>
            <span className="font-semibold text-gold">India • Vietnam</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-corporate via-gold to-gold-light"
            />
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="executive-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-corporate/5 transition duration-300 group-hover:bg-corporate/10 dark:bg-gold/5 dark:group-hover:bg-gold/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] scale-x-0 bg-gradient-to-r from-corporate via-gold to-success transition-transform duration-300 group-hover:scale-x-100" />
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-corporate/10 text-corporate transition group-hover:bg-corporate group-hover:text-white dark:bg-gold/15 dark:text-gold dark:group-hover:bg-gold dark:group-hover:text-navy-950">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-stats text-[10px] font-bold tracking-[0.2em] text-slate-400">
            0{index + 1}
          </span>
        </div>
        <div>
          <AnimatedCounter target={stat.target} suffix={stat.suffix} active={active} />
        </div>
        <h3 className="mt-2 font-heading text-sm font-bold text-navy-900 dark:text-slate-100">
          {stat.label}
        </h3>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slatecorp dark:text-slate-400">
        {stat.description}
      </p>
    </motion.div>
  );
}

export function Statistics() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const [featured, ...others] = professionalStats;

  return (
    <section
      id="statistics"
      ref={sectionRef}
      className="relative border-y border-slate-200/60 bg-transparent py-24 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-label">Verified Impact</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
              Executive Performance Indicators
            </h2>
          </div>
          <p className="max-w-md text-sm text-slatecorp dark:text-slate-400">
            Documented operational, quality, supply chain, and leadership metrics directly verified from N. Lokesh&apos;s career record.
          </p>
        </div>

        {/* Flagship Bento Grid: 1 Signature Featured Card + 6 Metric Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard stat={featured} index={0} active={isInView} featured />
          {others.map((stat, idx) => (
            <StatCard key={stat.id} stat={stat} index={idx + 1} active={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
