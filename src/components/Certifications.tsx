import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Info,
  ShieldCheck,
  X,
} from 'lucide-react';
import { certifications } from '../data/certifications';

const categories = [
  'All',
  'Supply Chain',
  'Enterprise Systems',
  'Quality Management',
  'Project Management',
  'Lean & Kanban',
  'Artificial Intelligence',
] as const;

type FilterCategory = (typeof categories)[number];

export function Certifications() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredCerts = useMemo(() => {
    if (activeCategory === 'All') return certifications;
    return certifications.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredCerts.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredCerts.length) % filteredCerts.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filteredCerts.length]);

  const selected = selectedIndex !== null ? filteredCerts[selectedIndex] : null;

  return (
    <section
      id="certifications"
      className="section-band-glow relative bg-transparent py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="section-label">Verified Credentials</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
              Professional Certifications
            </h2>
            <p className="mt-2 text-sm text-slatecorp dark:text-slate-400">
              {certifications.length} credentials across Supply Chain, SAP PP &amp; S/4HANA, ISO 9001 Lead Auditing, Project Management, Lean Kanban, and Agentic AI. Click any certificate to inspect the full scan.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-mint text-[#061214] shadow-[0_6px_18px_rgba(30,209,161,0.3)]'
                    : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-mint hover:text-teal-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-mint/50 dark:hover:text-mint'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert, idx) => {
            const isPending = cert.status === 'pending';
            return (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.25) }}
                className={`executive-card group relative flex flex-col overflow-hidden rounded-2xl ${
                  isPending
                    ? 'border-dashed border-mint/45'
                    : 'before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-[2.5px] before:bg-gradient-to-r before:from-mint-deep before:via-mint before:to-mint-soft'
                }`}
              >
                {/* Compact Certificate Preview Header */}
                {cert.certificateFile ? (
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`Preview certificate: ${cert.title}`}
                    className="relative h-36 w-full overflow-hidden border-b border-slate-200/70 bg-white p-2 focus:outline-none dark:border-white/10"
                  >
                    <img
                      src={cert.certificateFile}
                      alt={`${cert.title} certificate scan`}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#060A14]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-mint backdrop-blur-md">
                      <ShieldCheck className="h-3 w-3" />
                      Verified Scan
                    </span>
                  </button>
                ) : (
                  <div className="flex h-24 items-center justify-between border-b border-slate-200/70 bg-gradient-to-br from-navy-900/5 to-mint/10 px-5 dark:border-white/10 dark:from-white/[0.03] dark:to-mint/[0.08]">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint/15 text-teal-600 dark:text-mint">
                      {isPending ? <Clock className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                    </div>
                    <span className="rounded-full border border-mint/35 bg-mint/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-mint">
                      Resume Listed
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slatecorp dark:text-slate-400">
                      {cert.category}
                    </span>
                    <span className="font-stats text-xs font-extrabold text-teal-600 dark:text-mint">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-heading text-base font-bold leading-snug text-navy-900 dark:text-white">
                    {cert.title}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                    {cert.organization}
                  </p>

                  {cert.credentialId && (
                    <p className="mt-2 font-stats text-[11px] text-slatecorp dark:text-slate-400">
                      ID: {cert.credentialId}
                    </p>
                  )}

                  {cert.verificationNote && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-slate-200/70 bg-offwhite/80 p-2.5 text-[10px] leading-relaxed text-slate-600 dark:border-white/10 dark:bg-navy-950/60 dark:text-slate-400">
                      <Info className="mt-0.5 h-3 w-3 shrink-0 text-teal-600 dark:text-mint" />
                      <span>{cert.verificationNote}</span>
                    </div>
                  )}

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:border-mint hover:text-teal-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-mint/60 dark:hover:text-mint"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {cert.certificateFile ? 'View Full Certificate' : 'Credential Details'}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Accessible Certificate Lightbox Modal */}
      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/92 p-3 backdrop-blur-md sm:p-6"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close certificate preview modal"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy-900/90 text-white transition hover:border-mint hover:text-mint"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredCerts.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex(
                      (selectedIndex - 1 + filteredCerts.length) % filteredCerts.length
                    );
                  }}
                  aria-label="Previous certificate"
                  className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-900/90 text-white transition hover:border-mint hover:text-mint sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((selectedIndex + 1) % filteredCerts.length);
                  }}
                  aria-label="Next certificate"
                  className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-900/90 text-white transition hover:border-mint hover:text-mint sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-mint/30 bg-white shadow-executive-dark dark:bg-navy-900"
            >
              {selected.certificateFile ? (
                <div className="flex max-h-[70vh] items-center justify-center overflow-auto bg-slate-100 p-3 dark:bg-navy-950">
                  <img
                    src={selected.certificateFile}
                    alt={`${selected.title} full certificate`}
                    className="max-h-[66vh] w-auto rounded-lg object-contain shadow-md"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center bg-offwhite px-6 py-12 text-center dark:bg-navy-950">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mint/15 text-teal-600 dark:text-mint">
                    <Award className="h-7 w-7" />
                  </div>
                  <p className="mt-4 max-w-md text-xs text-slate-600 dark:text-slate-300">
                    Digital certificate scan not yet uploaded to{' '}
                    <code className="rounded bg-slate-200/80 px-1.5 py-0.5 dark:bg-white/10">
                      public/images/certifications/
                    </code>
                    .
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-start justify-between gap-4 border-t border-slate-200 p-5 dark:border-white/10">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-heading text-lg font-extrabold text-navy-900 dark:text-white"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    {selected.organization}
                  </p>
                  {selected.credentialId && (
                    <p className="mt-1 font-stats text-xs text-slatecorp dark:text-slate-400">
                      {selected.credentialId}
                    </p>
                  )}
                  {selected.verificationNote && (
                    <p className="mt-2 max-w-2xl text-[11px] text-slatecorp dark:text-slate-400">
                      {selected.verificationNote}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className="inline-block rounded-full border border-mint/40 bg-mint/10 px-3 py-1 font-stats text-xs font-bold text-teal-700 dark:text-mint">
                    {selected.issueDate || selected.year}
                  </span>
                  <p className="mt-1.5 text-[11px] text-slatecorp dark:text-slate-400">
                    {selectedIndex + 1} / {filteredCerts.length}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
