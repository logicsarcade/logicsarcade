"use server";
import { createServerClient } from "@/lib/supabase-server";
import { getSession } from "@/app/admin/actions";
import type { BookingInsert, Booking } from "@/types/database";

export type BookingFormState =
  | { status: "idle" }
  | { status: "success"; bookingId: string }
  | { status: "error"; message: string };

export interface QuoteAttachment {
  name: string;
  url: string;
  size?: number;
}

export type QuoteInput = BookingInsert & {
  attachment?: QuoteAttachment | null;
};

export async function createBooking(
  formData: QuoteInput,
): Promise<BookingFormState> {
  const supabase = createServerClient() as any;

  if (!formData.full_name?.trim())
    return { status: "error", message: "Full name is required." };
  if (!formData.email?.trim())
    return { status: "error", message: "Email is required." };
  if (!formData.project_desc?.trim())
    return { status: "error", message: "Project description is required." };

  const hasScheduledSlot = Boolean(formData.preferred_date && formData.preferred_time);

  if (hasScheduledSlot) {
    // Check blocked dates
    const { data: blocked } = await supabase
      .from("blocked_dates")
      .select("blocked_date")
      .eq("blocked_date", formData.preferred_date)
      .maybeSingle();

    if (blocked)
      return {
        status: "error",
        message: "That date is unavailable for calls. Please choose another or skip the call.",
      };

    // Check duplicate slot
    const { data: existing } = await supabase
      .from("bookings")
      .select("id")
      .eq("preferred_date", formData.preferred_date)
      .eq("preferred_time", formData.preferred_time)
      .neq("status", "cancelled")
      .maybeSingle();

    if (existing)
      return {
        status: "error",
        message: "That time slot is already reserved. Please choose another or skip the call.",
      };
  }

  // Format project description with attachment if uploaded
  let enrichedDesc = formData.project_desc.trim();
  if (formData.attachment?.url && !enrichedDesc.includes(formData.attachment.url)) {
    enrichedDesc += `\n\n[Attachment: ${formData.attachment.name} | ${formData.attachment.url}]`;
  }

  const todayStr = new Date().toISOString().split("T")[0];

  const payload = {
    full_name: formData.full_name.trim(),
    email: formData.email.trim(),
    phone: formData.phone?.trim() ?? null,
    company: formData.company?.trim() ?? null,
    service: formData.service || "other",
    budget: formData.budget || "Not specified",
    timeline: formData.timeline || "asap",
    project_desc: enrichedDesc,
    preferred_date: formData.preferred_date || todayStr,
    preferred_time: formData.preferred_time || "Flexible (Email Quote)",
    timezone: formData.timezone || "America/New_York",
    status: "pending" as const,
    admin_notes: null,
  };
  const { data, error } = await supabase
    .from("bookings")
    .insert(payload)
    .select("id")
    .single();

  if (error) {
    console.error("[createBooking]", error);
    return {
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }

  return { status: "success", bookingId: data.id };
}

export async function getBlockedDates(): Promise<string[]> {
  const supabase = createServerClient() as any;
  const { data } = await supabase.from("blocked_dates").select("blocked_date");
  return (data ?? []).map((d: { blocked_date: string }) => d.blocked_date);
}

export async function getBookedSlots(date: string): Promise<string[]> {
  const supabase = createServerClient() as any;
  const { data } = await supabase
    .from("bookings")
    .select("preferred_time")
    .eq("preferred_date", date)
    .neq("status", "cancelled");
  return (data ?? []).map((d: { preferred_time: string }) => d.preferred_time);
}

export async function getBookingById(id: string): Promise<Booking | null> {
  const supabase = createServerClient() as any;
  const { data } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .single();
  return data;
}

export async function getAllBookings(): Promise<Booking[]> {
  if (!(await getSession())) return [];
  const supabase = createServerClient() as any;
  const { data } = await supabase
    .from("bookings")
    .select("*")
    .order("preferred_date", { ascending: true })
    .order("preferred_time", { ascending: true });
  return data ?? [];
}

export async function updateBookingStatus(
  id: string,
  status: Booking["status"],
  admin_notes?: string,
): Promise<{ error?: string }> {
  if (!(await getSession())) return { error: "Unauthorized" };
  const supabase = createServerClient() as any;
  const update: Record<string, string> = { status };
  if (admin_notes !== undefined) update.admin_notes = admin_notes;

  const { error } = await supabase.from("bookings").update(update).eq("id", id);
  if (error) return { error: error.message };
  return {};
}

export async function addBlockedDate(
  date: string,
  reason: string,
): Promise<{ error?: string }> {
  if (!(await getSession())) return { error: "Unauthorized" };
  const supabase = createServerClient() as any;
  const { error } = await supabase
    .from("blocked_dates")
    .insert({ blocked_date: date, reason });
  if (error) return { error: error.message };
  return {};
}

export async function removeBlockedDate(
  id: string,
): Promise<{ error?: string }> {
  if (!(await getSession())) return { error: "Unauthorized" };
  const supabase = createServerClient() as any;
  const { error } = await supabase.from("blocked_dates").delete().eq("id", id);
  if (error) return { error: error.message };
  return {};
}

export async function getAllBlockedDates() {
  if (!(await getSession())) return [];
  const supabase = createServerClient() as any;
  const { data } = await supabase
    .from("blocked_dates")
    .select("*")
    .order("blocked_date", { ascending: true });
  return data ?? [];
}
