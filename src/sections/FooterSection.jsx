import React from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { BrandMark } from '../components/BrandMark';
import { DotMatrixWordmark } from '../components/DotMatrixWordmark';

export function FooterSection({ istTime, ghStats, onOpenContact, onOpenResume, onReplayIntro }) {
  return (
    <footer className="bg-[#111310] dark:bg-[#070907] text-white -mt-10 pt-24 pb-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand info */}
          <div className="col-span-2 md:col-span-5">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center mb-4">
              <BrandMark className="w-5 h-5" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
              NEERAJ KUMAR YADAV · CS &amp; AI/ML DEVELOPER
            </p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/45 mt-1.5 flex items-center gap-2 flex-wrap">
              <span>©2026 · {PROFILE.location}</span>
              <span className="text-[#D9FF2F]">· {istTime || '--:--:--'} IST</span>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4">
              Navigate
            </p>
            <ul className="space-y-2.5 text-sm text-white/75">
              {['Home', 'Work', 'Skills', 'Resume', 'Contact'].map((l) => (
                <li key={l}>
                  {l === 'Resume' ? (
                    <button
                      onClick={onOpenResume}
                      className="hover:text-[#D9FF2F] transition-colors cursor-pointer"
                    >
                      Resume
                    </button>
                  ) : (
                    <a
                      href={`#${l.toLowerCase()}`}
                      className="hover:text-[#D9FF2F] transition-colors"
                    >
                      {l}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4">
              Connect
            </p>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D9FF2F] transition-colors"
                >
                  GitHub <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D9FF2F] transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://diabetes-care-assistant-f1c5203c2b56.herokuapp.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D9FF2F] transition-colors"
                >
                  ClinIQ+ <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://cyberforge-kappa.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D9FF2F] transition-colors"
                >
                  CyberForge <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://bank-authentication-hardware-token.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D9FF2F] transition-colors"
                >
                  Sentinel <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4">
              Contact
            </p>
            <p className="text-sm text-white/85 break-all">{PROFILE.email}</p>
            <p className="text-sm text-white/65 mt-1">+91 {PROFILE.phone}</p>
            <button
              onClick={onOpenContact}
              className="mt-4 group inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span className="h-9 px-4 rounded-full bg-[#D9FF2F] text-[#111310] text-xs font-semibold flex items-center group-hover:bg-[#E5FF6E] transition-colors">
                Get in touch
              </span>
              <span className="w-9 h-9 rounded-full bg-[#D9FF2F] text-[#111310] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
              </span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/45">
          <div className="flex flex-wrap items-center gap-5">
            <span>B.Tech CSE · {PROFILE.college}</span>
            <span>Open Source · GSSoC &apos;26</span>
            <span className="text-[#D9FF2F]/80">
              {ghStats.repos} Repos · {ghStats.followers} Followers
            </span>
          </div>
          <div className="flex items-center gap-5">
            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="hover:text-[#D9FF2F] transition-colors cursor-pointer"
              >
                Replay intro ↺
              </button>
            )}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 hover:text-[#D9FF2F] transition-colors cursor-pointer"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-width cursor-reactive LED dot-matrix wordmark */}
      <DotMatrixWordmark text={PROFILE.shortName} />
    </footer>
  );
}
