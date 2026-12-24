import { createHash } from "node:crypto";

export const LIMITS = { name: 100, email: 254, message: 5000 };

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** Returns a clean message, or null when anything is missing, too long or malformed. */
export function readContactMessage(input: unknown): ContactMessage | null {
  if (typeof input !== "object" || input === null) return null;
  const fields = input as Record<string, unknown>;
  // One line only, so nothing typed here can reach the email's headers.
  const name = text(fields.name).replace(/\s+/g, " ");
  const email = text(fields.email);
  const message = text(fields.message);

  if (!name || name.length > LIMITS.name) return null;
  if (email.length > LIMITS.email || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email)) return null;
  if (!message || message.length > LIMITS.message) return null;
  return { name, email, message };
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

/** Slows repeat sends. Each server instance counts for itself, so Resend's daily cap is the backstop. */
export function isRateLimited(visitor: string, now = Date.now()) {
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(visitor) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(visitor, [...times, now]);
  return false;
}

/** Sends through Resend. Throws when the email was not accepted. */
export async function sendContactMessage({ name, email, message }: ContactMessage, to: string, apiKey: string) {
  const body = JSON.stringify({
    // Until a domain is verified, Resend delivers from this address only to the account owner.
    from: "Thunderboy website <onboarding@resend.dev>",
    to: [to],
    reply_to: [email],
    subject: `Website message from ${name}`,
    text: `${message}\n\n${name}\n${email}`,
  });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      // The same message sent twice, such as after a dropped connection, arrives once.
      "Idempotency-Key": createHash("sha256").update(body).digest("hex"),
    },
    body,
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}`);
}
