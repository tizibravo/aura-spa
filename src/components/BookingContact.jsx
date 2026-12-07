import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Clock, MapPin } from "lucide-react";
import { clientConfig } from "../data/clientConfig";
import { buildWhatsAppUrl, trackConversionEvent } from "../utils/whatsapp";
import { MaskedHeading } from "./MotionPrimitives";

export function BookingContact({ preselectedTreatment }) {
  const { booking, treatmentsSection, brand } = clientConfig;

  const treatmentOptions = treatmentsSection.items.map((t) => t.title);
  const [selectedTreatment, setSelectedTreatment] = useState(
    treatmentOptions[0] || ""
  );
  const [selectedFocus, setSelectedFocus] = useState(
    booking.zonesOrFocusOptions[0] || ""
  );
  const [selectedTime, setSelectedTime] = useState(
    booking.timePreferences[0] || ""
  );
  const [clientName, setClientName] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    if (preselectedTreatment) {
      setSelectedTreatment(preselectedTreatment);
    }
  }, [preselectedTreatment]);

  const composedMessage = [
    `Hola ${brand.name},`,
    clientName.trim() ? `soy ${clientName.trim()}.` : null,
    `Quisiera consultar por: *${selectedTreatment}*`,
    selectedFocus ? `(${selectedFocus}).` : null,
    selectedTime ? `Preferencia horaria: ${selectedTime}.` : null,
  ]
    .filter(Boolean)
    .join(" ");

  const handleSubmit = (e) => {
    e.preventDefault();
    trackConversionEvent("whatsapp_click", {
      location: "booking_builder",
      treatment: selectedTreatment,
      focus: selectedFocus,
    });
    window.open(buildWhatsAppUrl(composedMessage), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="preguntas"
      className="border-t border-text-primary/10 bg-bg-secondary/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Columna Izquierda: Selector Inteligente de Turnos por WhatsApp */}
          <div className="lg:col-span-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
              {booking.eyebrow}
            </span>

            <MaskedHeading className="mt-2 font-serif text-[clamp(2.2rem,4.2vw,3.4rem)] font-normal leading-[1.04] tracking-[-0.025em] text-text-primary">
              {booking.titleRegular}{" "}
              <span className="italic">{booking.titleItalic}</span>
            </MaskedHeading>

            <p className="mt-3 max-w-[50ch] text-sm leading-relaxed text-text-muted sm:text-base">
              {booking.description}
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-7 rounded-2xl bg-bg-primary p-6 sm:p-8"
            >
              {/* Paso 1: Tratamiento */}
              <div>
                <label
                  htmlFor="treatment-select"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-text-muted"
                >
                  1. Tratamiento de interés
                </label>
                <select
                  id="treatment-select"
                  value={selectedTreatment}
                  onChange={(e) => setSelectedTreatment(e.target.value)}
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-text-primary/15 bg-bg-secondary/50 px-3.5 py-2.5 text-sm font-medium text-text-primary focus:border-accent focus:outline-none"
                >
                  {treatmentOptions.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Paso 2: Zona o enfoque */}
              <div className="mt-5">
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
                  2. Zona o modalidad
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {booking.zonesOrFocusOptions.map((option) => {
                    const active = selectedFocus === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedFocus(option)}
                        className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 active:scale-[0.97] ${
                          active
                            ? "bg-text-primary text-bg-primary"
                            : "bg-bg-secondary text-text-primary hover:bg-text-primary/10"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Paso 3: Franja horaria */}
              <div className="mt-5">
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
                  3. Preferencia horaria
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {booking.timePreferences.map((pref) => {
                    const active = selectedTime === pref;
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setSelectedTime(pref)}
                        className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 active:scale-[0.97] ${
                          active
                            ? "bg-text-primary text-bg-primary"
                            : "bg-bg-secondary text-text-primary hover:bg-text-primary/10"
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Paso 4: Nombre opcional */}
              <div className="mt-5">
                <label
                  htmlFor="client-name"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-text-muted"
                >
                  4. Tu nombre (opcional)
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ej. Camila"
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-text-primary/15 bg-bg-secondary/50 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              {/* Vista previa sutil del mensaje */}
              <div className="mt-5 rounded-xl bg-bg-secondary/65 p-3.5 text-xs leading-relaxed text-text-muted">
                <span className="font-semibold text-text-primary">Mensaje listo: </span>
                “{composedMessage}”
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-text transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{booking.submitLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Columna Derecha: Objeciones Frecuentes + Ubicación */}
          <div className="lg:col-span-6 lg:pt-12">
            <h3 className="font-serif text-2xl font-medium text-text-primary sm:text-3xl">
              Antes de tu primera sesión
            </h3>

            <div className="mt-5 divide-y divide-text-primary/12 border-y border-text-primary/12">
              {booking.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span className="text-sm sm:text-base">{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 pr-6 text-sm leading-relaxed text-text-muted">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bloque de Ubicación y Horarios */}
            <div className="mt-8 rounded-2xl bg-bg-primary p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    {brand.city}
                  </p>
                  <p className="mt-0.5 text-sm text-text-muted">
                    {brand.addressShort}
                  </p>
                  <a
                    href={brand.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent("map_click", { location: "contact" })
                    }
                    className="mt-2 inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:opacity-80"
                  >
                    <span>Ver ubicación en Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 border-t border-text-primary/10 pt-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-sm text-text-muted">{brand.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
