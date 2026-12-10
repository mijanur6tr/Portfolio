import React from 'react';
import { Layout, Server, Database, Sparkles, Cloud, Lock } from 'lucide-react';

export const CapabilitiesSection = () => {
  const capabilities = [
    {
      icon: <Layout className="w-5 h-5 text-emerald-400" />,
      tag: 'CLIENT-SIDE',
      title: 'Frontend Engineering',
      description:
        'Responsive, accessible, and high-performance interfaces built with modern React 19, Next.js, TypeScript, and fluid animations.',
      skills: ['Next.js (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      icon: <Server className="w-5 h-5 text-emerald-400" />,
      tag: 'SERVER-SIDE',
      title: 'Backend Architecture',
      description:
        'Secure RESTful and serverless endpoints, multi-role auth pipelines (OAuth, JWT, RBAC), and robust payment gateway processing.',
      skills: ['Node.js & Express', 'Server Actions', 'RBAC Security', 'Razorpay Payments', 'REST APIs'],
    },
    {
      icon: <Database className="w-5 h-5 text-emerald-400" />,
      tag: 'DATA SYSTEMS',
      title: 'Database & Storage',
      description:
        'Relational and document schemas with connection pooling on Neon PostgreSQL, Prisma ORM modeling, and MongoDB caching.',
      skills: ['PostgreSQL & Neon DB', 'Prisma ORM', 'MongoDB', 'Indexing', 'ACID Transactions'],
    },
    {
      icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
      tag: 'INTELLIGENCE',
      title: 'AI & RAG Solutions',
      description:
        'Retrieval-Augmented Generation (RAG) pipelines, AstraDB vector indexing, semantic search, and context synthesis with LLMs.',
      skills: ['LangChain', 'AstraDB Vector DB', 'Embeddings', 'Gemini & OpenAI', 'Prompt Engineering'],
    },
    {
      icon: <Cloud className="w-5 h-5 text-emerald-400" />,
      tag: 'INFRASTRUCTURE',
      title: 'Cloud & Deployment',
      description:
        'Continuous delivery on Vercel Edge platform, automated Git workflows, environment segregation, and CDN media delivery.',
      skills: ['Vercel Platform', 'GitHub CI/CD', 'Cloudinary CDN', 'Environment Isolation'],
    },
    {
      icon: <Lock className="w-5 h-5 text-emerald-400" />,
      tag: 'SECURITY',
      title: 'Security Engineering',
      description:
        'Hardened auth boundaries, HttpOnly cookie tokens, cryptographic signatures, CSRF/XSS mitigation, and sanitized inputs.',
      skills: ['JWT Cryptography', 'HttpOnly Cookies', 'Webhook Verification', 'Input Sanitization'],
    },
  ];

  return (
    <section id="skills" className="bg-[#0c0b13] bg-grid-dark-pattern text-white py-12 sm:py-16 md:py-20 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 pb-5 border-b border-neutral-800 gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Engineered for speed, scale, and resilience.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-md font-mono leading-relaxed">
            Full-stack engineering stack designed for dependable user experiences and rock-solid backend foundations.
          </p>
        </div>

        {/* 6-Card Grid - Concise & Clean */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="relative p-6 rounded-xl bg-[#13121f] border border-white/10 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group corner-crosshair"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 group-hover:border-emerald-500/30 transition-colors">
                    {item.icon}
                  </div>
                  <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              {/* Skills Tags */}
              <div className="pt-3.5 border-t border-neutral-800/80 flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1a192a] text-neutral-300 border border-neutral-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
