import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MapPin,
  Compass,
  PenTool,
  Code2,
  BrainCircuit,
  ShieldCheck,
  Rocket,
  ArrowRight,
} from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Discover & Frame',
    desc: 'Clarifying the core problem, user pain points, and measurable success goals.',
    icon: Compass,
    side: 'right',
  },
  {
    num: '02',
    title: 'Architect & Design',
    desc: 'Mapping APIs, database schemas, graphs, and clean human-centered interfaces.',
    icon: PenTool,
    side: 'left',
  },
  {
    num: '03',
    title: 'Build Full-Stack',
    desc: 'Shipping fast Python/Flask backends, REST APIs, and responsive JavaScript frontends.',
    icon: Code2,
    side: 'right',
  },
  {
    num: '04',
    title: 'Integrate AI / NLP',
    desc: 'Adding risk scoring, sentiment pipelines, graph heuristics, and explainable logic.',
    icon: BrainCircuit,
    side: 'left',
  },
  {
    num: '05',
    title: 'Security & Testing',
    desc: 'Validating edge cases, authentication, fraud rules, and fast performance.',
    icon: ShieldCheck,
    side: 'right',
  },
  {
    num: '06',
    title: 'Launch & Iterate',
    desc: 'Deploying live to Render / GitHub and continuously refining from real feedback.',
    icon: Rocket,
    side: 'left',
  },
];

/* Exact shared path: starts strictly vertical at (500, 0) and exits strictly vertical at x=500 from y=1060..1140 */
const RIBBON_PATH =
  'M 500 0 C 500 68, 585 72, 585 150 C 585 232, 415 218, 415 300 C 415 385, 585 370, 585 455 C 585 540, 415 525, 415 610 C 415 695, 585 680, 585 765 C 585 850, 415 835, 415 920 C 415 995, 500 990, 500 1060 L 500 1140';

export function ProcessJourney() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 95%', 'end 95%'],
  });

  // Completes 100% before the bottom seam enters view — ZERO unmerged gap ever
  const pathLength = useTransform(scrollYProgress, [0, 0.72], [0.08, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#0B3B2B] dark:bg-[#07261B] text-white pt-24 sm:pt-32 pb-20 md:pb-0 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle emerald ambient glows */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] bg-[#166D4E]/35 blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute bottom-10 right-0 w-[500px] h-[500px] bg-[#D9FF2F]/10 blur-[140px] rounded-full" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top split intro */}
        <div className="max-w-lg mb-16 sm:mb-20 relative z-10">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9FF2F] mb-5">
            <span className="w-2.5 h-2.5 rounded-full border-2 border-[#D9FF2F] flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-[#D9FF2F]" />
            </span>
            Process
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
            From idea to launch,
            <br />
            <span className="font-serif italic font-normal text-[#D4FA2A]">
              step by step.
            </span>
          </h2>
          <p className="mt-5 text-[15px] text-white/65 max-w-md leading-relaxed">
            How I take a project from whiteboard sketch to deployed app—clean steps, no bloat.
          </p>
          <a
            href="#resume"
            className="mt-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#D9FF2F] hover:text-white border-b border-[#D9FF2F]/50 pb-1 transition-colors"
          >
            Jump to resume
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Desktop Winding SVG Ribbon Timeline */}
        <div className="relative hidden md:block h-[1140px]">
          {/* Drop Location Pin badge marking exact origin of the glowing ribbon */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
          >
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-[#D9FF2F]/35" />
              <div className="relative w-12 h-12 rounded-full bg-[#D9FF2F] text-[#0B3B2B] shadow-[0_0_28px_rgba(217,255,47,0.72),0_10px_24px_rgba(0,0,0,0.35)] flex items-center justify-center border-2 border-[#0B3B2B]">
                <MapPin className="w-6 h-6" strokeWidth={2.3} />
              </div>
            </div>
          </motion.div>

          <svg
            viewBox="0 0 1000 1140"
            width="100%"
            height="100%"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-full pointer-events-none select-none block"
          >
            {/* Solid vertical bottom segment strictly matching the end of RIBBON_PATH (no fork!) */}
            <path
              d="M 500 1060 L 500 1140"
              stroke="#D9FF2F"
              strokeWidth="6"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="butt"
              style={{ filter: 'drop-shadow(0 0 8px rgba(217,255,47,0.65))' }}
            />

            {/* Faint guide track */}
            <path
              d={RIBBON_PATH}
              stroke="rgba(217,255,47,0.16)"
              strokeWidth="6"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="butt"
            />

            {/* Scroll-drawn glowing lime ribbon */}
            <motion.path
              d={RIBBON_PATH}
              stroke="#D9FF2F"
              strokeWidth="6"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="butt"
              style={{
                pathLength,
                filter: 'drop-shadow(0 0 8px rgba(217,255,47,0.65))',
              }}
            />
          </svg>

          {/* Positioned step nodes synced cleanly outside the corridor */}
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isRight = step.side === 'right';
            const topPct = [10, 23.5, 37, 50.5, 64, 77.5][i];
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5 }}
                style={{ top: `${topPct}%` }}
                className={`absolute flex items-center gap-4 w-[35%] lg:w-[36%] ${
                  isRight
                    ? 'left-[63%] flex-row'
                    : 'right-[63%] flex-row-reverse text-right'
                }`}
              >
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#F4F4F1] text-[#0B3B2B] shadow-[0_14px_34px_rgba(0,0,0,0.28)] flex items-center justify-center relative z-10">
                  <Icon className="w-7 h-7" strokeWidth={1.8} />
                  <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#D9FF2F] text-[#111310] font-mono text-[10px] font-bold flex items-center justify-center shadow">
                    {step.num}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] text-white/68 leading-snug mt-1">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile clean vertical lime timeline with starting Location Pin */}
        <div className="md:hidden relative pl-11 space-y-8 pt-6">
          <div className="absolute left-3.5 top-0 bottom-0 w-[3px] bg-white/15 rounded-full overflow-hidden">
            <motion.div
              className="w-full h-full bg-[#D9FF2F] origin-top"
              style={{ scaleY: scrollYProgress }}
            />
          </div>
          <div className="absolute left-0 -top-2 w-8 h-8 rounded-full bg-[#D9FF2F] text-[#0B3B2B] shadow-[0_0_16px_rgba(217,255,47,0.6)] flex items-center justify-center">
            <MapPin className="w-4 h-4" strokeWidth={2.5} />
          </div>
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                className="relative bg-white/[0.05] border border-white/10 rounded-2xl p-5"
              >
                <span className="absolute -left-[39px] top-5 w-7 h-7 rounded-full bg-[#D9FF2F] text-[#111310] font-mono text-[10.5px] font-bold flex items-center justify-center shadow-lg">
                  {step.num}
                </span>
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-5 h-5 text-[#D9FF2F]" />
                  <h3 className="font-display text-xl font-medium text-white">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
