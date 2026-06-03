"use client";

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "WP Creative didn't just build us a website — they built us a revenue engine. We've seen a 3× increase in qualified leads since launch.",
    name: "Sarah Mitchell",
    title: "CEO, Meridian Group",
    avatar: "SM",
    color: "#F7991C",
  },
  {
    quote: "The team's commercial thinking sets them apart. Every decision was tied back to business outcomes, not just aesthetics.",
    name: "James Thornton",
    title: "Head of Marketing, Apex Solutions",
    avatar: "JT",
    color: "#51B048",
  },
  {
    quote: "Our page speed went from 42 to 96 on Lighthouse and organic traffic doubled in 4 months. The results speak for themselves.",
    name: "Priya Nair",
    title: "Founder, CloudBase",
    avatar: "PN",
    color: "#1AA8F5",
  },
];

export function Testimonials() {
  return (
    <section id="results" className="py-24 bg-[#0E1C2A]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs uppercase tracking-widest text-[#1AA8F5] font-medium">Client Results</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            What Clients Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-[#142233] border border-white/[0.06] cursor-pointer flex flex-col gap-4"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={t.color} aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>

              <p className="text-[#B8C8D8] text-sm leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>

              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-[#0E1C2A] flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-[#7A8FA6] text-xs">{t.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
