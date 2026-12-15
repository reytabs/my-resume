"use client";

import type { FormEvent } from "react";

const fieldClass =
  "w-full rounded-[14px] border-0 bg-white px-[18px] py-3.5 text-ink placeholder:text-mute/70 focus:outline-3 focus:outline-white/60";

/** No backend: submitting opens the visitor's mail app with the message pre-filled. */
export function ContactForm({ email }: { email: string }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input name="name" placeholder="Your name" required autoComplete="name" className={fieldClass} />
      <input name="email" type="email" placeholder="Your email" required autoComplete="email" className={fieldClass} />
      <textarea name="message" rows={3} placeholder="Message" required className={fieldClass} />
      <button
        type="submit"
        className="cursor-pointer justify-self-start rounded-full bg-ink px-[30px] py-[15px] font-display font-bold text-white transition hover:-translate-y-[3px] hover:shadow-[0_12px_24px_rgba(0,0,0,.2)]"
      >
        Send message →
      </button>
    </form>
  );
}
