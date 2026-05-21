"use client";

import Image from "next/image";
import { Camera, Play } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { instagramImages } from "@/lib/sampleData";

export function InstagramSection() {
  return (
    <section className="section-shell bg-[#0a0a0a]">
      <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
        <SectionHeader
          eyebrow="Instagram"
          title="Follow Our Beauty Journey"
          subtitle="Latest salon work, reels previews, texture studies, and behind-the-chair moments."
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {instagramImages.map((src, index) => (
            <motion.a
              key={src}
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="gsap-reveal group relative aspect-square overflow-hidden rounded-[8px] border border-white/10 bg-[#111111]"
              whileHover={{ y: -6 }}
            >
              <Image
                src={src}
                alt={`Aura Salon Instagram work ${index + 1}`}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/35" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between opacity-0 transition group-hover:opacity-100">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-black/60 text-light-gold backdrop-blur">
                  <Camera size={16} />
                </span>
                {index % 3 === 0 ? (
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-black">
                    <Play size={15} fill="currentColor" />
                  </span>
                ) : null}
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-gold/35 px-5 text-sm font-semibold text-light-gold transition hover:bg-gold hover:text-black"
          >
            <Camera size={18} />
            Follow Us
          </a>
        </div>
      </div>
    </section>
  );
}
