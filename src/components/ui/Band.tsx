import type { ReactNode } from "react";

const tones = {
  peach: "bg-peach",
  butter: "bg-butter",
  mint: "bg-mintsoft",
  sky: "bg-skysoft",
  lilac: "bg-lilacsoft",
  rose: "bg-rosesoft",
} as const;

/** Full-width pastel band with the playful texture. */
export function Band({ tone, children }: { tone: keyof typeof tones; children: ReactNode }) {
  return <div className={`tex ${tones[tone]}`}>{children}</div>;
}
