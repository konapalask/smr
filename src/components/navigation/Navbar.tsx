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
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out px-4 sm:px-8 md:px-12 lg:px-16 ${
          isScrolled ? 'pt-3 pb-2' : 'pt-5 pb-3'
        }`}
      >
        <nav
          className={`max-w-[1440px] mx-auto flex items-center justify-between transition-all duration-500 rounded-full px-5 py-2.5 ${
            isScrolled
              ? 'bg-black/80 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/80 py-2'
              : 'bg-black/40 backdrop-blur-md border border-white/10'
          }`}
          aria-label="Main Navigation"
        >
          {/* Logo */}
          <Link
            to="/"
            className="text-lg md:text-xl font-semibold tracking-tighter text-white hover:opacity-80 transition-opacity focus:outline-none flex items-center gap-2 group"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-white group-hover:scale-125 transition-transform" />
            <span>SMR</span>
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 hidden sm:inline ml-1">
              ARCH
            </span>
          </Link>

          {/* Desktop Navigation Links with animated sliding underline */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={`relative px-4 py-1.5 text-xs lg:text-sm font-light tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-white font-normal' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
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
              className="bg-white text-black px-4 sm:px-5 py-1.5 rounded-full text-xs font-medium hover:bg-zinc-200 transition-all duration-300 cursor-pointer shadow-sm tracking-wide focus:outline-none focus:ring-2 focus:ring-white/50 active:scale-95"
            >
              Start a Chat
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-zinc-300 hover:text-white focus:outline-none cursor-pointer rounded-full hover:bg-white/10 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={19} />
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
