import type { ReactNode } from "react";

export const shell = "mx-auto w-full max-w-[1220px] px-5 sm:px-8";

export const sectionPad = "scroll-mt-20 py-20 md:py-28";

export const btnGold =
  "inline-flex items-center justify-center gap-2 bg-gold px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink transition hover:bg-gold-2";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 border border-line px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-cream transition hover:border-gold hover:text-gold";

export const chip = "border font-bold uppercase tracking-[0.16em] transition";

export const chipState = (active: boolean) =>
  active
    ? "border-gold bg-gold text-ink"
    : "border-line text-cream/70 hover:border-gold/50 hover:text-gold";

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <polygon
          points="13,2.5 27,2.5 37.5,13 37.5,27 27,37.5 13,37.5 2.5,27 2.5,13"
          fill="none"
          stroke="#c9a832"
          strokeWidth="1.8"
        />
        <polygon
          points="14,6 26,6 34,14 34,26 26,34 14,34 6,26 6,14"
          fill="#c9a832"
          opacity="0.16"
        />
        <path
          d="M16 13 V27 M16 20 L24 13 M16 20 L24 27"
          stroke="#c9a832"
          strokeWidth="2.6"
          strokeLinecap="square"
          fill="none"
        />
      </svg>
      <span className="leading-none">
        <span className="flex items-baseline gap-1.5 font-display text-[16px] tracking-tight">
          <span>KOMBAT</span>
          <span className="text-gold">BRASIL</span>
        </span>
        <span className="mt-1 hidden text-[8.5px] font-bold uppercase tracking-[0.3em] text-mute sm:block">
          Liga de combate · BR
        </span>
      </span>
    </span>
  );
}

export function SectionHead({
  n,
  label,
  title,
  lead,
  action,
}: {
  n: string;
  label: string;
  title: ReactNode;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          <span className="text-gold/70">{n}</span>
          <span className="text-mute">/</span>
          <span>{label}</span>
        </p>
        <h2 className="display-title mt-5 text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem]">
          {title}
        </h2>
        {lead && (
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mute">
            {lead}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CheckList({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[13.5px] leading-relaxed text-cream/80"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4 12.5l5 5L20 6" strokeLinecap="square" />
    </svg>
  );
}

export function Close({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M5 5l14 14M19 5L5 19" strokeLinecap="square" />
    </svg>
  );
}

export function Menu({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M3 7h18M3 12h18M3 17h18" strokeLinecap="square" />
    </svg>
  );
}
