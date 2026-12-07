import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl, trackConversionEvent } from "../utils/whatsapp";
import { ExpandingDarkSection, ParallaxImage } from "./MotionPrimitives";

export function SpecialEvent() {
  const { specialEvent } = clientConfig;

  const handleEventClick = () => {
    trackConversionEvent("whatsapp_click", {
      location: "special_event",
      event_title: `${specialEvent.titleRegular} ${specialEvent.titleItalic}`,
    });
  };

  return (
    <ExpandingDarkSection id="jornadas" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna de Contenido Editorial */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-bg-primary/20 px-3.5 py-1.5">
              <CalendarCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-bg-secondary/90">
                {specialEvent.eyebrow}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-[clamp(2.35rem,4.6vw,4rem)] font-normal leading-[1.02] tracking-[-0.025em] text-bg-primary">
              {specialEvent.titleRegular}{" "}
              <span className="italic text-bg-secondary">
                {specialEvent.titleItalic}
              </span>
            </h2>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-bg-secondary/80 sm:text-lg">
              {specialEvent.description}
            </p>

            {/* Destacados de la jornada */}
            <dl className="mt-8 grid grid-cols-1 gap-5 border-y border-bg-primary/15 py-6 sm:grid-cols-3">
              {specialEvent.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-bg-secondary/65">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 font-serif text-xl font-medium text-bg-primary">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl(specialEvent.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleEventClick}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-text transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{specialEvent.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <span className="text-xs uppercase tracking-[0.16em] text-bg-secondary/70 sm:pl-2">
                {specialEvent.badge}
              </span>
            </div>
          </div>

          {/* Columna Fotográfica con Parallax (Foto 4/5) */}
          <div className="lg:col-span-5">
            <ParallaxImage
              src={specialEvent.image.url}
              alt={specialEvent.image.alt}
              aspectClass="aspect-[4/5]"
              containerClass="rounded-2xl"
            />
          </div>
        </div>
      </div>
    </ExpandingDarkSection>
  );
}
