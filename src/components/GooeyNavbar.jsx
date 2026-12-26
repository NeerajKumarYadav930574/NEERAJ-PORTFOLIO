import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Home, Sun, Moon, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

/* Concave pinched metaball bridge between pill islands */
function GooeyBridge({ className = '' }) {
  return (
    <svg
      viewBox="0 0 18 32"
      className={`w-[14px] h-[28px] -mx-[3px] shrink-0 fill-[#111310] dark:fill-[#1A1F18] ${className}`}
      aria-hidden="true"
    >
      <path d="M0 0 C5 0, 5 7, 9 7 C13 7, 13 0, 18 0 L18 32 C13 32, 13 25, 9 25 C5 25, 5 32, 0 32 Z" />
    </svg>
  );
}

export function GooeyNavbar({ activeSection, onContactClick, dark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-4 left-0 right-0 z-50 flex justify-center px-4 transition-transform duration-300 ${
          scrolled ? 'translate-y-0' : 'translate-y-0.5'
        }`}
      >
        {/* Desktop connected gooey pill navigation matching c_02.jpg */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center drop-shadow-[0_14px_30px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_16px_38px_rgba(0,0,0,0.62)]"
        >
          {/* Logo circle */}
          <button
            onClick={() => handleNav('home')}
            className="w-12 h-12 rounded-full bg-[#111310] dark:bg-[#1A1F18] text-white flex items-center justify-center hover:text-[#D9FF2F] transition-colors cursor-pointer"
            title="Neeraj Kumar Yadav"
          >
            <BrandMark className="w-6 h-6" />
          </button>

          <GooeyBridge />

          {/* Main links pill */}
          <div className="h-12 px-1.5 rounded-full bg-[#111310] dark:bg-[#1A1F18] flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative px-4 h-9 rounded-full text-[13px] font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isActive ? 'text-[#111310]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                      className="absolute inset-0 bg-[#F7F7F5] dark:bg-[#D9FF2F] rounded-full shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {Icon && <Icon className="w-3.5 h-3.5" strokeWidth={2.2} />}
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <GooeyBridge />

          {/* Interactive Light / Dark Theme Toggle Pill */}
          <button
            onClick={onToggleTheme}
            className="h-12 px-4 rounded-full bg-[#111310] dark:bg-[#1A1F18] text-white/90 hover:text-[#D9FF2F] text-[12px] font-medium flex items-center gap-2 transition-colors cursor-pointer"
            title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <motion.span
              key={dark ? 'sun' : 'moon'}
              initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-center"
            >
              {dark ? (
                <Sun className="w-4 h-4 text-[#D9FF2F]" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
            </motion.span>
            <span className="font-mono tracking-wider uppercase text-[11px]">
              {dark ? 'Light' : 'Dark'}
            </span>
          </button>

          <GooeyBridge />

          {/* Lime CTA capsule */}
          <button
            onClick={onContactClick}
            className="group h-12 pl-1.5 pr-1.5 rounded-full bg-[#111310] dark:bg-[#1A1F18] flex items-center gap-1.5 cursor-pointer"
          >
            <span className="h-9 px-4 rounded-full bg-[#D9FF2F] text-[#111310] text-[13px] font-semibold flex items-center group-hover:bg-[#E5FF6E] transition-colors">
              Let&apos;s talk
            </span>
            <span className="w-9 h-9 rounded-full bg-[#D9FF2F] text-[#111310] flex items-center justify-center group-hover:translate-x-0.5 group-hover:bg-[#E5FF6E] transition-all">
              <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
            </span>
          </button>
        </nav>

        {/* Mobile compact pill bar */}
        <div className="md:hidden w-full max-w-md flex items-center justify-between bg-[#111310] dark:bg-[#1A1F18] text-white rounded-full px-2 py-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.34)] border border-white/10">
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 pl-1.5"
          >
            <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#D9FF2F]">
              <BrandMark className="w-4 h-4" />
            </span>
            <span className="font-display font-semibold text-sm tracking-tight">neeraj.</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onToggleTheme}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#D9FF2F]"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-3.5 h-3.5 text-white" />}
            </button>
            <button
              onClick={onContactClick}
              className="h-8 px-3.5 rounded-full bg-[#D9FF2F] text-[#111310] text-xs font-semibold flex items-center gap-1"
            >
              Let&apos;s talk
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-20 left-4 right-4 z-40 md:hidden bg-[#111310] dark:bg-[#1A1F18] text-white rounded-3xl p-4 shadow-2xl border border-white/10"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`text-left px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#D9FF2F] text-[#111310]'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
