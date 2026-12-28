import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Cormorant_Garamond,
  DM_Sans,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { SITE_CONFIG } from "@/data/institutional";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Debora Deola | Advogada — Família, Sucessões e Direito Civil",
    template: "%s | Debora Deola Advogada",
  },
  description:
    "Orientação jurídica clara e humanizada em Direito de Família, Inventário, Sucessões e Direito Civil. Atendimento em Mato Grosso e online pelo WhatsApp (65) 99270-3911.",
  keywords: [
    "Debora Deola",
    "Debora Deola Advogada",
    "advogada Mato Grosso",
    "advogada de família",
    "divórcio em cartório",
    "inventário extrajudicial",
    "pensão alimentícia",
    "direito das sucessões",
    "direito civil",
    "atendimento jurídico online",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_CONFIG.siteUrl,
    siteName: `${SITE_CONFIG.name} | Advogada`,
    title: "Debora Deola | Advogada — Orientação Jurídica Clara e Humanizada",
    description:
      "Atuação em Direito de Família, Inventário, Sucessões e Direito Civil. Mato Grosso e atendimento online.",
    images: [
      {
        url: "/images/debora-deola.jpg",
        width: 640,
        height: 640,
        alt: "Debora Deola — Advogada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Debora Deola | Advogada — Família, Sucessões e Cível",
    description:
      "Orientação jurídica clara e humanizada. Mato Grosso e atendimento online.",
    images: ["/images/debora-deola.jpg"],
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
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `${SITE_CONFIG.name} | Advogada`,
    description:
      "Orientação jurídica clara e humanizada em Direito de Família, Sucessões e Direito Civil. Atendimento em Mato Grosso e online.",
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}/images/debora-deola.jpg`,
    telephone: "+55-65-99270-3911",
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Mato Grosso",
      },
      {
        "@type": "Country",
        name: "Brasil",
      },
    ],
    knowsAbout: [
      "Direito de Família",
      "Divórcio Extrajudicial e Judicial",
      "Pensão Alimentícia",
      "Inventário e Direito das Sucessões",
      "Direito Civil",
    ],
    sameAs: [SITE_CONFIG.instagramUrl],
  };

  return (
    <html
      lang="pt-BR"
      className={`${barlowCondensed.variable} ${cormorantGaramond.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-off-white text-navy-deep antialiased">
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>

        <Header />
        <main id="conteudo-principal">{children}</main>
        <Footer />
        <WhatsAppFloat />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
