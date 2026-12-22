// The shape alphabet: 13 shapes. A–M are solid, N–Z are the same shapes hollow.
// Every shape is a single SVG path in a 100×100 box.

export const LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");

function poly(n: number, r: number, rot: number, cy = 52): string {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = ((rot + (i * 360) / n) * Math.PI) / 180;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
}

function star(): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 19 : 45;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)} ${(54 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
}

export type ShapeDef = { name: string; d: string };

export const SHAPES: ShapeDef[] = [
  { name: "circle", d: "M10 50 A40 40 0 1 0 90 50 A40 40 0 1 0 10 50Z" },
  { name: "square", d: "M12 12 H88 V88 H12Z" },
  { name: "triangle", d: "M50 10 L92 86 L8 86Z" },
  { name: "diamond", d: "M50 6 L94 50 L50 94 L6 50Z" },
  { name: "pentagon", d: poly(5, 43, -90) },
  { name: "hexagon", d: poly(6, 43, 0) },
  { name: "star", d: star() },
  { name: "heart", d: "M50 88 C20 66 8 50 8 32 A21 21 0 0 1 50 26 A21 21 0 0 1 92 32 C92 50 80 66 50 88Z" },
  { name: "plus", d: "M36 8 H64 V36 H92 V64 H64 V92 H36 V64 H8 V36 H36Z" },
  { name: "moon", d: "M66 10 A40 40 0 0 0 66 90 A54 54 0 0 1 66 10Z" },
  { name: "arrow", d: "M8 38 H52 V16 L92 50 L52 84 V62 H8Z" },
  { name: "octagon", d: poly(8, 43, 22.5) },
  { name: "drop", d: "M50 6 C62 26 82 44 82 62 A32 32 0 0 1 18 62 C18 44 38 26 50 6Z" },
];

export const COLORS = ["var(--red)", "var(--blue)", "var(--yel)", "var(--ink)"];

export type LetterInfo = {
  letter: string;
  name: string;
  d: string;
  solid: boolean;
  color: string;
  label: string;
};

export function isLetter(c: string): boolean {
  return LETTERS.includes(c.toLowerCase());
}

export function letterInfo(letter: string): LetterInfo | null {
  const l = letter.toLowerCase();
  const i = LETTERS.indexOf(l);
  if (i < 0) return null;
  const k = i % 13;
  const solid = i < 13;
  return {
    letter: l,
    name: SHAPES[k].name,
    d: SHAPES[k].d,
    solid,
    color: COLORS[k % 4],
    label: `${solid ? "solid" : "hollow"} ${SHAPES[k].name}`,
  };
}

/** Split English text into words of characters, dropping whitespace. */
export function toWords(text: string): string[][] {
  return text.split(/\s+/).filter(Boolean).map((w) => [...w]);
}

/** Keep only letters and single spaces: what the shape keypad can express. */
export function toShapeSequence(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z\s]/g, "").trim().replace(/\s+/g, " ").split("").filter(Boolean);
}
