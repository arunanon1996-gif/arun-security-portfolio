import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackgroundGlow from "@/components/ui/BackgroundGlow";
import FloatingGlow from "@/components/ui/FloatingGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Arun Kumar | Product Security Engineer",

  description:
    "5+ years of cybersecurity experience specializing in Product Security, Application Security, Threat Modeling, Secure SDLC, AI Security and Security Automation.",

  keywords: [
    "Product Security Engineer",
    "Application Security Engineer",
    "Threat Modeling",
    "Secure SDLC",
    "AI Security",
    "Cloud Security",
    "Security Automation",
    "Cybersecurity",
    "Security Research",
  ],

  authors: [
    {
      name: "Arun Kumar",
    },
  ],

  openGraph: {
    title:
      "Arun Kumar | Product Security Engineer",

    description:
      "Portfolio of Arun Kumar showcasing Product Security, Application Security, Threat Modeling and Security Engineering projects.",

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
      <body
  className="
  min-h-screen
  bg-white
  text-slate-900
  "
>
  <ScrollProgress />
  <BackgroundGlow />
  <FloatingGlow />
  {children}
</body>
    </html>
  );
}
