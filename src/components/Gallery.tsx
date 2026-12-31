import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { galleryCategories, galleryItems, type GalleryCategory } from '../data/gallery';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Only show categories that actually have images
  const availableCategories = useMemo(() => {
    return galleryCategories.filter((cat) => {
      if (cat === 'All') return true;
      return galleryItems.some((item) => item.category === cat);
    });
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="section-band-glow relative bg-transparent py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="section-label">Visual Showcase</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
              Professional Gallery
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slatecorp dark:text-slate-400">
            Clearly distinguishes N. Lokesh&apos;s actual executive portrait from illustrative industrial visuals. Empty categories remain hidden until original photographs are supplied.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {availableCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-corporate text-white shadow-sm dark:bg-gold dark:text-navy-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-corporate hover:text-corporate dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-gold/50 dark:hover:text-gold'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Compact Responsive Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative block h-44 w-full overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 text-left shadow-card focus:outline-none focus:ring-2 focus:ring-mint/60 dark:border-white/10"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-navy-950/20 p-4 opacity-95 transition sm:opacity-0 sm:group-hover:opacity-100">
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                      item.imageType === 'Personal Portrait'
                        ? 'bg-gold/90 text-navy-950'
                        : 'border border-white/20 bg-navy-950/75 text-slate-200'
                    }`}
                  >
                    {item.imageType}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div>
                  <p className="font-heading text-sm font-bold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs text-slate-300 line-clamp-2">{item.caption}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/92 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy-900/80 text-white transition hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-900/80 text-white transition hover:border-gold hover:text-gold"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-900/80 text-white transition hover:border-gold hover:text-gold"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-navy-900 shadow-executive-dark"
            >
              <div className="max-h-[72vh] overflow-hidden bg-navy-950 flex items-center justify-center">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-5">
                <div>
                  <h3 className="font-heading text-base font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300">{activeItem.caption}</p>
                </div>
                <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold">
                  {activeItem.imageType} • {lightboxIndex + 1}/{filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
