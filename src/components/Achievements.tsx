import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CheckCircle2,
  Cpu,
  Gauge,
  LayoutDashboard,
  ShieldCheck,
  TrendingUp,
  Truck,
  Users,
} from 'lucide-react';
import {
  achievementCategories,
  careerTenureData,
  competencyBreadthData,
  oeeComparisonData,
  verifiedImpactData,
} from '../data/achievements';

const iconMap = {
  gauge: Gauge,
  shield: ShieldCheck,
  check: CheckCircle2,
  truck: Truck,
  trending: TrendingUp,
  cpu: Cpu,
  users: Users,
};

const tooltipStyle = {
  backgroundColor: '#090F1D',
  border: '1px solid rgba(30,209,161,0.45)',
  borderRadius: '12px',
  color: '#F8FAFC',
  fontSize: '12px',
  boxShadow: '0 14px 35px rgba(0,0,0,0.55)',
};

function CircularGauge({
  percent,
  label,
  valueText,
  color,
}: {
  percent: number;
  label: string;
  valueText: string;
  color: string;
}) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <div className="executive-card flex flex-col items-center rounded-2xl p-4 text-center">
      <div className="relative h-20 w-20">
        <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-slate-200 dark:text-white/10"
          />
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: dashOffset }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.05, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 6px ${color}55)` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-stats text-sm font-extrabold text-navy-900 dark:text-white">
            {valueText}
          </span>
        </div>
      </div>
      <p className="mt-2.5 text-[11px] font-semibold leading-tight text-slate-700 dark:text-slate-300">
        {label}
      </p>
    </div>
  );
}

const dashboardShowcases = [
  {
    src: '/portfolio/images/achievements/ppc-dashboard-showcase.webp',
    title: 'Executive PPC & OEE Command Display',
    subtitle: 'Illustrative dark-mode KPI governance concept — Plan vs. Actual, OEE & line flow.',
    tag: 'Production Control',
  },
  {
    src: '/portfolio/images/achievements/supply-chain-analytics.webp',
    title: 'Supply Chain & Industry 4.0 Analytics',
    subtitle: 'Illustrative Kanban inventory flow, telemetry waveforms & dispatch network view.',
    tag: 'Smart Analytics',
  },
];

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section-band-glow relative bg-transparent py-24 overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="section-label">Key Achievements &amp; Business Impact</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
              Executive Manufacturing Analytics
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slatecorp dark:text-slate-400">
            Interactive visualizations built strictly from verified outcomes, employment dates, and competency counts — no synthetic monthly or financial data.
          </p>
        </div>

        {/* Sleek Executive Dashboard Visual Showcase Strip */}
        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {dashboardShowcases.map((item, idx) => (
            <motion.figure
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="executive-card group overflow-hidden rounded-2xl"
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#060A14]">
                <img
                  src={item.src}
                  alt={item.subtitle}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060A14]/92 via-[#060A14]/25 to-transparent" />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-mint/40 bg-[#060A14]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-mint backdrop-blur-md">
                  <LayoutDashboard className="h-3 w-3" />
                  {item.tag}
                </span>
                <span className="absolute right-3.5 top-3.5 rounded-full border border-white/15 bg-[#060A14]/75 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-300 backdrop-blur-md">
                  Illustrative UI
                </span>
                <figcaption className="absolute bottom-3 left-4 right-4">
                  <p className="font-heading text-sm font-bold text-white">{item.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-300">{item.subtitle}</p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>

        {/* Analytics Dashboard Row 1: OEE Comparison + Verified Percentage Gains */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="executive-card rounded-2xl p-6 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-600 dark:text-mint">
                  Before &amp; After Transformation
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold text-navy-900 dark:text-white">
                  Overall Equipment Effectiveness (OEE)
                </h3>
              </div>
              <span className="rounded-full border border-mint/35 bg-mint/15 px-3 py-1 font-stats text-xs font-extrabold text-teal-700 dark:text-mint">
                +15 pts
              </span>
            </div>

            <div className="mt-5 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={oeeComparisonData}
                  margin={{ top: 14, right: 16, left: -16, bottom: 0 }}
                  barSize={64}
                >
                  <defs>
                    <linearGradient id="oeeMintGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34E2B6" stopOpacity={1} />
                      <stop offset="100%" stopColor="#0D9488" stopOpacity={0.85} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" vertical={false} />
                  <XAxis
                    dataKey="stage"
                    tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <ReferenceLine
                    y={85}
                    stroke="#1ED1A1"
                    strokeDasharray="4 4"
                    strokeOpacity={0.65}
                  />
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, 'OEE']}
                    contentStyle={tooltipStyle}
                    cursor={{ fill: 'rgba(30,209,161,0.06)' }}
                  />
                  <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                    {oeeComparisonData.map((entry, i) => (
                      <Cell
                        key={entry.stage}
                        fill={i === 1 ? 'url(#oeeMintGrad)' : entry.fill}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 text-xs text-slatecorp dark:text-slate-400">
              Renault Nissan Automotive India press shop — driven by Lean, TPM, SMED, and VSM.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="executive-card rounded-2xl p-6 lg:col-span-7"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-600 dark:text-mint">
                Documented Magnitude
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold text-navy-900 dark:text-white">
                Verified Operational &amp; Profitability Gains (%)
              </h3>
            </div>

            <div className="mt-5 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={verifiedImpactData}
                  layout="vertical"
                  margin={{ top: 2, right: 24, left: 6, bottom: 2 }}
                  barSize={14}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 45]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="metric"
                    width={162}
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value: number, _name, item) => [
                      `${value}% (${item.payload.type})`,
                      'Verified Result',
                    ]}
                    contentStyle={tooltipStyle}
                    cursor={{ fill: 'rgba(30,209,161,0.06)' }}
                  />
                  <Bar dataKey="impact" radius={[0, 8, 8, 0]}>
                    {verifiedImpactData.map((entry) => (
                      <Cell key={entry.metric} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 text-xs text-slatecorp dark:text-slate-400">
              Every metric directly verified from resume and updated LinkedIn employment records.
            </p>
          </motion.div>
        </div>

        {/* Analytics Dashboard Row 2: Capability Radar + Career Tenure Donut */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="executive-card rounded-2xl p-6 lg:col-span-6"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-600 dark:text-mint">
                  Capability Architecture
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold text-navy-900 dark:text-white">
                  Core Competency Breadth (Listed Skills)
                </h3>
              </div>
              <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-semibold text-slatecorp dark:border-white/10 dark:text-slate-300">
                75 Total Items
              </span>
            </div>

            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={competencyBreadthData} outerRadius="72%">
                  <PolarGrid stroke="rgba(148,163,184,0.22)" />
                  <PolarAngleAxis
                    dataKey="domain"
                    tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 600 }}
                  />
                  <Tooltip
                    formatter={(value: number) => [`${value} documented capabilities`, 'Breadth']}
                    contentStyle={tooltipStyle}
                  />
                  <Radar
                    name="Competencies"
                    dataKey="count"
                    stroke="#1ED1A1"
                    strokeWidth={2.2}
                    fill="#1ED1A1"
                    fillOpacity={0.26}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slatecorp dark:text-slate-400">
              Represents the exact count of verified capabilities listed under each pillar in Core Competencies.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="executive-card rounded-2xl p-6 lg:col-span-6"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-600 dark:text-mint">
                Career Footprint
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold text-navy-900 dark:text-white">
                Tenure Distribution by Organization (Years)
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
              <div className="relative h-56 sm:col-span-7">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={careerTenureData}
                      dataKey="years"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={84}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {careerTenureData.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number, _name, item) => [
                        `~${value} yrs (${item.payload.period})`,
                        item.payload.name,
                      ]}
                      contentStyle={tooltipStyle}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-stats text-2xl font-extrabold text-navy-900 dark:text-white">
                    19+
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-teal-600 dark:text-mint">
                    Years
                  </span>
                </div>
              </div>

              <ul className="space-y-2.5 sm:col-span-5">
                {careerTenureData.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.fill }}
                      />
                      <span className="truncate font-medium">{item.name}</span>
                    </span>
                    <span className="font-stats font-bold text-navy-900 dark:text-white">
                      {item.years}y
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Circular Progress Indicators Strip */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <CircularGauge percent={100} valueText="100%" label="Material Availability" color="#1ED1A1" />
          <CircularGauge percent={99} valueText="99%+" label="First-Pass Quality" color="#10B981" />
          <CircularGauge percent={85} valueText="85%" label="Transformed OEE" color="#14B8A6" />
          <CircularGauge percent={40} valueText="-40%" label="Operator Movement (AGV)" color="#2DD4BF" />
        </div>

        {/* 7 Achievement Category Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievementCategories.map((item, idx) => {
            const Icon = iconMap[item.iconKey];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`executive-card rounded-2xl p-6 ${
                  idx === achievementCategories.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint/15 text-teal-600 dark:text-mint">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slatecorp dark:text-slate-400">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold text-navy-900 dark:text-white">
                  {item.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="font-stats text-xl font-extrabold text-teal-600 dark:text-mint">
                    {item.primaryMetric}
                  </span>
                  {item.secondaryMetric && (
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                      {item.secondaryMetric}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
