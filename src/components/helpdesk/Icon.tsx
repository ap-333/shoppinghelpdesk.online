import { ClipboardList, Compass, CreditCard, Headset, LifeBuoy, Package, ShieldCheck, ShoppingBag, type LucideProps } from "lucide-react";

const map = { ShoppingBag, ClipboardList, Package, CreditCard, Compass, Headset, ShieldCheck, LifeBuoy };
export type IconName = keyof typeof map;

const tones: Record<string, { tile: string; icon: string }> = {
  ShoppingBag: { tile: "bg-sun/15", icon: "text-sun" },
  ClipboardList: { tile: "bg-sky/15", icon: "text-sky" },
  Package: { tile: "bg-coral/15", icon: "text-coral" },
  CreditCard: { tile: "bg-lilac/15", icon: "text-lilac" },
  Compass: { tile: "bg-mint/15", icon: "text-mint" },
  Headset: { tile: "bg-sun/15", icon: "text-sun" },
  ShieldCheck: { tile: "bg-mint/15", icon: "text-mint" },
  LifeBuoy: { tile: "bg-coral/15", icon: "text-coral" },
};

export function Icon({ name, className = "", ...props }: { name: string } & LucideProps) {
  const C = map[name as IconName] ?? Headset;
  return <C aria-hidden strokeWidth={2.25} className={`${(tones[name] ?? tones.Headset).icon} ${className}`} {...props} />;
}

const topBorders: Record<string, string> = {
  ShoppingBag: "border-t-8 border-t-sun", ClipboardList: "border-t-8 border-t-sky", Package: "border-t-8 border-t-coral",
  CreditCard: "border-t-8 border-t-lilac", Compass: "border-t-8 border-t-mint", Headset: "border-t-8 border-t-sun",
};
export const toneTop = (name: string) => topBorders[name] ?? topBorders.Headset;

/** Round, colorful icon bubble. */
export function IconTile({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const dim = size === "lg" ? "size-14" : "size-12";
  return (
    <span className={`inline-flex ${dim} shrink-0 items-center justify-center rounded-full ${(tones[name] ?? tones.Headset).tile}`}>
      <Icon name={name} className={size === "lg" ? "size-7" : "size-6"} />
    </span>
  );
}
