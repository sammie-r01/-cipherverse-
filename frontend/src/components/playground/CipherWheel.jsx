import React from 'react';
import { motion } from 'framer-motion';

const OUTER_RADIUS = 110;
const INNER_RADIUS = 85;
const CENTER = 130;

/**
 * Interactive cipher wheel visualization.
 * Shows the mapping between original letters and shifted letters.
 * Updates in real-time as the shift amount changes.
 */
export default function CipherWheel({ shift = 3, shiftMap = [] }) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const angleStep = (2 * Math.PI) / letters.length;

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-cyber text-white">Cipher Wheel</h3>
        <span className="text-xs font-mono text-cyber-blue">Shift: +{shift}</span>
      </div>

      <div className="relative w-[260px] h-[260px] mx-auto">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-cyber-blue/5 blur-[30px]" />

        <svg viewBox="0 0 260 260" className="w-full h-full">
          {/* Outer ring background */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={OUTER_RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="25"
          />
          {/* Inner ring background */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={INNER_RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="25"
          />

          {/* Outer ring letters (original) */}
          {letters.map((letter, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const x = CENTER + OUTER_RADIUS * Math.cos(angle);
            const y = CENTER + OUTER_RADIUS * Math.sin(angle);

            return (
              <text
                key={`outer-${letter}`}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#e0e0ff"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {letter}
              </text>
            );
          })}

          {/* Inner ring letters (shifted) */}
          {letters.map((letter, i) => {
            const shiftedIndex = (i + shift) % 26;
            const angle = shiftedIndex * angleStep - Math.PI / 2;
            const x = CENTER + INNER_RADIUS * Math.cos(angle);
            const y = CENTER + INNER_RADIUS * Math.sin(angle);

            return (
              <text
                key={`inner-${letter}`}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#00f0ff"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {letter}
              </text>
            );
          })}

          {/* Connecting lines */}
          {letters.map((letter, i) => {
            const outerAngle = i * angleStep - Math.PI / 2;
            const shiftedIndex = (i + shift) % 26;
            const innerAngle = shiftedIndex * angleStep - Math.PI / 2;

            const x1 = CENTER + (OUTER_RADIUS - 8) * Math.cos(outerAngle);
            const y1 = CENTER + (OUTER_RADIUS - 8) * Math.sin(outerAngle);
            const x2 = CENTER + (INNER_RADIUS + 8) * Math.cos(innerAngle);
            const y2 = CENTER + (INNER_RADIUS + 8) * Math.sin(innerAngle);

            return (
              <g key={`line-${letter}`}>
                <motion.line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(0, 240, 255, 0.15)"
                  strokeWidth="0.5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                />
                {/* Hover dot */}
                <circle
                  cx={x2}
                  cy={y2}
                  r="3"
                  fill="rgba(0, 240, 255, 0.3)"
                >
                  <animate
                    attributeName="r"
                    values="3;5;3"
                    dur={`${2 + Math.random() * 2}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })}

          {/* Center */}
          <circle cx={CENTER} cy={CENTER} r="18" fill="#0a0a0f" stroke="rgba(0,240,255,0.3)" strokeWidth="1" />
          <text
            x={CENTER}
            y={CENTER - 3}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#00f0ff"
            fontSize="16"
            fontFamily="Orbitron"
            fontWeight="bold"
          >
            S
          </text>
          <text
            x={CENTER}
            y={CENTER + 12}
            textAnchor="middle"
            dominantBaseline="central"
            fill="rgba(224,224,255,0.3)"
            fontSize="7"
            fontFamily="monospace"
          >
            {shift}
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full border-2 border-cyber-white/30" />
          <span className="text-gray-500">Original</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-cyber-blue/50" />
          <span className="text-gray-500">Shifted</span>
        </div>
      </div>

      {/* Shift mapping preview */}
      {shiftMap.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/5">
          <div className="text-xs font-mono text-gray-500 mb-2">Sample mapping:</div>
          <div className="flex flex-wrap gap-1">
            {shiftMap.slice(0, 8).map(({ original, shifted }) => (
              <div
                key={original}
                className="flex items-center gap-1 text-xs font-mono"
              >
                <span className="text-cyber-white/70">{original}</span>
                <span className="text-cyber-blue">&rarr;</span>
                <span className="text-cyber-blue">{shifted}</span>
              </div>
            ))}
            {shiftMap.length > 8 && (
              <span className="text-xs text-gray-600">...</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
