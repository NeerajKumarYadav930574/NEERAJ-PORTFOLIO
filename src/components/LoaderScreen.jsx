import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, ShieldCheck, Terminal, Globe, Database } from 'lucide-react';
import { BrandMark } from './BrandMark';

/* Luxury architectural Portfolio loader faithfully matching the reference (f_01 / f_02):
   - Deep obsidian canvas with delicate parallel wireframe wave contours
   - Subtle borderless monochrome developer glyphs floating in depth
   - Precision 1px Figma bounding box with crisp 6px square anchor handles
   - Metallic white "Portfolio" wordmark with sculptural glossy chrome-lime torus ring for the "o"
   - Razor-fine Alex Brush neon-lime signature "Neeraj Yadav" + sweeping underline */
export function LoaderScreen({ onComplete }) {
  const [phase, setPhase] = useState('writing'); // 'writing' -> 'revealed' -> 'exit' -> 'done'
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('done');
      onCompleteRef.current?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 2350;
    let raf = 0;
    let t1 = 0;
    let t2 = 0;
    let cancelled = false;

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = Math.max(0, now - start);
      const t = Math.min(1, Math.max(0, elapsed / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t >= 0.44) {
        setPhase((p) => (p === 'writing' ? 'revealed' : p));
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        t1 = window.setTimeout(() => {
          if (cancelled) return;
          setPhase('exit');
          document.body.style.overflow = '';
          onCompleteRef.current?.();
          t2 = window.setTimeout(() => {
            if (cancelled) return;
            setPhase('done');
          }, 720);
        }, 320);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'done') return null;

  // Borderless subtle ambient icons drifting with zero boxy frames (matching f_02.jpg)
  const ambientIcons = [
    { Icon: Code2, pos: 'top-[13%] left-[14%]', tint: 'text-[#C8F530]/40', rot: -10, blur: '' },
    { Icon: Terminal, pos: 'top-[18%] right-[16%]', tint: 'text-white/22', rot: 7, blur: 'blur-[0.6px]' },
    { Icon: ShieldCheck, pos: 'bottom-[24%] left-[10%]', tint: 'text-white/20', rot: 9, blur: 'blur-[0.5px]' },
    { Icon: Cpu, pos: 'bottom-[22%] right-[14%]', tint: 'text-[#C8F530]/35', rot: -8, blur: '' },
    { Icon: Database, pos: 'top-[47%] left-[4%]', tint: 'text-white/18', rot: -6, blur: 'blur-[1px]' },
    { Icon: Globe, pos: 'top-[44%] right-[5%]', tint: 'text-white/20', rot: 12, blur: 'blur-[0.8px]' },
  ];

  // Delicate parallel wireframe contour field across canvas
  const contourLines = Array.from({ length: 18 }, (_, i) => {
    const y = 80 + i * 26;
    return `M -80 ${y + 210} C 300 ${y - 120}, 620 ${y + 250}, 1020 ${y - 70} S 1380 ${y + 80}, 1540 ${y - 180}`;
  });

  // Concentric latitude arcs mimicking the delicate wireframe sphere on the right of f_02.jpg
  const sphereArcs = Array.from({ length: 10 }, (_, i) => 18 + i * 16);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={phase === 'exit' ? { opacity: 0, y: '-6%' } : { opacity: 1, y: '0%' }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      className={`fixed inset-0 z-[100] bg-[#070807] text-white overflow-hidden select-none ${
        phase === 'exit' ? 'pointer-events-none' : ''
      }`}
      aria-label="Loading portfolio"
    >
      {/* Ultra-fine flowing wireframe field */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.22]"
        aria-hidden="true"
      >
        {contourLines.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i % 6 === 0 ? '#D4FA2A' : '#6A7168'}
            strokeWidth="0.6"
            opacity={i % 6 === 0 ? 0.5 : 0.35}
          />
        ))}
      </svg>

      {/* Delicate wireframe globe on the right edge (echoing f_02.jpg) */}
      <svg
        viewBox="0 0 360 360"
        className="pointer-events-none hidden md:block absolute top-1/2 right-[-4%] lg:right-[3%] -translate-y-1/2 w-[360px] h-[360px] opacity-[0.38]"
        aria-hidden="true"
      >
        <circle cx="180" cy="180" r="168" fill="none" stroke="rgba(212,250,42,0.22)" strokeWidth="0.7" />
        {sphereArcs.map((ry, i) => (
          <ellipse
            key={i}
            cx="180"
            cy="180"
            rx="168"
            ry={ry}
            fill="none"
            stroke="rgba(212,250,42,0.16)"
            strokeWidth="0.55"
            transform="rotate(-14 180 180)"
          />
        ))}
      </svg>

      {/* Subtle borderless ambient icons */}
      {ambientIcons.map(({ Icon, pos, tint, rot, blur }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -7, 0] }}
          transition={{
            opacity: { delay: i * 0.08, duration: 0.6 },
            y: { repeat: Infinity, duration: 5 + i * 0.5, ease: 'easeInOut' },
          }}
          style={{ rotate: `${rot}deg` }}
          className={`hidden sm:block pointer-events-none absolute ${pos} ${tint} ${blur}`}
        >
          <Icon className="w-8 h-8" strokeWidth={1.35} />
        </motion.div>
      ))}

      {/* Top minimal chrome */}
      <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6 sm:pt-8">
        <div className="flex items-center gap-2 text-white/85">
          <BrandMark className="w-4 h-4 text-[#D4FA2A]" />
          <span className="text-[12px] font-medium tracking-tight">Neeraj Yadav</span>
        </div>
        <span className="font-mono text-[10.5px] tracking-[0.18em] text-white/45 tabular-nums">
          {String(progress).padStart(2, '0')} / 100
        </span>
      </div>

      {/* Center Precision Bounding Box + Metallic "Portfolio" + Liquid Glass Torus + Delicate Signature */}
      <div className="relative z-10 h-[calc(100%-130px)] flex items-center justify-center px-4">
        <div className="relative px-7 sm:px-14 py-9 sm:py-12 border border-white/[0.12]">
          {/* 8 Crisp 6px White Design-Tool Handles */}
          <span className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-white" />
          <span className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white" />
          <span className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-white" />
          <span className="absolute top-1/2 -left-[3px] -translate-y-1/2 w-1.5 h-1.5 bg-white" />
          <span className="absolute top-1/2 -right-[3px] -translate-y-1/2 w-1.5 h-1.5 bg-white" />
          <span className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-white" />
          <span className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white" />
          <span className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-white" />

          {/* Clean understated role line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={phase !== 'writing' ? { opacity: 1 } : { opacity: 0.15 }}
            transition={{ duration: 0.55 }}
            className="text-[11px] sm:text-[13px] font-medium text-white/80 tracking-[-0.01em] mb-1.5"
          >
            CS Student <span className="text-[#D4FA2A]">&amp;</span> Full-Stack / AI Developer
          </motion.p>

          {/* Wordmark row */}
          <div className="relative flex items-center justify-center">
            <motion.h2
              initial={{ filter: 'blur(14px)', opacity: 0.25 }}
              animate={
                phase !== 'writing'
                  ? { filter: 'blur(0px)', opacity: 1 }
                  : { filter: 'blur(11px)', opacity: 0.3 }
              }
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold text-[clamp(3.3rem,10.5vw,7.8rem)] leading-[0.88] tracking-[-0.05em] flex items-center"
            >
              <span className="bg-gradient-to-b from-white via-[#EAECE6] to-[#8C9089] bg-clip-text text-transparent">
                Portf
              </span>

              {/* Sculptural liquid chrome / lime glass torus ring replacing 'o' (no cartoon letter badge!) */}
              <span className="relative inline-flex items-center justify-center mx-[0.015em] w-[0.72em] h-[0.72em]">
                <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="chrome-torus" x1="15%" y1="10%" x2="85%" y2="90%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="28%" stopColor="#8F948D" />
                      <stop offset="52%" stopColor="#1B211A" />
                      <stop offset="76%" stopColor="#D4FA2A" />
                      <stop offset="100%" stopColor="#F4F6F0" />
                    </linearGradient>
                    <linearGradient id="inner-rim" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#D4FA2A" stopOpacity="0.9" />
                      <stop offset="55%" stopColor="#14532D" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>
                  {/* Soft ambient lime depth glow */}
                  <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(212,250,42,0.18)" strokeWidth="22" />
                  {/* Main liquid-chrome torus */}
                  <motion.path
                    d="M60 14 C89 12, 107 34, 104 60 C102 89, 82 108, 56 105 C28 103, 13 82, 16 56 C18 30, 36 16, 60 14 Z"
                    fill="none"
                    stroke="url(#chrome-torus)"
                    strokeWidth="22"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
                    style={{ transformOrigin: '60px 60px' }}
                  />
                  {/* Thin specular accent ring */}
                  <circle
                    cx="60"
                    cy="60"
                    r="38"
                    fill="none"
                    stroke="url(#inner-rim)"
                    strokeWidth="2.2"
                  />
                </svg>
              </span>

              <span className="bg-gradient-to-b from-white via-[#EAECE6] to-[#8C9089] bg-clip-text text-transparent">
                lio
              </span>
            </motion.h2>

            {/* Razor-fine luxury handwritten signature sweeping smoothly across & settling cleanly underneath */}
            <motion.div
              initial={{ clipPath: 'inset(-15% 105% -15% -8%)' }}
              animate={{
                clipPath: 'inset(-15% -10% -15% -8%)',
                x: phase !== 'writing' ? '16%' : '0%',
                y: phase !== 'writing' ? '64%' : '6%',
                scale: phase !== 'writing' ? 0.62 : 1,
              }}
              transition={{
                clipPath: { duration: 1.05, ease: [0.38, 0, 0.2, 1] },
                x: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              }}
              className="pointer-events-none absolute inset-0 overflow-visible flex flex-col items-center justify-center"
            >
              <span
                className="font-script text-[clamp(3rem,8.8vw,6.4rem)] leading-none text-[#D4FA2A] whitespace-nowrap -rotate-[5deg] px-6"
                style={{ textShadow: '0 0 18px rgba(212,250,42,0.32)' }}
              >
                Neeraj Yadav
              </span>
              <span className="block w-[78%] h-[1.5px] bg-gradient-to-r from-transparent via-[#D4FA2A]/90 to-[#D4FA2A]/40 -rotate-[4.5deg] -mt-2" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom ultra-minimal progress rule */}
      <div className="relative z-10 px-6 sm:px-10 pb-6 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/35">
        <span>VIT Bhopal</span>
        <div className="w-36 sm:w-52 h-[1.5px] bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#D4FA2A] transition-[width] duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="hidden sm:inline">Lucknow / Bhopal</span>
      </div>
    </motion.div>
  );
}
