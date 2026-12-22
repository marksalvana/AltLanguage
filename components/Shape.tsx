import { letterInfo } from "@/lib/shapes";

export function Shape({ letter, size = 44 }: { letter: string; size?: number }) {
  const f = letterInfo(letter);
  if (!f) return null;
  return (
    <svg viewBox="-6 -6 112 112" width={size} height={size} role="img" aria-label={f.label}>
      <path
        d={f.d}
        fill={f.solid ? f.color : "none"}
        stroke={f.color}
        strokeWidth={f.solid ? 2 : 9}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A shape with its letter underneath (the letter hides when hints are off). */
export function Glyph({ letter, size }: { letter: string; size?: number }) {
  return (
    <span className="g">
      <Shape letter={letter} size={size} />
      <b>{letter.toUpperCase()}</b>
    </span>
  );
}
