import type { Metadata } from "next";
import { AlphabetChart } from "@/components/AlphabetChart";

export const metadata: Metadata = { title: "Alphabet" };

export default function AlphabetPage() {
  return (
    <main className="band alpha">
      <div className="wrap">
        <h1>The alphabet</h1>
        <p className="sub">
          Thirteen shapes. A to M are solid, N to Z are the same shapes hollow, so A pairs with N, B with O, and so on.
        </p>
        <AlphabetChart />
      </div>
    </main>
  );
}
