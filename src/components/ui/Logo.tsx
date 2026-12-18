export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
      <path d="M20 28C20 8 44 8 44 28" fill="none" stroke="#E8650A" strokeWidth="5.5" strokeLinecap="round"/><path d="M10 36h44l-4 19a5 5 0 0 1-5 4H19a5 5 0 0 1-5-4z" fill="#E8650A"/><path d="M14 52h36l-.9 4a5 5 0 0 1-5 4H19.9a5 5 0 0 1-5-4z" fill="#C2410C"/><rect x="6" y="27" width="52" height="10" rx="5" fill="#FFB26B"/><path d="M20.5 45.5q4-6 8 0M35.5 45.5q4-6 8 0" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round"/><path d="M26 49.5h12a6 6 0 0 1-12 0z" fill="#FFFFFF"/><ellipse cx="32" cy="54.3" rx="2.8" ry="1.5" fill="#E8506E"/><circle cx="17.5" cy="50" r="3" fill="#FFB3C0"/><circle cx="46.5" cy="50" r="3" fill="#FFB3C0"/>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-bold tracking-[0.16em] text-fg">SHOPPING</span>
        <span className="mt-1 text-[0.68rem] font-bold tracking-[0.34em] text-sun">HELPDESK</span>
      </span>
    </span>
  );
}
