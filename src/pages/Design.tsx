import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import Reveal from '../components/animations/Reveal';
import Parallax from '../components/animations/Parallax';

interface DesignProps {
  onOpenChat: () => void;
}

const designCategories = [
  {
    id: 'interior',
    title: 'Interior Space',
    subtitle: 'Proportions, acoustic dampening, and shadow articulation.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
    details: ['Monolithic spatial voids', 'Custom shadow gap skirtings', 'Concealed acoustic plaster'],
  },
  {
    id: 'material',
    title: 'Tactile Materiality',
    subtitle: 'Raw concrete, patinated bronze, basalt stone, and natural timber.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
    details: ['Board-formed textures', 'Hand-rubbed oil finishes', 'Thermally treated larch'],
  },
  {
    id: 'furniture',
    title: 'Bespoke Furniture',
    subtitle: 'Sculptural seating and stone tables crafted for specific rooms.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
    details: ['Solid travertine block seats', 'Seamless bronze joinery', 'Minimal leather craft'],
  },
  {
    id: 'lighting',
    title: 'Atmospheric Lighting',
    subtitle: 'Indirect warm channels designed to follow natural solar arcs.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop',
    details: ['2700K ambient cove illumination', 'Precision light-cut apertures', 'Glareless hidden spots'],
  },
  {
    id: 'landscape',
    title: 'Integrated Landscape',
    subtitle: 'Reflecting pools, indigenous flora, and seamless indoor-outdoor transitions.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    details: ['Zero-edge basalt water mirrors', 'Native alpine flora', 'Subterranean root gardens'],
  },
];

export const Design: React.FC<DesignProps> = ({ onOpenChat }) => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Hero Header */}
      <section className="px-6 md:px-12 lg:px-16 pt-20 pb-20 max-w-6xl mx-auto border-b border-white/10">
        <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-4">
          CRAFT & ATMOSPHERE
        </span>
        <h1 className="text-4xl md:text-7xl font-normal tracking-tight leading-tight mb-8">
          Details define
          <br />
          <span className="text-gray-400 font-light">the experience.</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 font-light max-w-3xl leading-relaxed">
          We design the elements that give architecture its identity — interiors, materials, furniture, lighting and atmosphere.
        </p>
      </section>

      {/* Category Tabs */}
      <section className="px-6 md:px-12 lg:px-16 py-8 border-b border-white/10 sticky top-0 z-20 bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar max-w-7xl mx-auto">
          {designCategories.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveCategory(index)}
              className={`text-sm md:text-base font-light tracking-wide uppercase transition-all whitespace-nowrap cursor-pointer pb-2 border-b-2 ${
                activeCategory === index
                  ? 'border-white text-white font-normal'
                  : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </section>

      {/* Active Category Feature Stage */}
      <section className="px-6 md:px-12 lg:px-16 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-8">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
              CATEGORY 0{activeCategory + 1}
            </span>
            <h2 className="text-3xl md:text-5xl font-normal tracking-tight">
              {designCategories[activeCategory].title}
            </h2>
            <p className="text-lg text-gray-300 font-light leading-relaxed">
              {designCategories[activeCategory].subtitle}
            </p>

            <div className="pt-4 space-y-3">
              <span className="text-xs font-mono text-gray-500 uppercase tracking-wider block">
                Design Specifications
              </span>
              <ul className="space-y-2">
                {designCategories[activeCategory].details.map((detail, idx) => (
                  <li key={idx} className="text-sm text-gray-300 flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal key={activeCategory} className="liquid-glass rounded-3xl overflow-hidden aspect-[4/3] border border-white/20">
              <Parallax offset={30} className="w-full h-full">
                <img
                  src={designCategories[activeCategory].image}
                  alt={designCategories[activeCategory].title}
                  className="w-full h-full object-cover"
                />
              </Parallax>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Horizontal Carousel Section */}
      <section className="px-6 md:px-12 lg:px-16 py-24 border-t border-white/10 bg-zinc-950">
        <div className="max-w-7xl mx-auto space-y-12">
          <div>
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-2">
              DISCIPLINE SHOWCASE
            </span>
            <h2 className="text-3xl font-normal">Spatial Disciplines</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {designCategories.slice(0, 3).map((item) => (
              <div key={item.id} className="liquid-glass p-6 rounded-2xl border border-white/10 space-y-4">
                <div className="aspect-[16/10] rounded-xl overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-normal">{item.title}</h3>
                <p className="text-xs text-gray-400 font-light leading-relaxed">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Design;
