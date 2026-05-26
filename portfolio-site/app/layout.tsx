import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joshua Meisenbacher | UX Portfolio",
  description:
    "UX portfolio focused on cognitive systems, adaptive support, and decision-heavy experiences."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
