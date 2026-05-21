"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearAdminSession, createAdminSession, isAdminAuthenticated } from "@/lib/adminAuth";
import { getSupabaseAdminClient } from "@/lib/supabaseServer";
import type { ActionState } from "@/lib/types";

function value(formData: FormData, key: string) {
  const entry = formData.get(key);
  return typeof entry === "string" ? entry.trim() : "";
}

async function requireAdminClient() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    redirect("/admin");
  }

  return supabase;
}

export async function loginAdmin(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const ok = await createAdminSession(value(formData, "password"));

  if (!ok) {
    return {
      ok: false,
      message: process.env.ADMIN_PASSWORD
        ? "Incorrect password."
        : "Set ADMIN_PASSWORD in your environment to enable admin access.",
    };
  }

  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function upsertService(formData: FormData) {
  const supabase = await requireAdminClient();
  const id = value(formData, "id");
  const payload = {
    name: value(formData, "name"),
    description: value(formData, "description"),
    price: Number(value(formData, "price") || 0),
    image_url: value(formData, "image_url") || null,
    is_active: formData.get("is_active") === "on",
  };

  if (id) {
    await supabase.from("services").update(payload).eq("id", id);
  } else {
    await supabase.from("services").insert(payload);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteService(formData: FormData) {
  const supabase = await requireAdminClient();
  await supabase.from("services").delete().eq("id", value(formData, "id"));
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function upsertStylist(formData: FormData) {
  const supabase = await requireAdminClient();
  const id = value(formData, "id");
  const payload = {
    name: value(formData, "name"),
    role: value(formData, "role"),
    experience: value(formData, "experience"),
    specialization: value(formData, "specialization"),
    image_url: value(formData, "image_url") || null,
    is_active: formData.get("is_active") === "on",
  };

  if (id) {
    await supabase.from("stylists").update(payload).eq("id", id);
  } else {
    await supabase.from("stylists").insert(payload);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteStylist(formData: FormData) {
  const supabase = await requireAdminClient();
  await supabase.from("stylists").delete().eq("id", value(formData, "id"));
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function upsertTestimonial(formData: FormData) {
  const supabase = await requireAdminClient();
  const id = value(formData, "id");
  const payload = {
    client_name: value(formData, "client_name"),
    rating: Number(value(formData, "rating") || 5),
    message: value(formData, "message"),
    image_url: value(formData, "image_url") || null,
  };

  if (id) {
    await supabase.from("testimonials").update(payload).eq("id", id);
  } else {
    await supabase.from("testimonials").insert(payload);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteTestimonial(formData: FormData) {
  const supabase = await requireAdminClient();
  await supabase.from("testimonials").delete().eq("id", value(formData, "id"));
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updateAppointmentStatus(formData: FormData) {
  const supabase = await requireAdminClient();
  await supabase
    .from("appointments")
    .update({ status: value(formData, "status") })
    .eq("id", value(formData, "id"));
  revalidatePath("/admin");
}
