import { useEffect, useState } from "react";
import Lenis from "lenis";
import { clientConfig } from "./data/clientConfig";
import { IntroLoader } from "./components/MotionPrimitives";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { StickyTreatments } from "./components/StickyTreatments";
import { SpecialEvent } from "./components/SpecialEvent";
import { About } from "./components/About";
import { BookingContact } from "./components/BookingContact";
import { Footer } from "./components/Footer";

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState("");

  // Inyección dinámica de paleta y título desde clientConfig
  useEffect(() => {
    const root = document.documentElement;
    const { theme, brand } = clientConfig;

    root.style.setProperty("--theme-bg-primary", theme.bgPrimary);
    root.style.setProperty("--theme-bg-secondary", theme.bgSecondary);
    root.style.setProperty("--theme-bg-dark", theme.bgDark);
    root.style.setProperty("--theme-text-primary", theme.textPrimary);
    root.style.setProperty("--theme-text-muted", theme.textMuted);
    root.style.setProperty("--theme-accent", theme.accent);
    root.style.setProperty("--theme-accent-text", theme.accentText);

    document.title = `${brand.name} — ${brand.subtitle}`;
  }, []);

  // Scroll suave Lenis solo en desktop no táctil (>= 900px)
  useEffect(() => {
    const isDesktop = window.innerWidth >= 900;
    const isTouch =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isDesktop || isTouch || prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleSelectTreatment = (treatmentTitle) => {
    setSelectedTreatment(treatmentTitle);
  };

  return (
    <div className="min-h-dvh bg-bg-primary text-text-primary pb-16 md:pb-0">
      <IntroLoader
        monogram={clientConfig.brand.monogram}
        brandName={clientConfig.brand.name}
      />

      <Navbar />

      <main>
        <Hero />
        <StickyTreatments onSelectTreatment={handleSelectTreatment} />
        <SpecialEvent />
        <About />
        <BookingContact preselectedTreatment={selectedTreatment} />
      </main>

      <Footer />
    </div>
  );
}
