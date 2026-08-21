import React from 'react';
import type { Project } from '../../data/projects';
import ProjectCard from './ProjectCard';

interface AsymmetricGridProps {
  projects: Project[];
}

export const AsymmetricGrid: React.FC<AsymmetricGridProps> = ({ projects }) => {
  if (!projects || projects.length === 0) {
    return (
      <div className="py-20 text-center text-zinc-500 font-mono text-xs uppercase tracking-widest">
        No projects match the selected filter.
      </div>
    );
  }

  // Divide into editorial rhythmic blocks
  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20">
      {/* Row 1: 60% / 40% */}
      {projects.length >= 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <ProjectCard project={projects[0]} aspectRatio="aspect-[16/11]" />
          </div>
          <div className="lg:col-span-5 lg:pt-8">
            <ProjectCard project={projects[1]} aspectRatio="aspect-[4/3]" />
          </div>
        </div>
      )}

      {/* Row 2: 40% / 60% */}
      {projects.length >= 4 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 lg:pt-8">
            <ProjectCard project={projects[2]} aspectRatio="aspect-[4/3]" />
          </div>
          <div className="lg:col-span-7">
            <ProjectCard project={projects[3]} aspectRatio="aspect-[16/11]" />
          </div>
        </div>
      )}

      {/* Row 3: Full-Width Cinematic Hero Project */}
      {projects.length >= 5 && (
        <div className="w-full">
          <ProjectCard project={projects[4]} aspectRatio="aspect-[21/9] sm:aspect-[2.4/1]" isFullWidth={true} />
        </div>
      )}

      {/* Row 4+: Remaining Projects in pairs */}
      {projects.length > 5 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-start">
          {projects.slice(5).map((p) => (
            <ProjectCard key={p.id} project={p} aspectRatio="aspect-[16/11]" />
          ))}
        </div>
      )}

      {/* Fallback for 1 or 3 projects */}
      {projects.length === 1 && (
        <div className="max-w-4xl mx-auto">
          <ProjectCard project={projects[0]} aspectRatio="aspect-[16/10]" />
        </div>
      )}

      {projects.length === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <ProjectCard project={projects[0]} aspectRatio="aspect-[16/11]" />
          </div>
          <div className="lg:col-span-5">
            <ProjectCard project={projects[1]} aspectRatio="aspect-[4/3]" />
          </div>
          <div className="col-span-full">
            <ProjectCard project={projects[2]} aspectRatio="aspect-[21/9]" isFullWidth={true} />
          </div>
        </div>
      )}
    </div>
  );
};

export default AsymmetricGrid;
