"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { createEmailDraft } from "@/lib/email-draft";

type Status = "idle" | "sending" | "sent" | "failed" | "busy";

const PROBLEMS: Partial<Record<Status, string>> = {
  failed: "Your message didn’t send. It’s still here, so try again or open it in your email app.",
  busy: "That’s a few messages in a row. Try again in ten minutes, or open it in your email app.",
};

export default function ContactForm({ canSend }: { canSend: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [draft, setDraft] = useState("");
  const sentHeading = useRef<HTMLHeadingElement>(null);

  // The form disappears once sent, so move keyboard and screen reader users to the result.
  useEffect(() => {
    if (status === "sent") sentHeading.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const emailDraft = createEmailDraft({ name: fields.name, email: fields.email, message: fields.message });
    if (!canSend) {
      window.location.href = emailDraft;
      return;
    }
    setStatus("sending");
    setDraft(emailDraft);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(20_000),
      });
      setStatus(response.ok ? "sent" : response.status === 429 ? "busy" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="sent">
        <h3 ref={sentHeading} tabIndex={-1} className="display-heading text-[clamp(3rem,8vw,6rem)]">Sent.</h3>
        <p className="mt-4 max-w-md text-lg leading-8 text-white/85">Thank you. Your message is on its way to me, and I’ll reply to your email.</p>
        <button type="button" onClick={() => setStatus("idle")} className="text-link mt-6">Write another</button>
      </div>
    );
  }

  const problem = PROBLEMS[status];
  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-8 sm:grid-cols-2">
      <div className="field">
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required autoFocus={draft !== ""} />
      </div>
      <div className="field">
        <label htmlFor="contact-email">Your email</label>
        <input id="contact-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} required />
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="contact-message">What&apos;s on your mind?</label>
        <textarea id="contact-message" name="message" rows={5} maxLength={5000} required />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-extra">Leave this empty</label>
        <input id="contact-extra" name="leave_empty" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col items-start gap-5 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" aria-disabled={status === "sending"} className="button-primary min-w-40 shrink-0">
          {!canSend ? "Open in my email app" : status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="max-w-sm text-base leading-6 text-white/75">
          {canSend
            ? "I only use your details to reply. Your message reaches me through an email service called Resend."
            : "This writes the email for you. You press send in your own email app."}
        </p>
      </div>
      <div role="alert" className="sm:col-span-2">
        {problem && (
          <div className="border-l-4 border-voltage pl-5">
            <p className="text-lg leading-7">{problem}</p>
            <a href={draft} className="text-link mt-2">Open in my email app</a>
          </div>
        )}
      </div>
    </form>
  );
}
