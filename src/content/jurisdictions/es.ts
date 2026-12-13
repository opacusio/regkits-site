/**
 * ES content for all three jurisdiction detail pages. Facts mirror the source
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "eu-ai-act": {
    data: {
      badge: "Actualizado: diciembre de 2026 · refleja la AI Omnibus (Reglamento 2026/1744)",
      title: "EU AI Act para pequeños equipos SaaS: qué se aplica y cuándo",
      subtitle:
        "Un mapa en lenguaje llano de la Ley de IA de la UE (Reglamento (UE) 2024/1689) tras la AI Omnibus — los plazos que importan para chatbots, contenido generado por IA y usos de alto riesgo, y plantillas que le permiten implantarlo todo en una tarde sin contrato con un despacho de abogados.",
      ogImage: "/og/og-eu.png",
      sections: [
        {
          h2: "Los plazos que importan (2025–2028)",
          bullets: [
            "Desde el 02.02.2025 — alfabetización en IA (art. 4) y prohibición de prácticas prohibidas (art. 5): puntuación social, reconocimiento de emociones en el trabajo y la educación, raspado indiscriminado de imágenes faciales y más.",
            "Desde el 02.08.2025 — obligaciones para modelos de propósito general (GPAI): documentación técnica, política de derechos de autor, resúmenes de datos de entrenamiento.",
            "Desde el 02.08.2026 — transparencia del art. 50: los chatbots deben informar de que el usuario habla con una IA; los sistemas de reconocimiento emocional y categorización biométrica deben avisar a las personas expuestas; los deepfakes deben divulgarse.",
            "Desde el 02.12.2026 — el marcado legible por máquina del contenido de IA (art. 50(2)) se aplica a los sistemas ya comercializados; además, una nueva práctica prohibida (generación por IA de imágenes íntimas sin consentimiento y material de abuso infantil).",
            "02.12.2027 — se aplican las obligaciones de alto riesgo (Anexo III): gestión de riesgos, gobernanza de datos, registros, supervisión humana, evaluación de conformidad. Aplazado del 02.08.2026 por la AI Omnibus.",
            "02.08.2028 — IA de alto riesgo integrada en productos regulados (Anexo I).",
          ],
        },
        {
          h2: "Lo que un equipo SaaS pequeño debe hacer ahora",
          bullets: [
            "Inventarie cada función de IA que publique o utilice y registre el proveedor de cada modelo.",
            "Cribre cada caso de uso contra la lista de prácticas prohibidas del art. 5 y documente la revisión.",
            "Si tiene un chatbot, añada el aviso de interacción con IA; si publica imágenes, audio o vídeo generados por IA, añada marcado legible por máquina y etiquetas visibles (art. 50).",
            "Imparta formación de alfabetización en IA al personal que opere o supervise IA y conserve los registros (art. 4).",
            "Si su sistema encaja en el Anexo III (empleo, crédito, educación, servicios esenciales), empiece ya el análisis de brechas: hasta el 02.12.2027 hay menos margen del que parece.",
          ],
        },
        {
          h2: "Multas",
          paragraphs: [
            "Hasta 35 M€ o el 7 % de la facturación mundial por prácticas prohibidas; hasta 15 M€ o el 3 % por la mayoría de las demás obligaciones. Los límites inferiores se aplican a pymes y proveedores pequeños — pero una exposición a escala de 15 M€ es existencial para un equipo pequeño; por eso la disciplina documental importa más que la prosa jurídica.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El EU AI Act Kit Core (149 $) es un paquete de documentos de autoservicio: un pack de divulgación y etiquetado del art. 50 (aviso de chatbot listo para pegar, etiquetas de contenido de IA), un registro de sistemas de IA, una lista de verificación del cribado del art. 5, formación de alfabetización en IA con test y certificados, y una plantilla de solicitud de documentación GPAI al proveedor. Word/PDF + Excel, 2–4 horas para completar, licencia para una empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "¿Se aplica el EU AI Act a mi SaaS si mi empresa está fuera de la UE?",
          a: "Sí. El Reglamento se aplica a los proveedores que introducen sistemas de IA en el mercado de la UE y a los implantadores cuyo resultado se usa en la UE. Si sus clientes están en la UE, está dentro del ámbito de aplicación sin importar dónde esté constituida.",
        },
        {
          q: "¿Es obligatorio el aviso del chatbot desde agosto de 2026?",
          a: "Sí — el art. 50(1) se aplica desde el 02.08.2026: hay que informar a los usuarios de que interactúan con un sistema de IA, salvo que resulte evidente para una persona atenta. La AI Omnibus no aplazó ese deber; solo movió al 02.12.2026 el plazo del marcado legible por máquina para sistemas ya en el mercado.",
        },
        {
          q: "¿Qué cambió exactamente la AI Omnibus?",
          a: "Publicada en el Diario Oficial el 24.07.2026 (Reglamento 2026/1744): las obligaciones de alto riesgo (Anexo III) pasan al 02.12.2027 y los sistemas integrados del Anexo I al 02.08.2028; una nueva práctica prohibida (generadores de imágenes íntimas sin consentimiento/CSAM) se aplica desde el 02.12.2026; la alfabetización en IA se suaviza a un deber de apoyar la alfabetización del personal.",
        },
        {
          q: "¿Necesito ya una evaluación de conformidad?",
          a: "Solo si su sistema es de alto riesgo (Anexo III o Anexo I). La mayoría del SaaS — chatbots, generación de contenido, recomendaciones — es de riesgo limitado y exige medidas de transparencia, no evaluación de conformidad. Ejecute el comprobador gratuito para ver en qué clase cae su caso de uso.",
        },
        {
          q: "¿Cuáles son las sanciones?",
          a: "Multas administrativas de hasta 35 M€ o el 7 % de la facturación mundial por prácticas prohibidas, hasta 15 M€ o el 3 % por la mayoría de las demás infracciones, con límites inferiores para pymes y proveedores pequeños. Las autoridades de los Estados miembros vigilan desde el 02.08.2026.",
        },
      ],
      cta: {
        title: "Implante el art. 50 en una tarde",
        text: "Plantillas, un generador de avisos para chatbot y el comprobador gratuito — empiece con la autoevaluación gratuita y compre el kit cuando esté listo para rellenar los documentos.",
        primaryLabel: "EU AI Act Kit Core — 149 $",
        primaryHref: "/landing/en/#pricing-en",
        checkerLabel: "Primero la comprobación gratuita",
        telegramNote: "Seguimos los cambios de la normativa de IA a diario —",
        telegramLabel: "Resumen de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("eu-ai-act", "es"),
        { href: "/tools/chatbot-disclosure", label: "Generador de aviso para chatbot" },
        { href: "/tools/deadline-calculator", label: "Calculadora de plazos" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoramiento jurídico. Las fechas reflejan la AI Omnibus (Reglamento (UE) 2026/1744) a diciembre de 2026 — verifique el texto vigente antes de fiarse de un plazo concreto.",
    },
    meta: {
      title: "EU AI Act en español: plazos, obligaciones, plantillas (2026–2028)",
      description:
        "EU AI Act tras la AI Omnibus: qué se aplica a chatbots y contenido de IA desde el 02.08.2026, plazos de alto riesgo (02.12.2027 / 02.08.2028), multas y plantillas para implantar el art. 50 en una tarde.",
    },
  },

  "243-fz": {
    data: {
      badge: "Actualizado: diciembre de 2026 · Ley 243-FZ, con la capa de la 152-FZ",
      title: "Ley federal rusa 243-FZ y marcado de contenido de IA: qué debe hacer un sitio web o SaaS",
      subtitle:
        "Un mapa en lenguaje llano de las obligaciones de la Ley Federal rusa n.º 243-FZ sobre inteligencia artificial y de la capa de datos personales de la 152-FZ — con fechas, sin pánico y con plantillas listas que se rellenan en una tarde.",
      ogImage: "/og/og-ru.png",
      sections: [
        {
          h2: "Fechas clave",
          bullets: [
            "01.09.2026 — las normas marco de la 243-FZ están en vigor: el enfoque hacia los sistemas de IA, el registro y los requisitos básicos.",
            "01.03.2027 — marcado obligatorio del contenido de IA (art. 9 de la 243-FZ). Hasta esa fecha el marcado es un derecho del usuario; después, una obligación del titular del servicio y del sitio.",
            "Vigente ya, sin plazo — la capa de la 152-FZ: política de tratamiento de datos personales, formularios de consentimiento, notificación a Roskomnadzor para los operadores y localización de las bases de datos de ciudadanos rusos.",
            "Las normas de desarrollo (plantillas de clasificación, formularios de notificación) llegan por etapas — siga las actualizaciones para no tener que rehacer el trabajo.",
          ],
        },
        {
          h2: "Qué hacer ahora mismo",
          bullets: [
            "Elabore un registro de sistemas de IA: dónde usa IA — propia o de terceros, para qué, quién es el proveedor del modelo.",
            "Prepare la mecánica de marcado antes del 01.03.2027: dónde aparece contenido de IA en su sitio y su producto, cómo es la etiqueta y cómo se aplica automáticamente.",
            "Actualice su política de tratamiento de datos personales y los formularios de consentimiento; compruebe si la notificación a Roskomnadzor está presentada.",
            "Si el lanzamiento es nuevo, construya el marcado dentro del producto desde el principio: rehacerlo después del 01.03.2027 cuesta más.",
          ],
        },
        {
          h2: "Responsabilidad",
          paragraphs: [
            "Violar las reglas de marcado de contenido de IA y los defectos en el tratamiento de datos personales generan responsabilidad administrativa según el Código de Infracciones Administrativas de Rusia (KoAP): multas, órdenes de subsanación y, para ciertas infracciones de la 152-FZ, multas proporcionales a la facturación. El tipo concreto y la cuantía dependen de la infracción; revise la redacción vigente del KoAP antes de decidir.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El kit «243-FZ Start» (9 900 RUB) incluye un registro de sistemas de IA, una política de uso de IA, una lista de verificación de marcado y plantillas de notificación: Word/PDF + Excel, 2–4 horas para completar. El kit «152-FZ Site» (4 900 RUB) añade una política de privacidad web, formularios de consentimiento, la notificación a Roskomnadzor y una lista de verificación de la página. Ambos le permiten generar los documentos usted mismo siguiendo instrucciones paso a paso — sin los 4.000–20.000 RUB de un abogado.",
          ],
        },
      ],
      faq: [
        {
          q: "¿A quién afecta la 243-FZ?",
          a: "A todos los que crean o usan sistemas de IA en Rusia: sitios con contenido de IA, servicios con chatbots, SaaS con generación de contenido. Para la pequeña empresa la ley fija requisitos básicos sin endurecimientos sectoriales.",
        },
        {
          q: "¿Tengo que marcar el contenido de IA ya?",
          a: "Hasta el 01.03.2027 el marcado es un derecho del usuario, no una obligación del titular. Pero construya la mecánica con tiempo: después del 01.03.2027 la ausencia de marcado es infracción, y cambiar el producto a última hora cuesta más.",
        },
        {
          q: "¿Y la 152-FZ para un sitio normal?",
          a: "La capa de la 152-FZ lleva años en vigor: se necesita una política de tratamiento de datos personales actualizada, consentimiento para la recogida (cookies, formularios, analítica) y notificación a Roskomnadzor para los operadores. Es el motivo más habitual de reclamaciones a sitios web — y el más barato de corregir.",
        },
        {
          q: "¿Qué multas hay por no marcar?",
          a: "Las infracciones de las normas de IA y de datos personales conllevan multas administrativas según el KoAP ruso. Las cifras exactas dependen del tipo de infracción y de la redacción vigente del KoAP — el kit incluye una tabla de sanciones actualizada y el paquete de Monitorización la mantiene al día.",
        },
        {
          q: "¿Necesito abogado?",
          a: "Para un sitio típico o un SaaS pequeño — no: los kits traen documentos listos e instrucciones. El abogado hace falta para casos no estándar: scoring de clientes, datos médicos, algoritmos de RR. HH. — ahí empieza el régimen de alto riesgo.",
        },
      ],
      cta: {
        title: "Deje listo el marcado en una tarde",
        text: "Primero pase la comprobación gratuita — verá sus obligaciones por fechas. Después el kit: rellene las plantillas siguiendo las instrucciones.",
        primaryLabel: "Kit «243-FZ Start» — 9 900 RUB",
        primaryHref: "/pay/ru/",
        checkerLabel: "Comprobación gratuita",
        telegramNote: "Seguimos los cambios de la normativa de IA a diario —",
        telegramLabel: "Resumen de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("243-fz", "es"),
        { href: "/tools/ai-label", label: "Generador de etiquetas de contenido de IA" },
        { href: "/tools/deadline-calculator", label: "Calculadora de plazos" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoramiento jurídico. Fechas y requisitos a diciembre de 2026; verifique las redacciones vigentes de las leyes y normas de desarrollo antes de decidir.",
    },
    meta: {
      title: "Ley rusa 243-FZ: marcado de contenido de IA desde el 01.03.2027 — qué hacer",
      description:
        "243-FZ sobre IA y la capa 152-FZ: fechas clave (01.09.2026, 01.03.2027), registro de sistemas de IA, marcado de contenido de IA, política y consentimientos, notificación a Roskomnadzor. Plantillas y listas de verificación en el kit «243-FZ Start», 9 900 RUB.",
    },
  },

  "luat-ai-vn": {
    data: {
      badge: "Actualizado: diciembre de 2026 · Ley de IA 134/2025/QH15 + PDPL 91/2025/QH15",
      title: "Ley de IA de Vietnam 134/2025 y PDPL 91/2025: checklist para tu producto",
      subtitle:
        "Un mapa en español de las obligaciones de IA de Vietnam: clasificación de riesgos, transparencia de chatbots, etiquetado de contenido de IA, datos personales — con plazos concretos y plantillas listas para usar, sin abogado a partir de horas.",
      ogImage: "/og/og-vn.png",
      sections: [
        {
          h2: "Los plazos que importan",
          bullets: [
            "01.01.2026 — entra en vigor la PDPL 91/2025/QH15: el consentimiento como base jurídica principal, evaluaciones de impacto, 11 derechos del titular de los datos. La Ley de Industria de Tecnologías Digitales 71/2025/QH15 empieza a aplicar sus disposiciones de IA.",
            "01.03.2026 — entra en vigor la Ley de IA 134/2025/QH15: clasificar los sistemas por riesgo antes del lanzamiento, transparencia de chatbots, etiquetado de contenido de IA y deepfakes.",
            "01.05.2026 — entra en vigor el Decreto 142/2026/NĐ-CP (guía de implementación detallada).",
            "01.03.2027 — plazo de transición: los sistemas ya operativos antes del 01.03.2026 deben completar la clasificación de riesgos y notificar al regulador.",
          ],
        },
        {
          h2: "Qué hacer ahora mismo",
          bullets: [
            "Clasifique todos los sistemas de IA por nivel de riesgo (alto/medio/bajo) y conserve el expediente de clasificación.",
            "Revele los chatbots: el usuario debe saber que habla con una IA; etiquete el contenido generado por IA y los deepfakes.",
            "Revise los flujos de consentimiento según la PDPL: la amplia base de \"interés legítimo\" desapareció — hace falta consentimiento explícito para cada finalidad.",
            "Datos sensibles (salud, biometría, ubicación, finanzas, comportamiento en línea, imágenes de documentos de identidad): el consentimiento explícito es obligatorio según el Decreto 356/2025/NĐ-CP.",
            "Prepare el proceso de derechos de los titulares: confirmación en 2 días hábiles, respuesta en 7–10 días hábiles.",
            "Organizaciones extranjeras que traten grandes volúmenes de datos de personas en Vietnam: designen un punto de contacto en Vietnam.",
          ],
        },
        {
          h2: "Fiscalización",
          paragraphs: [
            "El fiscalizador principal es el Ministerio de Seguridad Pública (unidad A05) junto con los reguladores sectoriales. Violar la Ley de IA y la PDPL puede acarrear multas administrativas, la suspensión del sistema o servicio y otras sanciones. Para un equipo pequeño, el mayor riesgo es una queja de usuario sobre datos personales — construya pronto los registros de consentimiento y el proceso de derechos.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El kit en vietnamita para la Ley de IA 134/2025 + PDPL está en fase de finalización (revisado por un abogado vietnamita) — deje su correo para recibir el aviso de lanzamiento y el precio de lanzamiento. Mientras tanto: pase la comprobación gratuita para ver sus obligaciones por plazos y use el EU AI Act Kit Core (149 $) si atiende a clientes de la UE.",
          ],
        },
      ],
      faq: [
        {
          q: "¿La Ley de IA 134/2025 se aplica a productos pequeños?",
          a: "Sí. La ley se aplica a proveedores e implantadores de sistemas de IA en Vietnam, incluidos los equipos pequeños. La mayoría de las obligaciones actuales son de transparencia (chatbots, contenido de IA) y clasificación de riesgos — no la costosa evaluación de conformidad de los sistemas de alto riesgo.",
        },
        {
          q: "¿Mi chatbot tiene que avisar de que es una IA?",
          a: "Sí. Desde el 01.03.2026, los chatbots deben informar al usuario de que conversa con un sistema de IA, y el contenido generado por IA y los deepfakes deben etiquetarse. Es la obligación más directa y sencilla — hágala ya.",
        },
        {
          q: "¿Qué cambia la PDPL respecto a antes?",
          a: "La PDPL 91/2025 (en vigor desde el 01.01.2026) convierte el consentimiento en la base jurídica principal — desaparece la amplia base de \"interés legítimo\"; exige evaluaciones de impacto del tratamiento; establece 11 derechos del titular con plazos de respuesta concretos; los datos sensibles requieren consentimiento explícito.",
        },
        {
          q: "Nuestro sistema funcionaba antes del 01.03.2026 — ¿y ahora?",
          a: "Hay un periodo de transición hasta el 01.03.2027: completen la clasificación de riesgos y notifiquen al regulador. Los sistemas lanzados después del 01.03.2026 deben clasificarse antes del lanzamiento.",
        },
        {
          q: "¿Qué cuenta como datos sensibles?",
          a: "Salud, biometría, ubicación, finanzas, datos de comportamiento en línea, imágenes de documentos de identidad y credenciales de acceso — según el Decreto 356/2025/NĐ-CP. Su tratamiento exige consentimiento explícito; no puede esconderse en las condiciones generales.",
        },
      ],
      cta: {
        title: "Comprobación gratuita de 5 minutos",
        text: "Pase la comprobación para ver sus obligaciones con sus plazos. El kit en vietnamita llega pronto — deje su correo para recibir el aviso.",
        primaryLabel: "Hacer la comprobación gratuita",
        primaryHref: "/es",
        checkerLabel: "Ver el kit de la UE (EN)",
        telegramNote: "Seguimos los cambios de la normativa de IA a diario —",
        telegramLabel: "Resumen de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("luat-ai-vn", "es"),
        { href: "/tools/deadline-calculator", label: "Calculadora de plazos" },
        { href: "/tools/chatbot-disclosure", label: "Generador de aviso para chatbot" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoramiento jurídico. Los plazos y requisitos reflejan la situación a diciembre de 2026 — compruebe el texto vigente antes de decidir.",
    },
    meta: {
      title: "Ley de IA de Vietnam 134/2025 y PDPL 91/2025: plazos y checklist",
      description:
        "Vietnam: Ley de IA 134/2025/QH15 (en vigor 01.03.2026), PDPL 91/2025/QH15 (01.01.2026), Decreto 142/2026/NĐ-CP (01.05.2026). Clasificación de riesgos, transparencia de chatbots, etiquetado de contenido de IA, consentimiento PDPL — checklist en español.",
    },
  },
};

export default pages;
