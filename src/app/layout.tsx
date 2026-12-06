import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// ponytail: self-hosted latin subsets; next/font/google fetch breaks on Cloudflare build machines
const serif = localFont({ variable: "--font-serif", src: [
    { path: "./fonts/young-serif-400.woff2", weight: "400" },
  ] });
const sans = localFont({ variable: "--font-sans", src: [
    { path: "./fonts/plex-sans-400.woff2", weight: "400" },
    { path: "./fonts/plex-sans-500.woff2", weight: "500" },
    { path: "./fonts/plex-sans-600.woff2", weight: "600" },
  ] });
const mono = localFont({ variable: "--font-mono", src: [
    { path: "./fonts/plex-mono-400.woff2", weight: "400" },
    { path: "./fonts/plex-mono-500.woff2", weight: "500" },
  ] });

export const metadata: Metadata = {
  title: "Saswat Saubhagya Rout, software developer",
  description:
    "Senior software developer at Tech9. Backends, Flutter apps and AI-backed data pipelines, built from Bhubaneswar, India.",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
