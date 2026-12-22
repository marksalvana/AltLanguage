import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "600", "800"] });

export const metadata: Metadata = {
  title: { default: "Shape translator", template: "%s · Shape translator" },
  description: "Translate English into a language of shapes, and shapes back into English.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
