import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenChat: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenChat }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black text-white border-t border-white/10 overflow-hidden arch-grid-bg">
      {/* Top Banner with Massive Architectural Signature & Official Logo */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end border-b border-white/10 pb-16">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src="/logosmr.png"
                alt="SMR Architects"
                className="h-10 sm:h-12 md:h-14 w-auto object-contain brightness-125"
              />
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.3em] px-2.5 py-1 rounded bg-white/[0.05] border border-white/10">
                MONOGRAPH 2026
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-[-0.03em] leading-[1.08]">
              Architecture
              <br />
              <span className="text-zinc-500">that moves with you.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-6">
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xs leading-relaxed">
              We design monolithic structures, cultural pavilions, and responsive spatial ecosystems across continents.
            </p>
            <button
              onClick={onOpenChat}
              className="bg-white text-black px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-all duration-300 cursor-pointer shadow-xl active:scale-95 flex items-center gap-2"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        {/* Directory Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-12 text-xs font-light">
          {/* Column 1: Navigation */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
              Exploration
            </span>
            <ul className="space-y-2">
              <li>
                <Link to="/story" className="text-zinc-400 hover:text-white transition-colors">
                  Story & Philosophy
                </Link>
              </li>
              <li>
                <Link to="/architecture" className="text-zinc-400 hover:text-white transition-colors">
                  Architecture Portfolio
                </Link>
              </li>
              <li>
                <Link to="/design" className="text-zinc-400 hover:text-white transition-colors">
                  Spatial Design
                </Link>
              </li>
              <li>
                <Link to="/studio" className="text-zinc-400 hover:text-white transition-colors">
                  Studio & Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Studios */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
              Global Studios
            </span>
            <ul className="space-y-2 text-zinc-400">
              <li>Mumbai — Colaba Bay</li>
              <li>Kyoto — Higashiyama</li>
              <li>London — Clerkenwell</li>
              <li>Zurich — Enge Seestrasse</li>
            </ul>
          </div>

          {/* Column 3: Typologies */}
          <div className="space-y-3 hidden md:block">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
              Typologies
            </span>
            <ul className="space-y-2 text-zinc-400">
              <li>Residential Monoliths</li>
              <li>Cultural Pavilions</li>
              <li>Civic Mixed-Use</li>
              <li>Biophilic Hospitality</li>
            </ul>
          </div>

          {/* Column 4: Inquiries */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
              Direct Contact
            </span>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <a href="mailto:inquiries@smr-architecture.com" className="hover:text-white transition-colors">
                  inquiries@smr.com
                </a>
              </li>
              <li>+91 (022) 4890 2300</li>
              <li>Press: media@smr.com</li>
            </ul>
          </div>

          {/* Column 5: Legal & Scroll */}
          <div className="space-y-3 col-span-2 md:col-span-1 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-2">
                Back to Top
              </span>
              <button
                onClick={scrollToTop}
                className="text-xs font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>TOP ↑</span>
              </button>
            </div>
            <span className="text-[10px] font-mono text-zinc-600">
              INDEX V.2.6
            </span>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-zinc-500 gap-4">
          <span>© 2026 SMR ARCHITECTS. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-6">
            <span className="hover:text-zinc-300 transition-colors cursor-default">PRECISION</span>
            <span>·</span>
            <span className="hover:text-zinc-300 transition-colors cursor-default">SPACE</span>
            <span>·</span>
            <span className="hover:text-zinc-300 transition-colors cursor-default">MATERIAL</span>
            <span>·</span>
            <span className="hover:text-zinc-300 transition-colors cursor-default">SILENCE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
