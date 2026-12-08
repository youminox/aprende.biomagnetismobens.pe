import type { Metadata } from "next";
import { Assistant, Fraunces } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/config";
import SmoothScroll from "@/components/SmoothScroll";

const assistant = Assistant({
  subsets: ["latin"],
  variable: "--font-assistant",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aprende Biomagnetismo con Bencio Lingán",
    template: "%s | Bencio Lingán",
  },
  description:
    "Biblioteca de libros, guías visuales y cursos de biomagnetismo de Bencio Lingán. Material educativo claro y desde cero.",
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Aprende Biomagnetismo Bens",
    images: [
      {
        url: "/img/og.webp",
        width: 1200,
        height: 630,
        alt: "Pack de Salud 2027 — Bencio Lingán",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/img/og.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${assistant.variable} ${fraunces.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-papel text-tinta selection:bg-vino-600 selection:text-white">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
