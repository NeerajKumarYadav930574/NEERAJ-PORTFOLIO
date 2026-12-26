import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

/* Signature frosted glass folder-tab card with live mouse spotlight glow & 3 fanned previews */
export function FolderProjectCard({ project, onOpen, index }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [leftImg, centerImg, rightImg] = project.gallery || [
    project.image,
    project.image,
    project.image,
  ];

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(project)}
      onPointerMove={handleMove}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full text-left rounded-[32px] bg-[#ECECE7] hover:bg-[#E7E7E1] dark:bg-[#151914] dark:hover:bg-[#1A1F18] border border-black/[0.05] dark:border-white/[0.08] dark:hover:border-[#D9FF2F]/35 p-6 sm:p-8 pt-10 transition-all duration-300 cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2B] dark:focus-visible:ring-[#D9FF2F]"
    >
      {/* Live cursor-tracking spotlight aura */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, rgba(217, 255, 47, 0.16), transparent 65%)`,
        }}
      />

      {/* Subtle colored ambient tint behind the folder on hover */}
      <div
        className="pointer-events-none absolute -bottom-10 right-6 w-56 h-56 rounded-full blur-3xl opacity-0 group-hover:opacity-45 transition-opacity duration-500"
        style={{ background: project.glow || 'rgba(217, 255, 47, 0.45)' }}
      />

      {/* Inner folder assembly */}
      <div className="relative mx-auto max-w-[440px] pt-16 sm:pt-20">
        {/* 3 Fanned Preview Cards tucked behind the frosted tab */}
        <div className="relative h-[130px] sm:h-[148px] mx-auto w-full flex items-end justify-center">
          {/* Left card */}
          <div className="absolute bottom-2 left-[4%] w-[40%] aspect-[16/11] rounded-xl overflow-hidden shadow-[0_12px_28px_rgba(0,0,0,0.16)] border border-white/80 dark:border-white/15 bg-[#111310] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] -rotate-6 origin-bottom-right group-hover:-translate-y-4 group-hover:-translate-x-2 group-hover:-rotate-12">
            <img
              src={leftImg}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Right card */}
          <div className="absolute bottom-2 right-[4%] w-[40%] aspect-[16/11] rounded-xl overflow-hidden shadow-[0_12px_28px_rgba(0,0,0,0.16)] border border-white/80 dark:border-white/15 bg-[#111310] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rotate-6 origin-bottom-left group-hover:-translate-y-4 group-hover:translate-x-2 group-hover:rotate-12">
            <img
              src={rightImg}
              alt={`${project.title} detail`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Center featured card */}
          <div className="relative z-10 w-[48%] aspect-[16/11] rounded-xl overflow-hidden shadow-[0_18px_36px_rgba(0,0,0,0.22)] border-2 border-white dark:border-[#D9FF2F]/35 bg-[#111310] -translate-y-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-8 group-hover:scale-[1.04]">
            <img
              src={centerImg}
              alt={`${project.title} main screen`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Frosted glass folder-front with signature notched top-left tab */}
        <div className="relative z-20 -mt-12 sm:-mt-14">
          {/* Folder tab lip */}
          <div className="flex items-end">
            <div className="folder-front rounded-t-[20px] px-5 pt-4 pb-2.5 w-[64%] sm:w-[58%] border-t border-l border-white/90 dark:border-white/10">
              <p className="font-display font-semibold text-[18px] sm:text-[20px] tracking-tight text-[#111310] dark:text-white truncate">
                {project.title}
              </p>
            </div>
            {/* Concave fillet curve joining tab to lower folder edge */}
            <svg
              viewBox="0 0 28 28"
              className="w-7 h-7 -ml-[1px] fill-[#F7F7F5]/95 dark:fill-[#1A1E18] shrink-0"
              aria-hidden="true"
            >
              <path d="M0 0 C0 16, 12 28, 28 28 L0 28 Z" />
            </svg>
          </div>

          {/* Main frosted body */}
          <div className="folder-front rounded-b-[24px] rounded-tr-[24px] px-5 sm:px-6 pb-5 pt-1 min-h-[126px] flex flex-col justify-between border-b border-x border-white/80 dark:border-white/10">
            <p className="text-[13.5px] sm:text-[14px] text-[#5A5E57] dark:text-white/65 leading-snug pr-4">
              {project.shortDesc}
            </p>

            <div className="pt-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11.5px] text-[#5A5E57] dark:text-white/50 tracking-wide">
                  {project.year}
                </span>
                <span className="w-1 h-1 rounded-full bg-[#111310]/25 dark:bg-white/25" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#0B3B2B] dark:text-[#D9FF2F] font-medium">
                  {project.category}
                </span>
              </div>

              <span className="w-10 h-10 rounded-full bg-[#111310] dark:bg-white/10 text-white flex items-center justify-center transition-all duration-300 group-hover:bg-[#D9FF2F] group-hover:text-[#111310] group-hover:scale-105">
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:hidden" />
                <ArrowUpRight className="w-4 h-4 hidden group-hover:block" strokeWidth={2.4} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
