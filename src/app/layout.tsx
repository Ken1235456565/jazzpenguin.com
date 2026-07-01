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
  metadataBase: new URL("https://jazzpenguin.com"),
  title: "Jazz Penguin | Portfolio",
  description:
    "A static personal portfolio for product design, frontend craft, and polished web experiments.",
  openGraph: {
    title: "Jazz Penguin | Portfolio",
    description:
      "A static personal portfolio for product design, frontend craft, and polished web experiments.",
    url: "https://jazzpenguin.com",
    siteName: "Jazz Penguin",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
