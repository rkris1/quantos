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
  metadataBase: new URL("https://quantos-research-os.rajesh-uc.chatgpt.site"),
  title: "QuantOS — AI-Native Quantitative Research",
  description: "An evidence-driven research operating system that audits hypotheses, rejects weak strategies, and promotes only qualified experiments.",
  openGraph: {
    title: "QuantOS — Capital follows evidence.",
    description: "An AI-native operating system for disciplined quantitative research.",
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "QuantOS — Capital follows evidence." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "QuantOS — Capital follows evidence.",
    description: "An AI-native operating system for disciplined quantitative research.",
    images: ["/og-v2.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
