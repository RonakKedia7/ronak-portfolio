"use server";

import { site } from "@/content/site";
import { checkContact, emptyContact, readContact, type ContactState } from "@/lib/contact";

/** Sends a message from the contact form through Resend. */
export async function sendMessage(_previous: ContactState, form: FormData): Promise<ContactState> {
  const values = readContact(form);

  // People never see this field; programs that fill in every field do.
  if (form.get("website")) return { ...emptyContact, status: "sent" };

  const errors = checkContact(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  const failed: ContactState = { status: "failed", values, errors: {} };
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return failed;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
        to: site.email,
        reply_to: values.email,
        subject: `Portfolio message from ${values.name.replace(/\s+/g, " ")}`,
        text: `${values.message}\n\n${values.name}\n${values.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact form: Resend answered", response.status);
      return failed;
    }
    return { ...emptyContact, status: "sent" };
  } catch (error) {
    console.error("Contact form: could not reach Resend", error);
    return failed;
  }
}
