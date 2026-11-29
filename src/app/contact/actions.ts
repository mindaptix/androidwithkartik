"use server";

import { siteConfig } from "@/lib/site";

export type ContactState = {
  status: "idle" | "sent" | "error" | "not-configured";
  message?: string;
  fields?: { name: string; email: string; topic: string; message: string };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sends the contact form through Resend (https://resend.com) using its REST API.
 * Turn it on by setting RESEND_API_KEY (and optionally CONTACT_FROM_EMAIL /
 * CONTACT_TO_EMAIL) in the environment. Until then the form says so and shows the email.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const fields = {
    name: String(formData.get("name") ?? "").trim().slice(0, 120),
    email: String(formData.get("email") ?? "").trim().slice(0, 200),
    topic: String(formData.get("topic") ?? "").trim().slice(0, 60),
    message: String(formData.get("message") ?? "").trim().slice(0, 5000),
  };

  // Honeypot: real people never fill this hidden field.
  if (String(formData.get("company") ?? "")) return { status: "sent" };

  if (!fields.name || !EMAIL_RE.test(fields.email) || fields.message.length < 10) {
    return {
      status: "error",
      message: "Please add your name, a valid email and a message of at least 10 characters.",
      fields,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { status: "not-configured", fields };
  }

  const to = process.env.CONTACT_TO_EMAIL || siteConfig.email;
  const from = process.env.CONTACT_FROM_EMAIL || "AndroidWithKartik <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: fields.email,
        subject: `[AndroidWithKartik] ${fields.topic || "New message"} — ${fields.name}`,
        text: `Name: ${fields.name}\nEmail: ${fields.email}\nTopic: ${fields.topic || "-"}\n\n${fields.message}`,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return { status: "sent" };
  } catch {
    return { status: "error", message: "Couldn’t send right now — please email me directly.", fields };
  }
}
