import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import ArchitectureScene from '../components/3d/ArchitectureScene';
import Reveal from '../components/animations/Reveal';
import Parallax from '../components/animations/Parallax';
import { projectsData } from '../data/projects';

interface ArchitectureProps {
  onOpenChat: () => void;
}

const categories = ['All', 'Residential', 'Commercial', 'Cultural', 'Mixed-Use', 'Hospitality'];

export const Architecture: React.FC<ArchitectureProps> = ({ onOpenChat }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Hero Section with 3D Canvas Background */}
      <section className="relative px-6 md:px-12 lg:px-16 pt-16 pb-24 overflow-hidden border-b border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
              PORTFOLIO & MASSING
            </span>
            <h1 className="text-4xl md:text-7xl font-normal tracking-tight leading-tight">
              Architecture
              <br />
              <span className="text-gray-400 font-light">that moves with you.</span>
            </h1>
            <p className="text-gray-300 text-base md:text-xl font-light leading-relaxed max-w-lg">
              From bold structures to quiet spaces, we create architecture with purpose, character and permanence.
            </p>
          </div>

          <div className="relative">
            <ArchitectureScene className="h-[420px] md:h-[520px] w-full rounded-2xl liquid-glass border border-white/10" />
          </div>
        </div>
      </section>

      {/* Category Filter Navigation */}
      <section className="px-6 md:px-12 lg:px-16 py-8 border-b border-white/10 sticky top-0 z-20 bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Project Gallery */}
      <section className="px-6 md:px-12 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 100} className="group">
              <Link
                to={`/architecture/${project.id}`}
                data-cursor="EXPLORE"
                className="block space-y-6"
              >
                {/* Project Image Card */}
                <div className="relative aspect-[16/11] rounded-2xl overflow-hidden liquid-glass border border-white/10">
                  <Parallax offset={25} className="w-full h-full">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Parallax>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                  
                  {/* Floating Specs Badge */}
                  <div className="absolute top-4 right-4 liquid-glass border border-white/20 px-3 py-1 rounded-full text-xs font-mono text-gray-300">
                    {project.year}
                  </div>
                </div>

                {/* Project Metadata */}
                <div className="flex justify-between items-start pt-2 border-t border-white/10">
                  <div>
                    <span className="text-xs font-mono text-gray-400 block mb-1">
                      {project.number} — {project.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-normal tracking-tight group-hover:text-gray-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400 font-light block">{project.location}</span>
                    <span className="text-xs text-gray-500 font-mono">{project.details.area}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Architecture;
