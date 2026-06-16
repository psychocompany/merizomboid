import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meryem's Last Stand",
  description: "A personal zombie survival scenario generator for Meryem.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
