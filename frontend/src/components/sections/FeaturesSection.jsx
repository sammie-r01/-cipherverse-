import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

const FEATURES = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: 'Encode Messages',
    description:
      'Transform your plaintext messages into secure ciphertext using the classic Caesar Cipher algorithm with adjustable shift values.',
    color: 'from-cyber-blue to-cyber-purple',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Decode Messages',
    description:
      'Decode any Caesar Cipher encrypted text by providing the correct shift key, or use brute force to try all 25 possible shifts.',
    color: 'from-cyber-purple to-cyber-pink',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Save History',
    description:
      'All your encoding and decoding operations are automatically saved locally. Browse, search, and manage your complete operation history.',
    color: 'from-cyber-pink to-cyber-yellow',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    title: 'Export Text',
    description:
      'Download your encoded/decoded text as a .txt file or export your complete operation history for external analysis.',
    color: 'from-cyber-yellow to-cyber-green',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Real-time Preview',
    description:
      'See your text transform instantly as you adjust the shift amount. Experience immediate visual feedback with the live preview mode.',
    color: 'from-cyber-green to-cyber-blue',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    title: 'Visual Cipher Wheel',
    description:
      'Interactive cipher wheel visualization showing how each letter maps to its shifted counterpart. Great for educational purposes.',
    color: 'from-cyber-blue to-cyber-pink',
  },
];

/**
 * Features section showcasing CipherVerse capabilities with glassmorphism cards.
 */
export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-64 h-64 bg-cyber-purple/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-cyber font-bold mb-4">
            <span className="cyber-gradient-text">Powerful Features</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg max-w-2xl mx-auto">
            Everything you need to encode, decode, and explore the Caesar Cipher
            algorithm in one beautifully designed interface.
          </p>
          <div className="w-24 h-1 cyber-gradient rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <GlassCard key={feature.title} delay={index * 0.1}>
              {/* Icon container */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} p-3 mb-5 flex items-center justify-center`}
              >
                <div className="text-white">{feature.icon}</div>
              </div>

              <h3 className="text-lg font-semibold font-cyber text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-400 font-mono leading-relaxed">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
