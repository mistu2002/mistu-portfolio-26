import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, JetBrains_Mono, Source_Serif_4, La_Belle_Aurore } from "next/font/google";
import "./globals.css";
import "./gouache.css";
import { Navbar } from "@/components/ui/navbar";
import { InkFilter } from "@/components/ui/ink";
import { PageTransition } from "@/components/ui/page-transition";
import { PaperBackground } from "@/components/ui/paper-background";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Painted titles
const serifFont = Source_Serif_4({
  subsets: ["latin"],
  style: "italic",
  weight: "600",
  variable: "--font-serif",
  display: "swap",
});

const inkFont = La_Belle_Aurore({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ink",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Suchismita Das | Product Designer",
    template: "%s | Suchismita Das",
  },
  description:
    "Product designer specializing in UI/UX, brand identity, and visual design. Creating meaningful experiences that blend aesthetics with functionality.",
  keywords: [
    "Product Designer",
    "UI/UX Designer",
    "Visual Design",
    "Brand Identity",
    "Graphic Design",
    "User Experience",
  ],
  authors: [{ name: "Suchismita Das" }],
  creator: "Suchismita Das",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://suchismitadas.com",
    title: "Suchismita Das | Product Designer",
    description:
      "Product designer specializing in UI/UX, brand identity, and visual design. Creating meaningful experiences that blend aesthetics with functionality.",
    siteName: "Suchismita Das",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suchismita Das | Product Designer",
    description:
      "Product designer creating meaningful experiences through design.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable} ${serifFont.variable} ${inkFont.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <div data-site-chrome className="contents">
          <InkFilter />
          <PaperBackground />
          <Navbar />
        </div>
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
      </body>
    </html>
  );
}
