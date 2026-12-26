import React from 'react';
import { PROJECTS } from '../data/portfolioData';

export function GalleryMarquee({ onSelectProject }) {
  return (
    <div className="relative bg-[#F4F4F1] dark:bg-[#0B0D0A] pb-14 pt-6 overflow-hidden rounded-b-[42px] z-10 transition-colors duration-300">
      <div className="animate-marquee-reverse gap-4 px-4">
        {[...PROJECTS, ...PROJECTS].slice(0, 12).map((p, i) => (
          <button
            key={`${p.id}-${i}`}
            onClick={() => onSelectProject(p)}
            className="group relative shrink-0 w-[260px] sm:w-[320px] aspect-[16/10] rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(17,19,16,0.12)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.55)] border border-black/[0.06] dark:border-white/10 cursor-pointer"
          >
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end justify-between p-4 text-white">
              <span className="font-display font-medium text-sm">{p.title}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#D9FF2F] text-[#111310] font-mono text-[10px] font-bold">
                {p.category.split(' ')[0]}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
