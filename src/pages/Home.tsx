import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/hero/Hero';
import ArchitectureScene from '../components/3d/ArchitectureScene';
import Reveal from '../components/animations/Reveal';
import TextReveal from '../components/animations/TextReveal';
import Parallax from '../components/animations/Parallax';
import { projectsData } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';

interface HomeProps {
  onOpenChat: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenChat }) => {
  const featuredProjects = projectsData.slice(0, 3);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      {/* Hero Section */}
      <Hero onOpenChat={onOpenChat} />

      {/* Featured Projects Section */}
      <section className="px-6 md:px-12 lg:px-16 py-24 border-t border-white/10 bg-black">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-3">
              SELECTED WORKS 2025–2026
            </span>
            <h2 className="text-3xl md:text-5xl font-normal tracking-tight">
              Crafting landmark structures.
            </h2>
          </div>
          <Link
            to="/architecture"
            className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors group"
          >
            <span>View All Architecture</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <Reveal key={project.id} className="group">
              <Link to={`/architecture/${project.id}`} data-cursor="EXPLORE" className="block space-y-4">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden liquid-glass">
                  <Parallax offset={20} className="w-full h-full">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Parallax>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                    <div>
                      <span className="text-xs font-mono text-gray-300 block">{project.number}</span>
                      <h3 className="text-xl font-normal tracking-wide">{project.title}</h3>
                    </div>
                    <span className="text-xs text-gray-400 font-light">{project.location}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive 3D Feature Section */}
      <section className="px-6 md:px-12 lg:px-16 py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
              3D SPATIAL CRAFT
            </span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight leading-tight">
              Form reacting to light, geometry and human presence.
            </h2>
            <p className="text-gray-400 text-base md:text-lg font-light leading-relaxed">
              At SMR Architecture, we utilize custom 3D parametric massing to simulate microclimate interactions, shadows, and acoustic resonance prior to groundbreaking.
            </p>
            <div className="pt-4">
              <Link
                to="/story"
                className="liquid-glass border border-white/20 px-8 py-3.5 rounded-lg text-sm font-medium hover:bg-white hover:text-black transition-all inline-block"
              >
                Our Design Story
              </Link>
            </div>
          </div>

          <div className="relative">
            <ArchitectureScene className="h-[450px] md:h-[550px] w-full rounded-2xl liquid-glass border border-white/10" />
          </div>
        </div>
      </section>

      {/* Large Statement Section */}
      <section className="px-6 md:px-12 lg:px-16 py-32 border-t border-white/10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
            PHILOSOPHY
          </span>
          <h2 className="text-3xl md:text-6xl font-light tracking-tight leading-snug">
            <TextReveal text="Architecture begins with an idea and endures through human memory." />
          </h2>
          <div className="pt-6">
            <button
              onClick={onOpenChat}
              className="bg-white text-black px-10 py-4 rounded-xl text-base font-medium hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 lg:px-16 py-12 border-t border-white/10 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
        <span>© 2026 SMR ARCHITECTURE. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-6">
          <Link to="/story" className="hover:text-white transition-colors">STORY</Link>
          <Link to="/architecture" className="hover:text-white transition-colors">ARCHITECTURE</Link>
          <Link to="/design" className="hover:text-white transition-colors">DESIGN</Link>
          <Link to="/studio" className="hover:text-white transition-colors">STUDIO</Link>
        </div>
      </footer>
    </div>
  );
};

export default Home;
