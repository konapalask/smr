import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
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
        setCursorText(cursorData.getAttribute('data-cursor') || '');
        setIsHovered(true);
      } else if (target.closest('button, a, input, textarea')) {
        setCursorText('');
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  if (isTouch) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full transition-transform duration-100 ease-out ${
          isHovered
            ? cursorText
              ? 'h-16 w-16 bg-white text-black text-xs font-semibold tracking-wider'
              : 'h-8 w-8 bg-white/40 backdrop-blur-sm border border-white'
            : 'h-4 w-4 bg-white/80'
        }`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {cursorText}
      </div>
    </div>
  );
};

export default CustomCursor;
