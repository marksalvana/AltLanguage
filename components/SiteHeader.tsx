"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shape } from "./Shape";

// Add a page: create app/<route>/page.tsx, then add it here.
const NAV = [
  { href: "/", label: "Translator" },
  { href: "/alphabet", label: "Alphabet" },
];

export function SiteHeader() {
  const path = usePathname();
  return (
    <header className="band site">
      <div className="wrap">
        <Link href="/" className="brand">
          <span className="logo" aria-hidden="true">
            {["a", "f", "n", "g"].map((l) => (
              <Shape key={l} letter={l} size={34} />
            ))}
          </span>
          Shape translator
        </Link>
        <nav aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
