import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Morphing Effect with Canvas2D",
  description: "Canvas-based morphing image sequence demo built with Next.js 16.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}