"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Transformations", "#transformations"],
  ["Experts", "#experts"],
  ["Reviews", "#reviews"],
  ["Membership", "#membership"],
  ["Booking", "#booking"],
  ["Contact", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", href);
    }
    setOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <nav className="mx-auto flex w-[min(1180px,calc(100%-32px))] items-center justify-between rounded-[8px] border border-white/10 bg-black/45 px-4 py-3 shadow-2xl shadow-black/30 backdrop-blur-2xl md:px-6">
        <a
          href="#home"
          className="flex items-center gap-3"
          aria-label="Aura Salon home"
          onClick={(event) => {
            event.preventDefault();
            scrollTo("#home");
          }}
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 bg-gold/10 text-sm font-semibold text-light-gold">
            A
          </span>
          <span className="text-lg font-semibold tracking-[0.18em] text-white">
            Aura Salon
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(href);
              }}
              className="rounded-[6px] px-3 py-2 text-sm text-white/72 transition hover:bg-white/10 hover:text-light-gold"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#booking"
          onClick={(event) => {
            event.preventDefault();
            scrollTo("#booking");
          }}
          className="hidden rounded-[6px] border border-gold/40 bg-gold px-4 py-2 text-sm font-semibold text-black shadow-[0_0_32px_rgba(212,175,55,0.24)] transition hover:bg-light-gold md:inline-flex"
        >
          Book Now
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-[6px] border border-white/10 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-3 w-[min(1180px,calc(100%-32px))] rounded-[8px] border border-white/10 bg-black/88 p-3 shadow-2xl backdrop-blur-2xl lg:hidden"
        >
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(href);
              }}
              className="block rounded-[6px] px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-light-gold"
            >
              {label}
            </a>
          ))}
        </motion.div>
      ) : null}
    </header>
  );
}
