import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/**
 * Animated hero section with a large heading, animated cipher wheel,
 * floating alphabet particles, and dual CTA buttons.
 * Futuristic cyberpunk aesthetic.
 */
export default function HeroSection() {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'ENCODE YOUR WORLD';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const scrollToPlayground = () => {
    const el = document.querySelector('#playground');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFeatures = () => {
    const el = document.querySelector('#features');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-blue/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-purple/5 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-pink/3 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-mono text-cyber-blue mb-8">
                <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
                Caesar Cipher Engine v1.0 — Online
              </div>

              {/* Main heading */}
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-cyber font-black leading-tight mb-6">
                <span className="cyber-gradient-text">{displayText}</span>
                <span className="animate-pulse text-cyber-blue">|</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-gray-400 font-mono max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                A futuristic Caesar Cipher tool for encoding and decoding
                secret messages. Secure, fast, and beautifully designed.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <motion.button
                  onClick={scrollToPlayground}
                  className="cyber-btn-primary text-lg px-10 py-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Try It Now
                  <span className="ml-2">&rarr;</span>
                </motion.button>

                <motion.button
                  onClick={scrollToFeatures}
                  className="cyber-btn-secondary text-lg px-10 py-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12 justify-center lg:justify-start">
                {[
                  { value: '26', label: 'Shifts' },
                  { value: '∞', label: 'Characters' },
                  { value: '100%', label: 'Free' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-cyber font-bold text-white">{stat.value}</div>
                    <div className="text-xs font-mono text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right - Animated Cipher Wheel */}
          <motion.div
            className="hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <CipherWheel />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-cyber-blue/30 flex items-start justify-center p-1">
          <motion.div
            className="w-1.5 h-3 rounded-full bg-cyber-blue"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/**
 * Interactive animated cipher wheel component.
 * Shows letters rotating around a center point with glassmorphism styling.
 */
function CipherWheel() {
  const radius = 140;
  const centerX = 160;
  const centerY = 160;
  const [rotation, setRotation] = useState(0);
  const [hoveredLetter, setHoveredLetter] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-[320px] h-[320px]">
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-cyber-blue/5 blur-[60px]" />

      {/* Outer ring */}
      <svg
        viewBox="0 0 320 320"
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 0 20px rgba(0, 240, 255, 0.2))' }}
      >
        {/* Background circle */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="none"
          stroke="rgba(0, 240, 255, 0.1)"
          strokeWidth="1"
        />
        <circle
          cx={centerX}
          cy={centerY}
          r={radius - 30}
          fill="none"
          stroke="rgba(123, 47, 247, 0.1)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Rotating group */}
        <g transform={`rotate(${rotation}, ${centerX}, ${centerY})`}>
          {LETTERS.map((letter, i) => {
            const angle = (i * 360) / LETTERS.length - 90;
            const rad = (angle * Math.PI) / 180;
            const x = centerX + (radius - 20) * Math.cos(rad);
            const y = centerY + (radius - 20) * Math.sin(rad);

            return (
              <g key={letter}>
                {/* Line connecting to center */}
                <line
                  x1={centerX}
                  y1={centerY}
                  x2={x}
                  y2={y}
                  stroke={
                    hoveredLetter === letter
                      ? 'rgba(0, 240, 255, 0.3)'
                      : 'rgba(255, 255, 255, 0.05)'
                  }
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={hoveredLetter === letter ? '#00f0ff' : 'rgba(224, 224, 255, 0.6)'}
                  fontSize="14"
                  fontFamily="monospace"
                  fontWeight="bold"
                  onMouseEnter={() => setHoveredLetter(letter)}
                  onMouseLeave={() => setHoveredLetter(null)}
                  style={{ cursor: 'pointer', transition: 'fill 0.3s' }}
                >
                  {letter}
                </text>
              </g>
            );
          })}
        </g>

        {/* Center text */}
        <text
          x={centerX}
          y={centerY - 8}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#00f0ff"
          fontSize="28"
          fontFamily="Orbitron"
          fontWeight="bold"
        >
          CV
        </text>
        <text
          x={centerX}
          y={centerY + 16}
          textAnchor="middle"
          dominantBaseline="central"
          fill="rgba(224, 224, 255, 0.4)"
          fontSize="10"
          fontFamily="monospace"
        >
          CIPHER
        </text>

        {/* Inner decorative circles */}
        <circle
          cx={centerX}
          cy={centerY}
          r={25}
          fill="none"
          stroke="rgba(0, 240, 255, 0.2)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
