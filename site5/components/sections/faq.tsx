"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "Most websites take 6–12 weeks from kickoff to launch. Enterprise projects with complex integrations may take 16+ weeks. We'll give you a precise timeline after scoping.",
  },
  {
    q: "Do you work with existing websites or only new builds?",
    a: "Both. We do full rebuilds, redesigns and performance optimisation on existing sites. If your site already has traction, a rebuild isn't always the right call — we'll tell you honestly.",
  },
  {
    q: "What platforms do you build on?",
    a: "WordPress, Webflow, Next.js and custom React/PHP stacks. We match the platform to the use case — not our convenience.",
  },
  {
    q: "What does your retainer include?",
    a: "Monthly retainers cover analytics reviews, content updates, A/B tests, speed monitoring, security patches and strategic advisory. Scope varies by tier.",
  },
  {
    q: "Do you offer SEO as part of the build?",
    a: "Yes. On-page SEO, schema markup, Core Web Vitals and a technical audit are included in Growth and Enterprise packages. Ongoing SEO is available as a retainer add-on.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 bg-[#0E1C2A]">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs uppercase tracking-widest text-[#51B048] font-medium">FAQ</span>
          <h2 className="text-4xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Common Questions
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`rounded-2xl border overflow-hidden cursor-pointer transition-colors ${
                open === i ? "border-[#F7991C]/30 bg-[#142233]" : "border-white/[0.06] bg-[#142233]"
              }`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="flex items-center justify-between p-5 gap-4">
                <span className="text-white font-medium text-[15px]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center"
                  style={{ color: open === i ? "#F7991C" : "#7A8FA6" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </motion.div>
              </div>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-[#7A8FA6] text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
