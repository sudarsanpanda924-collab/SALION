import { getSupabaseAdminClient } from "@/lib/supabaseServer";
import { getSupabaseClient } from "@/lib/supabaseClient";
import {
  sampleServices,
  sampleStylists,
  sampleTestimonials,
} from "@/lib/sampleData";
import type {
  Appointment,
  Inquiry,
  Service,
  Stylist,
  Testimonial,
} from "@/lib/types";

export async function getServices(): Promise<Service[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return sampleServices;
  }

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error || !data?.length) {
    return sampleServices;
  }

  return data as Service[];
}

export async function getStylists(): Promise<Stylist[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return sampleStylists;
  }

  const { data, error } = await supabase
    .from("stylists")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error || !data?.length) {
    return sampleStylists;
  }

  return data as Stylist[];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return sampleTestimonials;
  }

  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data?.length) {
    return sampleTestimonials;
  }

  return data.map((review) => ({
    ...(review as Testimonial),
    service_used: "Signature Service",
  }));
}

export async function getAdminRecords() {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return {
      configured: false,
      appointments: [] as Appointment[],
      inquiries: [] as Inquiry[],
      services: sampleServices,
      stylists: sampleStylists,
      testimonials: sampleTestimonials,
    };
  }

  const [appointments, inquiries, services, stylists, testimonials] =
    await Promise.all([
      supabase
        .from("appointments")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("services")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("stylists")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("testimonials")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

  return {
    configured: true,
    appointments: (appointments.data ?? []) as Appointment[],
    inquiries: (inquiries.data ?? []) as Inquiry[],
    services: ((services.data?.length ? services.data : sampleServices) ??
      sampleServices) as Service[],
    stylists: ((stylists.data?.length ? stylists.data : sampleStylists) ??
      sampleStylists) as Stylist[],
    testimonials: ((testimonials.data?.length
      ? testimonials.data
      : sampleTestimonials) ?? sampleTestimonials) as Testimonial[],
    errors: [
      appointments.error,
      inquiries.error,
      services.error,
      stylists.error,
      testimonials.error,
    ].filter(Boolean),
  };
}
