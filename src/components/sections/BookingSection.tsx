"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { CalendarDays, MessageCircle, Send } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { submitAppointment } from "@/lib/actions";
import type { Service, Stylist } from "@/lib/types";

const initialState = { ok: false, message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-gold px-5 text-sm font-semibold text-black transition hover:bg-light-gold disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Booking..." : "Book Appointment"}
      <Send size={17} />
    </button>
  );
}

export function BookingSection({
  services,
  stylists,
}: {
  services: Service[];
  stylists: Stylist[];
}) {
  const [state, formAction] = useActionState(submitAppointment, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      formRef.current?.reset();
    }
  }, [state.ok]);

  return (
    <section id="booking" className="section-shell bg-[#0a0a0a]">
      <div className="aurora-gold absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid w-[min(1180px,calc(100%-32px))] gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Online Booking"
            title="Book Appointment"
            subtitle="Request your preferred service, stylist, date, and time. Aura concierge will confirm availability."
          />
          <div className="glass-panel rounded-[8px] p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-[6px] bg-gold/15 text-light-gold">
                <CalendarDays size={22} />
              </span>
              <div>
                <p className="font-semibold text-white">Concierge Promise</p>
                <p className="text-sm text-muted">
                  Same-day confirmation for requests before 5 PM.
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/12125550198?text=Hello%20Aura%20Salon%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[6px] border border-gold/35 text-sm font-semibold text-light-gold transition hover:bg-gold hover:text-black"
            >
              <MessageCircle size={18} />
              WhatsApp Booking
            </a>
          </div>
        </div>

        <form
          ref={formRef}
          action={formAction}
          className="glass-panel gsap-reveal rounded-[8px] p-5 md:p-7"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-white/78">
              Full Name
              <input
                name="full_name"
                required
                placeholder="Isabella Moore"
                className="h-12 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none transition placeholder:text-white/30 focus:border-gold/50"
              />
            </label>
            <label className="space-y-2 text-sm text-white/78">
              Phone Number
              <input
                name="phone"
                required
                placeholder="+1 212 555 0198"
                className="h-12 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none transition placeholder:text-white/30 focus:border-gold/50"
              />
            </label>
            <label className="space-y-2 text-sm text-white/78 md:col-span-2">
              Email
              <input
                name="email"
                type="email"
                required
                placeholder="client@example.com"
                className="h-12 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none transition placeholder:text-white/30 focus:border-gold/50"
              />
            </label>
            <label className="space-y-2 text-sm text-white/78">
              Select Service
              <select
                name="service"
                required
                className="h-12 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none transition focus:border-gold/50"
                defaultValue=""
              >
                <option value="" disabled>
                  Choose service
                </option>
                {services.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-white/78">
              Select Stylist
              <select
                name="stylist"
                required
                className="h-12 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none transition focus:border-gold/50"
                defaultValue=""
              >
                <option value="" disabled>
                  Choose stylist
                </option>
                {stylists.map((stylist) => (
                  <option key={stylist.id} value={stylist.name}>
                    {stylist.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-white/78">
              Appointment Date
              <input
                name="appointment_date"
                type="date"
                required
                className="h-12 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none transition focus:border-gold/50"
              />
            </label>
            <label className="space-y-2 text-sm text-white/78">
              Appointment Time
              <input
                name="appointment_time"
                type="time"
                required
                className="h-12 w-full rounded-[6px] border border-white/10 bg-black/45 px-4 text-white outline-none transition focus:border-gold/50"
              />
            </label>
            <label className="space-y-2 text-sm text-white/78 md:col-span-2">
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Tell us about the occasion, hair length, makeup style, or any preferences."
                className="w-full resize-none rounded-[6px] border border-white/10 bg-black/45 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-gold/50"
              />
            </label>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SubmitButton />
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
    </section>
  );
}
