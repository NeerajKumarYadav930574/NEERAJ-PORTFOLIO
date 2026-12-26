import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

export function CapabilitiesSection() {
  const [hoveredCap, setHoveredCap] = useState(null);

  return (
    <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-24 sm:pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5A5E57] dark:text-white/55 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#0E4F33] dark:bg-[#D9FF2F]" />
            Capabilities
          </div>
          <p className="font-script text-3xl sm:text-4xl font-semibold text-[#0E4F33] dark:text-[#D9FF2F] mb-0.5">
            My toolkit
          </p>
          <h2 className="font-display font-medium text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.03] tracking-[-0.03em] dark:text-white">
            One developer.
            <br />
            <span className="text-[#5A5E57] dark:text-white/50">From idea to launch.</span>
          </h2>
        </div>
        <p className="text-sm text-[#5A5E57] dark:text-white/55 max-w-xs">
          Hover any capability row to preview how I combine full-stack engineering, AI/ML, and security.
        </p>
      </div>

      <div className="border-t border-black/10 dark:border-white/10">
        {CAPABILITIES.map((cap, idx) => {
          const isHovered = hoveredCap === idx;
          return (
            <div
              key={cap.num}
              onMouseEnter={() => setHoveredCap(idx)}
              onMouseLeave={() => setHoveredCap(null)}
              onClick={() => setHoveredCap(isHovered ? null : idx)}
              className="group relative border-b border-black/10 dark:border-white/10 py-7 sm:py-9 transition-colors cursor-pointer"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-4 items-center">
                {/* Index + Title */}
                <div className="md:col-span-5 flex items-baseline gap-5">
                  <span className="font-mono text-[11px] text-[#5A5E57] dark:text-white/40 tabular-nums">
                    {cap.num}
                  </span>
                  <div>
                    <h3
                      className={`font-display text-3xl sm:text-[38px] font-medium tracking-[-0.03em] transition-colors duration-300 relative inline-block ${
                        isHovered
                          ? 'text-[#111310] dark:text-[#D9FF2F]'
                          : 'text-[#111310]/45 dark:text-white/65 group-hover:text-[#111310] dark:group-hover:text-[#D9FF2F]'
                      }`}
                    >
                      {cap.title}
                      <span
                        className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full bg-[#D9FF2F] text-[#111310] font-mono text-[9.5px] font-bold uppercase tracking-wider shadow-md absolute -top-2 -right-8 transition-all duration-300 ${
                          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                        }`}
                      >
                        View
                      </span>
                    </h3>
                    <p className="text-xs text-[#5A5E57] dark:text-white/45 mt-1">{cap.subtitle}</p>
                  </div>
                </div>

                {/* Description + Tag pills */}
                <div className="md:col-span-6 relative">
                  <p
                    className={`text-[14px] leading-relaxed mb-3 transition-colors ${
                      isHovered
                        ? 'text-[#111310] dark:text-white/95'
                        : 'text-[#5A5E57] dark:text-white/55'
                    }`}
                  >
                    {cap.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cap.tags.map((t) => {
                      const isLime = t === cap.highlightTag;
                      return (
                        <span
                          key={t}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                            isLime && isHovered
                              ? 'bg-[#D9FF2F] text-[#111310] font-semibold'
                              : isLime
                              ? 'bg-[#D9FF2F]/55 dark:bg-[#D9FF2F]/20 text-[#111310] dark:text-[#D9FF2F]'
                              : 'bg-[#E9E9E3] dark:bg-white/[0.07] text-[#3F433D] dark:text-white/75'
                          }`}
                        >
                          {t}
                        </span>
                      );
                    })}
                  </div>

                  {/* Floating tilted thumbnail preview on desktop hover */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.9, rotate: -4 }}
                        animate={{ opacity: 1, y: 0, scale: 1, rotate: -2 }}
                        exit={{ opacity: 0, y: 8, scale: 0.9 }}
                        transition={{ duration: 0.24 }}
                        className="hidden lg:block pointer-events-none absolute -left-48 -top-4 w-36 aspect-[16/11] rounded-xl overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.35)] border-2 border-white dark:border-[#D9FF2F]/60 z-20"
                      >
                        <img
                          src={cap.preview}
                          alt={cap.title}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right circular arrow */}
                <div className="hidden md:flex md:col-span-1 justify-end">
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isHovered
                        ? 'bg-[#111310] dark:bg-[#D9FF2F] text-[#D9FF2F] dark:text-[#111310] scale-105'
                        : 'bg-[#ECECE7] dark:bg-white/10 text-[#111310]/60 dark:text-white/60'
                    }`}
                  >
                    {isHovered ? (
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2.4} />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom strip */}
      <div className="mt-10 flex flex-wrap items-center gap-3 text-xs">
        <span className="font-mono uppercase tracking-[0.18em] text-[#5A5E57]/80 dark:text-white/45 mr-2">
          What I build
        </span>
        {['Web Apps', 'AI Dashboards', 'Fraud Engines', 'REST APIs', 'IoT Hardware', 'Hackathon MVPs'].map(
          (item) => (
            <span
              key={item}
              className="px-3.5 py-1.5 rounded-full bg-white/75 dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/10 text-[#111310] dark:text-white/85 font-medium"
            >
              {item}
            </span>
          )
        )}
      </div>
    </section>
  );
}
