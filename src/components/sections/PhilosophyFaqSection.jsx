'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

const EASE = [0.22, 1, 0.36, 1];

export const PhilosophyFaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'What is your core stack and expertise?',
      answer:
        'My primary expertise centers on the modern JavaScript/TypeScript ecosystem: Next.js (App Router), React 19, Node.js, PostgreSQL with Prisma ORM, MongoDB, and Tailwind CSS, alongside AI RAG pipelines with AstraDB and Gemini.',
    },
    {
      question: 'How do you handle production security and authentication?',
      answer:
        'Across production systems at MAJHI and full-stack projects, I implement end-to-end authentication with OAuth, hashed credentials, signed JWTs in HttpOnly cookies, and granular role-based access control (RBAC).',
    },
    {
      question: 'Can you integrate payment processing systems?',
      answer:
        'Yes. I have implemented payment gateway integrations with end-to-end transaction validation, automated bookings, and cryptographically verified webhook handlers to eliminate duplicate charging.',
    },
    {
      question: 'Are you open to freelance, contract, or full-time opportunities?',
      answer:
        'Yes, I am actively available for full-stack software engineering roles, high-impact contract projects, and architecture consulting. Reach out directly via the contact page.',
    },
    {
      question: 'How does your engineering background at KUET shape your work?',
      answer:
        'Studying Industrial Engineering and Management at KUET reinforces systems-thinking: optimizing throughput, eliminating bottlenecks, and engineering maintainable architectures.',
    },
  ];

  return (
    <section className="bg-[#fbfbfd] py-12 sm:py-16 md:py-20 border-b border-neutral-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
            Frequently Answered Questions
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-mono mt-1.5">
            Clear insights into engineering standards, availability, and delivery practices.
          </p>
        </Reveal>

        {/* Accordion List */}
        <Reveal delay={0.08} className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between text-left text-sm sm:text-base font-bold text-neutral-900 hover:text-emerald-700 transition-colors cursor-pointer group"
                >
                  <span className="pr-4">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="p-1 rounded-full bg-neutral-100 group-hover:bg-neutral-200 text-neutral-600 transition-colors shrink-0"
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2.5 text-xs sm:text-sm text-neutral-600 leading-relaxed pr-8 font-normal">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};

export default PhilosophyFaqSection;
