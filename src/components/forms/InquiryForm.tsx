"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { SecurityNotice } from "@/components/ui/IndependentNotice";
import { btnPrimary } from "@/components/ui/styles";
import { businessConfig } from "@/config/business";
import { trackFormSubmit } from "@/lib/tracking";
import { inquiryCategories, looksSensitive, privacyRequestTypes, validateInquiry, type FieldErrors, type InquiryKind } from "@/lib/validation";

type Status = { type: "idle" } | { type: "sending" } | { type: "success" } | { type: "error"; message: string };

/** Set NEXT_PUBLIC_FORM_ENDPOINT at build time to a form/email service URL. Without it, no submission is attempted. */
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

const input = "mt-2 w-full min-h-12 rounded-xl border bg-card px-4 py-3 text-fg placeholder:text-muted";

export function InquiryForm({ kind }: { kind: InquiryKind }) {
  const isPrivacy = kind === "privacy";
  const options = isPrivacy ? privacyRequestTypes : inquiryCategories;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const startedAt = useRef(Date.now());
  const summaryRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      kind,
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      category: String(fd.get("category") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      startedAt: startedAt.current,
    };
    const found = validateInquiry(payload);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ type: "idle" });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (payload.website || Date.now() - startedAt.current < 2500) {
      setStatus({ type: "error", message: "We could not accept this submission. Please wait a moment and try again." });
      return;
    }
    if (looksSensitive(payload.message)) {
      setErrors({ message: "Please remove sensitive information such as card numbers or passwords." });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (!FORM_ENDPOINT) {
      setStatus({ type: "error", message: `Online submissions are not available yet. Please call ${businessConfig.phoneDisplay}.` });
      return;
    }
    setStatus({ type: "sending" });
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors };
      if (res.ok) {
        setStatus({ type: "success" });
        trackFormSubmit();
        form.reset();
        return;
      }
      if (data.errors) setErrors(data.errors);
      setStatus({ type: "error", message: data.message ?? "Something went wrong. Please try again later." });
    } catch {
      setStatus({ type: "error", message: "We could not reach the server. Please check your connection and try again." });
    }
  }

  const errList = Object.entries(errors);
  const f = (id: keyof FieldErrors) => ({
    "aria-invalid": errors[id] ? (true as const) : undefined,
    "aria-describedby": errors[id] ? `${id}-err` : undefined,
    className: `${input} ${errors[id] ? "border-bad" : "border-line"}`,
  });
  const Err = ({ id }: { id: keyof FieldErrors }) => errors[id] ? <p id={`${id}-err`} className="mt-1.5 text-sm text-bad">{errors[id]}</p> : null;

  if (status.type === "success") {
    return (
      <div role="status" className="rounded-2xl border border-ok/50 bg-card p-6">
        <h2 className="text-xl font-semibold text-fg">{isPrivacy ? "Request received" : "Inquiry received"}</h2>
        <p className="mt-2 text-fg2">Thank you. Your submission was accepted and will be reviewed by our team.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <SecurityNotice>Please do not include passwords, one-time verification codes, payment card information or sensitive account credentials in your message.</SecurityNotice>

      {(errList.length > 0 || status.type === "error") && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-2xl border border-bad/60 bg-card p-4 text-sm">
          {status.type === "error" && <p className="text-fg">{status.message}</p>}
          {errList.length > 0 && (
            <>
              <p className="font-semibold text-fg">Please fix the following:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-fg2">
                {errList.map(([k, v]) => (<li key={k}><a className="underline underline-offset-4" href={`#${k}`}>{v}</a></li>))}
              </ul>
            </>
          )}
        </div>
      )}

      <div>
        <label htmlFor="name" className="font-medium text-fg">Full Name <span className="text-bad" aria-hidden>*</span></label>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={120} {...f("name")} />
        <Err id="name" />
      </div>
      <div>
        <label htmlFor="email" className="font-medium text-fg">Email Address <span className="text-bad" aria-hidden>*</span></label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} {...f("email")} />
        <Err id="email" />
      </div>
      <div>
        <label htmlFor="category" className="font-medium text-fg">{isPrivacy ? "Request Type" : "Inquiry Category"} <span className="text-bad" aria-hidden>*</span></label>
        <select id="category" name="category" required defaultValue="" {...f("category")}>
          <option value="" disabled>Select an option</option>
          {options.map((o) => (<option key={o} value={o}>{o}</option>))}
        </select>
        <Err id="category" />
      </div>
      <div>
        <label htmlFor="message" className="font-medium text-fg">{isPrivacy ? "Request Description" : "Message"} <span className="text-bad" aria-hidden>*</span></label>
        <textarea id="message" name="message" rows={6} required maxLength={4000} {...f("message")} />
        <Err id="message" />
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this field empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input id="consent" name="consent" type="checkbox" required aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-err" : undefined} className="mt-1 size-5 shrink-0 accent-[#c2410c]" />
          <label htmlFor="consent" className="text-sm text-fg2">
            I have read the <Link href="/privacy-policy" className="text-fg underline underline-offset-4">Privacy Policy</Link> and agree that Shopping Helpdesk may use the information I provide to respond to my {isPrivacy ? "request" : "inquiry"}.
          </label>
        </div>
        <Err id="consent" />
      </div>

      <button type="submit" disabled={status.type === "sending"} className={`${btnPrimary} w-full disabled:opacity-60 sm:w-auto`}>
        {status.type === "sending" && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {status.type === "sending" ? "Sending..." : isPrivacy ? "Submit Privacy Request" : "Submit an Inquiry"}
      </button>
    </form>
  );
}
