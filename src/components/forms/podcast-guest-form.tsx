"use client";

import { type FormEvent, useState } from "react";
import { ArrowRight, Mic } from "lucide-react";
import { savePodcastApplication } from "@/lib/firebase-submissions";

type SubmitState = "idle" | "submitting" | "success" | "error";

export function PodcastGuestForm({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const isDark = tone === "dark";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await savePodcastApplication({
        name: String(formData.get("name") ?? ""),
        socialHandle: String(formData.get("socialHandle") ?? ""),
        guestReason: String(formData.get("guestReason") ?? ""),
        suggestedTopic: String(formData.get("suggestedTopic") ?? ""),
        sourcePath: window.location.pathname,
      });

      form.reset();
      setSubmitState("success");
      setMessage("Application saved. Thank you for sharing your pitch.");
    } catch (error) {
      setSubmitState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  const labelClass = `text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${
    isDark ? "text-ivory/62" : "text-ink/58"
  }`;
  const fieldClass = `mt-2 w-full border px-4 py-3 text-sm outline-none transition focus:border-rose ${
    isDark
      ? "border-ivory/18 bg-ivory/10 text-ivory placeholder:text-ivory/42"
      : "border-champagne bg-ivory text-ink placeholder:text-ink/42"
  }`;

  return (
    <form
      onSubmit={handleSubmit}
      className={`border p-6 ${
        isDark
          ? "border-rose/30 bg-rose/15 text-ivory"
          : "border-champagne bg-champagne/35 text-ink"
      }`}
    >
      <Mic aria-hidden className="size-6 text-rose" strokeWidth={1.5} />
      <h3 className="mt-5 font-serif text-3xl font-light leading-tight">
        Apply to be a guest speaker
      </h3>
      <p
        className={`mt-3 text-sm leading-7 ${
          isDark ? "text-ivory/65" : "text-ink/64"
        }`}
      >
        Share the podcast topic you would bring to Type 1 Meets Type A.
      </p>

      <div className="mt-6 grid gap-4">
        <label className="block">
          <span className={labelClass}>Name</span>
          <input
            name="name"
            type="text"
            required
            className={fieldClass}
            placeholder="Full name"
          />
        </label>
        <label className="block">
          <span className={labelClass}>Social / Handle</span>
          <input
            name="socialHandle"
            type="text"
            required
            className={fieldClass}
            placeholder="@handle or profile link"
          />
        </label>
        <label className="block">
          <span className={labelClass}>Why You&apos;d Be A Great Guest</span>
          <textarea
            name="guestReason"
            required
            className={`${fieldClass} min-h-32`}
            placeholder="Share your background, story, or point of view."
          />
        </label>
        <label className="block">
          <span className={labelClass}>Suggested Topic</span>
          <input
            name="suggestedTopic"
            type="text"
            className={fieldClass}
            placeholder="Optional"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submitState === "submitting"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-rose bg-rose px-4 py-3 text-sm font-semibold uppercase text-ink transition hover:bg-rose/80 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitState === "submitting" ? "Saving..." : "Submit Application"}
        <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
      </button>

      {message ? (
        <p
          className={`mt-4 text-sm leading-6 ${
            submitState === "error"
              ? isDark
                ? "text-rose"
                : "text-ink"
              : isDark
                ? "text-ivory/72"
                : "text-ink/62"
          }`}
          aria-live="polite"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

