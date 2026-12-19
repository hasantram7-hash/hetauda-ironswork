import { useState } from "react";
import { brand, media } from "../ironworks-content";

export const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]";
export const pad = "py-15 md:py-22 xl:py-27";
export const h2 = "text-[clamp(2.25rem,5.3vw,4.25rem)] leading-[.99] font-bold tracking-[-.065em] text-balance";

const icons: Record<string, string> = {
  arrow: "M3 12h17m-6-6 6 6-6 6",
  diagonal: "M5 19 19 5M8 5h11v11",
  down: "M12 3v17m-6-6 6 6 6-6",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m5 5 14 14M19 5 5 19",
  left: "m15 5-7 7 7 7",
  right: "m9 5 7 7-7 7",
  plus: "M12 5v14M5 12h14",
  check: "m4 12 5 5L20 6",
  beam: "M3 3h18v4h-7v10h7v4H3v-4h7V7H3z",
  spark: "m12 2-1 7 4 2-3 11 1-8-5-2 4-10ZM4 5l2 3m14-3-2 3M3 15l3-1m12 0 3 1",
  measure: "m3 16 13-13 5 5L8 21Zm6-6 2 2m1-5 2 2m1-5 2 2",
  layers: "m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20Z",
  photo: "M3 6h5l2-3h4l2 3h5v14H3zm13 7a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z",
  mail: "M3 5h18v14H3z m0 1 9 7 9-7",
  phone: "M6 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 4a1 1 0 0 1 1-1z",
};

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-2.5 text-sm font-bold tracking-[.105em] uppercase ${dark ? "text-[#f0ae8e]" : "text-oxide"}`}>
      <span className="h-px w-6 shrink-0 bg-current" />
      {children}
    </p>
  );
}

export function Heading({
  tag,
  title,
  copy,
  dark = false,
}: {
  tag: string;
  title: string;
  copy?: string;
  dark?: boolean;
}) {
  return (
    <div>
      <Kicker dark={dark}>{tag}</Kicker>
      <h2 className={`${h2} mt-3`}>{title}</h2>
      {copy && (
        <p className={`mt-4 max-w-[58ch] leading-7 ${dark ? "text-[#ddd9d1]" : "text-[#4d5050]"}`}>
          {copy}
        </p>
      )}
    </div>
  );
}

export function DetailHero({
  label,
  title,
  copy,
  image,
}: {
  label: string;
  title: string;
  copy: string;
  image: keyof typeof media;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-foundry text-white">
      <Picture id={image} eager className="absolute inset-0 -z-20 h-full w-full object-center" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#131516f2_5%,#131516cf_54%,#13151672_100%)]" />
      <div className={`${container} py-14 md:py-20`}>
        <nav aria-label="Breadcrumbs" className="mb-5 flex items-center gap-2 text-sm text-[#ddd9d1]">
          <a href="/" className="inline-flex min-h-11 items-center hover:underline">
            Home
          </a>
          <Icon name="right" size={14} />
          <span aria-current="page">{label}</span>
        </nav>
        <Kicker dark>{label}</Kicker>
        <h1 className="mt-4 max-w-[860px] text-[clamp(2.75rem,7vw,5.5rem)] leading-[.94] font-bold tracking-[-.065em]">
          {title}
        </h1>
        <p className="mt-5 max-w-[58ch] text-base leading-7 text-[#eee9e1] md:text-lg">{copy}</p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a href="/" data-return-home="true" className="inline-flex min-h-11 items-center justify-center gap-3 rounded-[3px] px-5 py-3 text-sm font-bold transition-colors border border-white/45 text-white hover:bg-white hover:text-foundry">
            Back to Home <Icon name="arrow" size={16} />
          </a>
          <span className="text-sm text-[#ddd9d1]">Illustrative reference photography</span>
        </div>
      </div>
    </section>
  );
}

export function Picture({
  id,
  className = "",
  eager = false,
  decorative = false,
}: {
  id: keyof typeof media;
  className?: string;
  eager?: boolean;
  decorative?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const img = media[id];
  return failed ? (
    <div
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : img.alt}
      className={`grid place-items-center bg-graphite p-4 text-center text-sm text-white ${className}`}
    >
      <span className="grid justify-items-center gap-2">
        <Icon name="photo" />
        Reference image unavailable
      </span>
    </div>
  ) : (
    <img
      src={`/reference/${img.file}.webp`}
      alt={decorative ? "" : img.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

export function Mark({ size = 40 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      className="shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="copperGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c66a3d"/>
          <stop offset="50%" stopColor="#d47a4a"/>
          <stop offset="100%" stopColor="#e08a5a"/>
        </linearGradient>
        <linearGradient id="steelGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#17191b"/>
          <stop offset="50%" stopColor="#24282b"/>
          <stop offset="100%" stopColor="#17191b"/>
        </linearGradient>
        <filter id="metalGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <circle cx="30" cy="30" r="28" fill="url(#steelGradient)" filter="url(#metalGlow)"/>
      <circle cx="30" cy="30" r="27" fill="none" stroke="url(#copperGradient)" strokeWidth="1.5"/>

      <g transform="translate(5, 14)">
        <rect x="0" y="8" width="50" height="12" rx="2" fill="url(#steelGradient)" filter="url(#metalGlow)"/>
        <rect x="-3" y="4" width="56" height="4" rx="1" fill="url(#steelGradient)"/>
        <rect x="-3" y="22" width="56" height="4" rx="1" fill="url(#steelGradient)"/>

        <line x1="25" y1="4" x2="25" y2="26" stroke="url(#copperGradient)" strokeWidth="3" strokeLinecap="round" filter="url(#metalGlow)"/>
        <circle cx="25" cy="15" r="4" fill="url(#copperGradient)" filter="url(#metalGlow)"/>

        <circle cx="8" cy="14" r="2.5" fill="#3a3f44"/>
        <circle cx="42" cy="14" r="2.5" fill="#3a3f44"/>
        <circle cx="8" cy="14" r="1.2" fill="#5a6066"/>
        <circle cx="42" cy="14" r="1.2" fill="#5a6066"/>
      </g>
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="/"
      className="inline-flex min-h-11 items-center gap-2.5"
      aria-label={`${brand.name} home`}
    >
      <Mark size={compact ? 32 : 40} />
      {!compact && (
        <span className="font-display text-lg leading-[.94] font-bold tracking-[-.025em]">
          {brand.wordmark[0]}
          <span className="mt-1 block font-sans text-xs tracking-[.16em]">{brand.wordmark[1]}</span>
        </span>
      )}
    </a>
  );
}