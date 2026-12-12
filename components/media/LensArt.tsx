import { useId } from "react";

// TODO: REPLACE — abstract stand-in for the showreel frame. A bright subject inside a focus box,
// ringed like a lens. Crisp lines make the blur → sharp pull visible without any footage.
export function LensArt({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-glow`} cx="72%" cy="42%" r="55%">
          <stop offset="0%" stopColor="var(--c-brand)" stopOpacity="0.95" />
          <stop offset="55%" stopColor="var(--c-brand)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--c-canvas)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-orb`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="35%" stopColor="var(--c-accent)" />
          <stop offset="100%" stopColor="var(--c-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="var(--c-canvas)" />
      <rect width="1600" height="900" fill={`url(#${uid}-glow)`} />
      <g fill="none" stroke="var(--c-accent)" strokeOpacity="0.28" strokeWidth="1.5">
        <circle cx="1150" cy="380" r="150" />
        <circle cx="1150" cy="380" r="240" />
        <circle cx="1150" cy="380" r="350" strokeOpacity="0.16" />
        <circle cx="1150" cy="380" r="480" strokeOpacity="0.1" />
      </g>
      <circle cx="1150" cy="380" r="90" fill={`url(#${uid}-orb)`} />
      <g fill="none" stroke="var(--c-accent)" strokeWidth="2.5">
        <path d="M1070 330v-40h40M1230 330v-40h-40M1070 430v40h40M1230 430v40h-40" />
      </g>
      <path d="M0 700h1600" stroke="var(--c-heading)" strokeOpacity="0.12" strokeWidth="1.5" />
    </svg>
  );
}
