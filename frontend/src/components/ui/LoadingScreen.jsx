import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated loading screen with a CipherVerse themed animation.
 * Displays while the app initializes.
 */
export default function LoadingScreen() {
  const letters = 'CIPHERVERSE'.split('');
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 bg-cyber-black flex flex-col items-center justify-center z-50"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Animated logo */}
      <div className="flex items-center gap-1 mb-8">
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            className="text-4xl md:text-6xl font-cyber font-bold"
            style={{
              color: `hsl(${(i * 360) / letters.length}, 100%, 60%)`,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeInOut',
            }}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      {/* Subtitle */}
      <motion.p
        className="text-cyber-blue/60 font-mono text-sm mb-8"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Initializing Cipher Engine...
      </motion.p>

      {/* Progress bar */}
      <div className="w-64 h-1 bg-cyber-gray rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            width: `${Math.min(progress, 100)}%`,
            background: 'linear-gradient(90deg, #00f0ff, #7b2ff7, #ff2d95)',
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <p className="text-cyber-blue/30 font-mono text-xs mt-4">
        {Math.floor(Math.min(progress, 100))}%
      </p>
    </motion.div>
  );
}
