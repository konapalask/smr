import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isProjectCard, setIsProjectCard] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorData = target.closest('[data-cursor]');
      if (cursorData) {
        const text = cursorData.getAttribute('data-cursor') || '';
        setCursorText(text);
        setIsProjectCard(true);
        setIsHovered(true);
      } else if (target.closest('button, a, input, textarea, select')) {
        setCursorText('');
        setIsProjectCard(false);
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsProjectCard(false);
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  if (isTouch) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        animate={{
          x: position.x,
          y: position.y,
          width: isProjectCard ? 92 : isHovered ? 38 : 10,
          height: isProjectCard ? 92 : isHovered ? 38 : 10,
          opacity: 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 700,
          damping: 45,
          mass: 0.25,
        }}
        className={`fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-colors duration-200 ${
          isProjectCard
            ? 'bg-white text-black font-mono text-[10px] uppercase font-semibold tracking-wider text-center p-2 shadow-2xl shadow-white/30'
            : isHovered
            ? 'bg-white/20 border border-white/40 backdrop-blur-sm'
            : 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]'
        }`}
      >
        {isProjectCard && cursorText && (
          <span className="leading-tight select-none pointer-events-none text-center">
            {cursorText}
          </span>
        )}
      </motion.div>
    </div>
  );
};

export default CustomCursor;
