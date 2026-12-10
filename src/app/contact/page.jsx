import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MessageSquare } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import ContactForm from './ContactForm';

export const metadata = {
  title: 'Contact — Mijanur Rahman',
  description: 'Get in touch with Mijanur Rahman for software engineering roles, contract projects, and collaborations.',
};

export default function ContactPage() {
  return (
    <div className="bg-[#fbfbfd] min-h-screen pt-4 sm:pt-6 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <div className="mb-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Page Header - Compact & High-Impact */}
        <div className="mb-5 pb-3 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950">
              Initialize Contact
            </h1>
          </div>
          <p className="text-xs text-neutral-500 max-w-md font-mono">
            Open for software engineering roles, architecture consulting, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            {/* Quick Status Pill */}
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <div>
                <div className="text-xs font-bold text-emerald-900">Current Availability</div>
                <div className="text-[11px] text-emerald-700">Open to select contracts & full-time roles</div>
              </div>
            </div>

            {/* Email Card */}
            <a
              href="mailto:mijanrhdev@gmail.com"
              className="p-3.5 rounded-xl bg-white border border-neutral-200 hover:border-emerald-500/50 transition-colors flex items-center gap-3.5 group block"
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-800 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Direct Email</div>
                <div className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors truncate">
                  mijanrhdev@gmail.com
                </div>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/8801642674330"
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-xl bg-white border border-neutral-200 hover:border-emerald-500/50 transition-colors flex items-center gap-3.5 group block"
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-800 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">WhatsApp Instant</div>
                <div className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors truncate">
                  +880 1642 674330
                </div>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href="tel:+8801642674330"
              className="p-3.5 rounded-xl bg-white border border-neutral-200 hover:border-emerald-500/50 transition-colors flex items-center gap-3.5 group block"
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-800 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Phone Call</div>
                <div className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors truncate">
                  +880 1642 674330
                </div>
              </div>
            </a>

            {/* Socials Box */}
            <div className="p-3.5 rounded-xl bg-[#0c0b13] text-white border border-neutral-800 flex items-center justify-between">
              <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                VERIFIED PROFILES
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.linkedin.com/in/mijanur-rahman-9508682ba/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-900 hover:bg-neutral-800 text-[11px] font-mono text-neutral-300 border border-neutral-800 transition-colors"
                >
                  <FaLinkedin className="w-3.5 h-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/mijanur6tr"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-900 hover:bg-neutral-800 text-[11px] font-mono text-neutral-300 border border-neutral-800 transition-colors"
                >
                  <FaGithub className="w-3.5 h-3.5 text-neutral-300" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form Container (7 cols) - Visible at First Sight */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-neutral-100">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
                    Send a Structured Transmission
                  </h2>
                  <p className="text-[11px] text-neutral-500 font-mono">
                    Direct delivery to Neon PostgreSQL. Response within 12 hours.
                  </p>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
