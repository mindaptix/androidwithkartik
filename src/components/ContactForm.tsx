"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/contact/actions";

const TOPICS = ["App project", "Job / role", "Speaking", "Mentoring", "Collaboration", "Just saying hi"];

export function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });

  if (state.status === "sent") {
    return (
      <div className="activity-in rounded-3xl border-2 border-slate-900 bg-[#e6f4ea] p-8 text-center shadow-[5px_5px_0_#0f172a]">
        <p className="text-5xl">📬</p>
        <p className="mt-3 font-display text-2xl font-bold text-slate-900">Message sent!</p>
        <p className="mt-1 text-sm text-slate-600">Thanks for writing — I usually reply within a couple of days.</p>
      </div>
    );
  }

  const f = state.fields;
  const input =
    "w-full rounded-2xl border-2 border-slate-900 bg-white px-4 py-3 text-[15px] text-slate-900 shadow-[3px_3px_0_#0f172a] outline-none transition placeholder:text-slate-400 focus:-translate-y-0.5 focus:shadow-[4px_5px_0_#34A853]";

  return (
    <form action={action} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-500">Name</span>
          <input name="name" required autoComplete="name" defaultValue={f?.name} placeholder="Your name" className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-500">Email</span>
          <input name="email" type="email" required autoComplete="email" defaultValue={f?.email} placeholder="you@example.com" className={input} />
        </label>
      </div>

      <fieldset>
        <legend className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-500">What’s it about?</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} defaultChecked={f ? f.topic === t : i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border-2 border-slate-900 bg-white px-3 py-1.5 text-sm font-bold text-slate-700 transition peer-checked:bg-[#34A853] peer-checked:text-white peer-checked:shadow-[2px_2px_0_#0f172a] peer-focus-visible:ring-2 peer-focus-visible:ring-[#34A853]">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-500">Message</span>
        <textarea name="message" required rows={6} defaultValue={f?.message} placeholder="Tell me a bit about it…" className={`${input} resize-y`} />
      </label>

      {/* honeypot */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {state.status === "error" ? (
        <p role="alert" className="rounded-2xl border border-[#EA4335] bg-[#fce8e6] px-4 py-3 text-sm font-semibold text-[#c5221f]">
          {state.message}
        </p>
      ) : null}
      {state.status === "not-configured" ? (
        <p role="status" className="rounded-2xl border border-dashed border-amber-400 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          The form isn’t switched on yet. Please email me at{" "}
          <a href={`mailto:${email}`} className="font-bold underline underline-offset-2">
            {email}
          </a>{" "}
          — your message is still here to copy.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-slate-900 bg-[#34A853] px-6 text-sm font-bold text-white shadow-[4px_4px_0_#0f172a] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"} <span aria-hidden>→</span>
      </button>
    </form>
  );
}
