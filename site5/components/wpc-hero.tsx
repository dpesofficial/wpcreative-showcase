"use client";

/**
 * WPC Hero — uses the 21st.dev GlowyWavesCanvas engine (canvas only, no built-in copy)
 * and renders all WPC content directly over it.
 */

import { motion } from "framer-motion";
import { GlowyWavesCanvas } from "@/components/glowy-waves-hero-shadcnui";

export function WPCHero() {
  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0E1C2A]"
      aria-label="WP Creative hero"
    >
      {/* 21st.dev canvas engine — waves only, no copy */}
      <GlowyWavesCanvas className="absolute inset-0 h-full w-full" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-[#0E1C2A]/60 backdrop-blur-sm text-sm text-[#F7991C] font-medium mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#51B048] animate-pulse inline-block" />
          Marketech Agency · Revenue-first web design
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-6"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          Websites That{" "}
          <span className="bg-gradient-to-r from-[#F7991C] via-[#FDDB00] to-[#51B048] bg-clip-text text-transparent">
            Work As Hard
          </span>{" "}
          As You Do
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-[#B8C8D8] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We combine strategy, design and technology to build digital experiences
          that convert visitors into customers — and drive measurable revenue growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="px-8 py-4 rounded-xl bg-[#F7991C] text-[#0E1C2A] font-semibold text-base cursor-pointer shadow-[0_0_40px_rgba(247,153,28,0.4)] hover:shadow-[0_0_60px_rgba(247,153,28,0.55)] transition-shadow"
          >
            Start a Project
          </motion.a>
          <motion.a
            href="#work"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="px-8 py-4 rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm text-white font-medium text-base cursor-pointer hover:bg-white/10 hover:border-white/25 transition-colors"
          >
            View Our Work
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-14 flex flex-wrap gap-8 justify-center"
        >
          {[
            { value: "500+", label: "Websites Delivered" },
            { value: "$2.4M+", label: "Revenue Generated" },
            { value: "98%",   label: "Client Retention" },
            { value: "12+",   label: "Years Experience" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + i * 0.08 }}
              className="flex flex-col items-center"
            >
              <span
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {stat.value}
              </span>
              <span className="text-xs text-[#7A8FA6] mt-0.5">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs text-[#7A8FA6]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-[#F7991C]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
