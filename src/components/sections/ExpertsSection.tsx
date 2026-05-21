"use client";

import Image from "next/image";
import { AtSign, Camera, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import type { Stylist } from "@/lib/types";

export function ExpertsSection({ stylists }: { stylists: Stylist[] }) {
  return (
    <section id="experts" className="section-shell bg-[#0a0a0a]">
      <div className="aurora-gold absolute inset-0 opacity-50" />
      <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
        <SectionHeader
          eyebrow="Meet Our Experts"
          title="Artists Trusted for Precision and Taste"
          subtitle="A curated team of stylists, colorists, makeup artists, and skin specialists."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stylists.slice(0, 4).map((stylist) => (
            <motion.article
              key={stylist.id}
              className="gsap-reveal group overflow-hidden rounded-[8px] border border-white/10 bg-[#111111]"
              whileHover={{ y: -8 }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                {stylist.image_url ? (
                  <Image
                    src={stylist.image_url}
                    alt={stylist.name}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.06]"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-gold">
                  {stylist.experience}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {stylist.name}
                </h3>
                <p className="mt-1 text-sm text-light-gold">{stylist.role}</p>
                <p className="mt-4 min-h-[72px] text-sm leading-7 text-muted">
                  {stylist.specialization}
                </p>
                <div className="mt-5 flex gap-2">
                  {[Camera, AtSign, Globe].map((Icon, index) => (
                    <a
                      key={index}
                      href="#contact"
                      className="grid h-9 w-9 place-items-center rounded-[6px] border border-white/10 text-white/70 transition hover:border-gold/40 hover:text-light-gold"
                      aria-label={`${stylist.name} social link ${index + 1}`}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
