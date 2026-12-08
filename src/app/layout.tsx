import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://benjacobs.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ben Jacobs — Software Developer, QA & AI Automation",
    template: "%s — Ben Jacobs",
  },
  description:
    "I build and test AI-powered tools, and I prove they work. Software developer in Clearwater, FL specializing in QA / test automation and AI engineering.",
  keywords: [
    "Ben Jacobs",
    "QA Automation",
    "Test Automation",
    "AI Engineering",
    "Playwright",
    "Claude API",
    "Software Developer",
  ],
  authors: [{ name: "Ben Jacobs" }],
  openGraph: {
    title: "Ben Jacobs — Software Developer, QA & AI Automation",
    description: "I build and test AI-powered tools, and I prove they work.",
    url: siteUrl,
    siteName: "Ben Jacobs",
    images: ["/opengraph-image"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ben Jacobs — Software Developer, QA & AI Automation",
    description: "I build and test AI-powered tools, and I prove they work.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${hanken.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
