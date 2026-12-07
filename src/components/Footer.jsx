import { ArrowUpRight } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl, trackConversionEvent } from "../utils/whatsapp";

export function Footer() {
  const { brand, nav, footer } = clientConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg-dark text-bg-primary">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-10 border-b border-bg-primary/15 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-4xl font-normal tracking-tight sm:text-5xl">
              {brand.name}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-bg-secondary/75">
              {footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("whatsapp_click", { location: "footer" })
              }
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text transition-transform duration-150 active:scale-[0.97] hover:opacity-95"
            >
              <span>Agendar por WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("instagram_click", { location: "footer" })
              }
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-bg-primary/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-bg-primary transition-colors duration-150 hover:border-bg-primary/50"
            >
              <span>{brand.instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-bg-secondary/65 sm:flex-row sm:items-center">
          <nav aria-label="Navegación pie de página" className="flex flex-wrap gap-5">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-bg-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p>
            © {year} {brand.name} · {brand.city}. {footer.legalNote}
          </p>
        </div>
      </div>

      {/* Barra fija inferior en móvil con safe-area-inset para acceso permanente a WhatsApp */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-text-primary/10 bg-bg-primary/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("whatsapp_click", { location: "mobile_sticky_bar" })
          }
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text active:scale-[0.98]"
        >
          <span>Consultar turno por WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
