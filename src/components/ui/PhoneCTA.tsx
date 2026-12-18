"use client";

import { Phone } from "lucide-react";
import { businessConfig, getPhoneHref } from "@/config/business";
import { trackCall } from "@/lib/tracking";
import { btnPrimary, btnSecondary } from "./styles";

interface Props {
  variant?: "primary" | "secondary" | "text";
  label?: string;
  showNumber?: boolean;
  className?: string;
}

/**
 * Reusable phone CTA. Renders an active tel: link only when a real number is configured;
 * otherwise renders the number as plain text and fires no events.
 */
export function PhoneCTA({ variant = "text", label, showNumber = true, className = "" }: Props) {
  const href = getPhoneHref();
  const num = <span className="whitespace-nowrap">{businessConfig.phoneDisplay}</span>;
  const text = label ? (showNumber ? <>{label}: {num}</> : label) : num;
  const cls =
    variant === "primary" ? btnPrimary : variant === "secondary" ? btnSecondary : "inline-flex min-h-11 items-center gap-2 font-medium text-fg";

  if (!href) {
    return (
      <span className={`${cls} ${className}`}>
        <Phone aria-hidden className="size-4 text-accent2" />
        <span>{text}</span>
      </span>
    );
  }
  return (
    <a href={href} onClick={trackCall} className={`${cls} ${variant === "text" ? "hover:text-accent hover:underline underline-offset-4" : ""} ${className}`}>
      <Phone aria-hidden className="size-4" />
      <span>{text}</span>
    </a>
  );
}
