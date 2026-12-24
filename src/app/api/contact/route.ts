import { SITE } from "@/data/site";
import { isRateLimited, readContactMessage, sendContactMessage } from "@/lib/contact-message";

const reply = (status: number) => Response.json({ sent: status === 200 }, { status });

export async function POST(request: Request) {
  // Other websites cannot send JSON here without permission, so their forms are refused.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415);

  const input = await request.json().catch(() => null);
  const message = readContactMessage(input);
  if (!message) return reply(400);

  // Only bots fill the hidden field. Let them think it worked.
  if (input.leave_empty) return reply(200);

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(visitor)) return reply(429);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey && process.env.NODE_ENV === "development") {
    console.info("Contact form: pretend send. Add RESEND_API_KEY to send real email.");
    return reply(200);
  }

  try {
    if (!apiKey) throw new Error("RESEND_API_KEY is missing");
    await sendContactMessage(message, SITE.email, apiKey);
    return reply(200);
  } catch (error) {
    // The reason only: never the visitor's details.
    console.error("Contact form failed:", error instanceof Error ? error.message : "unknown error");
    return reply(502);
  }
}
