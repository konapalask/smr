import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Layers, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const materials = [
  {
    id: 'concrete',
    name: 'Board-formed Concrete',
    tag: 'Monolithic Structure',
    origin: 'Marine Aggregates / Mumbai',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    textureDetail: 'Grain-imprinted pine timber formwork with natural volcanic ash hue.',
    properties: {
      thermalMass: 'High (0.84 W/mK)',
      acousticDamping: '42 dB Reduction',
      durability: '150+ Years',
      finish: 'Matte Hydrophobic Seal',
    },
  },
  {
    id: 'cedar',
    name: 'Shou Sugi Ban Cedar',
    tag: 'Carbonized Facade',
    origin: 'Sustainable Forestry / Kyoto',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop',
    textureDetail: 'Traditional flame-treated cedar with deep crocodile carbon crackle.',
    properties: {
      thermalMass: 'Moderate (0.13 W/mK)',
      acousticDamping: '36 dB Reduction',
      durability: '80+ Years (Pest/Fire Proof)',
      finish: 'Natural Tung Oil Burnish',
    },
  },
  {
    id: 'bronze',
    name: 'Patinated Dark Bronze',
    tag: 'Precision Joinery',
    origin: 'Artisan Foundry / Milan',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop',
    textureDetail: 'Hand-scratched dark oxidized bronze with living satin golden edges.',
    properties: {
      thermalMass: 'High Conductivity',
      acousticDamping: 'Vibration Absorbing',
      durability: 'Centuries (Self-healing Patina)',
      finish: 'Micro-crystalline Wax',
    },
  },
  {
    id: 'granite',
    name: 'Valser Split Granite',
    tag: 'Bedrock Plinth',
    origin: 'Alpine Quarries / Switzerland',
    image: 'https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?q=80&w=1600&auto=format&fit=crop',
    textureDetail: 'Natural mica quartzite cleavage creating subtle crystalline reflections.',
    properties: {
      thermalMass: 'Extreme (2.8 W/mK)',
      acousticDamping: '48 dB Monolithic Density',
      durability: 'Indefinite Geological',
      finish: 'Diamond Flamed & Brushed',
    },
  },
];

export const MaterialLab: React.FC = () => {
  const [selectedMat, setSelectedMat] = useState(0);
  const active = materials[selectedMat];

  return (
    <section className="border-t border-white/10 bg-zinc-950 py-20 lg:py-28 arch-grid-bg">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Sparkles size={14} className="text-zinc-400" />
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                TACTILE LABORATORY
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
              Materiality & Living Surface Craft
            </h2>
          </div>

          {/* Material Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {materials.map((mat, i) => (
              <button
                key={mat.id}
                onClick={() => setSelectedMat(i)}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  selectedMat === i
                    ? 'bg-white text-black font-semibold shadow-lg'
                    : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                0{i + 1} — {mat.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Material Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Left Specs & Tactile Description */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                  0{selectedMat + 1} / {active.tag}
                </span>
                <span className="text-xs font-mono text-zinc-400">{active.origin}</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
                {active.name}
              </h3>

              <p className="text-zinc-300 font-light text-base leading-relaxed">
                {active.textureDetail}
              </p>

              {/* Engineering Specs Matrix */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs font-mono">
                <div className="p-3 rounded-xl bg-black/60 border border-white/10 space-y-1">
                  <span className="text-zinc-500 uppercase text-[10px] block">Thermal Mass</span>
                  <span className="text-white">{active.properties.thermalMass}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/60 border border-white/10 space-y-1">
                  <span className="text-zinc-500 uppercase text-[10px] block">Acoustic Shield</span>
                  <span className="text-white">{active.properties.acousticDamping}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/60 border border-white/10 space-y-1">
                  <span className="text-zinc-500 uppercase text-[10px] block">Endurance Life</span>
                  <span className="text-white">{active.properties.durability}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/60 border border-white/10 space-y-1">
                  <span className="text-zinc-500 uppercase text-[10px] block">Tactile Finish</span>
                  <span className="text-white">{active.properties.finish}</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/design"
                  className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors group"
                >
                  <span>Explore Design Disciplines</span>
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right High-Resolution Textured Imagery */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-zinc-900 border border-white/15 aspect-[16/10] relative shadow-2xl group">
              <img
                src={active.image}
                alt={active.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-zinc-300">
                <div className="flex items-center gap-2 bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                  <Layers size={12} />
                  <span>MICROSCOPIC SURFACE SCAN</span>
                </div>

                <div className="flex items-center gap-2 bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                  <ShieldCheck size={12} className="text-emerald-400" />
                  <span>WEATHER-GRADE VERIFIED</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MaterialLab;
