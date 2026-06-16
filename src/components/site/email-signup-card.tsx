"use client";

import { ArrowRight, Megaphone, Sparkles } from "lucide-react";

const EMAIL_CAMPAIGN_URL =
  "https://mercedes-in-flight-course.systeme.io/travel-wellness-guide";

export function EmailSignupCard({
  eyebrow = "Email Campaign",
  title = "Join the private list for the next Mercedes in Flight release.",
  body = "Get first access to resources, launch notes, and refined digital strategy updates.",
  tone = "light",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";

  return (
    <aside
      className={`relative isolate overflow-hidden border p-6 shadow-[0_28px_90px_rgba(28,28,28,0.14)] sm:p-8 lg:p-10 ${
        isDark
          ? "border-rose/35 bg-ink text-ivory"
          : "border-rose bg-ivory text-ink"
      }`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 ${
          isDark
            ? "bg-[linear-gradient(115deg,#1C1C1C_0%,rgba(216,167,177,0.34)_48%,rgba(247,244,239,0.10)_100%)]"
            : "bg-[linear-gradient(115deg,#F7F4EF_0%,rgba(216,167,177,0.58)_44%,rgba(220,207,192,0.42)_100%)]"
        }`}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-2 bg-rose"
      />
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,0.74fr)_minmax(18rem,0.26fr)] lg:items-stretch">
        <div>
          <div className="flex items-center gap-3">
        <span
          className={`inline-flex size-11 items-center justify-center border ${
            isDark ? "border-rose/55 bg-rose/15" : "border-ink bg-ink"
          }`}
        >
          <Megaphone
            aria-hidden
            className={`size-4 ${isDark ? "text-rose" : "text-ivory"}`}
            strokeWidth={1.5}
          />
        </span>
        <p
          className={`font-sans text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${
            isDark ? "text-rose" : "text-ink/72"
          }`}
        >
          {eyebrow}
        </p>
      </div>
      <h3
        className={`mt-5 max-w-4xl font-serif text-4xl font-light leading-[0.95] sm:text-5xl lg:text-6xl ${
          isDark ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-4 max-w-2xl text-sm leading-7 ${
          isDark ? "text-ivory/68" : "text-ink/66"
        }`}
      >
        {body}
      </p>
        </div>

        <div
          className={`flex h-full flex-col justify-between border px-5 py-5 ${
            isDark ? "border-rose/35 bg-ink/45" : "border-ink bg-ink text-ivory"
          }`}
        >
          <div>
            <Sparkles aria-hidden className="size-5 text-rose" strokeWidth={1.5} />
            <p className="mt-4 font-serif text-4xl font-light italic leading-none">
              Launch Drop
            </p>
          </div>
          <div className="mt-8 border-t border-ivory/18 pt-4">
            <p
              className={`text-xs font-semibold uppercase leading-5 tracking-[0.18em] ${
                isDark ? "text-ivory/62" : "text-ivory/70"
              }`}
            >
              First access, strategy notes, and release alerts.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <input
          type="email"
          aria-label="Email address"
          placeholder="Email address"
          className={`min-h-12 w-full border px-4 text-sm outline-none transition focus:border-rose ${
            isDark
              ? "border-ivory/18 bg-ivory/10 text-ivory placeholder:text-ivory/42"
              : "border-champagne bg-ivory text-ink placeholder:text-ink/42"
          }`}
        />
        <a
          href={EMAIL_CAMPAIGN_URL}
          className="inline-flex min-h-12 items-center justify-center gap-2 border border-ink bg-ink px-5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition hover:border-rose hover:bg-rose hover:text-ink"
        >
          Claim First Access
          <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
        </a>
      </div>
    </aside>
  );
}
