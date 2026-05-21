"use client";

import { Check, Crown, Gem, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";

const plans = [
  {
    name: "Silver Membership",
    price: "$49",
    icon: Sparkles,
    features: ["Priority Booking", "5% Discount", "Birthday Offer"],
  },
  {
    name: "Gold Membership",
    price: "$89",
    icon: Crown,
    featured: true,
    features: [
      "Priority Booking",
      "10% Discount",
      "Exclusive Events",
      "Free Consultation",
    ],
  },
  {
    name: "Platinum Membership",
    price: "$149",
    icon: Gem,
    features: [
      "VIP Access",
      "15% Discount",
      "Personal Beauty Expert",
      "Premium Rewards",
    ],
  },
];

export function MembershipSection() {
  return (
    <section id="membership" className="section-shell bg-[#111111]">
      <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
        <SectionHeader
          eyebrow="Private Club"
          title="Exclusive Beauty Membership"
          subtitle="Designed for clients who want priority access, elevated savings, and a personal beauty rhythm."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <motion.article
                key={plan.name}
                className={`gsap-reveal relative rounded-[8px] border p-6 ${
                  plan.featured
                    ? "border-gold/45 bg-gold/10 shadow-[0_0_70px_rgba(212,175,55,0.16)]"
                    : "border-white/10 bg-black/40"
                }`}
                whileHover={{ y: -8 }}
              >
                {plan.featured ? (
                  <span className="absolute right-5 top-5 rounded-full bg-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-black">
                    Popular
                  </span>
                ) : null}
                <div className="grid h-12 w-12 place-items-center rounded-[6px] border border-gold/35 text-light-gold">
                  <Icon size={22} />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-white">
                  {plan.name}
                </h3>
                <p className="mt-4 text-5xl font-semibold text-light-gold">
                  {plan.price}
                  <span className="text-sm font-normal text-muted"> /mo</span>
                </p>
                <ul className="mt-7 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-white/78"
                    >
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-gold/15 text-light-gold">
                        <Check size={14} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#booking"
                  className={`mt-8 inline-flex h-12 w-full items-center justify-center rounded-[6px] text-sm font-semibold transition ${
                    plan.featured
                      ? "bg-gold text-black hover:bg-light-gold"
                      : "border border-gold/30 text-light-gold hover:bg-gold hover:text-black"
                  }`}
                >
                  Choose Plan
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
