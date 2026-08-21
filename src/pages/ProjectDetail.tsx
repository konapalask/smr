import React, { useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import ModelViewer from '../components/3d/ModelViewer';
import Footer from '../components/common/Footer';
import { projectsData } from '../data/projects';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectDetailProps {
  onOpenChat: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ onOpenChat }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const projectIndex = useMemo(() => {
    return projectsData.findIndex((p) => p.id === id);
  }, [id]);

  const project = projectIndex !== -1 ? projectsData[projectIndex] : projectsData[0];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Back Navigation Bar */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pt-28 pb-4">
        <button
          onClick={() => navigate('/architecture')}
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO ALL WORKS</span>
        </button>
      </div>

      {/* Hero Header Monograph Header */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pb-12">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
            <span className="text-white font-medium">{project.number}</span>
            <span>/</span>
            <span className="uppercase">{project.category}</span>
            <span>/</span>
            <span className="uppercase">{project.location}</span>
            <span>/</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-[-0.04em] leading-[1.02]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-2xl font-light text-zinc-300 max-w-3xl leading-relaxed">
            {project.tagline}
          </p>
        </div>
      </section>

      {/* Massive Full-Width Hero Photograph */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 mb-16 lg:mb-24">
        <div className="rounded-2xl lg:rounded-3xl overflow-hidden bg-zinc-900 border border-white/10 aspect-[16/9] lg:aspect-[2.2/1] relative">
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Specifications & Architectural Concept Matrix */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-12 border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Key Specifications */}
          <div className="lg:col-span-4 space-y-8">
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block">
              PROJECT SPECIFICATIONS
            </span>

            <div className="space-y-6 text-sm font-light border-y border-white/10 py-6">
              <div className="flex justify-between items-baseline">
                <span className="text-zinc-500 text-xs font-mono uppercase">Area</span>
                <span className="text-white font-mono">{project.details.area}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-zinc-500 text-xs font-mono uppercase">Typology</span>
                <span className="text-zinc-300">{project.details.typology}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-zinc-500 text-xs font-mono uppercase">Client</span>
                <span className="text-zinc-300">{project.details.client}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-zinc-500 text-xs font-mono uppercase">Status</span>
                <span className="text-white font-mono">{project.details.status}</span>
              </div>
            </div>

            {/* Material Palette Tags */}
            <div className="space-y-3">
              <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest block">
                Primary Materials
              </span>
              <div className="flex flex-wrap gap-2">
                {project.details.materials.map((mat) => (
                  <span
                    key={mat}
                    className="text-xs font-mono text-zinc-300 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Concept */}
          <div className="lg:col-span-8 space-y-8">
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block">
              CONCEPT & PHILOSOPHY
            </span>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-light tracking-tight leading-snug text-zinc-100">
              "{project.philosophy}"
            </h2>

            <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 3D Spatial Massing Explorer */}
      <section className="border-t border-white/10 bg-zinc-950/70 py-16 lg:py-24 arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block mb-1">
                SPATIAL STUDY
              </span>
              <h2 className="text-2xl sm:text-3xl font-light">Interactive Architectural Massing</h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">
              CLICK + DRAG TO INSPECT 3D ELEVATION
            </span>
          </div>

          <ModelViewer
            className="h-[460px] sm:h-[540px]"
            projectNumber={project.number}
            projectTitle={project.title}
          />
        </div>
      </section>

      {/* Scroll-Based Architectural Storytelling Chapters */}
      {project.narratives && project.narratives.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-20 lg:py-28 border-t border-white/10 space-y-24">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.3em] block">
              ARCHITECTURAL NARRATIVE
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
              Anatomy of the Structure
            </h2>
          </div>

          {project.narratives.map((nar, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={nar.chapter}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text Side */}
                <div
                  className={`space-y-6 ${
                    isEven ? 'lg:col-span-5 order-2 lg:order-1' : 'lg:col-span-5 order-2 lg:order-2'
                  }`}
                >
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block">
                    {nar.chapter}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white">
                    {nar.title}
                  </h3>
                  <p className="text-sm font-mono text-zinc-400">
                    {nar.subtitle}
                  </p>
                  <p className="text-zinc-400 font-light text-sm sm:text-base leading-relaxed">
                    {nar.description}
                  </p>
                </div>

                {/* Photograph Side */}
                <div
                  className={`rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 aspect-[4/3] relative ${
                    isEven ? 'lg:col-span-7 order-1 lg:order-2' : 'lg:col-span-7 order-1 lg:order-1'
                  }`}
                >
                  <img
                    src={nar.image}
                    alt={nar.title}
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-700"
                  />
                </div>
              </motion.div>
            );
          })}
        </section>
      )}

      {/* Gallery Spread: Photographic Collection */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-16 border-t border-white/10 space-y-8">
        <div>
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block mb-1">
            SPATIAL PHOTOGRAPHY
          </span>
          <h2 className="text-2xl sm:text-3xl font-light">Details, Light & Atmosphere</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.gallery.map((img, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden bg-zinc-900 border border-white/10 aspect-[4/3] group"
            >
              <img
                src={img}
                alt={`${project.title} detail ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Next Project Transition Bar */}
      <section className="border-t border-white/10 bg-zinc-950 py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <Link
            to={`/architecture/${nextProject.id}`}
            className="group block rounded-2xl p-8 lg:p-12 border border-white/10 hover:border-white/30 bg-black/40 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                NEXT PROJECT — {nextProject.number}
              </span>
              <ArrowUpRight
                size={24}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </div>
            <h3 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight group-hover:text-zinc-300 transition-colors">
              {nextProject.title}
            </h3>
            <p className="text-sm font-mono text-zinc-400 mt-2">
              {nextProject.location} · {nextProject.category}
            </p>
          </Link>
        </div>
      </section>

      {/* Global Footer */}
      <Footer onOpenChat={onOpenChat} />
    </div>
  );
};

export default ProjectDetail;
