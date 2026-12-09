import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { portfolioMetadata } from "@/lib/seo";
import "lenis/dist/lenis.css";
import "@/styles/globals.scss";

const interfaceFont = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-interface",
  display: "swap",
});

export const metadata = portfolioMetadata();

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={interfaceFont.variable} suppressHydrationWarning>
    <body>
      <ThemeProvider>
        <a className="skipLink" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
      </ThemeProvider>
      <SmoothScrollProvider />
    </body>
  </html>;
}
