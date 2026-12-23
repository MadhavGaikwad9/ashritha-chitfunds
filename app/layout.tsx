import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], display: "swap", variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "Ashritha Chit Funds | Part of Ashritha Group",
    template: "%s | Ashritha Chit Funds"
  },
  description: "Corporate information and educational resources from Ashritha Chit Funds, part of Ashritha Group.",
  applicationName: "Ashritha Chit Funds",
  keywords: ["Ashritha Chit Funds", "Ashritha Group", "chit fund information", "customer education"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ashritha Chit Funds",
    title: "Ashritha Chit Funds | Part of Ashritha Group",
    description: "Corporate information and educational resources about chit fund concepts, calculations and customer responsibilities."
  },
  twitter: {
    card: "summary",
    title: "Ashritha Chit Funds | Part of Ashritha Group",
    description: "Corporate information and educational resources about chit fund concepts and customer responsibilities."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${playfairDisplay.variable}`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
