import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="relative z-20 px-6 pt-6 md:px-12 lg:px-16">
        <nav
          className="liquid-glass flex items-center justify-between rounded-xl px-4 py-2"
          aria-label="Main Navigation"
        >
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-semibold tracking-tight text-white focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
          >
            SMR
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-white/50 rounded px-1 ${
                    isActive ? 'text-white font-medium border-b border-white pb-0.5' : 'text-gray-300 hover:text-white'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenChat}
              className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
            >
              Start a Chat
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-white hover:text-gray-300 focus:outline-none cursor-pointer"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenChat={onOpenChat}
      />
    </>
  );
};

export default Navbar;
