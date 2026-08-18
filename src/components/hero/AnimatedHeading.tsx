import React, { useEffect, useState } from 'react';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({ text, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  const charDelay = 30;
  const initialDelay = 200;
  const transitionDuration = 500;

  const lines = text.split('\n');
  let charCounter = 0;

  return (
    <h1
      className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4 text-white ${className}`}
      style={{ letterSpacing: '-0.04em' }}
    >
      {lines.map((line, lineIndex) => (
        <React.Fragment key={lineIndex}>
          {lineIndex > 0 && <br />}
          {line.split(' ').map((word, wordIndex, wordArr) => (
            <React.Fragment key={wordIndex}>
              <span className="inline-block whitespace-nowrap">
                {word.split('').map((char) => {
                  const index = charCounter++;
                  const delayMs = index * charDelay + initialDelay;

                  return (
                    <span
                      key={index}
                      className="animated-char inline-block"
                      style={
                        prefersReducedMotion
                          ? { opacity: 1, transform: 'none' }
                          : {
                              opacity: isVisible ? 1 : 0,
                              transform: isVisible ? 'translateX(0)' : 'translateX(-18px)',
                              transition: `opacity ${transitionDuration}ms ease, transform ${transitionDuration}ms ease`,
                              transitionDelay: `${delayMs}ms`,
                            }
                      }
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
              {wordIndex < wordArr.length - 1 && (() => {
                const spaceIndex = charCounter++;
                const spaceDelayMs = spaceIndex * charDelay + initialDelay;
                return (
                  <span
                    key={`space-${spaceIndex}`}
                    className="animated-char inline-block"
                    style={
                      prefersReducedMotion
                        ? { opacity: 1, transform: 'none' }
                        : {
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'translateX(0)' : 'translateX(-18px)',
                            transition: `opacity ${transitionDuration}ms ease, transform ${transitionDuration}ms ease`,
                            transitionDelay: `${spaceDelayMs}ms`,
                          }
                    }
                  >
                    {'\u00A0'}
                  </span>
                );
              })()}
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </h1>
  );
};

export default AnimatedHeading;
