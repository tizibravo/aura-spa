import { clientConfig } from "../data/clientConfig";

/**
 * Construye una URL oficial de wa.me con mensaje codificado
 * y adjunta parámetros UTM si el usuario llegó desde una campaña.
 */
export function buildWhatsAppUrl(customMessage) {
  const cleanPhone = String(clientConfig.brand.whatsappNumber || "").replace(/\D/g, "");
  let finalMessage =
    customMessage ||
    `Hola ${clientConfig.brand.name}, quisiera consultar por un turno.`;

  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");
    const utmCampaign = params.get("utm_campaign");

    if (utmSource || utmCampaign) {
      const tag = [utmSource, utmCampaign].filter(Boolean).join(" / ");
      finalMessage += ` (Ref: ${tag})`;
    }
  }

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(finalMessage)}`;
}

/**
 * Hook de medición listo para conectar GA4 (gtag) o Meta Pixel (fbq)
 * sin romper si los scripts todavía no están instalados.
 */
export function trackConversionEvent(eventName, payload = {}) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, payload);
  }
}
