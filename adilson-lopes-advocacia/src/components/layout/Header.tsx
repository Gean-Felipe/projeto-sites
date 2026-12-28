"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, Menu, MessageCircle, X } from "lucide-react";
import { MonogramMark } from "@/components/brand/JusticeEmblem";
import { buildWhatsAppUrl, OFFICE_INFO } from "@/data/office";

const NAV_LINKS = [
  { href: "#bpc-loas", label: "BPC/LOAS" },
  { href: "#atuacao", label: "Atuação" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#escritorio", label: "Escritório" },
  { href: "#duvidas", label: "Dúvidas" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappHeaderUrl = buildWhatsAppUrl(
    "Olá, Dr. Adilson! Vim pelo site e gostaria de agendar um atendimento previdenciário."
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-[#C9A45C]/30 bg-[#071426]/95 backdrop-blur-sm"
          : "border-b border-[#F7F4EE]/10 bg-[#071426]/80"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="#inicio"
          className="flex min-w-0 items-center gap-3 text-left"
          aria-label="Adilson Lopes — Advogado Previdenciário, ir ao início"
        >
          <MonogramMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
          <div className="min-w-0">
            <span className="block truncate font-serif text-lg font-semibold leading-tight tracking-wide text-[#F7F4EE] sm:text-xl">
              {OFFICE_INFO.brandName}
            </span>
            <span className="block truncate font-mono text-[10px] tracking-[0.14em] text-[#C9A45C] uppercase sm:text-[11px]">
              {OFFICE_INFO.oab}
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#C8D1DE] transition-colors hover:text-[#DFC180]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={OFFICE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${OFFICE_INFO.instagramHandle}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#C9A45C]/30 text-[#C8D1DE] transition-colors hover:border-[#DFC180] hover:text-[#DFC180]"
          >
            <Instagram className="h-4 w-4" strokeWidth={1.6} />
          </a>
          <a
            href={whatsappHeaderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-outline-dark !min-h-[44px] !px-4 !py-2 !text-sm"
          >
            <MessageCircle className="h-4 w-4 text-[#C9A45C]" strokeWidth={1.7} />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[#C9A45C]/40 text-[#F7F4EE] transition-colors hover:border-[#DFC180] hover:text-[#DFC180] lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* Drawer mobile acessível */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-[#C9A45C]/25 bg-[#071426] px-5 pb-8 pt-6 sm:px-8 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Navegação mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[52px] items-center justify-between border-b border-[#F7F4EE]/10 font-serif text-2xl text-[#F7F4EE] transition-colors hover:text-[#DFC180]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#C9A45C]" strokeWidth={1.5} />
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={whatsappHeaderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-editorial-primary w-full"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              <span>Falar pelo WhatsApp</span>
            </a>
            <a
              href={OFFICE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-editorial-outline-dark w-full"
            >
              <Instagram className="h-4 w-4 text-[#C9A45C]" strokeWidth={1.6} />
              <span>{OFFICE_INFO.instagramHandle}</span>
            </a>
          </div>

          <p className="mt-6 font-mono text-[11px] leading-relaxed tracking-[0.08em] text-[#C8D1DE]">
            {OFFICE_INFO.addressStreet} — {OFFICE_INFO.addressCityState} —{" "}
            <span className="whitespace-nowrap">{OFFICE_INFO.addressPostal}</span>
          </p>
        </div>
      )}
    </header>
  );
}
