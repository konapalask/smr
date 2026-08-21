import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import MobileMenu from './MobileMenu';

interface NavbarProps {
  onOpenChat: () => void;
}

const navItems = [
  { name: 'Story', path: '/story' },
  { name: 'Architecture', path: '/architecture' },
  { name: 'Design', path: '/design' },
  { name: 'Studio', path: '/studio' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenChat }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out px-4 sm:px-8 md:px-12 lg:px-16 ${
          isScrolled ? 'pt-2.5 pb-2' : 'pt-4 sm:pt-6 pb-3'
        }`}
      >
        <nav
          className={`max-w-[1440px] mx-auto flex items-center justify-between transition-all duration-500 rounded-full px-4 sm:px-6 py-2 ${
            isScrolled
              ? 'bg-black/85 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-black/90 py-1.5'
              : 'bg-black/45 backdrop-blur-xl border border-white/10 shadow-lg'
          }`}
          aria-label="Main Navigation"
        >
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 focus:outline-none group py-1"
          >
            <img
              src="/logosmr.png"
              alt="SMR Architects"
              className="h-6 sm:h-7 md:h-8 w-auto object-contain transition-all duration-300 group-hover:brightness-125 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation Links with animated sliding indicator */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2 bg-white/[0.03] px-3 py-1 rounded-full border border-white/5">
            {navItems.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`relative px-4 py-1.5 text-xs lg:text-[13px] font-light tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-white font-normal' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-white/12 border border-white/20 shadow-[0_0_12px_rgba(255,255,255,0.1)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenChat}
              className="relative group overflow-hidden bg-white text-black px-4 sm:px-6 py-2 rounded-full text-xs font-medium hover:bg-zinc-100 transition-all duration-300 cursor-pointer shadow-lg active:scale-95 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="relative z-10 font-semibold tracking-wider uppercase text-[11px]">
                Start a Chat
              </span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-zinc-300 hover:text-white focus:outline-none cursor-pointer rounded-full hover:bg-white/10 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenChat={onOpenChat}
      />
    </>
  );
};

export default Navbar;
