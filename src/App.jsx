import React, { useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PROFILE } from './data/portfolioData';
import { GooeyNavbar } from './components/GooeyNavbar';
import { ProcessJourney } from './components/ProcessJourney';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import { AssistantWidget } from './components/AssistantWidget';
import { LoaderScreen } from './components/LoaderScreen';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './sections/HeroSection';
import { IdeaShowcaseSection } from './sections/IdeaShowcaseSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { AboutSection } from './sections/AboutSection';
import { ResumeSection } from './sections/ResumeSection';
import { HighlightsSection } from './sections/HighlightsSection';
import { FaqSection } from './sections/FaqSection';
import { CtaSection } from './sections/CtaSection';
import { GalleryMarquee } from './sections/GalleryMarquee';
import { FooterSection } from './sections/FooterSection';

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('neeraj-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [ghStats, setGhStats] = useState({ repos: PROFILE.repoCount, followers: 2 });

  const handleLoaderComplete = useCallback(() => setLoaded(true), []);

  // Top live scroll progress hairline
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('neeraj-theme', dark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  // Live IST clock ticking every second
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('LIVE');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Fetch live GitHub public repo & follower stats gracefully
  useEffect(() => {
    let cancelled = false;
    fetch('https://api.github.com/users/NeerajKumarYadav930574')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.public_repos === 'number') {
          setGhStats({
            repos: data.public_repos,
            followers: typeof data.followers === 'number' ? data.followers : 2,
          });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Track active nav pill on scroll
  useEffect(() => {
    const ids = ['home', 'work', 'skills', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F4F1] dark:bg-[#0B0D0A] text-[#111310] dark:text-[#F3F4EF] relative overflow-x-clip transition-colors duration-300">
      <LoaderScreen onComplete={handleLoaderComplete} />
      <CustomCursor />

      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#D9FF2F] origin-left z-[80] shadow-[0_0_12px_rgba(217,255,47,0.85)] pointer-events-none"
      />

      <GooeyNavbar
        activeSection={activeSection}
        onContactClick={() => setContactOpen(true)}
        dark={dark}
        onToggleTheme={() => setDark((v) => !v)}
      />

      <HeroSection
        loaded={loaded}
        istTime={istTime}
        repoCount={ghStats.repos}
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <IdeaShowcaseSection
        onOpenContact={() => setContactOpen(true)}
        onSelectProject={setSelectedProject}
      />

      <ProjectsSection
        repoCount={ghStats.repos}
        onSelectProject={setSelectedProject}
      />

      <CapabilitiesSection />

      <ProcessJourney />

      <AboutSection onOpenContact={() => setContactOpen(true)} />

      <ResumeSection onOpenResume={() => setResumeOpen(true)} />

      <HighlightsSection />

      <FaqSection />

      <CtaSection onOpenContact={() => setContactOpen(true)} />

      <GalleryMarquee onSelectProject={setSelectedProject} />

      <FooterSection
        istTime={istTime}
        ghStats={ghStats}
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} profile={PROFILE} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <AssistantWidget profile={PROFILE} />
    </div>
  );
}
