"use client";

import { motion } from "framer-motion";

const PLANS = [
  {
    name: "Starter",
    price: "4,500",
    desc: "Perfect for small businesses launching online.",
    color: "#51B048",
    features: [
      "5-page website",
      "Mobile responsive",
      "On-page SEO setup",
      "Contact form",
      "30-day support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    price: "9,900",
    desc: "For businesses ready to compete and convert.",
    color: "#F7991C",
    features: [
      "Up to 15 pages",
      "CRO-optimised design",
      "Technical SEO audit",
      "Analytics + heatmaps",
      "3-month retainer",
      "A/B testing setup",
    ],
    cta: "Most Popular",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "Full-scale digital transformation. Tailored to you.",
    color: "#1AA8F5",
    features: [
      "Unlimited pages",
      "Custom integrations",
      "Dedicated strategist",
      "Performance SLA",
      "Ongoing retainer",
      "Quarterly strategy reviews",
    ],
    cta: "Talk to Us",
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-[#142233]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs uppercase tracking-widest text-[#FDDB00] font-medium">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            Transparent Pricing
          </h2>
          <p className="text-[#7A8FA6] max-w-md mx-auto">
            No hidden fees. Scoped upfront. Every dollar ties to outcomes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`relative rounded-2xl p-7 flex flex-col cursor-pointer ${
                plan.popular
                  ? "bg-[#0E1C2A] border-2"
                  : "bg-[#0E1C2A] border border-white/[0.06]"
              }`}
              style={plan.popular ? { borderColor: plan.color, boxShadow: `0 0 40px ${plan.color}20` } : {}}
            >
              {plan.popular && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-[#0E1C2A]"
                  style={{ background: plan.color }}
                >
                  Most Popular
                </div>
              )}

              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                style={{ background: plan.color + "18", color: plan.color }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>

              <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: "var(--font-space-grotesk)" }}>{plan.name}</h3>
              <p className="text-[#7A8FA6] text-sm mb-5">{plan.desc}</p>

              <div className="mb-6">
                {plan.price === "Custom" ? (
                  <span className="text-4xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>Custom</span>
                ) : (
                  <div className="flex items-end gap-1">
                    <span className="text-[#7A8FA6] text-lg self-start mt-2">$</span>
                    <span className="text-4xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>{plan.price}</span>
                  </div>
                )}
              </div>

              <ul className="flex flex-col gap-2.5 flex-1 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-[#B8C8D8]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={plan.color} strokeWidth="2.5" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="block text-center py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer"
                style={
                  plan.popular
                    ? { background: plan.color, color: "#0E1C2A" }
                    : { background: plan.color + "18", color: plan.color, border: `1px solid ${plan.color}30` }
                }
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
