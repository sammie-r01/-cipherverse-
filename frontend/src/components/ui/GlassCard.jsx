import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable glassmorphism card component with hover effects.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {number} props.delay - Animation delay (for stagger animations)
 * @param {boolean} props.hoverable - Whether to apply hover effects
 * @param {Function} props.onClick - Click handler
 * @param {Object} props.whileHover - Custom hover animation config
 */
export default function GlassCard({
  children,
  className = '',
  delay = 0,
  hoverable = true,
  onClick,
  whileHover,
}) {
  return (
    <motion.div
      className={`cyber-card ${className} ${hoverable ? 'cursor-pointer' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.5,
        delay,
        ease: 'easeOut',
      }}
      whileHover={
        whileHover || (hoverable
          ? { y: -6, transition: { duration: 0.3 } }
          : undefined)
      }
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {children}
    </motion.div>
  );
}
