"use client";

import { motion } from "framer-motion";

const LOGOS = [
  { name: "Atlassian", path: "M6 12h12M12 6v12" },
  { name: "Shopify", path: "M9 3h6l3 9-9 9-9-9z" },
  { name: "HubSpot", path: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" },
  { name: "Salesforce", path: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" },
  { name: "Stripe", path: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" },
  { name: "Notion", path: "M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" },
];

export function LogoBar() {
  return (
    <section className="py-14 border-y border-white/5 bg-[#0E1C2A]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs uppercase tracking-widest text-[#7A8FA6] mb-8"
        >
          Trusted by ambitious brands
        </motion.p>
        <div className="flex flex-wrap justify-center items-center gap-10">
          {LOGOS.map((logo, i) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="flex items-center gap-2.5 text-[#7A8FA6] hover:text-white transition-colors cursor-default"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d={logo.path} />
              </svg>
              <span className="text-sm font-medium">{logo.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
