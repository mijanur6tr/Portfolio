'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin, FaYoutube, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/mijanur6tr',
    icon: FaGithub,
    hoverColor: 'hover:text-neutral-950 hover:border-neutral-400',
    drawerHoverColor: 'hover:text-white hover:border-neutral-600',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mijanur-rahman-9508682ba/',
    icon: FaLinkedin,
    hoverColor: 'hover:text-blue-600 hover:border-blue-300',
    drawerHoverColor: 'hover:text-blue-400 hover:border-blue-500/40',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@MijanDecodes',
    icon: FaYoutube,
    hoverColor: 'hover:text-red-600 hover:border-red-300',
    drawerHoverColor: 'hover:text-red-400 hover:border-red-500/40',
  },
  {
    name: 'X',
    href: 'https://x.com/mijanur6tr',
    icon: FaXTwitter,
    hoverColor: 'hover:text-neutral-950 hover:border-neutral-400',
    drawerHoverColor: 'hover:text-white hover:border-neutral-600',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/mijanur6tr/',
    icon: FaInstagram,
    hoverColor: 'hover:text-pink-600 hover:border-pink-300',
    drawerHoverColor: 'hover:text-pink-400 hover:border-pink-500/40',
  },
];

function WaveSocialBar({ size = 'md', dark = false }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const getWaveTransform = (idx) => {
    if (hoveredIdx === null) return { y: 0, scale: 1 };
    const dist = Math.abs(hoveredIdx - idx);
    if (dist === 0) return { y: -6, scale: 1.16 };
    if (dist === 1) return { y: -2.5, scale: 1.05 };
    return { y: 0, scale: 1 };
  };

  const sizeClass = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const iconClass = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div
      className="flex items-center gap-1 sm:gap-1.5"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {SOCIAL_LINKS.map((item, idx) => {
        const Icon = item.icon;
        const { y, scale } = getWaveTransform(idx);

        return (
          <motion.a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.name}
            title={item.name}
            onMouseEnter={() => setHoveredIdx(idx)}
            animate={{ y, scale }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18, mass: 0.6 }}
            className={`${sizeClass} rounded-lg flex items-center justify-center border transition-colors ${dark
              ? `bg-neutral-900 border-neutral-800 text-neutral-300 ${item.drawerHoverColor}`
              : `bg-white/80 border-neutral-200/80 text-neutral-600 shadow-2xs ${item.hoverColor}`
              }`}
          >
            <Icon className={iconClass} />
          </motion.a>
        );
      })}
    </div>
  );
}

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent background scroll when side drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // If in admin dashboard, keep navbar hidden so admin layout handles navigation
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { label: 'Experience', href: '/#experience' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-all duration-200 ${scrolled
          ? 'bg-[#fbfbfd]/95 border-neutral-200 shadow-xs'
          : 'bg-[#fbfbfd]/85 border-neutral-200/70'
          }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
            {/* Brand Logo & Status */}
            <div className="flex items-center gap-3 min-w-0">
              <Link href="/" className="flex items-center gap-2 group shrink-0">
                <motion.div
                  whileHover={{ rotate: -4, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="w-7 h-7 rounded-lg bg-[#0c0b13] flex items-center justify-center text-emerald-400 font-mono font-bold text-sm tracking-wider shadow-sm"
                >
                  MR
                </motion.div>
                <div className="flex flex-col">
                  <span className="font-bold text-xs sm:text-lg tracking-tight text-neutral-900 leading-none truncate">
                    Mijanur Rahman
                  </span>

                </div>
              </Link>
            </div>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${isActive
                      ? 'text-neutral-950 font-semibold'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/60'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-neutral-100 rounded-md -z-10"
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Social Links (Replaces Get in Touch) */}
            <div className="hidden md:flex items-center">
              <WaveSocialBar size="md" />
            </div>

            {/* Mobile Social Links + Hamburger */}
            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <WaveSocialBar size="sm" />
              <button
                onClick={() => setMobileMenuOpen(true)}
                type="button"
                className="p-1.5 rounded-lg text-neutral-800 hover:bg-neutral-100 transition-colors cursor-pointer"
                aria-label="Open mobile navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Side Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs z-50 md:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed inset-y-0 right-0 w-[290px] sm:w-[320px] bg-[#0c0b13] border-l border-neutral-800 text-white z-50 shadow-2xl p-6 flex flex-col justify-between md:hidden"
            >
              <div>
                {/* Drawer Top Header */}
                <div className="flex items-center justify-between pb-5 border-b border-neutral-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-xs">
                      MR
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Mijanur Rahman</div>

                    </div>
                  </div>

                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                    aria-label="Close navigation drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links with Numbers */}
                <div className="py-6 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-2 px-2">
                    Navigation
                  </div>
                  {navLinks.map((link, idx) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-mono text-neutral-300 hover:text-white hover:bg-[#161427] border border-transparent hover:border-neutral-800 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-emerald-400 font-mono font-bold">0{idx + 1}.</span>
                        <span className="font-sans font-semibold text-neutral-200 group-hover:text-emerald-300 transition-colors text-sm">
                          {link.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Drawer Bottom Socials & Contact */}
              <div className="pt-5 border-t border-neutral-800 space-y-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-2.5">
                    Social Profiles
                  </div>
                  <WaveSocialBar size="md" dark />
                </div>

                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg bg-[#0df69e] text-neutral-950 hover:bg-[#00e58d] transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Initialize Contact</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
