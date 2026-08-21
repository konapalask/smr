import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sun, Moon, Layers, ShieldCheck, Compass } from 'lucide-react';
import ArchitectureScene from '../3d/ArchitectureScene';
import Navbar from '../navigation/Navbar';

interface HeroProps {
  onOpenChat: () => void;
  onExploreProjects?: () => void;
}

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.25 + custom * 0.12,
      duration: 0.95,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export const Hero: React.FC<HeroProps> = ({ onOpenChat, onExploreProjects }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sunHour, setSunHour] = useState<number>(14);
  const [renderMode, setRenderMode] = useState<'massing' | 'structure' | 'voids'>('massing');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const scrollToGallery = () => {
    if (onExploreProjects) {
      onExploreProjects();
    } else {
      const el = document.getElementById('project-gallery');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const sunTimes = [
    { label: '08:00 DAWN', hour: 8, icon: Sun },
    { label: '14:00 NOON', hour: 14, icon: Sun },
    { label: '18:00 DUSK', hour: 18, icon: Sun },
    { label: '21:00 NIGHT', hour: 21, icon: Moon },
  ];

  return (
    <div
      ref={containerRef}
      className="relative min-h-[90vh] lg:min-h-[92vh] bg-black text-white flex flex-col justify-between overflow-hidden pt-20 select-none"
    >
      {/* Background Architectural Grid & Subtle Radial Glow */}
      <div className="absolute inset-0 arch-grid-bg opacity-35 pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

      {/* Global Fixed Navbar with Official SMR Logo */}
      <Navbar onOpenChat={onOpenChat} />

      {/* Hero Content Grid: Asymmetric Split */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col justify-center py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Typography & Narrative (approx 48% width) */}
          <motion.div
            style={{ y: headlineY }}
            className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center space-y-6 lg:space-y-7"
          >
            {/* Eyebrow & Brand Identification */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
              className="flex items-center gap-3"
            >
              <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-pulse" />
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                PORTFOLIO 10 / MASSING STUDY
              </span>
            </motion.div>

            {/* Main Signature Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.04em] leading-[1.04] text-white">
                <motion.span
                  custom={0}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block font-normal"
                >
                  Architecture
                </motion.span>
                <motion.span
                  custom={1}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block text-zinc-400"
                >
                  that moves with
                </motion.span>
                <motion.span
                  custom={2}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block text-white italic font-light tracking-normal"
                >
                  you.
                </motion.span>
              </h1>
            </div>

            {/* Editorial Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-sm sm:text-base md:text-lg text-zinc-400 font-light leading-relaxed max-w-md"
            >
              Precision monoliths, living materials, and sculpted light voids engineered for enduring permanence.
            </motion.p>

            {/* Interactive Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] as const }}
              className="grid grid-cols-2 gap-3 pt-2 border-y border-white/10 py-4 max-w-md"
            >
              <div>
                <span className="text-xl sm:text-2xl font-light font-mono text-white block">14,500</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">SQ.FT CANTILEVER SPAN</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-light font-mono text-white block">98.4%</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">PASSIVE SOLAR EFFICIENCY</span>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                type="button"
                onClick={onOpenChat}
                className="bg-white text-black px-7 py-3 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-all duration-300 cursor-pointer shadow-2xl active:scale-95 flex items-center gap-2"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                onClick={scrollToGallery}
                className="border border-white/20 hover:border-white/50 text-zinc-300 hover:text-white px-6 py-3 rounded-full text-xs md:text-sm font-light transition-all duration-300 cursor-pointer bg-white/[0.03] backdrop-blur-md"
              >
                Explore Works
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Architectural Massing with Solar Controls */}
          <motion.div
            style={{ opacity: sceneOpacity, scale: sceneScale }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-6 xl:col-span-7 relative flex flex-col justify-center min-h-[420px] sm:min-h-[480px] lg:min-h-[600px]"
          >
            {/* 3D Massing Study Canvas */}
            <div className="w-full h-full relative rounded-2xl overflow-hidden bg-zinc-950/70 border border-white/15 p-2 backdrop-blur-md shadow-2xl">
              {/* Top Studio Controls: Solar Path & Render Mode */}
              <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                {/* Solar Azimuth Selector */}
                <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15 pointer-events-auto shadow-lg">
                  <Sun size={12} className="text-zinc-400 mr-1" />
                  {sunTimes.map((t) => (
                    <button
                      key={t.hour}
                      onClick={() => setSunHour(t.hour)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-all cursor-pointer ${
                        sunHour === t.hour
                          ? 'bg-white text-black font-semibold shadow-md'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {t.label.split(' ')[0]}
                    </button>
                  ))}
                </div>

                {/* Structure / Mode Switch */}
                <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15 pointer-events-auto shadow-lg">
                  <Layers size={12} className="text-zinc-400 mr-1" />
                  <button
                    onClick={() => setRenderMode(renderMode === 'massing' ? 'structure' : 'massing')}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-all cursor-pointer ${
                      renderMode === 'structure'
                        ? 'bg-white text-black font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {renderMode === 'structure' ? 'WIREFRAME' : 'SOLID'}
                  </button>
                </div>
              </div>

              {/* 3D Canvas */}
              <ArchitectureScene
                className="h-[380px] sm:h-[450px] lg:h-[540px] w-full"
                sunHour={sunHour}
                mode={renderMode}
              />

              {/* Architectural Technical Legend on Model */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none text-[10px] font-mono text-zinc-500">
                <div className="flex items-center gap-2 bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                  <Compass size={11} className="text-zinc-400 animate-spin-slow" />
                  <span>AZIMUTH {sunHour * 15}° · SHADOW VECTOR ACTIVE</span>
                </div>

                <div className="hidden sm:flex items-center gap-2 bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                  <ShieldCheck size={11} className="text-emerald-400" />
                  <span>PARAMETRIC MASSING V.10</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Monograph Coordinate Bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pb-5 pt-3 border-t border-white/10 flex items-center justify-between text-zinc-500 text-xs font-mono">
        <div className="flex items-center gap-6">
          <span className="text-zinc-400">01 / SELECTED WORKS</span>
          <span className="hidden md:inline text-zinc-600">|</span>
          <span className="hidden md:inline text-zinc-500">LAT 19°04'N · LONG 72°50'E · MUMBAI · KYOTO · LONDON · ZURICH</span>
        </div>

        <button
          onClick={scrollToGallery}
          className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group"
          aria-label="Scroll to projects"
        >
          <span className="text-[11px] uppercase tracking-wider">SCROLL TO MONOGRAPHS</span>
          <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default Hero;
