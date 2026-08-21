import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/hero/Hero';
import ArchitectureScene from '../components/3d/ArchitectureScene';
import CategoryFilter from '../components/gallery/CategoryFilter';
import AsymmetricGrid from '../components/gallery/AsymmetricGrid';
import MaterialLab from '../components/home/MaterialLab';
import Footer from '../components/common/Footer';
import { projectsData } from '../data/projects';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HomeProps {
  onOpenChat: () => void;
}

const categories = ['ALL', 'RESIDENTIAL', 'COMMERCIAL', 'CULTURAL', 'MIXED-USE', 'HOSPITALITY'];

export const Home: React.FC<HomeProps> = ({ onOpenChat }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Filter projects by category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'ALL') return projectsData;
    return projectsData.filter(
      (p) => p.category.toUpperCase() === selectedCategory.toUpperCase()
    );
  }, [selectedCategory]);

  const countMap = useMemo(() => {
    const map: Record<string, number> = { ALL: projectsData.length };
    projectsData.forEach((p) => {
      const cat = p.category.toUpperCase();
      map[cat] = (map[cat] || 0) + 1;
    });
    return map;
  }, []);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      {/* Signature Split Hero Experience with 3D Massing Study & Solar Simulation */}
      <Hero
        onOpenChat={onOpenChat}
        onExploreProjects={() => {
          const el = document.getElementById('project-gallery');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Architectural Portfolio Section: Controlled Spacing Rhythm */}
      <section
        id="project-gallery"
        className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pt-16 pb-24"
      >
        {/* Section Transition Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                CURATED ARCHITECTURAL ARCHIVE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em]">
              Selected Works <span className="text-zinc-500 font-normal">2025–2026</span>
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
              06 MONOGRAPHS
            </span>
            <Link
              to="/architecture"
              className="inline-flex items-center gap-2 text-xs md:text-sm text-zinc-400 hover:text-white transition-colors group"
            >
              <span>View All Architecture</span>
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Minimal Editorial Category Filter with Sliding Underline Indicator */}
        <div className="mb-12">
          <CategoryFilter
            categories={categories}
            activeCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            countMap={countMap}
          />
        </div>

        {/* Asymmetrical Editorial Architectural Gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <AsymmetricGrid projects={filteredProjects} />
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Interactive Materiality Tactile Laboratory */}
      <MaterialLab />

      {/* Interactive 3D Spatial Craft Feature Section */}
      <section className="border-t border-white/10 bg-black py-20 lg:py-28 relative overflow-hidden arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <Sparkles size={14} className="text-zinc-400" />
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                  3D SPATIAL METHODOLOGY
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] leading-tight">
                Form reacting to light, geometry and silence.
              </h2>

              <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
                Prior to structural fabrication, our studio runs real-time computational massing studies. Every cantilever, shadow-gap, and acoustic cavity is calibrated against solar arcs and prevailing site winds.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/design"
                  className="bg-white text-black px-7 py-3 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-all inline-flex items-center gap-2 shadow-lg"
                >
                  <span>Explore Design Principles</span>
                  <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/story"
                  className="border border-white/20 hover:border-white/50 px-6 py-3 rounded-full text-xs md:text-sm font-light text-zinc-300 hover:text-white transition-all"
                >
                  Our Methodology
                </Link>
              </div>
            </div>

            {/* Right Interactive 3D Canvas */}
            <div className="lg:col-span-7 relative">
              <div className="rounded-2xl overflow-hidden bg-zinc-950/80 border border-white/15 p-2 sm:p-4 backdrop-blur-md shadow-2xl">
                <ArchitectureScene className="h-[400px] sm:h-[500px] w-full" sunHour={16} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Large Statement / Creed Section */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-24 sm:py-32 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.3em] block">
            THE SMR ARCHITECTURAL CREED
          </span>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-[-0.03em] leading-tight text-zinc-200">
            "Architecture begins with an intentional idea and endures through human memory."
          </h2>

          <div className="pt-6">
            <button
              onClick={onOpenChat}
              className="bg-white text-black px-9 py-4 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-all cursor-pointer shadow-2xl active:scale-95"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </section>

      {/* Architectural Monumental Footer */}
      <Footer onOpenChat={onOpenChat} />
    </div>
  );
};

export default Home;
