import React, { useState } from 'react';
import Navbar from '../components/navigation/Navbar';
import Reveal from '../components/animations/Reveal';
import TextReveal from '../components/animations/TextReveal';
import Parallax from '../components/animations/Parallax';
import ArchitectureScene from '../components/3d/ArchitectureScene';

interface StoryProps {
  onOpenChat: () => void;
}

const timelineSteps = [
  {
    step: '01',
    title: 'Vision',
    desc: 'Understanding contextual history, topographical landscape, microclimate nuances, and spatial intent.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
  },
  {
    step: '02',
    title: 'Concept',
    desc: 'Translating human emotion into massing sketches, light wells, structural cantilevers, and material tactility.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop',
  },
  {
    step: '03',
    title: 'Design',
    desc: 'Parametric 3D modeling, acoustic optimization, thermal airflow engineering, and precise spatial refinement.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop',
  },
  {
    step: '04',
    title: 'Development',
    desc: 'Bespoke material procurement, raw concrete board-forming, precision metal joinery, and subterranean foundation craft.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
  },
  {
    step: '05',
    title: 'Experience',
    desc: 'Living environments that interact naturally with changing sun angles, wind currents, and human movement over decades.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
  },
];

export const Story: React.FC<StoryProps> = ({ onOpenChat }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar onOpenChat={onOpenChat} />

      {/* Story Hero */}
      <section className="px-6 md:px-12 lg:px-16 pt-20 pb-28 max-w-6xl mx-auto">
        <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-4">
          OUR STORY & PHILOSOPHY
        </span>
        <h1 className="text-4xl md:text-7xl font-normal tracking-tight leading-tight mb-8">
          We don't simply design spaces.
          <br />
          <span className="text-gray-400 font-light">We shape experiences.</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 font-light max-w-3xl leading-relaxed">
          SMR Architecture creates environments where architecture, material, light and human experience come together into timeless permanence.
        </p>
      </section>

      {/* Story Section 01 */}
      <section className="px-6 md:px-12 lg:px-16 py-24 border-t border-white/10 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
              SECTION 01 — THE SPARK
            </span>
            <h2 className="text-3xl md:text-5xl font-normal tracking-tight">
              Architecture begins with an idea.
            </h2>
            <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed">
              Every structure originated as a singular thought — how to catch morning sunlight, how to frame a valley, how to evoke peace upon crossing a threshold. We treat every blueprint as an architectural manifesto.
            </p>
          </div>
          <Reveal className="liquid-glass rounded-2xl overflow-hidden aspect-[4/3]">
            <Parallax offset={30} className="w-full h-full">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop"
                alt="Architecture idea"
                className="w-full h-full object-cover"
              />
            </Parallax>
          </Reveal>
        </div>
      </section>

      {/* Story Section 02: Interactive Timeline */}
      <section className="px-6 md:px-12 lg:px-16 py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-3">
              SECTION 02 — THE METHODOLOGY
            </span>
            <h2 className="text-3xl md:text-5xl font-normal tracking-tight">
              From Concept to Permanence
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Timeline Controls */}
            <div className="lg:col-span-5 space-y-4">
              {timelineSteps.map((item, idx) => (
                <div
                  key={item.step}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer p-6 rounded-xl transition-all duration-300 border ${
                    activeStep === idx
                      ? 'liquid-glass border-white/40 bg-white/10'
                      : 'border-white/5 hover:border-white/20 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-gray-400">{item.step}</span>
                    <span className="text-sm font-semibold tracking-wider">{item.title}</span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Display Image/Model for active step */}
            <div className="lg:col-span-7">
              <Reveal key={activeStep} className="liquid-glass rounded-2xl overflow-hidden aspect-[16/10] border border-white/20">
                <img
                  src={timelineSteps[activeStep].image}
                  alt={timelineSteps[activeStep].title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section 03 */}
      <section className="px-6 md:px-12 lg:px-16 py-32 border-t border-white/10 relative overflow-hidden bg-black text-center">
        <div className="max-w-5xl mx-auto relative z-10 space-y-8">
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
            SECTION 03 — PERMANENCE
          </span>
          <h2 className="text-4xl md:text-7xl font-light tracking-tight leading-tight">
            <TextReveal text="Spaces should be remembered." mode="chars" />
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto font-light">
            We build for decades beyond trend, focusing on light, proportion, and endurance.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <ArchitectureScene className="h-[400px] w-full rounded-2xl liquid-glass border border-white/10" />
        </div>
      </section>
    </div>
  );
};

export default Story;
