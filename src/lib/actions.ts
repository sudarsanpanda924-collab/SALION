"use server";

import { z } from "zod";
import { getSupabaseClient } from "@/lib/supabaseClient";
import type { ActionState } from "@/lib/types";

const appointmentSchema = z.object({
  full_name: z.string().min(2, "Please enter your full name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address."),
  service: z.string().min(1, "Please choose a service."),
  stylist: z.string().min(1, "Please choose a stylist."),
  appointment_date: z.string().min(1, "Please choose a date."),
  appointment_time: z.string().min(1, "Please choose a time."),
  message: z.string().optional(),
});

const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional(),
  message: z.string().min(8, "Please enter a short message."),
});

function formValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitAppointment(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = appointmentSchema.safeParse({
    full_name: formValue(formData, "full_name"),
    phone: formValue(formData, "phone"),
    email: formValue(formData, "email"),
    service: formValue(formData, "service"),
    stylist: formValue(formData, "stylist"),
    appointment_date: formValue(formData, "appointment_date"),
    appointment_time: formValue(formData, "appointment_time"),
    message: formValue(formData, "message"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Please check your details.",
    };
  }

  const supabase = getSupabaseClient();

  if (!supabase) {
    return {
      ok: true,
      message:
        "Demo booking received. Add Supabase env vars to store live appointments.",
    };
  }

  const { error } = await supabase.from("appointments").insert({
    ...parsed.data,
    status: "new",
  });

  if (error) {
    return {
      ok: false,
      message: "We could not save the appointment. Please try again.",
    };
  }

  return {
    ok: true,
    message: "Your appointment request has been sent. We will confirm shortly.",
  };
}

export async function submitInquiry(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = inquirySchema.safeParse({
    name: formValue(formData, "name"),
    email: formValue(formData, "email"),
    phone: formValue(formData, "phone"),
    message: formValue(formData, "message"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Please check your message.",
    };
  }

  const supabase = getSupabaseClient();

  if (!supabase) {
    return {
      ok: true,
      message: "Demo inquiry received. Add Supabase env vars to store messages.",
    };
  }

  const { error } = await supabase.from("inquiries").insert(parsed.data);

  if (error) {
    return {
      ok: false,
      message: "We could not send your message. Please try again.",
    };
  }

  return {
    ok: true,
    message: "Message sent. The Aura concierge team will reply soon.",
  };
}
