"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Star } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { Testimonial } from "@/lib/types";

function formatDate(date?: string) {
  if (!date) return "Recently";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function ReviewsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [index, setIndex] = useState(0);
  const reviews = useMemo(
    () => (testimonials.length ? testimonials : []),
    [testimonials],
  );

  useEffect(() => {
    if (reviews.length < 2) return;
    const interval = window.setInterval(
      () => setIndex((value) => (value + 1) % reviews.length),
      4200,
    );
    return () => window.clearInterval(interval);
  }, [reviews.length]);

  const visibleReviews = useMemo(() => {
    if (!reviews.length) return [];
    return [0, 1, 2].map((offset) => reviews[(index + offset) % reviews.length]);
  }, [index, reviews]);

  return (
    <section id="reviews" className="section-shell overflow-hidden bg-[#111111]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.18),transparent_28%)]" />
      <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
        <SectionHeader
          eyebrow="Google Reviews"
          title="Loved by 1,200+ Happy Clients"
          subtitle="Real transformations. Real confidence. Real results."
        />

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {[
            ["4.9 ★", "Average Rating"],
            ["1,200+", "Reviews"],
            ["98%", "Client Satisfaction"],
          ].map(([stat, label]) => (
            <div
              key={label}
              className="gsap-reveal glass-panel rounded-[8px] p-5 text-center"
            >
              <p className="text-4xl font-semibold text-light-gold">{stat}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-muted">
                {label}
              </p>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="grid gap-5 lg:grid-cols-3"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.45 }}
          >
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="glass-panel group relative overflow-hidden rounded-[8px] p-6 transition hover:border-gold/35"
              >
                <div className="absolute right-6 top-6 h-16 w-16 rounded-full bg-gold/10 blur-2xl transition group-hover:bg-gold/25" />
                <div className="relative flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full border border-gold/30">
                    {review.image_url ? (
                      <Image
                        src={review.image_url}
                        alt={review.client_name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      {review.client_name}
                    </h3>
                    <p className="text-sm text-muted">
                      {review.service_used ?? "Signature Service"}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} size={16} fill="currentColor" />
                  ))}
                  <span className="ml-2 text-sm text-white/70">
                    {Number(review.rating).toFixed(1)}
                  </span>
                </div>
                <p className="mt-5 min-h-[140px] text-sm leading-7 text-white/76">
                  “{review.message}”
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-muted">
                  <span>{formatDate(review.created_at)}</span>
                  <span className="inline-flex items-center gap-1 text-light-gold">
                    <BadgeCheck size={15} />
                    Verified
                  </span>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
