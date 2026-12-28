"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, OFFICE_INFO } from "@/data/office";

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  const url = buildWhatsAppUrl(
    "Olá, Dr. Adilson! Preciso de informações sobre Direito Previdenciário."
  );

  useEffect(() => {
    const onScroll = () => {
      // Exibe apenas após o visitante ultrapassar a dobra do Hero (evita sobreposição de telefone/endereço)
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar pelo WhatsApp ${OFFICE_INFO.phoneFormatted}`}
      tabIndex={visible ? 0 : -1}
      className={`group fixed right-4 bottom-4 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] border border-[#DFC180] bg-[#071426]/95 px-4 py-3 text-sm font-medium text-[#F7F4EE] backdrop-blur-sm transition-all duration-300 hover:bg-[#C9A45C] hover:text-[#071426] sm:right-6 sm:bottom-6 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <MessageCircle
        className="h-4 w-4 shrink-0 text-[#DFC180] transition-colors group-hover:text-[#071426]"
        strokeWidth={1.9}
      />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
