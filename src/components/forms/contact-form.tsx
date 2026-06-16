"use client";

import { type FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";
import { saveContactSubmission } from "@/lib/firebase-submissions";

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ContactForm({ inquiryOptions }: { inquiryOptions: string[] }) {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await saveContactSubmission({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        inquiryType: String(formData.get("inquiryType") ?? ""),
        brandCompany: String(formData.get("brandCompany") ?? ""),
        message: String(formData.get("message") ?? ""),
        sourcePath: window.location.pathname,
      });

      form.reset();
      setSubmitState("success");
      setMessage("Inquiry saved. Thank you for reaching out.");
    } catch (error) {
      setSubmitState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  const labelClass =
    "text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ink/58";
  const fieldClass =
    "mt-2 w-full border border-champagne bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-rose";

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-champagne bg-champagne/35 p-6 sm:p-8 lg:p-10"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Name</span>
          <input
            name="name"
            type="text"
            required
            className={fieldClass}
            aria-label="Name"
          />
        </label>
        <label className="block">
          <span className={labelClass}>Email</span>
          <input
            name="email"
            type="email"
            required
            className={fieldClass}
            aria-label="Email"
          />
        </label>
        <label className="block">
          <span className={labelClass}>Inquiry</span>
          <select
            name="inquiryType"
            required
            className={fieldClass}
            aria-label="Inquiry type"
            defaultValue=""
          >
            <option value="" disabled>
              Select an inquiry type
            </option>
            {inquiryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>Brand / Company</span>
          <input
            name="brandCompany"
            type="text"
            className={fieldClass}
            aria-label="Brand or company"
          />
        </label>
        <label className="block md:col-span-2">
          <span className={labelClass}>Message</span>
          <textarea
            name="message"
            required
            className={`${fieldClass} min-h-44`}
            aria-label="Message"
          />
        </label>
      </div>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitState === "submitting"}
          className="inline-flex items-center justify-center gap-2 border border-ink bg-ink px-5 py-3 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition duration-300 hover:bg-[#2A2927] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitState === "submitting" ? "Saving..." : "Submit Inquiry"}
          <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
        </button>
      </div>
      {message ? (
        <p
          className={`mt-4 text-sm leading-6 ${
            submitState === "error" ? "text-ink" : "text-ink/62"
          }`}
          aria-live="polite"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

