import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/layout/MotionProvider";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Cursor } from "@/components/layout/Cursor";
import { Grain } from "@/components/layout/Grain";
import { IntroProvider } from "@/components/layout/Intro";
import { Chrome } from "@/components/layout/Chrome";
import { Footer } from "@/components/layout/Footer";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

const siteUrl = "https://pariansh.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pariansh Mahajan — Software Engineer",
    template: "%s — Pariansh Mahajan",
  },
  description:
    "Software engineer working across backend, infrastructure and full stack. Payments infrastructure at Amazon, platforms serving 10,000+ users, and a 1st place at Smart India Hackathon 2024.",
  keywords: [
    "Pariansh Mahajan",
    "Software Engineer",
    "Backend Engineer",
    "AWS",
    "Next.js",
    "Go",
    "Java",
    "Portfolio",
  ],
  authors: [{ name: "Pariansh Mahajan", url: siteUrl }],
  creator: "Pariansh Mahajan",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Pariansh Mahajan — Software Engineer",
    description:
      "Backend, infrastructure and full stack. Payments infrastructure at Amazon, platforms serving 10,000+ users.",
    siteName: "Pariansh Mahajan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pariansh Mahajan — Software Engineer",
    description:
      "Backend, infrastructure and full stack. Payments infrastructure at Amazon, platforms serving 10,000+ users.",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#060709",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="relative antialiased">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:rounded-full focus:bg-bone focus:px-5 focus:py-2.5 focus:text-sm focus:text-void"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        <Grain />
        <MotionProvider>
          <IntroProvider>
            <Chrome />
            <main>{children}</main>
            <Footer />
          </IntroProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
