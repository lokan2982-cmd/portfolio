import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { caseStudies } from '../data/projects';

export function CaseStudyDetails() {
  const { slug } = useParams<{ slug: string }>();
  const study = caseStudies.find((cs) => cs.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (study) {
      document.title = `${study.title} | Case Study | N. Lokesh`;
    }
    return () => {
      document.title = 'N. Lokesh | Senior PPC & Manufacturing Leader | Industry 4.0 & AI';
    };
  }, [study]);

  if (!study) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-navy-900 dark:text-white">
          Case Study Not Found
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-corporate px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-transparent pb-24 pt-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slatecorp transition hover:text-corporate dark:text-slate-400 dark:hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card dark:border-white/10 dark:bg-navy-800/80"
        >
          <div className="relative h-56 w-full overflow-hidden bg-navy-950 sm:h-64">
            <img
              src={study.image}
              alt={study.imageAlt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-gold/50 bg-navy-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-md">
                  {study.number}
                </span>
                <span className="rounded-full border border-white/20 bg-navy-950/75 px-3 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-md">
                  {study.organization} • {study.period}
                </span>
              </div>
              <h1 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-4xl">
                {study.title}
              </h1>
            </div>
          </div>

          <div className="p-7 sm:p-10">
            {/* Documented Impact Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {study.impacts.map((imp) => (
                <div
                  key={imp.label}
                  className="rounded-2xl border border-slate-200/80 bg-offwhite p-4 dark:border-white/10 dark:bg-navy-900/70"
                >
                  <p className="font-stats text-2xl font-extrabold text-success">{imp.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                    {imp.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 space-y-8">
              <div>
                <h2 className="font-heading text-lg font-bold text-navy-900 dark:text-white">
                  Initiative Overview
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  {study.overview}
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-navy-900 dark:text-white">
                  Operational Context &amp; Challenge
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  {study.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-offwhite p-6 dark:border-white/10 dark:bg-navy-900/70">
                <h2 className="font-heading text-lg font-bold text-navy-900 dark:text-white">
                  Implemented Approach
                </h2>
                <ul className="mt-4 space-y-3">
                  {study.approach.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-corporate dark:text-gold" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-corporate/25 bg-corporate/10 px-3 py-1 text-xs font-semibold text-corporate dark:border-gold/30 dark:bg-gold/10 dark:text-gold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-9 border-t border-slate-200/80 pt-6 dark:border-white/10">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-xl bg-corporate px-5 py-2.5 text-xs font-semibold text-white hover:bg-corporate-hover"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Return to Portfolio Overview
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
