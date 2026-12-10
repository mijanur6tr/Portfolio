import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';

export const BlogPreviewSection = ({ initialPosts = [] }) => {
  return (
    <section className="bg-[#0c0b13] bg-grid-dark-pattern text-white py-12 sm:py-16 md:py-20 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 pb-5 border-b border-neutral-800 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Recent Engineering Articles
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 font-semibold"
          >
            <span>Read All Articles</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3-Card Grid with target="_blank" so articles open in a new page */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {initialPosts.slice(0, 3).map((post) => {
            const postHref = `/blog/${post.slug || post.id}`;
            return (
              <article
                key={post.id || post.slug}
                className="p-6 rounded-xl bg-[#13121f] border border-white/10 hover:border-emerald-500/40 transition-colors flex flex-col justify-between group corner-crosshair"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-3">
                    <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-emerald-400">
                      {post.category || 'Engineering'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-neutral-500" />
                      {post.readTime || '4 min read'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors tracking-tight line-clamp-2 mb-3">
                    <Link href={postHref} target="_blank" rel="noopener noreferrer">
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3 mb-5">
                    {post.excerpt}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-neutral-800/80 mb-4">
                    {(post.tags || []).slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1a192a] text-neutral-300 border border-neutral-800"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={postHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogPreviewSection;
