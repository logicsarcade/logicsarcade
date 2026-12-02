"use server";

import { createServerClient } from "@/lib/supabase-server";

export type ContactFormState =
  | { status: "idle" }
  | { status: "success"; id: string }
  | { status: "error"; message: string };

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  phone?: string;
  company?: string;
  message: string;
}

export async function submitContactMessage(
  input: ContactInput
): Promise<ContactFormState> {
  const name = input.name?.trim();
  const email = input.email?.trim();
  const subject = input.subject?.trim();
  const message = input.message?.trim();
  const phone = input.phone?.trim() || null;
  const company = input.company?.trim() || null;

  if (!name) return { status: "error", message: "Name is required." };
  if (!email || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (!subject) return { status: "error", message: "Subject is required." };
  if (!message) return { status: "error", message: "Message is required." };

  const supabase = createServerClient() as any;
  const todayStr = new Date().toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      full_name: name,
      email,
      phone,
      company,
      service: "contact",
      budget: "N/A",
      timeline: "N/A",
      project_desc: `[Subject: ${subject}]\n\n${message}`,
      preferred_date: todayStr,
      preferred_time: "Contact Message",
      timezone: "America/New_York",
      status: "pending",
      admin_notes: null,
    })
    .select("id")
    .single();

  if (error) {
    console.error("[submitContactMessage]", error);
    return {
      status: "error",
      message: "Something went wrong while sending your message. Please try again.",
    };
  }

  return { status: "success", id: data.id };
}
