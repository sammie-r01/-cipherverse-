import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

const TIMELINE = [
  { year: '~100 BC', event: 'Julius Caesar uses a simple substitution cipher for military communications, shifting letters by 3 positions.' },
  { year: '~800 AD', event: 'Arab mathematician Al-Kindi publishes "A Manuscript on Deciphering Cryptographic Messages", introducing frequency analysis.' },
  { year: '1466', event: 'Leon Battista Alberti invents the polyalphabetic cipher, a major advancement over the Caesar Cipher.' },
  { year: '1586', event: 'Blaise de Vigenère describes the Vigenère cipher, which uses multiple Caesar shifts based on a keyword.' },
  { year: 'Present', event: 'The Caesar Cipher remains a foundational educational tool for teaching cryptography and computer science.' },
];

const LIMITATIONS = [
  {
    title: 'Frequency Analysis',
    description:
      'Since each letter maps to exactly one other letter, analyzing letter frequency in the ciphertext can easily reveal the plaintext.',
    severity: 'Critical',
    color: 'text-cyber-red',
  },
  {
    title: 'Brute Force Attack',
    description:
      'With only 25 possible shift values, an attacker can try all combinations in seconds to find the correct plaintext.',
    severity: 'Critical',
    color: 'text-cyber-red',
  },
  {
    title: 'Known Plaintext',
    description:
      'If an attacker knows any part of the original message, they can immediately determine the shift value used.',
    severity: 'High',
    color: 'text-cyber-yellow',
  },
  {
    title: 'No Authentication',
    description:
      'The Caesar Cipher provides no mechanism to verify the integrity or authenticity of a message.',
    severity: 'High',
    color: 'text-cyber-yellow',
  },
];

/**
 * Educational section covering the history of the Caesar Cipher,
 * its limitations, and modern cryptographic context.
 */
export default function EducationalSection() {
  return (
    <section id="education" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-cyber-purple/5 rounded-full blur-[100px]" />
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
            <span className="cyber-gradient-text">Learn Cryptography</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg max-w-2xl mx-auto">
            Explore the fascinating history of the Caesar Cipher and understand
            why it&apos;s no longer secure for modern communications.
          </p>
          <div className="w-24 h-1 cyber-gradient rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* History Timeline */}
          <div>
            <motion.h3
              className="text-xl font-cyber font-bold text-white mb-8 flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center text-white text-sm font-bold">
                H
              </span>
              Historical Timeline
            </motion.h3>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyber-blue via-cyber-purple to-cyber-pink opacity-30" />

              <div className="space-y-8">
                {TIMELINE.map((item, index) => (
                  <motion.div
                    key={item.year}
                    className="relative pl-14"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-[12px] top-1.5 w-[15px] h-[15px] rounded-full bg-cyber-dark border-2 border-cyber-blue flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue" />
                    </div>

                    <GlassCard hoverable={false}>
                      <div className="text-sm font-cyber font-bold text-cyber-blue mb-1">
                        {item.year}
                      </div>
                      <p className="text-sm text-gray-400 font-mono leading-relaxed">
                        {item.event}
                      </p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Security Limitations */}
          <div>
            <motion.h3
              className="text-xl font-cyber font-bold text-white mb-8 flex items-center gap-3"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-pink to-cyber-yellow flex items-center justify-center text-white text-sm font-bold">
                !
              </span>
              Security Limitations
            </motion.h3>

            <div className="space-y-4">
              {LIMITATIONS.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <GlassCard hoverable={false}>
                    <div className="flex items-start gap-4">
                      {/* Severity badge */}
                      <div className="flex-shrink-0">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono ${
                            item.severity === 'Critical'
                              ? 'bg-cyber-red/10 text-cyber-red border border-cyber-red/20'
                              : 'bg-cyber-yellow/10 text-cyber-yellow border border-cyber-yellow/20'
                          }`}
                        >
                          {item.severity === 'Critical' ? 'C' : 'H'}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm font-semibold font-cyber text-white">
                            {item.title}
                          </h4>
                          <span className={`text-[10px] font-mono font-semibold ${item.color}`}>
                            {item.severity}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 font-mono leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            {/* Modern context box */}
            <motion.div
              className="mt-8 glass rounded-2xl p-6 border border-cyber-blue/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-green to-cyber-blue flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-cyber font-bold text-white mb-2">
                    Modern Cryptography
                  </h4>
                  <p className="text-sm text-gray-400 font-mono leading-relaxed">
                    Today, secure communications rely on advanced algorithms like AES, RSA, and
                    elliptic curve cryptography. While the Caesar Cipher is no longer secure, it
                    remains an excellent teaching tool for understanding the fundamental concepts
                    of encryption, decryption, and cryptanalysis.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
