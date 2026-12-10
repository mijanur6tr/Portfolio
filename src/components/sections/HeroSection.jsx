'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Cpu, Database, Layers, ShieldCheck } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

export const HeroSection = () => {
  const systemNodes = [
    {
      icon: Layers,
      title: 'Next.js & React 19',
      subtitle: 'Server Actions • Turbopack • SSR',
      status: 'OPT-99%',
    },
    {
      icon: Database,
      title: 'PostgreSQL & Prisma',
      subtitle: 'Neon Cloud Pool • ACID Compliant',
      status: 'CONNECTED',
    },
    {
      icon: Cpu,
      title: 'AI Embeddings & Vector Search',
      subtitle: 'AstraDB • Gemini LLM • RAG',
      status: 'READY',
    },
    {
      icon: ShieldCheck,
      title: 'Security & Cloud Payments',
      subtitle: 'RBAC • Razorpay • Cloudinary CDN',
      status: 'VERIFIED',
    },
  ];

  const techStack = [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Neon PostgreSQL',
    'Prisma ORM',
    'MongoDB',
    'AstraDB RAG',
    'Tailwind CSS',
    'Cloudinary',
  ];

  return (
    <section className="relative overflow-hidden bg-[#fbfbfd] bg-grid-pattern border-b border-neutral-200 pt-8 pb-10 sm:pt-14 sm:pb-16 md:pt-20 md:pb-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading and CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-7 space-y-4 sm:space-y-5"
          >
            {/* Tag Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: EASE }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-300 text-[11px] font-mono text-neutral-800"
            >
              <span className="w-2 h-2 rounded-full bg-[#0df69e]"></span>
              <span className="tracking-wide uppercase font-semibold">
                CTO @ MAJHI • FULL-STACK & AI ARCHITECT
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-950 leading-[1.08]"
            >
              Architecting fast, scalable, and intelligent web systems.
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
              className="text-base sm:text-lg text-neutral-600 max-w-2xl leading-relaxed"
            >
              I am <span className="font-semibold text-neutral-900">Mijanur Rahman</span> — Chief Technology Officer at <span className="font-semibold text-neutral-900">MAJHI</span>. I lead engineering strategy, cloud architecture, and high-concurrency platforms designed for real-world business impact.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/#work"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0df69e] text-neutral-950 font-semibold text-xs uppercase tracking-wider hover:bg-[#00e58d] transition-all shadow-sm hover:shadow-md cursor-pointer"
                >
                  <span>Explore Selected Work</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0c0b13] text-white font-semibold text-xs uppercase tracking-wider hover:bg-neutral-800 transition-all border border-neutral-800 cursor-pointer"
                >
                  <span>Initialize Contact</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Key Micro Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: EASE }}
              className="pt-5 grid grid-cols-3 gap-4 border-t border-neutral-200 max-w-lg"
            >
              <div>
                <div className="font-mono text-2xl font-bold text-neutral-900">8+</div>
                <div className="text-[11px] text-neutral-500 font-mono">Production Apps</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-neutral-900">100%</div>
                <div className="text-[11px] text-neutral-500 font-mono">Reliability Target</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-emerald-600">Active</div>
                <div className="text-[11px] text-neutral-500 font-mono">Client Availability</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Architectural Technical Diagram Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-[#0c0b13] border border-neutral-800 text-white p-5 sm:p-6 shadow-2xl corner-crosshair">
              {/* Card Header bar */}
              <div className="flex items-center justify-between pb-3.5 border-b border-neutral-800 text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  <span className="ml-2 text-neutral-400">system_manifest.json</span>
                </div>
                <span className="text-emerald-400 font-semibold">[LIVE]</span>
              </div>

              {/* Technical Node Visualizer */}
              <div className="py-4 space-y-2.5 font-mono text-xs">
                {systemNodes.map((node, idx) => {
                  const Icon = node.icon;
                  return (
                    <motion.div
                      key={node.title}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.25 + idx * 0.06, ease: EASE }}
                      whileHover={{ x: 3, borderColor: 'rgba(16, 185, 129, 0.35)' }}
                      className="p-3 rounded-lg bg-[#141320] border border-neutral-800 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <div className="font-semibold text-white">{node.title}</div>
                          <div className="text-[10px] text-neutral-400">{node.subtitle}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {node.status}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Card Footer Status */}
              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                <span>Kernel: Linux / Node 22</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Latency: 18ms
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tech Stack Marquee Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: EASE }}
          className="mt-8 sm:mt-12 pt-6 border-t border-neutral-200"
        >
          <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest text-center mb-4">
            Core Engineering Technologies & Frameworks
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs font-mono text-neutral-700 font-semibold">
            {techStack.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ y: -2, borderColor: '#10b981' }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="px-3 py-1 rounded-md bg-neutral-100 border border-neutral-200 transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
