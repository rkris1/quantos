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
  title: "QuantOS — Thesis Investment Lab",
  description: "Two governed investment tracks for finding independent social convergence, confirming the thesis, and protecting capital.",
  openGraph: {
    title: "QuantOS — Fewer trades. Bigger theses.",
    description: "Independent convergence, objective confirmation, disciplined exits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuantOS — Fewer trades. Bigger theses.",
    description: "Independent convergence, objective confirmation, disciplined exits.",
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
