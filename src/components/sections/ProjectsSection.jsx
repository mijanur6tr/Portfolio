'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ExternalLink, CheckCircle2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Reveal } from '@/components/ui/MotionPrimitives';

const EASE = [0.22, 1, 0.36, 1];

export const ProjectsSection = ({ initialProjects = [] }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'AI & RAG', 'Full-Stack Web'];

  const filtered = initialProjects.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.category === activeCategory;
  });

  return (
    <section id="work" className="bg-[#fbfbfd] py-10 sm:py-16 md:py-20 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header and Filter */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 md:mb-10 pb-3 sm:pb-5 border-b border-neutral-200 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
              Featured Systems & Applications
            </h2>
          </div>

          {/* Filter Pills with Sliding Active Indicator */}
          <div className="flex items-center gap-1.5 bg-neutral-100 p-1 border border-neutral-200">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  type="button"
                  className={`relative px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-none transition-colors cursor-pointer z-10 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 bg-[#0c0b13] -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.slice(0, 6).map((project, idx) => {
              const thumbnail = (project.images && project.images[0]) || project.image;
              return (
              <motion.div
                layout
                key={project.id || project.slug}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-2xl border border-neutral-200/90 hover:border-emerald-500/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative w-full h-48 sm:h-52 bg-neutral-100 border-b border-neutral-200/80 overflow-hidden">
                    {thumbnail ? (
                      <img
                        src={thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-mono text-xs text-neutral-400 bg-gradient-to-br from-neutral-100 to-neutral-200/60">
                        [ System Preview ]
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0c0b13]/85 backdrop-blur-sm text-white text-[10px] font-mono uppercase tracking-wider border border-white/10">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-5">
                    <h3 className="text-lg font-bold text-neutral-900 tracking-tight mb-1.5 group-hover:text-emerald-700 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed mb-3 line-clamp-2">
                      {project.cardDescription || project.description?.slice(0, 140)}
                    </p>

                    {/* Solved Problems Key Highlights */}
                    {project.problems && project.problems.length > 0 && (
                      <div className="mb-3 pt-2.5 border-t border-neutral-100">
                        <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                          Core Solution:
                        </div>
                        <div className="flex items-start gap-1.5 text-[11px] text-neutral-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{project.problems[0]}</span>
                        </div>
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {(project.technologies || []).slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-none bg-neutral-100 text-neutral-700 border border-neutral-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {(project.technologies || []).length > 3 && (
                        <span className="text-[10px] font-mono px-1 py-0.5 text-neutral-400">
                          +{(project.technologies || []).length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Links */}
                <div className="px-4 py-2.5 bg-neutral-50/80 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <Link
                    href={`/projects/${project.slug || project.id}`}
                    className="font-semibold text-neutral-900 hover:text-emerald-700 transition-colors inline-flex items-center gap-1"
                  >
                    <span>Architecture & Details</span>
                    <span className="inline-block group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </Link>

                  <div className="flex items-center gap-1.5">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1 rounded-none hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900 transition-colors"
                        title="GitHub Repository"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.previewLink && (
                      <a
                        href={project.previewLink}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1 rounded-none hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900 transition-colors"
                        title="Live Deployment"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* View All Projects Link */}
        <Reveal delay={0.12} className="mt-10 text-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-neutral-300 hover:border-neutral-900 text-neutral-900 font-semibold text-xs uppercase tracking-wider transition-all shadow-xs hover:shadow-sm"
          >
            <span>Explore Full Project Archive</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
