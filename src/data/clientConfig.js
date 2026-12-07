// ============================================================================
// TEMPLATE BASE #1 — CENTRO ESTÉTICO, COSMIATRÍA Y BIENESTAR
// Única fuente de verdad: personalizá este archivo en 15 minutos por cliente.
// Presupuesto estricto: 5 fotografías reales (reemplazar URLs de Unsplash
// por las fotos finales del cliente antes de publicar).
// ============================================================================

export const clientConfig = {
  theme: {
    bgPrimary: "#F5F1EB",      // Crema piedra cálido (60%)
    bgSecondary: "#EAE3D8",    // Arena suave para superficies y chips (30%)
    bgDark: "#1F2922",         // Verde bosque profundo para bloques a sangre
    textPrimary: "#1C1917",    // Carbón orgánico (contraste > 14:1)
    textMuted: "#57534E",      // Piedra tostada (contraste > 6:1)
    accent: "#A65D43",         // Terracota arcilla (10% CTAs, contraste > 4.8:1)
    accentText: "#FAF8F5",     // Marfil claro sobre acento
  },

  brand: {
    name: "AUREA",
    subtitle: "Cosmiatría & Estética Integral",
    monogram: "AE",
    city: "Pergamino, Buenos Aires",
    addressShort: "Zona Centro · Atención con turno previo",
    hours: "Lunes a Sábado · 09:00 a 20:00 hs",
    whatsappNumber: "5492477000000", // Formato internacional sin + ni espacios
    instagramHandle: "@aurea.cosmiatria",
    instagramUrl: "https://instagram.com",
    mapsUrl: "https://maps.google.com",
  },

  nav: [
    { label: "Tratamientos", href: "#tratamientos" },
    { label: "Jornadas", href: "#jornadas" },
    { label: "El Espacio", href: "#espacio" },
    { label: "Preguntas", href: "#preguntas" },
  ],

  hero: {
    eyebrow: "Gabinete de Cosmiatría & Bienestar",
    headlineStart: "Piel saludable,",
    headlineItalic: "resultados reales",
    headlineEnd: "sin prisa.",
    subheadline:
      "Protocolos faciales y corporales personalizados con diagnóstico previo, activos dermatológicos y aparatología de última generación.",
    primaryCtaLabel: "Reservar diagnóstico por WhatsApp",
    secondaryCtaLabel: "Explorar tratamientos",
    // [FOTO 1/5 — HERO VERTICAL EN ARCO: reemplazar por foto real del gabinete o retrato editorial]
    image: {
      url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
      alt: "Tratamiento facial cosmiátrico en gabinete luminoso",
    },
    quickChips: [
      "Limpieza Facial Profunda",
      "Depilación Definitiva",
      "Dermapen & Activos",
      "Masaje Descontracturante",
    ],
    trustNote: "Evaluación inicial sin cargo · Atención personalizada 1 a 1",
  },

  treatmentsSection: {
    eyebrow: "Especialidades",
    titleRegular: "Protocolos diseñados",
    titleItalic: "a medida de tu piel",
    description:
      "Cada sesión comienza con una lectura de biotipo cutáneo para combinar principios activos y tecnología según tu objetivo.",
    // [FOTOS 2/5 y 3/5 — ALTERNAN EN LA COLUMNA STICKY SEGÚN EL TRATAMIENTO ACTIVO]
    images: {
      facial: {
        url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=85",
        alt: "Protocolo de cosmiatría facial y cuidado de la piel",
      },
      body: {
        url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=85",
        alt: "Tratamiento corporal y bienestar sensorial en cabina",
      },
    },
    items: [
      {
        number: "01",
        categoryKey: "facial",
        categoryLabel: "Cosmiatría Facial",
        title: "Higiene Facial Profunda & Renovación",
        duration: "60 min",
        summary:
          "Extracción controlada, punta de diamante o peeling enzimático suave y máscara descongestiva con ácido hialurónico.",
        includes: [
          "Diagnóstico con lámpara de Wood",
          "Extracción atraumática + alta frecuencia",
          "Bruma calmante y fotoprotección final",
        ],
        whatsappMessage:
          "Hola, quisiera consultar disponibilidad para Higiene Facial Profunda & Renovación.",
      },
      {
        number: "02",
        categoryKey: "facial",
        categoryLabel: "Bioestimulación",
        title: "Dermapen & Cóctel de Activos",
        duration: "50 min",
        summary:
          "Micropunción controlada para estimular colágeno propio, mejorar textura, marcas post-acné y luminosidad uniforme.",
        includes: [
          "Activos estériles (niacinamida, péptidos o vitamina C)",
          "Protocolo post-sesión de recuperación",
          "Seguimiento domiciliario",
        ],
        whatsappMessage:
          "Hola, me interesa recibir información y turnos para Dermapen & Cóctel de Activos.",
      },
      {
        number: "03",
        categoryKey: "body",
        categoryLabel: "Aparatología",
        title: "Depilación Láser Soprano Ice",
        duration: "30 a 45 min",
        summary:
          "Sesiones rápidas, seguras y prácticamente indoloras aptas para todo fototipo de piel durante todo el año.",
        includes: [
          "Cabezal refrigerado de contacto continuo",
          "Zonas individuales o packs combinados",
          "Control de evolución sesión a sesión",
        ],
        whatsappMessage:
          "Hola, quisiera consultar fechas y zonas para Depilación Láser.",
      },
      {
        number: "04",
        categoryKey: "body",
        categoryLabel: "Corporal & Drenaje",
        title: "Drenaje Linfático Manual & Modelado",
        duration: "60 min",
        summary:
          "Maniobras rítmicas suaves destinadas a reducir retención de líquidos, aliviar pesadez y mejorar la circulación.",
        includes: [
          "Evaluación previa de zonas a trabajar",
          "Aceites vegetales neutros de primera presión",
          "Recomendaciones de hidratación post-sesión",
        ],
        whatsappMessage:
          "Hola, quisiera consultar turnos para Drenaje Linfático Manual.",
      },
      {
        number: "05",
        categoryKey: "facial",
        categoryLabel: "Mirada & Cejas",
        title: "Lifting de Pestañas & Perfilado Orgánico",
        duration: "45 min",
        summary:
          "Curvatura natural desde la raíz con nutrición de queratina y diseño de cejas respetando la estructura ósea.",
        includes: [
          "Tinte hipoalergénico opcional",
          "Nutrición profunda con keratina",
          "Duración estimada de 6 a 8 semanas",
        ],
        whatsappMessage:
          "Hola, quiero consultar turnos para Lifting de Pestañas & Perfilado.",
      },
    ],
  },

  specialEvent: {
    eyebrow: "Jornada Especial · Cupos Limitados",
    badge: "Próxima fecha confirmada",
    titleRegular: "Jornada Mensual de",
    titleItalic: "Depilación Láser",
    description:
      "Reservá tu bloque horario con anticipación. Packs promocionales por 3 o más zonas y evaluación previa incluida antes de iniciar.",
    highlights: [
      { label: "Modalidad", value: "Turnos puntuales cada 20 min" },
      { label: "Beneficio", value: "20% OFF en packs de 3 zonas" },
      { label: "Reserva", value: "Sin seña previa · Confirmación directa" },
    ],
    ctaLabel: "Reservar cupo para la jornada",
    whatsappMessage:
      "Hola, quiero reservar un cupo para la próxima Jornada de Depilación Láser. ¿Qué horarios quedan disponibles?",
    // [FOTO 4/5 — BLOQUE OSCURO A SANGRE: reemplazar por foto de aparatología o detalle de cabina]
    image: {
      url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
      alt: "Equipamiento estético profesional en cabina privada",
    },
  },

  about: {
    eyebrow: "Sobre el Espacio",
    titleRegular: "Un gabinete pensado para",
    titleItalic: "bajar el ritmo",
    bio: "Soy Licenciada en Cosmiatría y Estética Corporal. Creé este espacio lejos de la lógica industrial de los centros masivos: acá cada turno tiene su tiempo real, sin esperas ni protocolos estandarizados.",
    quote:
      "La mejor estética es la que respeta la biología de tu piel y se nota en cómo te sentís todos los días.",
    credentials: [
      { value: "+6 años", label: "De experiencia clínica" },
      { value: "1 a 1", label: "Atención exclusiva por turno" },
      { value: "100%", label: "Activos dermatológicos certificados" },
    ],
    instagramCta: "Ver trabajos y gabinete en Instagram",
    // [FOTO 5/5 — RETRATO PROFESIONAL O GABINETE PRINCIPAL: reemplazar por foto real de la profesional]
    image: {
      url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85",
      alt: "Especialista en cosmiatría en su gabinete de atención",
    },
  },

  booking: {
    eyebrow: "Turnos & Consultas",
    titleRegular: "Armá tu consulta",
    titleItalic: "en 10 segundos",
    description:
      "Elegí el tratamiento y tu preferencia horaria: abrimos WhatsApp con el mensaje listo para confirmarte disponibilidad.",
    zonesOrFocusOptions: [
      "Rostro completo",
      "Zonas corporales / Láser",
      "Consulta de diagnóstico",
      "Gift Card para regalar",
    ],
    timePreferences: [
      "Por la mañana (09 a 13 hs)",
      "Por la tarde (14 a 20 hs)",
      "Sábados",
    ],
    submitLabel: "Enviar consulta por WhatsApp",
    faqs: [
      {
        question: "¿Necesito una evaluación previa antes de hacerme un tratamiento?",
        answer:
          "En todos los protocolos faciales realizamos un diagnóstico de 10 minutos al inicio de la primera sesión para adaptar los ácidos y activos a tu tipo de piel sin costo adicional.",
      },
      {
        question: "¿Cómo debo prepararme para la jornada de depilación láser?",
        answer:
          "Solo debés rasurar la zona con maquinita 24 horas antes de asistir, evitar exponerte al sol directo 48 horas previas y acudir con la piel limpia, sin cremas ni desodorante.",
      },
      {
        question: "¿Con cuánta anticipación conviene reservar turno?",
        answer:
          "Para turnos semanales recomendamos escribir con 3 a 5 días de anticipación. Para las Jornadas de Láser los cupos suelen completarse una semana antes.",
      },
      {
        question: "¿Qué medios de pago aceptan?",
        answer:
          "Efectivo, transferencia bancaria y tarjetas de débito o crédito. En packs de sesiones múltiples podés abonar sesión por sesión.",
      },
    ],
  },

  footer: {
    tagline: "Cuidado cosmiátrico honesto, tecnología segura y tiempo dedicado.",
    legalNote: "Todos los derechos reservados.",
  },
};
