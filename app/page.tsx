import Link from "next/link";
import { Translator } from "@/components/Translator";

export default function Home() {
  return (
    <>
      <section className="band intro">
        <div className="wrap">
          <h1>Write in shapes, read them back</h1>
          <p>
            Every letter of English has its own shape. Type on the left to translate into shapes, or tap shapes on the
            right to spell out English. <Link href="/alphabet">See the full alphabet</Link>.
          </p>
        </div>
      </section>
      <main className="band">
        <Translator />
      </main>
    </>
  );
}
