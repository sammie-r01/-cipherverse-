import React from 'react';
import { motion } from 'framer-motion';

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/**
 * Floating alphabet particles for the background.
 * Creates an immersive cyberpunk atmosphere with drifting cipher characters.
 */
export default function FloatingParticles() {
  const particles = React.useMemo(() => {
    return letters.map((letter, i) => ({
      id: i,
      letter,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 10 + Math.random() * 20,
      duration: 15 + Math.random() * 25,
      delay: Math.random() * 10,
      opacity: 0.03 + Math.random() * 0.07,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute font-mono font-bold text-cyber-blue select-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: `${p.size}px`,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() > 0.5 ? 15 : -15, 0],
            rotate: [0, 180, 360],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        >
          {p.letter}
        </motion.span>
      ))}
    </div>
  );
}
