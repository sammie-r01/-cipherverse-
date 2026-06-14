import React from 'react';
import { motion } from 'framer-motion';

const FOOTER_LINKS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Playground', href: '#playground' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'API', href: '#api' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Caesar Cipher', href: '#education' },
      { label: 'Cryptography', href: '#education' },
      { label: 'History', href: '#education' },
      { label: 'Security', href: '#education' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'GitHub', href: '#', external: true },
      { label: 'Twitter', href: '#', external: true },
      { label: 'Discord', href: '#', external: true },
      { label: 'Email', href: 'mailto:hello@cipherverse.dev', external: true },
    ],
  },
];

/**
 * Cyberpunk-themed footer with glassmorphism styling.
 */
export default function Footer() {
  const scrollTo = (href) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-10 border-t border-white/5 bg-cyber-black/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-cyber font-bold cyber-gradient-text mb-4">
                CipherVerse
              </h3>
              <p className="text-sm text-gray-500 font-mono leading-relaxed">
                A modern Caesar Cipher encoding and decoding tool with a
                futuristic cyberpunk interface. Secure, fast, and beautiful.
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs font-mono text-gray-600">
                <span className="inline-block w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
                All systems operational
              </div>
            </motion.div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((column) => (
            <div key={column.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h4 className="text-sm font-semibold text-cyber-blue font-mono mb-4 uppercase tracking-wider">
                  {column.title}
                </h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.external ? link.href : undefined}
                        onClick={(e) => {
                          if (!link.external) {
                            e.preventDefault();
                            scrollTo(link.href);
                          }
                        }}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="text-sm text-gray-500 hover:text-cyber-blue font-mono transition-colors duration-300 cursor-pointer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600 font-mono">
            &copy; {new Date().getFullYear()} CipherVerse. Built with React, Tailwind CSS & Framer Motion.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-600 font-mono">
            <span>v1.0.0</span>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <span>MIT License</span>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }} className="hover:text-cyber-blue transition-colors">
              Back to top &uarr;
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
