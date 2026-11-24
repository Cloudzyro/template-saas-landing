"use client";

import { useId, useState } from "react";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

export function WaitlistForm({ email, dark = false, source }: { email: string; dark?: boolean; source: string }) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "unset">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!endpoint) {
      setStatus("unset");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const mail = (
    <a className="font-medium underline underline-offset-2" href={`mailto:${email}?subject=Waitlist`}>
      {email}
    </a>
  );

  return (
    <div>
      <form onSubmit={onSubmit} className={`flex w-full max-w-md flex-col gap-2 rounded-xl p-1.5 sm:flex-row ${dark ? "bg-white/10 ring-1 ring-white/15" : "bg-white ring-1 ring-line shadow-sm"}`}>
        <input type="hidden" name="source" value={source} />
        <label htmlFor={id} className="sr-only">
          Work email
        </label>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className={`min-w-0 flex-1 rounded-lg bg-transparent px-4 py-3 text-base outline-none ${dark ? "text-white placeholder:text-white/50" : "text-ink placeholder:text-slate/60"}`}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-lg bg-lime px-5 py-3 text-sm font-medium text-forest transition-[background-color,transform] duration-150 hover:bg-lime-2 active:scale-[0.98] disabled:opacity-60"
        >
          {status === "sending" ? "Joining..." : "Join the waitlist"}
        </button>
      </form>
      <p role="status" aria-live="polite" className={`mt-3 min-h-5 text-sm ${dark ? "text-white/70" : "text-slate"}`}>
        {status === "sent" && "You're on the list. Watch your inbox for an invite."}
        {status === "error" && <>Something went wrong. Email {mail} and we&apos;ll add you by hand.</>}
        {status === "unset" && <>Sign-ups aren&apos;t connected yet. Email {mail} to get on the list.</>}
      </p>
    </div>
  );
}
