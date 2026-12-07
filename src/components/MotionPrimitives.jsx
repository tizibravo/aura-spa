import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

// Curvas calibradas (Emil Kowalski / diseño editorial)
export const EASE_OUT = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT = [0.77, 0, 0.175, 1];
export const TACTILE_SPRING = {
  type: "spring",
  stiffness: 450,
  damping: 32,
};

/**
 * IntroLoader editorial breve (0.6 s).
 * No bloquea el scroll del documento ni retrasa el LCP.
 */
export function IntroLoader({ monogram, brandName }) {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = shouldReduceMotion ? 180 : 600;
    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: "0%" }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.2, ease: "easeOut" } }
              : {
                  y: "-100%",
                  transition: { duration: 0.55, ease: EASE_IN_OUT },
                }
          }
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-dark text-bg-primary pointer-events-none"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-serif italic text-4xl md:text-5xl tracking-tight text-bg-primary">
              {monogram}
            </span>
            <span className="text-[11px] uppercase tracking-[0.26em] text-bg-secondary/70">
              {brandName}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Interacción ligada al scroll #1:
 * Revelado por máscara tipográfica (y: "100%" -> "0%") sin tocar layout.
 */
export function MaskedHeading({ children, className = "", as = "h2" }) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 65%"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.15, 0.85, 1]);

  const Tag = as;

  return (
    <Tag ref={ref} className={`overflow-hidden ${className}`}>
      <motion.span
        style={shouldReduceMotion ? { opacity } : { y, opacity }}
        className="block will-change-transform"
      >
        {children}
      </motion.span>
    </Tag>
  );
}

/**
 * Interacción ligada al scroll #2:
 * Parallax vertical interno dentro de un marco con overflow-hidden (CLS = 0).
 */
export function ParallaxImage({
  src,
  alt,
  aspectClass = "aspect-[4/5]",
  containerClass = "",
  priority = false,
}) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-bg-secondary ${aspectClass} ${containerClass}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        style={shouldReduceMotion ? undefined : { y, scale: 1.12 }}
        className="h-full w-full object-cover will-change-transform"
      />
    </div>
  );
}

/**
 * Interacción ligada al scroll #3:
 * Contenedor oscuro a sangre que se expande sutilmente al entrar en viewport.
 */
export function ExpandingDarkSection({ id, children, className = "" }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 90%", "start 40%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <section id={id} ref={sectionRef} className="px-2 sm:px-4 md:px-6">
      <motion.div
        style={shouldReduceMotion ? undefined : { scale }}
        className={`rounded-3xl bg-bg-dark text-bg-primary overflow-hidden will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
