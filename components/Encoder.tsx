"use client";

import { useState } from "react";
import { Glyph } from "./Shape";
import { isLetter, toWords } from "@/lib/shapes";

type Props = {
  /** Called with the raw English when the user sends it to the decoder. */
  onSend: (text: string) => void;
};

export function Encoder({ onSend }: Props) {
  const [text, setText] = useState("hello world");
  const words = toWords(text);

  return (
    <section className="panel" aria-labelledby="h-enc">
      <h2 id="h-enc">English to shapes</h2>
      <p className="sub">Type anything. Letters become shapes; spaces split words.</p>
      <label htmlFor="src">Your English</label>
      <textarea
        id="src"
        rows={3}
        spellCheck={false}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="stage" aria-live="polite">
        {words.length === 0 ? (
          <span className="empty">Your shapes will appear here.</span>
        ) : (
          words.map((w, i) => (
            <span className="word" key={i}>
              {w.map((c, j) =>
                isLetter(c) ? (
                  <Glyph letter={c} key={j} />
                ) : (
                  <span className="ch" key={j}>
                    {c}
                  </span>
                ),
              )}
            </span>
          ))
        )}
      </div>
      <div className="row">
        <button className="pri" onClick={() => onSend(text)}>
          Read it back in the decoder
        </button>
        <button onClick={() => setText("")}>Clear</button>
      </div>
    </section>
  );
}
