import React, { useState, useMemo } from 'react';
import Navbar from '../components/navigation/Navbar';
import ArchitectureScene from '../components/3d/ArchitectureScene';
import CategoryFilter from '../components/gallery/CategoryFilter';
import AsymmetricGrid from '../components/gallery/AsymmetricGrid';
import Footer from '../components/common/Footer';
import { projectsData } from '../data/projects';
import { motion, AnimatePresence } from 'framer-motion';

interface ArchitectureProps {
  onOpenChat: () => void;
}

const categories = ['ALL', 'RESIDENTIAL', 'COMMERCIAL', 'CULTURAL', 'MIXED-USE', 'HOSPITALITY'];

export const Architecture: React.FC<ArchitectureProps> = ({ onOpenChat }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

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
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Architecture Index Hero */}
      <section className="relative pt-32 pb-16 md:pb-24 border-b border-white/10 overflow-hidden arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                PORTFOLIO & MASSING COMPENDIUM
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-[-0.04em] leading-[1.05]">
              Architecture
              <br />
              <span className="text-zinc-500 font-normal">that moves with you.</span>
            </h1>

            <p className="text-zinc-400 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-lg">
              From monolithic coastal residences to vertical civic ecosystems, explore our built and conceptual works across the globe.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden bg-zinc-950/60 border border-white/10 p-2 backdrop-blur-md">
              <ArchitectureScene className="h-[360px] sm:h-[440px] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section with Category Filter */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-12 lg:py-16">
        {/* Sticky Filter Bar */}
        <div className="mb-12">
          <CategoryFilter
            categories={categories}
            activeCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            countMap={countMap}
          />
        </div>

        {/* Project Gallery */}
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

      {/* Global Footer */}
      <Footer onOpenChat={onOpenChat} />
    </div>
  );
};

export default Architecture;
