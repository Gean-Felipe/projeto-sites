import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LEGAL_DISCLAIMER, NAV_ITEMS, SITE_CONFIG } from "@/data/institutional";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-top">
          <Link href="/#inicio" className="wordmark">
            <span className="wordmark-monogram" aria-hidden="true">
              DD
            </span>
            <span className="wordmark-text">
              <span>
                DEBORA DEOLA<em>.</em>
              </span>
              <small>ADVOGADA · MATO GROSSO &amp; ONLINE</small>
            </span>
          </Link>

          <p>
            Orientação jurídica clara e humanizada.
            <br />
            Mato Grosso | Atendimento online — {SITE_CONFIG.phoneDisplay}
          </p>

          <div className="footer-links-right">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{SITE_CONFIG.instagramHandle}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>WhatsApp {SITE_CONFIG.phoneDisplay}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Navegação do rodapé">
          {NAV_ITEMS.map((item) => (
            <Link key={item.id} href={`/${item.href}`}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="footer-bottom">
          <span>
            © {currentYear} {SITE_CONFIG.name} — Advogada. Todos os direitos
            reservados.
          </span>
          <div className="flex flex-wrap gap-6">
            <Link href="/politica-de-privacidade">
              <span>Política de privacidade</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <Link href="/aviso-legal">
              <span>Aviso legal</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <p className="footer-disclaimer">{LEGAL_DISCLAIMER}</p>
      </div>
    </footer>
  );
}
