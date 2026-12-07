import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl, trackConversionEvent } from "../utils/whatsapp";

export function Navbar() {
  const { brand, nav } = clientConfig;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleWhatsAppClick = () => {
    trackConversionEvent("whatsapp_click", { location: "navbar" });
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "bg-bg-primary/92 backdrop-blur-md border-b border-text-primary/10"
          : "bg-bg-primary"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-baseline gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="font-serif text-2xl font-medium tracking-tight text-text-primary">
            {brand.name}
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.2em] text-text-muted sm:inline">
            {brand.subtitle}
          </span>
        </a>

        {/* Navegación Desktop */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-text-muted transition-colors duration-150 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent-text transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Turnos</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* Botón menú móvil */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-text-primary/15 text-text-primary transition-transform duration-150 active:scale-[0.96] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable limpio */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menú móvil"
          className="border-t border-text-primary/10 bg-bg-primary px-4 pb-6 pt-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-text-primary/8 py-2.5 font-serif text-2xl text-text-primary"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-text-muted">{brand.hours}</p>
        </nav>
      )}
    </header>
  );
}
