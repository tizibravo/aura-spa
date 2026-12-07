import { ArrowUpRight } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { trackConversionEvent } from "../utils/whatsapp";
import { MaskedHeading, ParallaxImage } from "./MotionPrimitives";

export function About() {
  const { about, brand } = clientConfig;

  return (
    <section id="espacio" className="bg-bg-primary py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Collage Asimétrico Izquierdo: Foto Principal + Tarjeta de Cita Superpuesta (Foto 5/5) */}
          <div className="relative lg:col-span-6">
            <div className="w-full sm:w-[88%]">
              <ParallaxImage
                src={about.image.url}
                alt={about.image.alt}
                aspectClass="aspect-[4/5]"
                containerClass="rounded-2xl"
              />
            </div>

            <blockquote className="relative z-10 -mt-10 ml-4 rounded-2xl bg-bg-secondary p-6 sm:-mt-16 sm:ml-auto sm:max-w-sm sm:p-7">
              <p className="font-serif italic text-xl leading-snug text-text-primary sm:text-2xl">
                “{about.quote}”
              </p>
              <footer className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-text-muted">
                {brand.name} · {brand.city}
              </footer>
            </blockquote>
          </div>

          {/* Columna Editorial Derecha */}
          <div className="lg:col-span-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
              {about.eyebrow}
            </span>

            <MaskedHeading className="mt-2 font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] font-normal leading-[1.04] tracking-[-0.025em] text-text-primary">
              {about.titleRegular}{" "}
              <span className="italic">{about.titleItalic}</span>
            </MaskedHeading>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-text-muted sm:text-lg">
              {about.bio}
            </p>

            {/* Métricas reales del estudio */}
            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-text-primary/12 py-6">
              {about.credentials.map((cred) => (
                <div key={cred.label}>
                  <dt className="font-serif text-2xl font-medium text-text-primary sm:text-3xl">
                    {cred.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-text-muted">
                    {cred.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent("instagram_click", { location: "about" })
                }
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-text-primary/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-text-primary transition-colors duration-150 hover:border-text-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {/* SVG propio para marca Instagram */}
                <svg
                  className="h-4 w-4 text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{about.instagramCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
