'use client';

import React from 'react';
import { motion } from 'motion/react';

export function LightGlare() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Primary soft drifting mint/white light glare */}
      <motion.div
        animate={{
          x: ['-25%', '115%'],
          y: ['-15%', '85%'],
          opacity: [0.18, 0.34, 0.18],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(13, 246, 158, 0.14) 0%, rgba(255, 255, 255, 0.08) 45%, transparent 72%)',
        }}
      />

      {/* Secondary diagonal subtle beam */}
      <motion.div
        animate={{
          x: ['110%', '-30%'],
          y: ['80%', '-20%'],
          opacity: [0.12, 0.24, 0.12],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        className="absolute -bottom-40 -right-40 w-[460px] h-[460px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.09) 0%, rgba(13, 246, 158, 0.08) 50%, transparent 75%)',
        }}
      />
    </div>
  );
}

export default LightGlare;
