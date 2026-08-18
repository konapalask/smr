import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChat: () => void;
}

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Story', path: '/story' },
  { name: 'Architecture', path: '/architecture' },
  { name: 'Design', path: '/design' },
  { name: 'Studio', path: '/studio' },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onOpenChat }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: '0%' }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between p-8 md:hidden overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="text-2xl font-semibold tracking-tight">SMR</span>
            <button
              onClick={onClose}
              className="p-2 text-white hover:text-gray-300 focus:outline-none cursor-pointer"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col space-y-6 my-auto">
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + idx * 0.08, duration: 0.5 }}
              >
                <NavLink
                  to={link.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `text-4xl font-light tracking-tight transition-colors ${
                      isActive ? 'text-white font-normal' : 'text-gray-400 hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="pt-6 border-t border-white/10"
          >
            <button
              onClick={() => {
                onClose();
                onOpenChat();
              }}
              className="w-full bg-white text-black py-4 rounded-xl font-medium text-base hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Start a Chat
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
