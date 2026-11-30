import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero3D } from './components/Hero3D';
import { CreedSection } from './components/CreedSection';
import { SkillCards } from './components/SkillCards';
import { ProjectVault } from './components/ProjectCard';
import { AcademicDossier } from './components/AcademicDossier';
import { ContactSection } from './components/ContactSection';
import { ParticleField } from './components/HudPrimitives';
import { InfinityStonesBg } from './components/InfinityStonesBg';
import { InfinitySnapSequence } from './components/InfinitySnapSequence';
import { RoamingHeroesBg } from './components/RoamingHeroesBg';
import { Scroll7DSection } from './components/Scroll7DSection';
import { DEVELOPER_PROFILE } from './data/profile';

export function App() {
  const [isLoaded, setIsLoaded] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('infinity_snap_completed') === 'true';
    } catch {
      return false;
    }
  });

  const { scrollYProgress } = useScroll();
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  // Stage spotlight following cursor
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const stageSpotlight = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(239, 68, 68, 0.11), transparent 72%)`;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#000000] text-[#F4F4F5]">
      {/* Cursor Stage Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: stageSpotlight }}
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-300"
      />
      {/* 3D Infinity Stones + Gauntlet Snap + Black Hole Emergence Sequence */}
      <AnimatePresence mode="wait">
        {!isLoaded && <InfinitySnapSequence onComplete={() => setIsLoaded(true)} />}
      </AnimatePresence>

      {/* Ambient Iron Man Crimson & Gold Glows on Pure Z-Black */}
      <motion.div
        style={{ y: glowY }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#DC2626]/9 blur-[135px]" />
        <div className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-[#FACC15]/7 blur-[135px]" />
        <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-[#991B1B]/9 blur-[140px]" />
      </motion.div>

      {/* Floating Infinity Stones Flowing in the Air */}
      <InfinityStonesBg />

      {/* Roaming Iron Man, Thor (Stormbreaker) & Spider-Man (Webs) */}
      <RoamingHeroesBg />

      {/* Interactive Cursor Particle Field */}
      <ParticleField />

      {/* Subtle Global Scanline Texture */}
      <div className="scanline-overlay pointer-events-none fixed inset-0 z-40 opacity-50" />

      {/* Top HUD Navigation */}
      <Navbar
        onReplaySuitUp={() => {
          try {
            sessionStorage.removeItem('infinity_snap_completed');
          } catch {
            // Ignore storage errors
          }
          setIsLoaded(false);
        }}
      />

      {/* Main Content Manifested from Cosmic Snap Energy */}
      <motion.main
        initial={false}
        animate={
          isLoaded
            ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
            : { opacity: 0, scale: 0.92, filter: 'blur(8px)' }
        }
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 origin-center"
      >
        <Scroll7DSection variant="hero">
          <Hero3D />
        </Scroll7DSection>
        <Scroll7DSection variant="creed">
          <CreedSection />
        </Scroll7DSection>
        <Scroll7DSection variant="modules">
          <SkillCards />
        </Scroll7DSection>
        <Scroll7DSection variant="vault">
          <ProjectVault />
        </Scroll7DSection>
        <Scroll7DSection variant="dossier">
          <AcademicDossier />
        </Scroll7DSection>
        <Scroll7DSection variant="contact">
          <ContactSection />
        </Scroll7DSection>
      </motion.main>

      {/* HUD Footer (Borderless) */}
      <footer className="relative z-10 bg-[#000000]/95 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-[#F4F4F5]/60 sm:flex-row sm:px-6 lg:px-8">
          <div>
            &copy; {new Date().getFullYear()} {DEVELOPER_PROFILE.name.toUpperCase()} //{' '}
            <span className="text-[#FACC15]">MARK-85 STARK HUD</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{DEVELOPER_PROFILE.education.institution}</span>
            <span className="text-[#DC2626]">//</span>
            <span className="text-[#00F0FF]">CLASS OF {DEVELOPER_PROFILE.education.graduationYear}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
