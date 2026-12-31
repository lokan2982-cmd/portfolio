import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BrainCircuit, CheckCircle2, Github, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { aiProjects } from '../data/projects';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = aiProjects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} | N. Lokesh`;
    }
    return () => {
      document.title = 'N. Lokesh | Senior PPC & Manufacturing Leader | Industry 4.0 & AI';
    };
  }, [project]);

  if (!project) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-28 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-navy-900 dark:text-white">
          Project Not Found
        </h1>
        <p className="mt-2 text-sm text-slatecorp dark:text-slate-400">
          The requested AI &amp; Machine Learning project could not be located.
        </p>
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
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-navy-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-md">
                <BrainCircuit className="h-3 w-3" />
                {project.number} • {project.category}
              </span>
              <h1 className="mt-3 font-heading text-2xl font-extrabold text-white sm:text-4xl">
                {project.title}
              </h1>
            </div>
          </div>

          <div className="p-7 sm:p-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-corporate dark:text-gold">
              Project Overview
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {project.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-offwhite p-6 dark:border-white/10 dark:bg-navy-900/70">
                <h2 className="font-heading text-lg font-bold text-navy-900 dark:text-white">
                  Project Objectives
                </h2>
                <ul className="mt-4 space-y-2.5">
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

              <div className="rounded-2xl border border-slate-200/80 bg-offwhite p-6 dark:border-white/10 dark:bg-navy-900/70">
                <h2 className="font-heading text-lg font-bold text-navy-900 dark:text-white">
                  Manufacturing Context
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.industrialContext}
                </p>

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
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-dashed border-gold/45 bg-gold/5 p-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark dark:text-gold" />
              <div>
                <p className="font-semibold text-navy-900 dark:text-white">
                  Factual Accuracy Notice
                </p>
                <p className="mt-1">
                  To remain strictly factual, unpublished datasets, model accuracy percentages, algorithm names, screenshots, and source repository URLs are not fabricated here. Once supplied, they can be added directly to{' '}
                  <code className="rounded bg-slate-200/70 px-1 py-0.5 dark:bg-white/10">
                    src/data/projects.ts
                  </code>
                  .
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-corporate"
                >
                  <Github className="h-4 w-4" />
                  View Repository on GitHub
                </a>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-medium text-slate-400 dark:border-white/10 dark:text-slate-500">
                  <Github className="h-4 w-4" />
                  GitHub Link Pending
                </span>
              )}

              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-xl bg-corporate px-5 py-2.5 text-xs font-semibold text-white hover:bg-corporate-hover"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Return to Home
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
