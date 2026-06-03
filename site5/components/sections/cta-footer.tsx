"use client";

import { motion } from "framer-motion";

export function CTAFooter() {
  return (
    <>
      {/* CTA Section */}
      <section id="contact" className="py-24 bg-[#142233]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl p-12 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(26,168,245,0.12), rgba(247,153,28,0.08), rgba(81,176,72,0.10))",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#F7991C]/40 to-transparent" />

            <span className="text-xs uppercase tracking-widest text-[#F7991C] font-medium">Get Started</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Ready to Build Something That Grows?
            </h2>
            <p className="text-[#7A8FA6] max-w-lg mx-auto mb-10">
              Book a free 30-minute strategy call. We&apos;ll review your current site and tell you exactly what&apos;s holding back your revenue.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://wpcreative.com.au"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-xl bg-[#F7991C] text-[#0E1C2A] font-semibold cursor-pointer shadow-[0_0_40px_rgba(247,153,28,0.35)]"
              >
                Book a Free Strategy Call
              </motion.a>
              <motion.a
                href="https://wpcreative.com.au/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-xl border border-white/15 bg-white/5 text-white font-medium cursor-pointer hover:bg-white/10 transition-colors"
              >
                See Case Studies
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081422] border-t border-white/[0.06] py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
            <div className="max-w-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://wpcreative.com.au/wp-content/uploads/2022/08/WPCreative_Logo_RGB.svg"
                alt="WP Creative"
                style={{ height: 36, width: "auto", marginBottom: "1rem" }}
                loading="lazy"
              />
              <p className="text-[#7A8FA6] text-sm leading-relaxed">
                Marketech agency helping ambitious brands turn their website into a revenue engine.
              </p>
            </div>

            <div className="flex flex-wrap gap-12">
              {[
                {
                  heading: "Services",
                  links: ["Website Design", "CRO", "SEO", "Performance", "Retainers"],
                },
                {
                  heading: "Company",
                  links: ["About", "Team", "Careers", "Blog", "Contact"],
                },
                {
                  heading: "Legal",
                  links: ["Privacy Policy", "Terms of Service"],
                },
              ].map((col) => (
                <div key={col.heading}>
                  <h4 className="text-white text-sm font-semibold mb-4" style={{ fontFamily: "var(--font-space-grotesk)" }}>{col.heading}</h4>
                  <ul className="flex flex-col gap-2.5">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a href="#" className="text-[#7A8FA6] text-sm hover:text-white transition-colors cursor-pointer">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between gap-4 items-center">
            <p className="text-[#7A8FA6] text-sm">
              © 2025 WP Creative. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-[#7A8FA6] text-sm">
              Built with
              <span className="mx-1 text-[#F7991C]">♥</span>
              in Australia
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
