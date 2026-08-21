import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import ArchitectureScene from '../components/3d/ArchitectureScene';
import Footer from '../components/common/Footer';
import { motion, AnimatePresence } from 'framer-motion';

interface StoryProps {
  onOpenChat: () => void;
}

const eras = [
  {
    year: '2012',
    title: 'FOUNDATION',
    location: 'Mumbai Studio',
    tagline: 'The genesis of structural restraint.',
    description: 'Founded with a singular conviction: that contemporary architecture should communicate through gravity, silence, and honest raw materials rather than ornamental complexity.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    milestone: 'First coastal cantilever monolithic villa completed.',
  },
  {
    year: '2016',
    title: 'EXPANSION',
    location: 'Kyoto & London',
    tagline: 'Cross-cultural dialogue with craft traditions.',
    description: 'Opening studios in Kyoto and London, we integrated traditional Japanese joinery and carbonized wood treatments with British structural diagrid engineering.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop',
    milestone: 'Winner of International Architectural Heritage & Innovation Citation.',
  },
  {
    year: '2020',
    title: 'NEW MATERIAL LANGUAGE',
    location: 'Zurich Research Lab',
    tagline: 'Parametric acoustics and low-carbon rammed earth.',
    description: 'Pioneered computational fluid dynamics to shape building massing. Every facade became an active microclimate moderator, eliminating artificial mechanical cooling needs.',
    image: 'https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?q=80&w=1600&auto=format&fit=crop',
    milestone: 'Development of proprietary rammed earth thermal envelope matrix.',
  },
  {
    year: '2026',
    title: 'BEYOND FORM',
    location: 'Global Practice',
    tagline: 'Living biophilic structures and oceanic monoliths.',
    description: 'Creating landmark architectural works where human consciousness, sunlight arcs, and natural ecology fuse into permanent, quiet sanctuaries.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop',
    milestone: 'Portfolio 10: Ten landmark international monograph works underway.',
  },
];

const principles = [
  {
    num: '01',
    name: 'Silence as Medium',
    text: 'We strip away decorative noise so that proportion, shadow, and materiality can speak with clarity.',
  },
  {
    num: '02',
    name: 'Topographical Reverence',
    text: 'Every foundation is carved in deference to solar azimuths, bedrock contours, and regional wind vectors.',
  },
  {
    num: '03',
    name: 'Permanence over Trend',
    text: 'We select board-formed concrete, stone, and bronze that patinate with distinction across generations.',
  },
];

export const Story: React.FC<StoryProps> = ({ onOpenChat }) => {
  const [activeEra, setActiveEra] = useState(0);

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Story Hero */}
      <section className="relative pt-32 pb-20 border-b border-white/10 overflow-hidden arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                CHRONICLE & PHILOSOPHY
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-[-0.04em] leading-[1.02]">
              We don't simply design spaces.
              <br />
              <span className="text-zinc-500 font-normal">We shape memory.</span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-xl font-light max-w-2xl leading-relaxed">
              SMR Architecture operates at the intersection of structural engineering, tactile material research, and atmospheric silence.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Eras: 2012 Foundation → 2026 Beyond Form */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-8">
          <div>
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block mb-2">
              HISTORICAL TIMELINE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
              Four Eras of Architectural Evolution
            </h2>
          </div>

          {/* Era Selector Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {eras.map((era, index) => (
              <button
                key={era.year}
                onClick={() => setActiveEra(index)}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  activeEra === index
                    ? 'bg-white text-black font-semibold shadow-lg'
                    : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                {era.year} — {era.title}
              </button>
            ))}
          </div>
        </div>

        {/* Active Era Monograph Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeEra}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Era Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-baseline gap-4">
                <span className="text-5xl sm:text-7xl font-extralight tracking-tight text-white font-mono">
                  {eras[activeEra].year}
                </span>
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                  {eras[activeEra].location}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white">
                {eras[activeEra].title}
              </h3>

              <p className="text-sm font-mono text-zinc-400">
                {eras[activeEra].tagline}
              </p>

              <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed">
                {eras[activeEra].description}
              </p>

              <div className="pt-4 border-t border-white/10">
                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">
                  Milestone
                </span>
                <p className="text-sm text-zinc-300 font-light">
                  {eras[activeEra].milestone}
                </p>
              </div>
            </div>

            {/* Era Imagery */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 aspect-[16/10] relative">
              <img
                src={eras[activeEra].image}
                alt={eras[activeEra].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Core Principles Grid */}
      <section className="border-t border-white/10 bg-zinc-950/70 py-20 lg:py-28 arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="max-w-2xl mb-16 space-y-2">
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block">
              STUDIO AXIOMS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
              Foundational Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((pr) => (
              <div
                key={pr.num}
                className="p-8 rounded-2xl bg-black/60 border border-white/10 hover:border-white/25 transition-colors space-y-4"
              >
                <span className="text-xs font-mono text-zinc-500">{pr.num}</span>
                <h3 className="text-2xl font-light tracking-tight">{pr.name}</h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  {pr.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Massing Space Section */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-24 text-center space-y-10">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block">
            SPATIAL CONTINUITY
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight">
            "We build for decades beyond trend."
          </h2>
        </div>

        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 p-2">
          <ArchitectureScene className="h-[380px] sm:h-[460px] w-full" />
        </div>

        <div>
          <button
            onClick={onOpenChat}
            className="bg-white text-black px-8 py-3.5 rounded-full text-xs md:text-sm font-medium hover:bg-zinc-200 transition-all cursor-pointer"
          >
            Connect with SMR
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer onOpenChat={onOpenChat} />
    </div>
  );
};

export default Story;
