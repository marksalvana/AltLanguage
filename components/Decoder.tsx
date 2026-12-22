"use client";

import { forwardRef, useState } from "react";
import { Glyph, Shape } from "./Shape";
import { LETTERS, letterInfo } from "@/lib/shapes";

type Props = {
  seq: string[];
  onChange: (next: string[]) => void;
  onUndo: () => void;
  toast: (msg: string) => void;
};

export const Decoder = forwardRef<HTMLHeadingElement, Props>(function Decoder(
  { seq, onChange, onUndo, toast },
  headingRef,
) {
  const [hint, setHint] = useState(true);
  const [veil, setVeil] = useState(false);
  const words = seq.join("").split(" ");
  const english = seq.join("");

  const add = (c: string) => {
    if (c === " " && (!seq.length || seq[seq.length - 1] === " ")) return;
    onChange([...seq, c]);
  };

  const copy = async () => {
    const t = english.trim();
    if (!t) return toast("Nothing to copy yet");
    try {
      await navigator.clipboard.writeText(t);
      toast("Copied");
    } catch {
      toast("Copy was blocked by the browser");
    }
  };

  return (
    <section className={`panel${hint ? "" : " hidehint"}`} aria-labelledby="h-dec">
      <h2 id="h-dec" ref={headingRef}>
        Shapes to English
      </h2>
      <p className="sub">Tap shapes to build a message. The English appears underneath.</p>

      <div className="seq" aria-label="Shape message">
        {words.map((w, i) => (
          <span className="word" key={i}>
            {[...w].map((l, j) => (
              <Glyph letter={l} size={36} key={j} />
            ))}
            {i === words.length - 1 && <span className="cur" />}
          </span>
        ))}
      </div>

      <div className="keys">
        {LETTERS.map((l) => (
          <button key={l} onClick={() => add(l)} aria-label={letterInfo(l)!.label}>
            <Shape letter={l} size={32} />
            <small>{l.toUpperCase()}</small>
          </button>
        ))}
      </div>

      <div className="row">
        <button onClick={() => add(" ")}>Space</button>
        <button onClick={() => seq.length && onChange(seq.slice(0, -1))}>⌫ Back</button>
        <button onClick={() => seq.length && onChange([])}>Clear</button>
        <button onClick={onUndo}>Undo</button>
      </div>

      <div
        className={`out${veil ? " veil" : ""}`}
        aria-live="polite"
        onClick={() => veil && setVeil(false)}
      >
        {english || "\u00a0"}
      </div>

      <div className="row">
        <button aria-pressed={hint} onClick={() => setHint(!hint)}>
          Show letters
        </button>
        <button
          aria-pressed={veil}
          onClick={() => {
            if (!veil) setHint(false);
            setVeil(!veil);
          }}
        >
          Puzzle mode
        </button>
        <button onClick={copy}>Copy English</button>
      </div>
      <p className="note">
        Puzzle mode blurs the answer and hides the letters, so you can decode a message by eye. Tap the answer to peek.
      </p>
    </section>
  );
});
