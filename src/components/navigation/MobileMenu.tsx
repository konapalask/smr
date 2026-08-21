import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChat: () => void;
}

const navLinks = [
  { num: '01', name: 'Home', path: '/' },
  { num: '02', name: 'Story', path: '/story' },
  { num: '03', name: 'Architecture', path: '/architecture' },
  { num: '04', name: 'Design', path: '/design' },
  { num: '05', name: 'Studio', path: '/studio' },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onOpenChat }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: '0%' }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between p-6 sm:p-10 md:hidden overflow-hidden arch-grid-bg"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <img
              src="/logosmr.png"
              alt="SMR Architects"
              className="h-7 w-auto object-contain"
            />
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white focus:outline-none cursor-pointer rounded-full border border-white/10 hover:border-white/30 transition-colors"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col space-y-3 my-auto py-6">
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.06, duration: 0.45 }}
              >
                <NavLink
                  to={link.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-baseline justify-between py-3.5 border-b border-white/5 transition-colors group ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                    }`
                  }
                >
                  <span className="text-3xl sm:text-4xl font-light tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                    {link.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-zinc-500">{link.num}</span>
                    <ArrowUpRight size={14} className="text-zinc-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </NavLink>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.45 }}
            className="pt-6 border-t border-white/10 space-y-3"
          >
            <button
              onClick={() => {
                onClose();
                onOpenChat();
              }}
              className="w-full bg-white text-black py-4 rounded-full font-semibold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors cursor-pointer shadow-lg"
            >
              Start a Conversation
            </button>
            <p className="text-[11px] font-mono text-zinc-500 text-center uppercase tracking-widest">
              Mumbai · Kyoto · London · Zurich
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
