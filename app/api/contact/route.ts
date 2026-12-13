import { Resend } from "resend";

const windowMs = 10 * 60 * 1000;
const attempts = new Map<string, { count: number; expires: number }>();

// Best effort per warm instance. Only trust Vercel's own forwarded header.
function limited(req: Request) {
  const ip = process.env.VERCEL
    ? req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
    : undefined;
  const key = ip || "shared";
  const now = Date.now();
  const entry = attempts.get(key);
  if (entry && entry.expires > now) {
    return ++entry.count > (ip ? 5 : 30);
  }
  if (attempts.size >= 1000) {
    for (const [id, bucket] of attempts) {
      if (bucket.expires <= now) attempts.delete(id);
    }
    if (attempts.size >= 1000) return true;
  }
  attempts.set(key, { count: 1, expires: now + windowMs });
  return false;
}

function reject(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(req: Request) {
  if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reject(415, "Expected JSON.");
  }
  const body = await req.json().catch(() => null);
  const field = (value: unknown) => typeof value === "string" ? value.trim() : "";
  const fullName = field(body?.fullName);
  const email = field(body?.email);
  const message = field(body?.message);

  if (!fullName || fullName.length > 100 || /[\r\n]/.test(fullName) ||
      !message || message.length > 4000 || email.length > 254 ||
      !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) {
    return reject(400, "Check your name, email address and message.");
  }
  if (limited(req)) return reject(429, "Too many messages. Please try again in 10 minutes.");

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    return reject(503, "The contact form is temporarily unavailable.");
  }
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `Portfolio contact from ${fullName}`,
      text: `Name: ${fullName}\nEmail: ${email}\n\n${message}`,
    });
    if (!error) return Response.json({ success: true });
  } catch {
    // Keep provider and transport details out of the public response.
  }
  return reject(502, "Unable to send your message. Please try again later.");
}
