import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { FolderProjectCard } from '../components/FolderProjectCard';

const CATEGORIES = ['All', 'Fintech & Security', 'AI / ML', 'Full-Stack'];

export function ProjectsSection({ repoCount, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const visibleProjects =
    showAllProjects || activeCategory !== 'All'
      ? filteredProjects
      : filteredProjects.slice(0, 6);

  return (
    <section id="work" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5A5E57] dark:text-white/55 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#0E4F33] dark:bg-[#D9FF2F]" />
            Selected Work
          </div>
          <p className="font-script text-3xl sm:text-4xl font-semibold text-[#0E4F33] dark:text-[#D9FF2F] mb-0.5">
            My work
          </p>
          <h2 className="font-display font-medium text-[clamp(2.35rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.035em] text-[#111310] dark:text-white">
            Real projects
            <br />
            built to solve.
          </h2>
        </div>

        <div className="max-w-xs md:text-right">
          <p className="text-[14.5px] text-[#5A5E57] dark:text-white/60 leading-relaxed">
            From AI healthcare dashboards to ESP32 hardware fraud tokens. Click any folder to open the full breakdown.
          </p>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111310] dark:text-[#D9FF2F] hover:text-[#0E4F33] dark:hover:text-white transition-colors"
          >
            All {repoCount} GitHub repos
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                active
                  ? 'bg-[#111310] dark:bg-[#D9FF2F] text-[#D9FF2F] dark:text-[#111310] border-[#111310] dark:border-[#D9FF2F]'
                  : 'bg-white/75 dark:bg-white/[0.05] text-[#5A5E57] dark:text-white/70 border-black/[0.08] dark:border-white/10 hover:border-[#111310]/40 dark:hover:border-[#D9FF2F]/50 hover:text-[#111310] dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 2-Column Signature Frosted Folder Cards */}
      <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
        {visibleProjects.map((project, idx) => (
          <FolderProjectCard
            key={project.id}
            project={project}
            index={idx}
            onOpen={onSelectProject}
          />
        ))}
      </div>

      {activeCategory === 'All' && PROJECTS.length > 6 && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setShowAllProjects((v) => !v)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ECECE7] dark:bg-white/[0.07] hover:bg-[#111310] dark:hover:bg-[#D9FF2F] hover:text-[#D9FF2F] dark:hover:text-[#111310] text-sm font-medium border border-black/[0.06] dark:border-white/10 transition-colors cursor-pointer"
          >
            {showAllProjects
              ? 'Show fewer projects'
              : `View all ${PROJECTS.length} featured projects`}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
