"use client";

import { ArrowDown, CalendarDays, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { LuxuryScene } from "@/components/LuxuryScene";
import { salonImages } from "@/lib/sampleData";

const heroVideo =
  process.env.NEXT_PUBLIC_HERO_VIDEO_URL ??
  "https://assets.mixkit.co/videos/40540/40540-720.mp4";

const particles = [
  ["12%", "26%", "6s"],
  ["22%", "66%", "8s"],
  ["35%", "18%", "7s"],
  ["48%", "76%", "9s"],
  ["62%", "30%", "5s"],
  ["75%", "62%", "8s"],
  ["86%", "22%", "6s"],
  ["91%", "72%", "10s"],
];

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    videoRef.current?.play().catch(() => undefined);
  }, []);

  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", href);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0a0a0a]"
      aria-label="Aura Salon hero"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        autoPlay
        muted
        loop
        playsInline
        poster={salonImages.heroPoster}
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92),rgba(10,10,10,0.58),rgba(0,0,0,0.88))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_30%,rgba(212,175,55,0.22),transparent_35%),linear-gradient(to_bottom,rgba(0,0,0,0.25),#0a0a0a_96%)]" />
      <div className="luxury-grid absolute inset-0 opacity-55" />
      <LuxuryScene />

      {particles.map(([left, top, duration], index) => (
        <span
          key={`${left}-${top}`}
          className="absolute z-20 h-1.5 w-1.5 rounded-full bg-light-gold/70 shadow-[0_0_24px_rgba(244,228,166,0.8)]"
          style={{
            left,
            top,
            animation: `float-particle ${duration} ease-in-out infinite`,
            animationDelay: `${index * 0.4}s`,
          }}
        />
      ))}

      <div className="relative z-30 mx-auto flex min-h-screen w-[min(1180px,calc(100%-32px))] items-center pt-24">
        <div className="max-w-3xl">
          <motion.div
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-black/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-light-gold backdrop-blur-xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <Sparkles size={15} />
            Aura Salon
          </motion.div>
          <motion.h1
            className="max-w-4xl text-balance text-6xl font-semibold leading-[0.96] text-white md:text-8xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: "easeOut" }}
          >
            Luxury Beauty Experience
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-xl leading-9 text-white/78 md:text-2xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease: "easeOut" }}
          >
            Where Beauty Meets Perfection
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.35, ease: "easeOut" }}
          >
            <a
              href="#booking"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#booking");
              }}
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[6px] bg-gold px-6 text-sm font-semibold text-black shadow-[0_0_42px_rgba(212,175,55,0.28)] transition hover:bg-light-gold"
            >
              <CalendarDays size={18} />
              Book Appointment
            </a>
            <a
              href="#services"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#services");
              }}
              className="inline-flex h-[52px] items-center justify-center rounded-[6px] border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-gold/50 hover:text-light-gold"
            >
              Explore Services
            </a>
          </motion.div>
        </div>
      </div>

      <a
        href="#services"
        onClick={(event) => {
          event.preventDefault();
          scrollTo("#services");
        }}
        className="absolute bottom-8 left-1/2 z-30 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border border-white/16 bg-black/45 text-light-gold backdrop-blur-xl transition hover:border-gold/50"
        aria-label="Scroll to services"
      >
        <ArrowDown size={20} />
      </a>

      <style jsx>{`
        @keyframes float-particle {
          0%,
          100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.45;
          }
          50% {
            transform: translate3d(20px, -28px, 0) scale(1.45);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
