import { Shape } from "./Shape";
import { LETTERS, letterInfo } from "@/lib/shapes";

export function AlphabetChart() {
  return (
    <div className="chart">
      {LETTERS.map((l) => (
        <div key={l}>
          <Shape letter={l} size={40} />
          <b>{l.toUpperCase()}</b>
          <span>{letterInfo(l)!.name}</span>
        </div>
      ))}
    </div>
  );
}
