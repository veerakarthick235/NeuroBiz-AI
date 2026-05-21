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
  title: "NeuroBiz AI — AI Business Operating System",
  description:
    "The all-in-one AI-powered business operating system. CRM, analytics, WhatsApp automation, AI chatbot, website builder, and smart dashboards — unified in one futuristic platform.",
  keywords: [
    "AI business platform",
    "CRM",
    "AI analytics",
    "WhatsApp automation",
    "AI chatbot",
    "business operating system",
  ],
  openGraph: {
    title: "NeuroBiz AI — AI Business Operating System",
    description:
      "The all-in-one AI-powered business operating system for modern teams.",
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
