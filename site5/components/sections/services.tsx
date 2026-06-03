"use client";

import { motion } from "framer-motion";

const SERVICES = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    color: "#F7991C",
    title: "Website Design & Development",
    desc: "Revenue-focused websites built on WordPress, Webflow, or custom stacks. Every pixel earns its place.",
    tags: ["WordPress", "Webflow", "React"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    color: "#51B048",
    title: "Conversion Rate Optimisation",
    desc: "We analyse, test and improve every touchpoint in your funnel — turning more visitors into leads and sales.",
    tags: ["A/B Testing", "Heatmaps", "Analytics"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
    color: "#1AA8F5",
    title: "SEO & Content Strategy",
    desc: "Organic pipeline that compounds. Technical SEO, content architecture and authority-building that sticks.",
    tags: ["Technical SEO", "Content", "Schema"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    color: "#FDDB00",
    title: "Performance & Speed",
    desc: "Core Web Vitals optimisation, CDN setup and render pipeline tuning for sub-second load times.",
    tags: ["Core Web Vitals", "CDN", "Caching"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75"/>
      </svg>
    ),
    color: "#F7991C",
    title: "Brand & UX Strategy",
    desc: "Positioning, visual identity and UX that differentiate you in market and build lasting recognition.",
    tags: ["Branding", "UX Research", "Design System"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    color: "#51B048",
    title: "Ongoing Retainer & Support",
    desc: "Monthly retainers for continuous improvement, updates, analytics reviews and strategic guidance.",
    tags: ["Retainer", "Analytics", "Strategy"],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-[#0E1C2A]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-[#F7991C] font-medium">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Services Built for Growth
          </h2>
          <p className="text-[#7A8FA6] max-w-xl mx-auto">
            Every service we offer ties back to one outcome: more revenue from your digital presence.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SERVICES.map((s) => (
            <motion.div
              key={s.title}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-6 rounded-2xl bg-[#142233] border border-white/[0.06] cursor-pointer group"
              style={{ boxShadow: "0 1px 0 0 rgba(255,255,255,0.04) inset" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ background: s.color + "18", color: s.color }}
              >
                {s.icon}
              </div>
              <h3 className="text-white font-semibold mb-2 text-[15px]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                {s.title}
              </h3>
              <p className="text-[#7A8FA6] text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-xs border border-white/[0.06] text-[#7A8FA6]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
