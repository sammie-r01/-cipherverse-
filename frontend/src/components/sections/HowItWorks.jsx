import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import { shiftChar } from '../../utils/caesarCipher';

const DEMO_TEXT = 'HELLO WORLD';
const SHIFT = 3;

/**
 * How It Works section showing a visual animated demonstration
 * of the Caesar Cipher character shifting process.
 */
function AnimatedDemo() {
  const [visibleChars, setVisibleChars] = useState(0);
  const [animatingLetter, setAnimatingLetter] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleChars((prev) => (prev >= DEMO_TEXT.length ? 0 : prev + 1));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setAnimatingLetter(visibleChars > 0 ? visibleChars - 1 : null);
    const timer = setTimeout(() => setAnimatingLetter(null), 600);
    return () => clearTimeout(timer);
  }, [visibleChars]);

  return (
    <div className="bg-cyber-dark/50 rounded-2xl p-8 border border-white/5">
      {/* Input row */}
      <div className="mb-6">
        <div className="text-xs font-mono text-cyber-blue mb-2 uppercase tracking-wider">
          Plaintext Input
        </div>
        <div className="flex flex-wrap gap-2">
          {DEMO_TEXT.split('').map((char, i) => (
            <motion.div
              key={`input-${i}`}
              className={`w-10 h-12 rounded-lg flex items-center justify-center font-mono font-bold text-sm transition-all duration-500 ${
                i < visibleChars
                  ? 'bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30'
                  : 'bg-cyber-gray/30 text-gray-600 border border-white/5'
              }`}
              animate={
                animatingLetter === i
                  ? { scale: [1, 1.2, 1], borderColor: ['rgba(0,240,255,0.3)', 'rgba(123,47,247,0.6)', 'rgba(0,240,255,0.3)'] }
                  : {}
              }
              transition={{ duration: 0.6 }}
            >
              {i < visibleChars ? char : '?'}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Arrow indicator */}
      <div className="flex items-center gap-2 mb-6 ml-2">
        <div className="h-px flex-1 bg-gradient-to-r from-cyber-blue/50 to-cyber-purple/50" />
        <motion.div
          className="text-cyber-purple"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
        <span className="text-xs font-mono text-cyber-purple">Shift +{SHIFT}</span>
        <div className="h-px flex-1 bg-gradient-to-r from-cyber-purple/50 to-cyber-pink/50" />
      </div>

      {/* Output row */}
      <div>
        <div className="text-xs font-mono text-cyber-green mb-2 uppercase tracking-wider">
          Ciphertext Output
        </div>
        <div className="flex flex-wrap gap-2">
          {DEMO_TEXT.split('').map((char, i) => {
            const shifted = char === ' ' ? ' ' : shiftChar(char, SHIFT);
            return (
              <motion.div
                key={`output-${i}`}
                className={`w-10 h-12 rounded-lg flex items-center justify-center font-mono font-bold text-sm transition-all duration-500 ${
                  i < visibleChars
                    ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30'
                    : 'bg-cyber-gray/30 text-gray-600 border border-white/5'
                }`}
                animate={
                  animatingLetter === i
                    ? {
                        scale: [1, 1.2, 1],
                        borderColor: ['rgba(0,255,136,0.3)', 'rgba(255,45,149,0.6)', 'rgba(0,255,136,0.3)'],
                      }
                    : {}
                }
                transition={{ duration: 0.6 }}
              >
                {i < visibleChars ? shifted : '?'}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Replay button */}
      <motion.button
        onClick={() => setVisibleChars(0)}
        className="mt-6 text-xs font-mono text-gray-500 hover:text-cyber-blue transition-colors flex items-center gap-2"
        whileHover={{ gap: '8px' }}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Replay Animation
      </motion.button>
    </div>
  );
}

const STEPS = [
  {
    number: '01',
    title: 'Enter Your Text',
    description: 'Type or paste any text you want to encode or decode into the input field.',
  },
  {
    number: '02',
    title: 'Choose Your Shift',
    description: 'Select a shift amount (1-25) that determines how many positions each letter moves.',
  },
  {
    number: '03',
    title: 'Encode or Decode',
    description: 'Click encode to scramble your message or decode to reveal the original text.',
  },
];

/**
 * How It Works section with step-by-step guide and animated demo.
 */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyber-pink/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-cyber font-bold mb-4">
            <span className="cyber-gradient-text">How It Works</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg max-w-2xl mx-auto">
            The Caesar Cipher is one of the simplest encryption techniques.
            Each letter in your text is replaced by a letter a fixed number of
            positions down the alphabet.
          </p>
          <div className="w-24 h-1 cyber-gradient rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Steps */}
          <div className="space-y-6">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <GlassCard hoverable={false}>
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center font-cyber font-bold text-lg text-white">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold font-cyber text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-400 font-mono leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Animated demo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <AnimatedDemo />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
