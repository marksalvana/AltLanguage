"use client";

import { useRef, useState } from "react";
import { Encoder } from "./Encoder";
import { Decoder } from "./Decoder";
import { toShapeSequence } from "@/lib/shapes";

/** Holds the decoder's message so the encoder can send text across to it. */
export function Translator() {
  const [seq, setSeq] = useState<string[]>("shapes speak".split(""));
  const [hist, setHist] = useState<string[][]>([]);
  const [msg, setMsg] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const decoderHeading = useRef<HTMLHeadingElement>(null);

  const toast = (m: string) => {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(""), 1800);
  };

  const change = (next: string[]) => {
    setHist((h) => [...h.slice(-199), seq]);
    setSeq(next);
  };

  const undo = () => {
    if (!hist.length) return;
    setSeq(hist[hist.length - 1]);
    setHist((h) => h.slice(0, -1));
  };

  const send = (text: string) => {
    const next = toShapeSequence(text);
    if (!next.length) return toast("Type some English first");
    change(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    decoderHeading.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (/[^a-z\s]/i.test(text)) toast("Numbers and punctuation were left out");
  };

  return (
    <>
      <div className="wrap grid">
        <Encoder onSend={send} />
        <Decoder ref={decoderHeading} seq={seq} onChange={change} onUndo={undo} toast={toast} />
      </div>
      <div className={`toast${msg ? " on" : ""}`} role="status">
        {msg}
      </div>
    </>
  );
}
