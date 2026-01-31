import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Prettify Shot",
    template: "%s - Prettify Shot",
  },
  description:
    "Paste/drop a screenshot, wrap it in a macOS window or MacBook mockup, and download a clean PNG.",
  applicationName: "Prettify Shot",
  keywords: [
    "screenshot",
    "screenshot mockup",
    "macbook mockup",
    "macos window",
    "png export",
  ],
  openGraph: {
    title: "Prettify Shot",
    description:
      "Paste/drop a screenshot, wrap it in a macOS window or MacBook mockup, and download a clean PNG.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prettify Shot",
    description:
      "Paste/drop a screenshot, wrap it in a macOS window or MacBook mockup, and download a clean PNG.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
