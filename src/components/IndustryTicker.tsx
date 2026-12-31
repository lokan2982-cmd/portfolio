import { motion } from 'framer-motion';

const tickerItems = [
  'PRODUCTION PLANNING & CONTROL',
  'AUTOMOTIVE MANUFACTURING',
  'SEMICONDUCTOR CLEANROOM OPS',
  'GREENFIELD PLANT SETUP',
  'S&OP • MRP • BOM • KANBAN',
  'LEAN • TPM • SIX SIGMA • SMED',
  'AGV & INTERNAL LOGISTICS',
  'INDUSTRY 4.0 AUTOMATION',
  'SAP PP • POWER BI • SQL • PYTHON',
  'AI & PREDICTIVE MAINTENANCE',
];

export function IndustryTicker() {
  const repeated = [...tickerItems, ...tickerItems];

  return (
    <div
      aria-label="Core manufacturing disciplines"
      className="relative overflow-hidden border-y border-mint/20 bg-white/70 py-3.5 text-navy-900 backdrop-blur-md dark:bg-[#060A14]/65 dark:text-slate-200"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F4F7F9] to-transparent dark:from-[#060A14] sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F4F7F9] to-transparent dark:from-[#060A14] sm:w-28" />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center gap-8 whitespace-nowrap"
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-slate-700 dark:text-slate-200/90">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.75)]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
