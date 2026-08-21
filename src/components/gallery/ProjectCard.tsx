import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Project } from '../../data/projects';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  aspectRatio?: string;
  isFullWidth?: boolean;
  priority?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  aspectRatio = 'aspect-[16/11]',
  isFullWidth = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Micro parallax for image inside card on hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const imgTranslateX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const imgTranslateY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={`group block select-none ${isFullWidth ? 'col-span-full' : ''}`}
    >
      <Link
        to={`/architecture/${project.id}`}
        data-cursor={`VIEW ${project.number}`}
        className="block space-y-3.5"
      >
        {/* Project Image Frame */}
        <div
          className={`relative ${aspectRatio} rounded-[12px] overflow-hidden bg-zinc-900 border border-white/10 transition-colors duration-500 group-hover:border-white/30`}
        >
          {/* Parallax Image */}
          <motion.img
            src={project.heroImage}
            alt={project.title}
            loading="lazy"
            style={{
              x: imgTranslateX,
              y: imgTranslateY,
              scale: isHovered ? 1.035 : 1.0,
            }}
            transition={{ scale: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
            className="w-full h-full object-cover object-center will-change-transform"
          />

          {/* Vignette / Tone Layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />

          {/* Floating Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 border border-white/10 group-hover:border-white/30 group-hover:text-white transition-colors">
              {project.category}
            </span>
          </div>

          {/* Floating Year / Area Badge */}
          <div className="absolute top-4 right-4 z-10">
            <span className="text-[10px] font-mono tracking-widest px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-zinc-400 border border-white/10">
              {project.year}
            </span>
          </div>

          {/* Floating Hover Indicator on Desktop */}
          <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>

        {/* Project Metadata Section: Strictly Aligned and Connected */}
        <div className="flex items-baseline justify-between pt-1 border-b border-white/10 pb-3 group-hover:border-white/30 transition-colors">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="text-white font-medium">{project.number}</span>
              <span>—</span>
              <span className="uppercase tracking-wider">{project.location}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-light tracking-tight text-white group-hover:text-zinc-200 transition-colors">
              {project.title}
            </h3>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono text-zinc-500 block">
              {project.details.area}
            </span>
            <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
              {project.details.status}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
