import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

/* Crisp electric neon-lime cursor dot (no mix-blend-difference blue inversion!) */
export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const mx = useSpring(-100, { stiffness: 560, damping: 40, mass: 0.3 });
  const my = useSpring(-100, { stiffness: 560, damping: 40, mass: 0.3 });

  useEffect(() => {
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
      const target = e.target;
      const interactive = target?.closest?.('a, button, input, textarea, [role="button"]');
      setHovered(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [mx, my]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: mx, y: my }}
      className={`pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[opacity,width,height,background-color,box-shadow] duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        hovered
          ? 'w-10 h-10 bg-[#D9FF2F]/25 border-2 border-[#D9FF2F] shadow-[0_0_22px_rgba(217,255,47,0.75)]'
          : 'w-3.5 h-3.5 bg-[#D9FF2F] border border-[#0B3B2B]/60 shadow-[0_0_14px_rgba(217,255,47,0.85)]'
      } ${pressed ? 'scale-75' : 'scale-100'}`}
    />
  );
}
