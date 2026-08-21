import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/common/Footer';
import { motion, AnimatePresence } from 'framer-motion';

interface DesignProps {
  onOpenChat: () => void;
}

const pillars = [
  {
    id: 'form',
    title: 'FORM',
    subtitle: 'Massing, Proportion & Gravity',
    description: 'We conceive architecture as monolithic sculptures emerging directly from the landscape. By manipulating cantilevers, deep reveals, and post-tensioned spans, our structures establish a timeless dialogue with gravity and open sky.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    specs: ['Structural cantilever thresholds', 'Sculptural shadow recesses', 'Subterranean mass stabilization'],
  },
  {
    id: 'material',
    title: 'MATERIAL',
    subtitle: 'Raw Tactility & Natural Aging',
    description: 'Materiality is not an applied cosmetic layer; it is the physical voice of the structure. We honor board-formed concrete, char-treated timber (Shou Sugi Ban), flamed basalt stone, and brushed brass that record the passage of rain and sunlight.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop',
    specs: ['Board-formed volcanic concrete', 'Patinated architectural bronze', 'Hand-split Valser granite'],
  },
  {
    id: 'light',
    title: 'LIGHT',
    subtitle: 'Sculpting Void & Shadow Gradients',
    description: 'Daylight is our most versatile construction medium. We orient apertures to capture the low horizontal sun of dawn and dusk while utilizing deep overhangs and micro-louvers to soften harsh equatorial midday glare into quiet atmospheric gradients.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop',
    specs: ['2700K concealed warm coves', 'Calculated solar azimuth fins', 'Diffuse washi-laminated skylights'],
  },
  {
    id: 'space',
    title: 'SPACE',
    subtitle: 'Acoustics, Rhythm & Human Movement',
    description: 'Spaces must calm the mind upon crossing the threshold. We calibrate volume ratios, concealed acoustic absorption, and seamless indoor-outdoor transitions to create environments that encourage introspection and connection.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop',
    specs: ['Pocketing acoustic glass walls', 'Seamless basalt infinity pools', 'Double-height central lightwells'],
  },
];

const tactilePalette = [
  { name: 'Board-formed Concrete', tag: 'Structure', origin: 'Mumbai Marine Aggregates' },
  { name: 'Shou Sugi Ban Cedar', tag: 'Facade', origin: 'Kyoto Highlands' },
  { name: 'Patinated Dark Bronze', tag: 'Joinery', origin: 'Milanese Foundry' },
  { name: 'Valser Split Granite', tag: 'Plinth', origin: 'Swiss Alpine Quarries' },
  { name: 'Low-Iron Opti-Glass', tag: 'Envelope', origin: 'Acoustic Lamination' },
  { name: 'Reclaimed Teak Wood', tag: 'Interior', origin: 'Sustainably Salvaged' },
];

export const Design: React.FC<DesignProps> = ({ onOpenChat }) => {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Design Hero */}
      <section className="relative pt-32 pb-20 border-b border-white/10 overflow-hidden arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                DISCIPLINE & PHILOSOPHY
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-[-0.04em] leading-[1.02]">
              Details define
              <br />
              <span className="text-zinc-500 font-normal">the experience.</span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-xl font-light max-w-2xl leading-relaxed">
              We design the essential elements that give architecture its soul — form, material, light, and silence.
            </p>
          </div>
        </div>
      </section>

      {/* Four Core Pillars Switcher */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-20 lg:py-28">
        {/* Navigation Tabs for Pillars */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar border-b border-white/10 pb-4 mb-16">
          {pillars.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActivePillar(index)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                activePillar === index
                  ? 'bg-white text-black font-semibold shadow-lg'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              0{index + 1} — {item.title}
            </button>
          ))}
        </div>

        {/* Active Pillar Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Pillar Information */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block">
                DISCIPLINE 0{activePillar + 1}
              </span>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white">
                {pillars[activePillar].title}
              </h2>

              <p className="text-sm font-mono text-zinc-400">
                {pillars[activePillar].subtitle}
              </p>

              <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed">
                {pillars[activePillar].description}
              </p>

              {/* Specifications */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest block mb-2">
                  Key Attributes
                </span>
                <ul className="space-y-1.5">
                  {pillars[activePillar].specs.map((spec, i) => (
                    <li key={i} className="text-xs font-mono text-zinc-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pillar Photographic Hero */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 aspect-[16/10] relative">
              <img
                src={pillars[activePillar].image}
                alt={pillars[activePillar].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Tactile Material Compendium */}
      <section className="border-t border-white/10 bg-zinc-950/70 py-20 lg:py-28 arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="max-w-2xl mb-16 space-y-2">
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block">
              MATERIAL ARCHIVE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
              Tactile Materiality & Palette
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tactilePalette.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-black/60 border border-white/10 hover:border-white/25 transition-colors space-y-3"
              >
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-zinc-500">0{idx + 1}</span>
                  <span className="text-zinc-400 uppercase tracking-wider">{item.tag}</span>
                </div>
                <h3 className="text-xl font-light tracking-tight text-white">{item.name}</h3>
                <p className="text-xs font-mono text-zinc-500">{item.origin}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer onOpenChat={onOpenChat} />
    </div>
  );
};

export default Design;
