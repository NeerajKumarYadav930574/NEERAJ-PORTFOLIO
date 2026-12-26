import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, Layers, Sparkles } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl bg-[#F4F4F1] dark:bg-[#131712] text-[#111310] dark:text-white rounded-[30px] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.5)] border border-black/10 dark:border-white/10 my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky top media header */}
            <div className="relative h-56 sm:h-72 bg-[#111310] overflow-hidden shrink-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111310]/85 via-[#111310]/20 to-transparent" />

              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#111310]/80 text-white hover:bg-[#D9FF2F] hover:text-[#111310] backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#D9FF2F] text-[#111310] font-mono text-[10.5px] font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white/90 font-mono text-[10.5px]">
                    {project.year}
                  </span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#0B3B2B] dark:text-[#D9FF2F] mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Overview
                </p>
                <p className="text-[15.5px] leading-relaxed text-[#2D302B] dark:text-white/80">
                  {project.description}
                </p>
              </div>

              {/* Key Highlights */}
              {project.highlights?.length > 0 && (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#0B3B2B] dark:text-[#D9FF2F] mb-3">
                    Key Highlights
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {project.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 bg-white/75 dark:bg-white/[0.05] rounded-2xl p-3.5 border border-black/[0.05] dark:border-white/10 text-[13.5px] text-[#222620] dark:text-white/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0E4F33] dark:text-[#D9FF2F] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#0B3B2B] dark:text-[#D9FF2F] mb-3 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={tag}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border ${
                        i === 0
                          ? 'bg-[#D9FF2F] text-[#111310] border-[#D9FF2F]'
                          : 'bg-[#ECECE7] dark:bg-white/10 text-[#111310] dark:text-white/85 border-black/[0.06] dark:border-white/10'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111310] dark:bg-white/10 text-white hover:bg-[#0B3B2B] dark:hover:bg-white/20 text-sm font-medium transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    View Source on GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D9FF2F] text-[#111310] hover:bg-[#E5FF6E] text-sm font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
