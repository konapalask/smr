import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import ModelViewer from '../components/3d/ModelViewer';
import Reveal from '../components/animations/Reveal';
import Parallax from '../components/animations/Parallax';
import { projectsData } from '../data/projects';
import { ArrowLeft } from 'lucide-react';

interface ProjectDetailProps {
  onOpenChat: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ onOpenChat }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const project = projectsData.find((p) => p.id === id) || projectsData[0];

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Back Navigation Bar */}
      <div className="px-6 md:px-12 lg:px-16 pt-8">
        <button
          onClick={() => navigate('/architecture')}
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>BACK TO ARCHITECTURE</span>
        </button>
      </div>

      {/* Full-screen Hero Header */}
      <section className="px-6 md:px-12 lg:px-16 py-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
            <span>{project.number}</span>
            <span>/</span>
            <span>{project.category}</span>
            <span>/</span>
            <span>{project.location}</span>
            <span>/</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-4xl md:text-8xl font-normal tracking-tight">
            {project.title}
          </h1>

          <p className="text-xl md:text-3xl font-light text-gray-300 max-w-3xl leading-relaxed">
            {project.tagline}
          </p>
        </div>
      </section>

      {/* Large Hero Image */}
      <section className="px-6 md:px-12 lg:px-16 mb-24">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden liquid-glass border border-white/10 aspect-[16/9] relative">
          <Parallax offset={40} className="w-full h-full">
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </Parallax>
        </div>
      </section>

      {/* Project Introduction & Philosophy */}
      <section className="px-6 md:px-12 lg:px-16 py-16 border-t border-white/10 bg-zinc-950">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4 space-y-6">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
              SPECIFICATIONS
            </span>
            <div className="space-y-4 text-sm font-light">
              <div>
                <span className="text-gray-500 block text-xs font-mono uppercase">Area</span>
                <span>{project.details.area}</span>
              </div>
              <div>
                <span className="text-gray-500 block text-xs font-mono uppercase">Client</span>
                <span>{project.details.client}</span>
              </div>
              <div>
                <span className="text-gray-500 block text-xs font-mono uppercase">Status</span>
                <span>{project.details.status}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-8">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
              PHILOSOPHY & CONCEPT
            </span>
            <h2 className="text-2xl md:text-4xl font-light tracking-tight leading-snug">
              {project.philosophy}
            </h2>
            <p className="text-gray-300 font-light text-base md:text-lg leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 3D Model View */}
      <section className="px-6 md:px-12 lg:px-16 py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto space-y-6">
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
            3D SPATIAL MODEL EXPLORER
          </span>
          <ModelViewer className="h-[450px] md:h-[550px]" />
        </div>
      </section>

      {/* Material Gallery & Detail Shots */}
      <section className="px-6 md:px-12 lg:px-16 py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div>
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-2">
              TACTILE PALETTE
            </span>
            <h2 className="text-3xl font-normal">Materiality & Craft</h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.details.materials.map((mat) => (
              <span
                key={mat}
                className="liquid-glass border border-white/20 px-5 py-2 rounded-full text-xs font-mono text-gray-300"
              >
                {mat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.gallery.map((img, i) => (
              <Reveal key={i} delay={i * 100} className="rounded-2xl overflow-hidden liquid-glass aspect-[4/3]">
                <img src={img} alt={`Detail ${i + 1}`} className="w-full h-full object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-screen Closing Image */}
      <section className="relative h-[80vh] overflow-hidden border-t border-white/10">
        <img
          src={project.secondaryImage}
          alt="Closing view"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex items-end p-8 md:p-16">
          <div className="space-y-4">
            <h3 className="text-3xl md:text-5xl font-light">Interested in similar architectural scale?</h3>
            <button
              onClick={onOpenChat}
              className="bg-white text-black px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
