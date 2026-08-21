import React from 'react';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/common/Footer';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface StudioProps {
  onOpenChat: () => void;
}

const leadership = [
  {
    name: 'Sameer M. Rawat',
    role: 'Founder & Design Principal',
    location: 'Mumbai & London',
    bio: 'Pioneered post-tensioned coastal cantilever structures and low-carbon monolithic residential typologies across South Asia and Europe.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Helena Vance',
    role: 'Partner, Architectural Engineering',
    location: 'Zurich Studio',
    bio: 'Specializes in high-altitude passive envelopes, seismic rock-anchoring, and computational daylight modeling.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Marcus Thorne',
    role: 'Director of Spatial Research',
    location: 'London Studio',
    bio: 'Leads our computational research into fluid dynamic cross-ventilation and zero-carbon diagrid skyscraper frames.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Aoi Takahashi',
    role: 'Director of Tactile & Interior Design',
    location: 'Kyoto Studio',
    bio: 'Master of Japanese joinery, bespoke bronze cast work, and shadow-gradient interior atmospheres.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
  },
];

const capabilities = [
  {
    category: 'Architecture',
    items: ['Private Monolithic Residences', 'Cultural Galleries & Pavilions', 'Civic Mixed-Use Towers', 'Alpine Passive Houses'],
  },
  {
    category: 'Interior & Tactility',
    items: ['Bespoke Architectural Furniture', 'Acoustic Cavity Engineering', 'Shadow-Cove Illumination', 'Natural Stone Masonry Joinery'],
  },
  {
    category: 'Research & Advisory',
    items: ['Computational Fluid Dynamics (CFD)', 'Solar Arc Thermal Optimization', 'Embodied Carbon Life-Cycle Audits', 'Historic Adaptive Heritage Reuse'],
  },
];

const studioLocations = [
  {
    city: 'Mumbai',
    country: 'India',
    address: 'Level 14, Marine Drive Promenade, Colaba Bay',
    phone: '+91 (022) 4890 2300',
    email: 'mumbai@smr.com',
  },
  {
    city: 'Kyoto',
    country: 'Japan',
    address: '42 Higashiyama Teramachi, Sakyo Ward',
    phone: '+81 (075) 741 8900',
    email: 'kyoto@smr.com',
  },
  {
    city: 'London',
    country: 'United Kingdom',
    address: '88 St. John Street, Clerkenwell',
    phone: '+44 (020) 7946 0912',
    email: 'london@smr.com',
  },
  {
    city: 'Zurich',
    country: 'Switzerland',
    address: 'Seestrasse 104, Enge Quai',
    phone: '+41 (044) 280 4400',
    email: 'zurich@smr.com',
  },
];

export const Studio: React.FC<StudioProps> = ({ onOpenChat }) => {
  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Studio Hero */}
      <section className="relative pt-32 pb-20 border-b border-white/10 overflow-hidden arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-[0.25em]">
                SMR STUDIO — ARCHITECTURE / DESIGN / RESEARCH
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-[-0.04em] leading-[1.02]">
              A studio built around
              <br />
              <span className="text-zinc-500 font-normal">possibility and silence.</span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-xl font-light max-w-2xl leading-relaxed">
              We bring together architects, engineers, material researchers, and craftsmen to create quiet, monumental structures that endure for generations.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Leadership Grid */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="mb-16">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block mb-2">
            LEADERSHIP & PARTNERS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
            The Minds Behind SMR
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leadership.map((person, idx) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group space-y-4"
            >
              {/* Editorial Portrait Frame */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 group-hover:border-white/30 transition-colors">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-104 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-mono text-zinc-400 block mb-1">
                    {person.location}
                  </span>
                  <h3 className="text-xl font-light tracking-tight text-white">{person.name}</h3>
                  <span className="text-xs font-mono text-zinc-300 block">{person.role}</span>
                </div>
              </div>

              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                {person.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Capabilities & Disciplinary Scope */}
      <section className="border-t border-white/10 bg-zinc-950/70 py-20 lg:py-28 arch-grid-bg">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="max-w-2xl mb-16 space-y-2">
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block">
              SCOPE OF PRACTICE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
              Studio Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {capabilities.map((cap, i) => (
              <div
                key={cap.category}
                className="p-8 rounded-2xl bg-black/60 border border-white/10 hover:border-white/25 transition-colors space-y-6"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-zinc-500">0{i + 1}</span>
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">PRACTICE</span>
                </div>

                <h3 className="text-2xl font-light tracking-tight text-white">{cap.category}</h3>

                <ul className="space-y-3 pt-2 border-t border-white/10">
                  {cap.items.map((item, idx) => (
                    <li key={idx} className="text-xs font-mono text-zinc-300 flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Locations Matrix */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="mb-16">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.25em] block mb-2">
            GLOBAL PRESENCE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight">
            Our Studios
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {studioLocations.map((loc) => (
            <div
              key={loc.city}
              className="p-6 rounded-2xl bg-zinc-950 border border-white/10 space-y-4"
            >
              <div>
                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                  {loc.country}
                </span>
                <h3 className="text-2xl font-light tracking-tight text-white">{loc.city}</h3>
              </div>

              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                {loc.address}
              </p>

              <div className="pt-3 border-t border-white/10 text-xs font-mono space-y-1">
                <p className="text-zinc-500">{loc.phone}</p>
                <p className="text-zinc-400">{loc.email}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={onOpenChat}
            className="bg-white text-black px-9 py-4 rounded-full text-xs md:text-sm font-medium hover:bg-zinc-200 transition-all cursor-pointer shadow-lg inline-flex items-center gap-2"
          >
            <span>Initiate Studio Dialogue</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer onOpenChat={onOpenChat} />
    </div>
  );
};

export default Studio;
