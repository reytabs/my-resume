import nodemailer from "nodemailer";


const LIMITS = { name: 100, email: 254, message: 5000 };
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hits = new Map<string, number[]>();

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(body.name);
  const email = str(body.email);
  const message = str(body.message);
  const honeypot = typeof body.company === "string" ? body.company.trim() : "";

  // Honeypot: bots fill the hidden field. Pretend success and send nothing.
  if (honeypot) return json({ ok: true }, 200);

  if (
    !name ||
    !email ||
    !message ||
    !EMAIL_RE.test(email) ||
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    message.length > LIMITS.message
  ) {
    return json({ ok: false, error: "Please provide your name, a valid email and a message." }, 400);
  }

  if (isRateLimited(clientIp(req))) {
    return json({ ok: false, error: "Too many messages. Please try again later." }, 429);
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!host || !user || !pass || !to) {
    console.error("[contact] Mail settings are incomplete.");
    return json({ ok: false, error: "Message could not be sent. Please try again later." }, 500);
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: false,
      auth: { user, pass },
    });

    const info = await transporter.sendMail({
      from: `"Portfolio Contact <${user}>"`,
      to,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`,
      html:
        `<p><strong>Name:</strong> ${escapeHtml(name)}</p>` +
        `<p><strong>Email:</strong> ${escapeHtml(email)}</p>` +
        `<p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
    });

    if (!info.accepted || info.accepted.length === 0) {
      console.error("[contact] SMTP did not accept the recipient.");
      return json({ ok: false, error: "Message could not be sent. Please try again later." }, 500);
    }

    return json({ ok: true }, 200);
  } catch (err) {
    const e = err as { code?: string; responseCode?: number; message?: string };
    // Never log credentials; only the error code and a sanitized message.
    const safe = String(e.message ?? "").split(pass).join("[redacted]").slice(0, 300);
    console.error(`[contact] Send failed: code=${e.code ?? "?"} responseCode=${e.responseCode ?? "?"} ${safe}`);
    return json({ ok: false, error: "Message could not be sent. Please try again later." }, 500);
  }
}
