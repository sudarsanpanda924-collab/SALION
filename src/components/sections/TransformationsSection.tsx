"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { transformationImages } from "@/lib/sampleData";

export function TransformationsSection() {
  return (
    <section id="transformations" className="section-shell overflow-hidden bg-[#111111]">
      <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
        <SectionHeader
          eyebrow="Before & After"
          title="Transformations with a Cinematic Finish"
          subtitle="Six portfolio-ready makeover moments designed to sell the feeling before the appointment is booked."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {transformationImages.map((item, index) => (
            <motion.article
              key={item.id}
              className="gsap-reveal group overflow-hidden rounded-[8px] border border-white/10 bg-black"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="grid grid-cols-2">
                {[
                  ["Before", item.before],
                  ["After", item.after],
                ].map(([label, src]) => (
                  <div key={label} className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={src}
                      alt={`${label} transformation`}
                      fill
                      sizes="(min-width: 1280px) 16vw, (min-width: 768px) 25vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.08]"
                    />
                    <span className="absolute left-3 top-3 rounded-[6px] border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-light-gold backdrop-blur-xl">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
