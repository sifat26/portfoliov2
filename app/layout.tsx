import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanvir Ahmmed Sifat — Frontend Engineer",
  description:
    "Frontend engineer with full-stack depth. Building scalable web products with React, Next.js, Angular, and Node.js. Based in Bangladesh.",
  keywords: [
    "Tanvir Ahmmed Sifat",
    "Sifat",
    "Frontend Developer",
    "Full-Stack Developer",
    "React Developer",
    "Next.js",
    "Angular",
    "Bangladesh",
    "portfolio",
  ],
  authors: [{ name: "Tanvir Ahmmed Sifat" }],
  openGraph: {
    title: "Tanvir Ahmmed Sifat — Frontend Engineer",
    description:
      "Building scalable web products — from pixel-perfect UIs to production-ready APIs.",
    type: "website",
    locale: "en_US",
    url: "https://tanvir-sifat.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanvir Ahmmed Sifat — Frontend Engineer",
    description:
      "Building scalable web products — from pixel-perfect UIs to production-ready APIs.",
    creator: "@tanvirahmmedsi2",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
