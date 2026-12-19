import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Fraunces } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import { AccessibilityBar } from "@/components/AccessibilityBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-atkinson",
  display: "swap",
  adjustFontFallback: false,
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agri-Hub Inclusione · Taviano | Agricoltura Sociale, Scuola & Autonomie",
  description:
    "Polo pilota inclusivo di Agri-Hub Taviano: percorsi sensoriali, La Pianta Ti Parla, Contabilità Facilitata, Progetto Agropia & Radici, ricerca scientifica verificata e rete delle aziende accoglienti del Salento.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${atkinson.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--ink-primary)] antialiased">
        <AccessibilityProvider>
          <a
            href="#main-content"
            className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#2d5a47] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Salta al contenuto principale
          </a>
          <AccessibilityBar />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </AccessibilityProvider>
      </body>
    </html>
  );
}
