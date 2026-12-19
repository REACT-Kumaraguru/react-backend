import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

// "Fellows" is reserved for the RIACT Fellowship honour (docs/website-standards.md, section 10).
const words = ['Builders', 'Innovators', 'Problem-Solvers', 'Change-Makers'];

export const RotatingText = () => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setInterval(() => setIndex(i => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const word = words[index];
  const chars = word.split('');

  return (
    <>
      {/* Screen readers hear the whole first word once, not letters or a changing word. */}
      <span className="sr-only">{words[0]}</span>
      <motion.span layout className="inline-flex overflow-hidden" style={{ willChange: 'transform' }} aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.span key={word} className="inline-flex">
            {chars.map((ch, i) => (
              <motion.span
                key={`${word}-${i}`}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-120%', opacity: 0 }}
                transition={{
                  type: 'spring',
                  damping: 30,
                  stiffness: 400,
                  delay: (chars.length - 1 - i) * 0.025,
                }}
                style={{ display: 'inline-block', willChange: 'transform' }}
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </>
  );
};
