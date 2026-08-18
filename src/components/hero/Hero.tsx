import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../navigation/Navbar';
import AnimatedHeading from './AnimatedHeading';
import FadeIn from './FadeIn';
import './hero.css';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4';

interface HeroProps {
  onOpenChat: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenChat }) => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[100svh] h-screen overflow-hidden bg-black text-white flex flex-col justify-between select-none">
      {/* Background Video - Undimmed & Raw (No overlay) */}
      <video
        className="absolute inset-0 h-full w-full object-cover z-0 pointer-events-none"
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Header / Navbar */}
      <Navbar onOpenChat={onOpenChat} />

      {/* Main Hero Content */}
      <main className="relative z-10 flex flex-1 flex-col justify-end px-6 pb-12 md:px-12 lg:px-16 lg:pb-16">
        <div className="lg:grid lg:grid-cols-2 lg:items-end gap-8">
          {/* Left Hero Content */}
          <div>
            {/* Heading */}
            <AnimatedHeading text={"Shaping tomorrow\nwith vision and form."} />

            {/* Description */}
            <FadeIn delay={800} duration={1000}>
              <p className="text-base md:text-lg text-gray-300 mb-5 max-w-xl font-normal leading-relaxed">
                We design visionary architecture and craft spatial environments that define what comes next.
              </p>
            </FadeIn>

            {/* CTA Buttons */}
            <FadeIn delay={1200} duration={1000}>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={onOpenChat}
                  className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white cursor-pointer text-sm md:text-base"
                >
                  Start a Chat
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/architecture')}
                  className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer text-sm md:text-base"
                >
                  Explore Now
                </button>
              </div>
            </FadeIn>
          </div>

          {/* Right-Side Tag */}
          <div className="flex items-end justify-start lg:justify-end mt-8 lg:mt-0">
            <FadeIn delay={1400} duration={1000}>
              <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl">
                <p className="text-lg md:text-xl lg:text-2xl font-light tracking-wide text-white">
                  Architecture. Design. Studio.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Hero;
