import { Camera, Mail, MapPin, Phone } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Transformations", "#transformations"],
  ["Experts", "#experts"],
  ["Reviews", "#reviews"],
  ["Membership", "#membership"],
  ["Booking", "#booking"],
  ["Contact", "#contact"],
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060606] py-12">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-gold/10 text-sm font-semibold text-light-gold">
              A
            </span>
            <span className="text-xl font-semibold tracking-[0.18em] text-white">
              Aura Salon
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
            A cinematic luxury salon website built for premium beauty brands,
            high-end stylists, and client-ready booking experiences.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm text-white/70">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="transition hover:text-light-gold">
              {label}
            </a>
          ))}
        </nav>
        <div className="space-y-3 text-sm text-muted">
          <p className="flex items-center gap-3">
            <MapPin size={16} className="text-gold" />
            18 Gold Avenue, New York
          </p>
          <p className="flex items-center gap-3">
            <Phone size={16} className="text-gold" />
            +1 212 555 0198
          </p>
          <p className="flex items-center gap-3">
            <Mail size={16} className="text-gold" />
            hello@aurasalon.com
          </p>
          <div className="flex gap-3 pt-2">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-[6px] border border-white/10 text-white/70 transition hover:border-gold/35 hover:text-light-gold"
              aria-label="Aura Salon Instagram"
            >
              <Camera size={17} />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 w-[min(1180px,calc(100%-32px))] border-t border-white/10 pt-6 text-sm text-muted">
        © 2026 Aura Salon. All rights reserved.
      </div>
    </footer>
  );
}
