import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { PROFILE, RESUME_DATA } from '../data/portfolioData';

/* Tilted floating paper resume card seamlessly receiving the glowing lime ribbon straight from ProcessJourney */
export function ResumeSection({ onOpenResume }) {
  return (
    <section
      id="resume"
      className="relative bg-[#F4F4F1] dark:bg-[#0B0D0A] px-5 sm:px-8 pt-0 pb-20 sm:pb-28 flex flex-col items-center justify-center overflow-hidden transition-colors duration-300"
    >
      {/* Continuous glowing neon-lime ribbon line dropping straight from exact center bottom of ProcessJourney */}
      <div className="pointer-events-none flex flex-col items-center mb-5">
        <div
          className="w-[6px] h-20 sm:h-24 bg-[#D9FF2F]"
          style={{ boxShadow: '0 0 14px rgba(217, 255, 47, 0.72)' }}
        />
        <div className="relative flex items-center justify-center -mt-1.5">
          <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-[#D9FF2F]/50" />
          <span className="relative w-3.5 h-3.5 rounded-full bg-[#D9FF2F] border-2 border-[#0B3B2B] shadow-[0_0_18px_rgba(217,255,47,0.95)]" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5E57] dark:text-white/55 mt-3">
          ~/resume.pdf
        </span>
      </div>

      {/* Tilted layered floating paper stack */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onClick={onOpenResume}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenResume();
          }
        }}
        className="group relative cursor-pointer mt-2 mb-6 select-none focus:outline-none"
      >
        {/* Ambient lime-emerald floor aura */}
        <div className="pointer-events-none absolute -inset-6 rounded-[36px] bg-[#D9FF2F]/18 dark:bg-[#D9FF2F]/12 blur-3xl opacity-65 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Back shadow tilted card */}
        <div className="absolute inset-0 translate-x-4 translate-y-2 rotate-[4deg] rounded-2xl bg-[#1C211A]/25 dark:bg-white/[0.08] border border-black/10 dark:border-white/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-6 group-hover:rotate-[7deg]" />

        {/* Main crisp white floating resume sheet */}
        <div className="relative w-[300px] sm:w-[360px] bg-white text-[#111310] rounded-2xl p-6 sm:p-7 shadow-[0_28px_70px_rgba(17,19,16,0.22)] dark:shadow-[0_32px_80px_rgba(0,0,0,0.65)] border border-black/10 -rotate-[2.5deg] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0 group-hover:-translate-y-2">
          <div className="text-center pb-3 border-b border-black/10">
            <h3 className="font-display font-bold text-[17px] tracking-tight uppercase text-[#111310]">
              {PROFILE.name}
            </h3>
            <p className="text-[9.5px] text-[#5A5E57] mt-0.5 truncate">
              {PROFILE.email} · {PROFILE.college}
            </p>
          </div>

          <p className="text-[9.5px] leading-relaxed text-[#3F433D] mt-3">
            {RESUME_DATA.summary}
          </p>

          <div className="mt-3.5">
            <p className="font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#111310] mb-1">
              Education
            </p>
            {RESUME_DATA.education.slice(0, 2).map((ed) => (
              <div key={ed.degree} className="flex justify-between text-[9px] text-[#3F433D] leading-snug">
                <span className="font-semibold text-[#111310] truncate pr-2">{ed.degree}</span>
                <span className="font-mono text-[8px] text-[#5A5E57] shrink-0">{ed.period}</span>
              </div>
            ))}
          </div>

          <div className="mt-3.5">
            <p className="font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#111310] mb-1">
              Experience
            </p>
            {RESUME_DATA.experience.map((ex) => (
              <div key={ex.role} className="mb-1.5">
                <p className="text-[9px] font-semibold text-[#111310] leading-tight">
                  {ex.role} · <span className="font-normal text-[#5A5E57]">{ex.org}</span>
                </p>
                <p className="text-[8px] text-[#5A5E57] line-clamp-1">{ex.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-3.5">
            <p className="font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#111310] mb-1">
              Projects
            </p>
            <div className="space-y-1">
              {RESUME_DATA.projects.slice(0, 3).map((p) => (
                <p key={p.name} className="text-[8.5px] text-[#3F433D] truncate">
                  <strong className="text-[#111310]">{p.name}:</strong> {p.desc}
                </p>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/80 to-transparent rounded-b-2xl" />
        </div>

        {/* Floating glowing pill CTA overlapping bottom center */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20">
          <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D9FF2F] text-[#111310] font-mono text-xs font-bold tracking-wide shadow-[0_12px_32px_rgba(217,255,47,0.52)] border border-[#111310]/10 group-hover:bg-[#E5FF6E] group-hover:scale-105 transition-all">
            <Download className="w-3.5 h-3.5" strokeWidth={2.5} />
            resume.pdf
          </span>
        </div>
      </motion.div>

      <p className="mt-6 text-xs text-[#5A5E57] dark:text-white/50 text-center">
        Click to preview &amp; download printable PDF
      </p>
    </section>
  );
}
