import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { BpcFocusSection } from "@/components/sections/BpcFocusSection";
import { PracticeDossierSection } from "@/components/sections/PracticeDossierSection";
import { ProcessRailSection } from "@/components/sections/ProcessRailSection";
import { FirmPresenceSection } from "@/components/sections/FirmPresenceSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactTriageSection } from "@/components/sections/ContactTriageSection";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { EditorialMotion } from "@/components/motion/EditorialMotion";

export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#DFC180] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#071426]"
      >
        Ir para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <HeroSection />
        <BpcFocusSection />
        <PracticeDossierSection />
        <ProcessRailSection />
        <FirmPresenceSection />
        <FaqSection />
        <ContactTriageSection />
      </main>

      <Footer />
      <WhatsAppFloat />
      <EditorialMotion />
    </>
  );
}
