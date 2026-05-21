"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import {
  Camera,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { submitInquiry } from "@/lib/actions";

const initialState = { ok: false, message: "" };

function ContactSubmit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-gold px-5 text-sm font-semibold text-black transition hover:bg-light-gold disabled:opacity-60"
    >
      {pending ? "Sending..." : "Send Message"}
      <Send size={17} />
    </button>
  );
}

export function ContactSection() {
  const [state, formAction] = useActionState(submitInquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      formRef.current?.reset();
    }
  }, [state.ok]);

  return (
    <section id="contact" className="section-shell bg-[#111111]">
      <div className="relative mx-auto w-[min(1180px,calc(100%-32px))]">
        <SectionHeader
          eyebrow="Visit Aura"
          title="Contact the Salon"
          subtitle="A private beauty destination with concierge booking, premium hours, and easy WhatsApp access."
        />

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-[8px] p-6">
            <div className="space-y-5">
              {[
                [MapPin, "18 Gold Avenue, New York, NY 10001"],
                [Phone, "+1 212 555 0198"],
                [Mail, "hello@aurasalon.com"],
                [Clock, "Mon-Fri 9 AM-8 PM | Sat-Sun 10 AM-6 PM"],
              ].map(([Icon, text]) => (
                <div key={String(text)} className="flex gap-3 text-white/78">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[6px] bg-gold/15 text-light-gold">
                    <Icon size={18} />
                  </span>
                  <span className="pt-2 text-sm leading-6">{String(text)}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 flex gap-3">
              {[Camera, MessageCircle, Phone].map((Icon, index) => (
                <a
                  key={index}
                  href={index === 1 ? "https://wa.me/12125550198" : "#home"}
                  className="grid h-11 w-11 place-items-center rounded-[6px] border border-white/10 text-white/70 transition hover:border-gold/35 hover:text-light-gold"
                  aria-label={`Aura Salon social ${index + 1}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <a
              href="https://wa.me/12125550198"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[6px] border border-gold/35 text-sm font-semibold text-light-gold transition hover:bg-gold hover:text-black"
            >
              <MessageCircle size={18} />
              WhatsApp CTA
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="glass-panel relative min-h-[320px] overflow-hidden rounded-[8px] p-5">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(212,175,55,0.22),transparent_42%),linear-gradient(45deg,#0a0a0a,#171717)]" />
              <div className="luxury-grid absolute inset-0 opacity-60" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <span className="w-fit rounded-[6px] border border-gold/30 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.18em] text-light-gold">
                  Google Maps
                </span>
                <div>
                  <p className="text-3xl font-semibold text-white">
                    Aura Salon
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Embedded map placeholder ready for your salon location.
                  </p>
                </div>
              </div>
            </div>

            <form
              ref={formRef}
              action={formAction}
              className="glass-panel rounded-[8px] p-5"
            >
              <div className="space-y-3">
                <input
                  name="name"
                  required
                  placeholder="Name"
                  className="h-11 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none placeholder:text-white/30 focus:border-gold/50"
                />
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Email"
                  className="h-11 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none placeholder:text-white/30 focus:border-gold/50"
                />
                <input
                  name="phone"
                  placeholder="Phone"
                  className="h-11 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none placeholder:text-white/30 focus:border-gold/50"
                />
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Message"
                  className="w-full resize-none rounded-[6px] border border-white/10 bg-black/45 px-4 py-3 text-white outline-none placeholder:text-white/30 focus:border-gold/50"
                />
              </div>
              <div className="mt-4 space-y-3">
                <ContactSubmit />
                {state.message ? (
                  <p
                    className={`text-sm ${
                      state.ok ? "text-light-gold" : "text-red-300"
                    }`}
                    role="status"
                  >
                    {state.message}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
