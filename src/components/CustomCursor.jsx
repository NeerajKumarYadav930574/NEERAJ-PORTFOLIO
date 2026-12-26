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
          ? 'w-9 h-9 bg-[#D4FA2A]/20 border-[1.5px] border-[#D4FA2A]'
          : 'w-2.5 h-2.5 bg-[#D4FA2A] border border-[#0E100D]/55'
      } ${pressed ? 'scale-75' : 'scale-100'}`}
    />
  );
}
