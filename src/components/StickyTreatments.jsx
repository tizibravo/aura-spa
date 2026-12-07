import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl, trackConversionEvent } from "../utils/whatsapp";
import { MaskedHeading, EASE_OUT } from "./MotionPrimitives";

export function StickyTreatments({ onSelectTreatment }) {
  const { treatmentsSection } = clientConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const activeItem =
    treatmentsSection.items[activeIndex] || treatmentsSection.items[0];

  const activeImage =
    treatmentsSection.images[activeItem?.categoryKey] ||
    treatmentsSection.images.facial;

  const handleConsultClick = (item) => {
    trackConversionEvent("whatsapp_click", {
      location: "sticky_treatments",
      treatment: item.title,
    });
    if (onSelectTreatment) {
      onSelectTreatment(item.title);
    }
  };

  return (
    <section
      id="tratamientos"
      className="border-t border-text-primary/10 bg-bg-primary py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna Izquierda Sticky en Desktop */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
                {treatmentsSection.eyebrow}
              </span>

              <MaskedHeading className="mt-2 font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] font-normal leading-[1.04] tracking-[-0.025em] text-text-primary">
                {treatmentsSection.titleRegular}{" "}
                <span className="italic">{treatmentsSection.titleItalic}</span>
              </MaskedHeading>

              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-text-muted sm:text-base">
                {treatmentsSection.description}
              </p>

              {/* Vista previa fotográfica dinámica en Desktop (alterna entre 2 fotos reales) */}
              <div className="mt-8 hidden lg:block">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-bg-secondary">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeImage.url}
                      src={activeImage.url}
                      alt={activeImage.alt}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 1.04 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Lista Editorial Numerada (01 a 05) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-text-primary/12 border-y border-text-primary/12">
              {treatmentsSection.items.map((item, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <article
                    key={item.number}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group cursor-pointer py-6 transition-colors duration-200 sm:py-8 ${
                      isSelected ? "bg-bg-secondary/45 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-serif text-2xl sm:text-3xl transition-colors duration-150 ${
                            isSelected ? "italic text-accent" : "text-text-muted"
                          }`}
                        >
                          {item.number}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-text-muted">
                              {item.categoryLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {item.duration}
                            </span>
                          </div>

                          <h3 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-text-primary sm:text-3xl">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pl-0 sm:pl-12">
                      <p className="max-w-[56ch] text-sm leading-relaxed text-text-muted sm:text-base">
                        {item.summary}
                      </p>

                      {/* Qué incluye cada sesión */}
                      <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {item.includes.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs text-text-primary/85 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5">
                        <a
                          href={buildWhatsAppUrl(item.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleConsultClick(item);
                          }}
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-accent transition-transform duration-150 active:scale-[0.97] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                        >
                          <span>Consultar disponibilidad</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
