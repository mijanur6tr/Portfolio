'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Ship } from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

const EASE = [0.22, 1, 0.36, 1];

export const ExperienceSection = () => {
  const tags = ['Next.js', 'PostgreSQL', 'Payments', 'RBAC', 'High Concurrency'];

  return (
    <section
      id="experience"
      className="bg-dot-pattern text-neutral-950 py-12 sm:py-16 md:py-20 border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="mb-8 sm:mb-10 pb-4 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950">
            Experience
          </h2>
          <span className="text-xs font-mono text-emerald-700 font-semibold">
            Executive Leadership &amp; Production Systems
          </span>
        </Reveal>

        {/* Full-Bleed Image Card Link to majhiexpedition.com */}
        <motion.a
          href="https://majhiexpedition.com"
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: EASE }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.995 }}
          className="group relative block w-full h-[380px] sm:h-[430px] lg:h-[480px] rounded-2xl overflow-hidden border border-white/15 hover:border-emerald-400/60 shadow-2xl transition-colors duration-300 corner-crosshair"
        >
          {/* Full-Card Background Image */}
          <img
            src="/images/majhiExperience.png"
            alt="MAJHI Expedition — River Cruising Platform"
            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />

          {/* Smooth Dark Shadow Gradient Behind Text for Crisp Readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#06050a] via-[#06050a]/75 via-45% to-black/20"
          />

          {/* Top Floating Live Pill */}
          <div className="relative z-10 p-5 sm:p-8 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono text-emerald-400 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>majhiexpedition.com</span>
            </div>

            <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono text-neutral-200 shadow-lg">
              Jan 2026 — Present
            </span>
          </div>

          {/* Bottom Overlay Text Content */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[#0df69e] text-neutral-950 font-bold rounded-sm">
                  CTO
                </span>
                <span className="text-xs font-mono text-neutral-200">
                  Chief Technology Officer • Dhaka, Bangladesh
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
                <Ship className="w-7 h-7 text-emerald-400 shrink-0" />
                <span>MAJHI</span>
              </h3>

              <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                Leading architecture, real-time seat booking, payment pipelines, and operator dashboards for Bangladesh’s river cruising platform.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2.5 py-1 rounded bg-black/60 backdrop-blur-sm text-emerald-300 border border-white/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0df69e] text-neutral-950 font-bold text-xs uppercase tracking-wider group-hover:bg-[#00e58d] shadow-lg transition-all">
                <span>Visit Site</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
};

export default ExperienceSection;
