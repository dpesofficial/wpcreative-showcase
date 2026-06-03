"use client";

import { motion } from "framer-motion";

export function BentoGrid() {
  return (
    <section id="work" className="py-24 bg-[#142233]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs uppercase tracking-widest text-[#51B048] font-medium">Our Approach</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            The WPO Framework
          </h2>
          <p className="text-[#7A8FA6] max-w-lg mx-auto">
            Web Performance Optimisation — our proprietary method for building sites that rank, convert and retain.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[160px]">
          {/* Large card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-7 md:row-span-2 rounded-2xl bg-[#0E1C2A] border border-white/[0.06] p-7 flex flex-col justify-between overflow-hidden relative cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#F7991C] opacity-5 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#F7991C]/15 flex items-center justify-center mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F7991C" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-2" style={{ fontFamily: "var(--font-space-grotesk)" }}>Strategy First</h3>
              <p className="text-[#7A8FA6] text-sm leading-relaxed max-w-xs">
                Every project starts with a commercial brief — who buys from you, what they need to hear, and how we measure success.
              </p>
            </div>
            {/* Mini bar chart */}
            <div className="flex items-end gap-1.5 h-14">
              {[40, 60, 45, 80, 65, 90, 75, 100].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  style={{ height: `${h}%`, transformOrigin: "bottom" }}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#F7991C]/60 to-[#F7991C]/20"
                />
              ))}
            </div>
          </motion.div>

          {/* Top right card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:col-span-5 rounded-2xl bg-[#0E1C2A] border border-white/[0.06] p-6 flex flex-col justify-between cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#51B048]/15 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#51B048" strokeWidth="1.5" aria-hidden="true">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: "var(--font-space-grotesk)" }}>Conversion-First Design</h3>
              <p className="text-[#7A8FA6] text-xs leading-relaxed">Every layout decision serves the conversion goal.</p>
            </div>
          </motion.div>

          {/* Middle right card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="md:col-span-5 rounded-2xl bg-[#0E1C2A] border border-[#1AA8F5]/15 p-6 flex flex-col justify-between cursor-pointer overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#1AA8F5]/5 to-transparent" />
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-[#1AA8F5]/15 flex items-center justify-center mb-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1AA8F5" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </div>
              <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: "var(--font-space-grotesk)" }}>Performance & SEO</h3>
              <p className="text-[#7A8FA6] text-xs leading-relaxed">Rank higher, load faster, retain longer.</p>
            </div>
          </motion.div>

          {/* Bottom wide card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="md:col-span-12 rounded-2xl bg-[#0E1C2A] border border-white/[0.06] p-6 flex items-center gap-8 cursor-pointer overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#F7991C]/5 via-[#51B048]/3 to-[#1AA8F5]/5" />
            <div className="relative flex flex-wrap gap-8 w-full justify-around">
              {[
                { value: "500+", label: "Sites Delivered", color: "#F7991C" },
                { value: "98%", label: "Client Retention", color: "#51B048" },
                { value: "3.2×", label: "Average ROI", color: "#FDDB00" },
                { value: "<1.5s", label: "Avg Load Time", color: "#1AA8F5" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-3xl font-bold" style={{ color: s.color, fontFamily: "var(--font-space-grotesk)" }}>{s.value}</p>
                  <p className="text-[#7A8FA6] text-xs mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
