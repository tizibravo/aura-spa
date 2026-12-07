import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl, trackConversionEvent } from "../utils/whatsapp";
import { EASE_OUT } from "./MotionPrimitives";

export function Hero() {
  const { hero, brand } = clientConfig;
  const [selectedChip, setSelectedChip] = useState(hero.quickChips[0] || "");
  const shouldReduceMotion = useReducedMotion();

  const customMessage = selectedChip
    ? `Hola ${brand.name}, quisiera consultar disponibilidad y valores para ${selectedChip}.`
    : undefined;

  const handlePrimaryClick = () => {
    trackConversionEvent("whatsapp_click", {
      location: "hero",
      treatment: selectedChip || "general",
    });
  };

  return (
    <section className="relative overflow-hidden bg-bg-primary pt-4 pb-12 sm:pt-8 sm:pb-16 lg:min-h-[calc(100dvh-72px)] lg:flex lg:items-center">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Columna Editorial Izquierda (pisa sutilmente sobre la foto en desktop) */}
          <div className="relative z-10 lg:col-span-7 lg:-mr-12">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-bg-secondary px-3.5 py-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-text-muted">
                {hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
              className="font-serif text-[clamp(2.65rem,6vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.03em] text-text-primary"
            >
              {hero.headlineStart}{" "}
              <span className="italic font-normal text-accent">
                {hero.headlineItalic}
              </span>{" "}
              {hero.headlineEnd}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
              className="mt-4 max-w-[54ch] text-base leading-relaxed text-text-muted sm:text-lg"
            >
              {hero.subheadline}
            </motion.p>

            {/* Chips táctiles de selección rápida */}
            <div className="mt-5">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">
                Elegí una consulta rápida:
              </p>
              <div
                role="group"
                aria-label="Selección rápida de tratamiento"
                className="flex flex-wrap gap-2"
              >
                {hero.quickChips.map((chip) => {
                  const isActive = selectedChip === chip;
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setSelectedChip(chip)}
                      className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? "bg-text-primary text-bg-primary"
                          : "bg-bg-secondary text-text-primary hover:bg-text-primary/10"
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTAs visibles sin scrollear en móvil */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl(customMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handlePrimaryClick}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-text transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#tratamientos"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-text-primary/20 px-5 py-3 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-text-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>

            <p className="mt-4 text-xs text-text-muted">
              {hero.trustNote} · <span className="font-medium text-text-primary">{brand.city}</span>
            </p>
          </div>

          {/* Columna Derecha: Fotografía Vertical en Arco Editorial (CLS = 0) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT }}
              className="mx-auto max-w-md lg:max-w-none"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-2xl bg-bg-secondary">
                <img
                  src={hero.image.url}
                  alt={hero.image.alt}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
