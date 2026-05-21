"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Crown,
  Hand,
  Leaf,
  Palette,
  Scissors,
  Sparkles,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { Service } from "@/lib/types";

const serviceIcons = [Scissors, Palette, Crown, Sparkles, Hand, Leaf];

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="services" className="section-shell bg-[#0a0a0a]">
      <div className="aurora-gold absolute inset-0 opacity-75" />
      <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
        <SectionHeader
          eyebrow="Signature Menu"
          title="Luxury Services Designed for Your Glow"
          subtitle="Every service is staged like a private beauty ritual, from consultation to final finish."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];

            return (
              <motion.article
                key={service.id}
                className="group gsap-reveal relative min-h-[360px] overflow-hidden rounded-[8px] border border-gold/20 bg-[#111111] p-5 shadow-2xl"
                whileHover={{
                  rotateX: -3,
                  rotateY: 4,
                  y: -8,
                  transition: { duration: 0.25 },
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0 opacity-55 transition duration-500 group-hover:opacity-85">
                  {service.image_url ? (
                    <Image
                      src={service.image_url}
                      alt={service.name}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,#080808_22%,rgba(8,8,8,0.4),rgba(8,8,8,0.12))]" />
                </div>
                <div className="absolute inset-0 rounded-[8px] opacity-0 shadow-[inset_0_0_80px_rgba(212,175,55,0.22)] transition group-hover:opacity-100" />
                <div className="relative z-10 flex h-full min-h-[320px] flex-col justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-[6px] border border-gold/40 bg-black/55 text-light-gold backdrop-blur-xl">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      {service.name}
                    </h3>
                    <p className="mt-3 min-h-[84px] text-sm leading-7 text-white/72">
                      {service.description}
                    </p>
                    <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-5">
                      <span className="text-xs uppercase tracking-[0.24em] text-muted">
                        Starting at
                      </span>
                      <span className="text-3xl font-semibold text-light-gold">
                        ${Number(service.price).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
