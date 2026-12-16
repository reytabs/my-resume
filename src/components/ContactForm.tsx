"use client";

import { useState, type FormEvent } from "react";

const fieldClass =
  "w-full rounded-[14px] border-0 bg-white px-[18px] py-3.5 text-ink placeholder:text-mute/70 focus:outline-3 focus:outline-white/60";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
          company: String(data.get("company") ?? ""),
        }),
      });
      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && result.ok) {
        form.reset();
        setStatus("success");
      } else {
        setError(result.error ?? `Something went wrong. Please email ${email} directly.`);
        setStatus("error");
      }
    } catch {
      setError(`Something went wrong. Please email ${email} directly.`);
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input name="name" placeholder="Your name" required maxLength={100} autoComplete="name" className={fieldClass} />
      <input name="email" type="email" placeholder="Your email" required maxLength={254} autoComplete="email" className={fieldClass} />
      <textarea name="message" rows={3} placeholder="Message" required maxLength={5000} className={fieldClass} />
      {/* Honeypot: hidden from people, catches bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={sending}
        className="cursor-pointer justify-self-start rounded-full bg-ink px-[30px] py-[15px] font-display font-bold text-white transition hover:-translate-y-[3px] hover:shadow-[0_12px_24px_rgba(0,0,0,.2)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {sending ? "Sending…" : "Send message →"}
      </button>
      <p role="status" aria-live="polite" className="min-h-[1.5rem] text-sm font-medium text-white">
        {status === "success" && "Thanks! Your message has been sent."}
        {status === "error" && error}
      </p>
    </form>
  );
}
