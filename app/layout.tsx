import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velar Studio",
};

// Minimal root layout — the real layout lives in app/[lang]/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children as React.ReactElement;
}
