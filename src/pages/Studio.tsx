import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import Reveal from '../components/animations/Reveal';

interface StudioProps {
  onOpenChat: () => void;
}

const teamMembers = [
  {
    name: 'Sameer M. Rawat',
    role: 'Founder & Design Director',
    bio: 'Pioneered parametric cantilever architecture and coastal spatial ecosystems across Asia and Europe.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Helena Vance',
    role: 'Principal Architect',
    bio: 'Specializes in high-altitude structural engineering, rammed earth thermal envelopes, and sustainable biophilic design.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Marcus Thorne',
    role: 'Head of Spatial Research',
    bio: 'Directs computational fluid dynamics, daylight simulations, and material acoustic research.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Aoi Takahashi',
    role: 'Interior & Tactile Director',
    bio: 'Curates bespoke timber, hand-carved stone, and Japanese shadow-play interior atmospheres.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
  },
];

const philosophyWords = [
  {
    word: 'Observe.',
    desc: 'Listen to the topography, sun angles, wind paths, and historical memory of the land.',
    bg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
  },
  {
    word: 'Imagine.',
    desc: 'Envision spatial proportions that evoke emotional calm and elevate human interaction.',
    bg: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop',
  },
  {
    word: 'Build.',
    desc: 'Craft with board-formed concrete, stone, timber, and glass into enduring architectural form.',
    bg: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop',
  },
];

export const Studio: React.FC<StudioProps> = ({ onOpenChat }) => {
  const [activePhilosophy, setActivePhilosophy] = useState(0);

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 pt-20 pb-24 max-w-6xl mx-auto border-b border-white/10">
        <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-4">
          ABOUT SMR ARCHITECTURE
        </span>
        <h1 className="text-4xl md:text-7xl font-normal tracking-tight leading-tight mb-8">
          A studio built around
          <br />
          <span className="text-gray-400 font-light">possibility.</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 font-light max-w-3xl leading-relaxed">
          SMR Architecture brings architects, designers, strategists and makers together to create meaningful places.
        </p>
      </section>

      {/* Editorial Team Section */}
      <section className="px-6 md:px-12 lg:px-16 py-28 max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-2">
            LEADERSHIP & DIRECTORS
          </span>
          <h2 className="text-3xl md:text-5xl font-normal tracking-tight">
            The Minds Behind SMR
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 100} className="group">
              <div className="space-y-4 cursor-pointer">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden liquid-glass border border-white/10">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                    <h3 className="text-xl font-normal tracking-tight">{member.name}</h3>
                    <span className="text-xs font-mono text-gray-300 block">{member.role}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-400 font-light leading-relaxed group-hover:text-gray-200 transition-colors">
                  {member.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Sequential Philosophy Section */}
      <section className="relative py-32 border-t border-white/10 overflow-hidden min-h-[90vh] flex items-center justify-center">
        {/* Background Image shift */}
        <div className="absolute inset-0 z-0">
          <img
            src={philosophyWords[activePhilosophy].bg}
            alt="Philosophy background"
            className="w-full h-full object-cover transition-opacity duration-1000 opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black" />
        </div>

        <div className="relative z-10 px-6 md:px-12 lg:px-16 max-w-5xl mx-auto text-center space-y-12">
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
            STUDIO CREED
          </span>

          <div className="flex justify-center gap-8 md:gap-16">
            {philosophyWords.map((item, index) => (
              <button
                key={item.word}
                onClick={() => setActivePhilosophy(index)}
                className={`text-3xl md:text-7xl font-light tracking-tight transition-all cursor-pointer ${
                  activePhilosophy === index
                    ? 'text-white scale-110 font-normal border-b-2 border-white'
                    : 'text-gray-600 hover:text-gray-400'
                }`}
              >
                {item.word}
              </button>
            ))}
          </div>

          <div className="max-w-xl mx-auto h-24 flex items-center justify-center">
            <p className="text-lg md:text-2xl text-gray-300 font-light leading-relaxed transition-all duration-500">
              {philosophyWords[activePhilosophy].desc}
            </p>
          </div>
        </div>
      </section>

      {/* Studio Location & Contact Footer Banner */}
      <section className="px-6 md:px-12 lg:px-16 py-24 border-t border-white/10 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
            GLOBAL LOCATIONS — MUMBAI · KYOTO · LONDON · ZURICH
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight">
            Ready to shape the future of space?
          </h2>
          <button
            onClick={onOpenChat}
            className="bg-white text-black px-10 py-4 rounded-xl font-medium text-base hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Start a Conversation
          </button>
        </div>
      </section>
    </div>
  );
};

export default Studio;
