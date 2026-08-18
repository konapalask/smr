import React from 'react';

const navItems = [
  { name: 'Story', href: '#story' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Design', href: '#design' },
  { name: 'Studio', href: '#studio' },
];

export const Navbar: React.FC = () => {
  return (
    <header className="relative z-20 px-6 pt-6 md:px-12 lg:px-16">
      <nav
        className="liquid-glass flex items-center justify-between rounded-xl px-4 py-2"
        aria-label="Main Navigation"
      >
        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-semibold tracking-tight text-white focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
        >
          VEX
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm text-white transition-colors duration-300 hover:text-gray-300 focus:outline-none focus:ring-1 focus:ring-white/50 rounded px-1"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Right CTA */}
        <button
          type="button"
          className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
        >
          Start a Chat
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
