import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import ArchitectureScene from '../3d/ArchitectureScene';
import Navbar from '../navigation/Navbar';

interface HeroProps {
  onOpenChat: () => void;
  onExploreProjects?: () => void;
}

const lineVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.35 + custom * 0.14,
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export const Hero: React.FC<HeroProps> = ({ onOpenChat, onExploreProjects }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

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

  return (
    <div
      ref={containerRef}
      className="relative min-h-[85vh] lg:min-h-[88vh] bg-black text-white flex flex-col justify-between overflow-hidden pt-20 select-none"
    >
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 arch-grid-bg opacity-40 pointer-events-none" />

      {/* Global Fixed Navbar */}
      <Navbar onOpenChat={onOpenChat} />

      {/* Hero Content Grid: Asymmetric Split */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col justify-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Typography & Intent (approx 48% visual width) */}
          <motion.div
            style={{ y: headlineY }}
            className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center space-y-6 lg:space-y-8"
          >
            {/* Eyebrow & Brand Mono Marker */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
              className="flex items-center gap-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                SMR ARCHITECTURE / PORTFOLIO 10 / MASSING
              </span>
            </motion.div>

            {/* Main Signature Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.04em] leading-[1.05] text-white">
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
                  className="block text-zinc-300"
                >
                  that moves with
                </motion.span>
                <motion.span
                  custom={2}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block text-white italic font-light"
                >
                  you.
                </motion.span>
              </h1>
            </div>

            {/* Editorial Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-sm sm:text-base md:text-lg text-zinc-400 font-light leading-relaxed max-w-md"
            >
              Precision monoliths, living materials, and sculpted light voids engineered for enduring permanence.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={onOpenChat}
                className="bg-white text-black px-7 py-3 rounded-full text-xs md:text-sm font-medium hover:bg-zinc-200 transition-all duration-300 cursor-pointer shadow-lg active:scale-95 flex items-center gap-2"
              >
                <span>Start a Chat</span>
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

          {/* Right Column: Interactive 3D Architectural Massing Scene */}
          <motion.div
            style={{ opacity: sceneOpacity, scale: sceneScale }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-6 xl:col-span-7 relative flex items-center justify-center min-h-[380px] sm:min-h-[440px] lg:min-h-[560px]"
          >
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.03] to-transparent rounded-3xl pointer-events-none" />

            {/* 3D Massing Study Canvas */}
            <div className="w-full h-full relative">
              <ArchitectureScene className="h-[380px] sm:h-[460px] lg:h-[580px] w-full" />

              {/* Architectural Technical Legend on Model */}
              <div className="absolute bottom-4 right-4 z-10 flex items-center gap-3 pointer-events-none">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                  INTERACTIVE PARAMETRIC MASSING · HOVER TO ENGAGE
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Controlled Transition Bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pb-6 pt-4 border-t border-white/10 flex items-center justify-between text-zinc-500 text-xs font-mono">
        <div className="flex items-center gap-6">
          <span className="text-zinc-400">01 / SELECTED WORKS</span>
          <span className="hidden sm:inline text-zinc-600">|</span>
          <span className="hidden sm:inline text-zinc-500">MUMBAI · KYOTO · LONDON · ZURICH</span>
        </div>

        <button
          onClick={scrollToGallery}
          className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group"
          aria-label="Scroll to projects"
        >
          <span className="text-[11px] uppercase tracking-wider">SCROLL</span>
          <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default Hero;
