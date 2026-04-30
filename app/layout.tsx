import type { Metadata } from "next";
import { Bricolage_Grotesque, Crimson_Pro } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "500", "700", "800"],
  display: "swap",
});

const prose = Crimson_Pro({
  variable: "--font-prose",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jabbour Handyman Services — Stockton's Most Trusted Multi-Trade Crew",
  description:
    "Charlie Jabbour and crew handle full home remodels through dry rot, roof, siding, fence, bathroom, and tree work in Stockton, CA. 110 Nextdoor recommendations from neighbors. Call (209) 271-3371.",
  openGraph: {
    title: "Jabbour Handyman Services",
    description:
      "Stockton's most trusted multi-trade crew. Owner-led. 110 Nextdoor recommendations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${prose.variable}`}>
      <body className="canvas-grain">{children}</body>
    </html>
  );
}
