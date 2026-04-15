import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import ThemeScript from "@/components/theme-script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Muñek Suplementos",
    template: "%s · Muñek Suplementos",
  },
  description:
    "E-commerce profesional de suplementos, ropa deportiva y servicios de gimnasio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} min-h-dvh bg-background text-foreground antialiased`}
      >
        <div className="min-h-dvh">
          <SiteHeader />
          <main className="min-h-[calc(100dvh-64px)]">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

