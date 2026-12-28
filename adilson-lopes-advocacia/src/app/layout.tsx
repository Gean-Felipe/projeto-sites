import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { OFFICE_INFO } from "@/data/office";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#071426",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Adilson Lopes | Advogado Previdenciário — OAB/RJ 205.789",
  description:
    "Atuação em Direito Previdenciário: revisão e pedido de BPC/LOAS, aposentadorias, benefícios negados e auxílios do INSS. Atendimento presencial em Itaperuna/RJ e online.",
  keywords: [
    "Adilson Lopes",
    "advogado previdenciário Itaperuna",
    "BPC LOAS negado",
    "aposentadoria INSS",
    "OAB RJ 205789",
    "direito previdenciário",
    "revisão de benefício INSS",
  ],
  authors: [{ name: OFFICE_INFO.brandName }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Adilson Lopes | Advogado Previdenciário — OAB/RJ 205.789",
    description:
      "BPC/LOAS, aposentadorias e análise de negativas do INSS. Atendimento presencial em Itaperuna/RJ (Rua Vinhosa, 628) e online.",
    siteName: OFFICE_INFO.fullName,
  },
  twitter: {
    card: "summary",
    title: "Adilson Lopes | Advogado Previdenciário",
    description:
      "Orientação técnica em BPC/LOAS, aposentadorias e benefícios do INSS. Itaperuna/RJ e atendimento online.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: OFFICE_INFO.fullName,
  description:
    "Escritório de Direito Previdenciário com atuação em BPC/LOAS, aposentadorias, auxílios e análise de negativas do INSS em Itaperuna/RJ e online.",
  telephone: "+55-22-99291-8598",
  areaServed: [
    {
      "@type": "City",
      name: "Itaperuna",
      containedInPlace: {
        "@type": "State",
        name: "Rio de Janeiro",
      },
    },
    {
      "@type": "Country",
      name: "Brasil",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: OFFICE_INFO.addressStreet,
    addressLocality: "Itaperuna",
    addressRegion: "RJ",
    postalCode: "28300-000",
    addressCountry: "BR",
  },
  sameAs: [OFFICE_INFO.instagramUrl],
  provider: {
    "@type": "Person",
    name: OFFICE_INFO.brandName,
    jobTitle: OFFICE_INFO.professionalTitle,
    identifier: OFFICE_INFO.oab,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable} ${ibmMono.variable}`}
    >
      <body className="min-h-screen bg-[#071426] text-[#F7F4EE] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
