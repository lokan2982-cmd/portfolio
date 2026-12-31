import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Eye, FileText, Mail, X } from 'lucide-react';
import { profile } from '../data/profile';

export function ResumeDownload() {
  const [viewerOpen, setViewerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="resume"
      className="section-band-glow relative overflow-hidden bg-transparent py-24 text-navy-900 dark:text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,209,161,0.12),transparent_62%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-mint/20" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-slate-400/20 dark:border-white/[0.08]" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/50 bg-gold/15 text-gold shadow-[0_0_30px_rgba(212,175,55,0.22)]">
          <FileText className="h-8 w-8" />
        </div>
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-executive-gradient sm:text-4xl lg:text-5xl">
          Explore My Complete Professional Journey
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Download my detailed professional resume to explore my experience, qualifications, technical capabilities and manufacturing achievements.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={profile.resumePath}
            download="N-Lokesh-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-mint px-7 py-3.5 text-sm font-bold text-[#061214] shadow-[0_8px_28px_rgba(30,209,161,0.32)] transition hover:-translate-y-0.5 hover:bg-mint-soft"
          >
            <Download className="h-4 w-4" />
            Download Resume PDF
          </a>

          <button
            type="button"
            onClick={() => setViewerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-mint/45 bg-mint/10 px-7 py-3.5 text-sm font-semibold text-mint transition hover:bg-mint hover:text-[#061214]"
          >
            <Eye className="h-4 w-4" />
            View Resume Online
          </button>

          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-7 py-3.5 text-sm font-semibold text-navy-900 transition hover:border-mint hover:text-teal-600 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-mint/50 dark:hover:text-mint"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </button>
        </div>
      </div>

      {/* Embedded PDF Viewer Modal */}
      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Resume PDF Viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-navy-900 shadow-executive-dark"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-gold" />
                  <span className="font-heading text-sm font-bold text-white">
                    N-Lokesh-Resume.pdf
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href={profile.resumePath}
                    download="N-Lokesh-Resume.pdf"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-corporate px-3 py-1.5 text-xs font-semibold text-white hover:bg-corporate-hover"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume viewer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-300 hover:border-gold hover:text-gold"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-slate-100">
                <object
                  data={profile.resumePath}
                  type="application/pdf"
                  className="h-full w-full"
                >
                  <div className="flex h-full flex-col items-center justify-center p-8 text-center text-navy-900">
                    <p className="text-sm font-medium">
                      Your browser cannot display the embedded PDF inline.
                    </p>
                    <a
                      href={profile.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-corporate px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      Open Resume in New Tab
                    </a>
                  </div>
                </object>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
