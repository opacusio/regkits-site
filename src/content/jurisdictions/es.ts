/**
 * ES content for all eight jurisdiction detail pages. Facts mirror the EN
 * source pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "us-ai-laws": {
    data: {
      badge:
        "Actualizado: diciembre de 2026 · Colorado SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA/AIVIA · NYC LL 144 · UT SB 149",
      title:
        "Leyes estatales de IA de EE. UU. para equipos pequeños: Colorado, California, Texas, Illinois, NYC — qué aplica, y cuándo",
      subtitle:
        "Todavía no hay ley federal de IA en EE. UU., pero los estados no esperan: deberes sobre decisiones consecuentes en Colorado desde el 01.01.2027, reglas de procedencia en California, prohibiciones en Texas desde el 01.01.2026, demandas colectivas por biometría en Illinois y auditorías de sesgo en NYC. Un único mapa de los deberes que afectan a un SaaS o negocio online pequeño — con plantillas listas para usar.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Las fechas que importan",
          bullets: [
            "Desde el 01.01.2026 rige Texas TRAIGA (HB 149): prohibiciones basadas en la intención (incitación a la autolesión o violencia, discriminación, deepfakes/CSAM de menores, infracción de derechos constitucionales), deberes de IA del gobierno; ejecución exclusiva del fiscal general, ventana de corrección de 60 días, multas de $10.000–12.000 (subsanables) / $80.000–200.000 (no subsanables) / $2.000–40.000 al día por violaciones continuadas.",
            "Desde el 01.01.2026 — California AB 2013: documentación pública de los datos de entrenamiento para modelos generativos publicados el 01.01.2022 o después; también rige el deber de evaluación de riesgos de la CPPA; California SB 53 añade un marco para modelos de frontera (≥ 10^26 FLOP).",
            "Desde el 02.08.2026 — California AI Transparency Act (SB 942, trasladada por AB 853): datos de procedencia, marcas latentes/visibles y deberes de detección para proveedores cubiertos — ampliada por SB 1000 (firmada el 30.09.2026): se elimina el umbral de 1 millón de usuarios y se añaden deberes de licenciatarios/plataformas para 2027–2028. $5.000 por violación.",
            "Desde 2024–2025 — Utah SB 149: divulgación de IA a petición en transacciones de consumo, divulgación proactiva para profesiones reguladas, multas de hasta $2.500; Utah HB 452 añade deberes para chatbots de salud mental; Illinois HB 3773 (desde el 01.01.2026) prohíbe la IA discriminatoria en el empleo y exige avisos.",
            "Vigente desde el 05.07.2023 — NYC Local Law 144: auditoría de sesgo independiente anual para herramientas automatizadas de decisión de empleo, publicación del resumen de resultados y aviso al candidato al menos 10 días hábiles antes del uso; multas DCWP de $500 la primera / $500–1.500 las siguientes, cada día una violación separada. Illinois BIPA (demandas colectivas privadas, $1.000–$5.000 por violación) rige desde 2008.",
            "Desde el 01.01.2027 — Colorado SB 26-189 (ADMT Act, firmada el 14.05.2026, sustituye a SB 24-205): documentación del desarrollador, aviso en el punto de interacción, explicación en lenguaje claro dentro de los 30 días tras un resultado adverso, derechos del consumidor a corregir datos y obtener revisión humana, conservación de registros 3 años; reglas del AG antes del 01.01.2027. El mismo día: Colorado HB 26-1263 (Ley de Seguridad de Chatbots) y deberes de chatbots de California SB 243; los deberes de aviso/opt-out ADMT de la CPPA también arrancan el 01.01.2027.",
          ],
        },
        {
          h2: "Qué hacer ahora mismo",
          bullets: [
            "Mapa su presencia en EE. UU.: dónde están sus usuarios, candidatos y empleados y qué dominios regulados toca — empleo, vivienda, crédito, seguros, educación, sanidad, servicios públicos esenciales.",
            "Revise primero los flujos biométricos: consentimiento escrito (Illinois BIPA), calendario de conservación y borrado, prohibición de vender biometría — es la mayor exposición a demandas colectivas del país.",
            "Si contrata con IA: programe la auditoría de sesgo de NYC LL 144, añada el aviso al candidato de 10 días hábiles y un proceso alternativo, revise los flujos de consentimiento de Illinois AIVIA (y el borrado en 30 días) y los avisos de la HB 3773.",
            "Prepare el paquete ADMT de Colorado antes del 01.01.2027: aviso en el punto de interacción, plantilla de explicación de resultados adversos, solicitudes de documentación al desarrollador, conservación de registros 3 años. El mismo paquete cubre los deberes de la CPPA que empiezan el mismo día.",
            "Si opera chatbots — divulgue la IA (Utah — a petición, ya vigente; protección adolescente en Colorado — desde el 01.01.2027). Si publica IA generativa — publique la documentación de datos de entrenamiento (AB 2013) y revise los deberes de procedencia (SB 942/SB 1000).",
          ],
        },
        {
          h2: "Responsabilidad",
          paragraphs: [
            "La ejecución en EE. UU. es mixta por diseño. Illinois BIPA se ejecuta mediante demandas colectivas privadas ($1.000 por negligencia / $5.000 por dolo por violación, una indemnización por método de captura tras la enmienda de 2024). Texas y Colorado se ejecutan solo a través del fiscal general — con una ventana de corrección de 60 días (la de Colorado vence el 01.01.2030) — y la DCWP de Nueva York cuenta cada día de incumplimiento como una violación separada.",
            "Dos eventos de nivel federal merecen seguimiento pero no suspenden los deberes: la Orden Ejecutiva 14365 (firmada el 11.12.2025) presiona la regulación estatal vía financiación, y el litigio xAI v. Weiser (D. Colo.) suspendió la ejecución de la antigua SB 24-205 — que de todos modos es sustituida por la ADMT Act desde el 01.01.2027.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El US State AI Kit ($79) convierte este mapa en documentos: una matriz de leyes estatales con el estado de diciembre de 2026 de cada deber, una plantilla de evaluación de impacto ADMT, un paquete de avisos y divulgaciones (aviso al candidato de NYC, consentimiento de Illinois AIVIA, divulgación de chatbot de Utah, aviso en el punto de interacción de Colorado), un registro de inventario de IA, un cuestionario de diligencia debida de proveedores y una guía de auditoría de NYC. Word/PDF + Excel, 2–4 horas para completar — cada hecho está verificado contra las fuentes primarias listadas en el archivo SOURCES del kit.",
          ],
        },
      ],
      faq: [
        {
          q: "No hay ley federal de IA — ¿de verdad aplican las leyes estatales a mi empresa?",
          a: "Sí, y no esperan a Washington. En 2025 se presentaron 1.208 proyectos de ley de IA en los estados (145 aprobados) y 1.561 más hasta marzo de 2026. Las leyes estatales alcanzan a empresas fuera de EE. UU. cuando sus sistemas afectan a usuarios allí. La EO 14365 presiona vía financiación, pero lo único realmente suspendido es la Colorado SB 24-205 litigada — y la sustituye la SB 26-189.",
        },
        {
          q: "¿Qué ley es la más peligrosa para un equipo pequeño?",
          a: "Illinois BIPA — demandas colectivas privadas de $1.000–$5.000 por persona y violación, y las funciones biométricas (login facial, verificación de identidad) se añaden fácilmente sin percibir el deber. Segunda es NYC LL 144: $500–$1.500 por violación contando cada día, más el papeleo de avisos. Desde el 01.01.2027 se suma Colorado.",
        },
        {
          q: "¿Qué exige exactamente la Colorado SB 26-189?",
          a: "Sustituye a la SB 24-205 por un marco de «avisos y divulgaciones» para ADMT que influye materialmente en decisiones consecuentes: documentación del desarrollador (usos previstos, categorías de datos de entrenamiento, limitaciones, instrucciones de revisión humana), aviso en el punto de interacción, explicación en lenguaje claro dentro de los 30 días tras un resultado adverso, derechos a corregir datos y obtener revisión humana, y conservación de registros 3 años. Ya no hay mandato anual de evaluación de impacto — pero las reglas finales del AG se esperan antes del 01.01.2027.",
        },
        {
          q: "¿Aplican las reglas de transparencia de California si mi empresa no está en California?",
          a: "Si su servicio generativo llega a usuarios de California, sí: los deberes de SB 942/SB 1000 (datos de procedencia, divulgaciones, interfaz de detección) aplican a proveedores cubiertos que sirven a californianos, y SB 1000 eliminó el umbral previo de 1 millón de usuarios mensuales. Los deberes de documentación de AB 2013 aplican a modelos publicados el 01.01.2022 o después.",
        },
        {
          q: "¿Está muerta la SB 24-205 de Colorado?",
          a: "En la práctica, sí: su ejecución fue suspendida por el tribunal en xAI v. Weiser (abril de 2026) y en mayo de 2026 la legislatura la derogó y volvió a promulgar como SB 26-189, vigente desde el 01.01.2027. Prepárese para el marco ADMT — avisos, divulgaciones, registros — no para el antiguo régimen de gestión de riesgos y evaluaciones anuales.",
        },
      ],
      cta: {
        title: "Prepare la ola del 01.01.2027 en una noche",
        text: "Ejecute primero la comprobación gratuita — verá qué leyes estatales dispara su producto. Después tome el kit y rellene las plantillas: avisos, consentimientos, la guía de auditoría y el registro.",
        primaryLabel: "US State AI Kit — $79",
        primaryHref: "/pay/en/",
        checkerLabel: "Comprobación gratuita primero",
        telegramNote: "Seguimos los cambios de leyes de IA a diario —",
        telegramLabel: "Digest de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("us-ai-laws", "es"),
        { href: "/tools/chatbot-disclosure", label: "Gratis: generador de divulgación para chatbots" },
        { href: "/tools/deadline-calculator", label: "Gratis: calculadora de plazos" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoría legal. Los hechos están verificados contra fuentes primarias (leg.colorado.gov, leginfo.ca.gov, capitol.texas.gov, le.utah.gov, ilga.gov, nyc.gov) al 13 de diciembre de 2026; el reglamento sigue en marcha — verifique antes de decidir.",
    },
    meta: {
      title: "Leyes estatales de IA de EE. UU. 2026–2027: Colorado ADMT, transparencia de California, Texas TRAIGA — qué hacer",
      description:
        "Mapa de leyes estatales de IA para equipos pequeños: deberes de Colorado SB 26-189 desde el 01.01.2027, reglas de procedencia de California SB 942/SB 1000, prohibiciones de Texas TRAIGA desde el 01.01.2026, Illinois BIPA/AIVIA, auditorías NYC LL 144, Utah SB 149. Avisos, plantillas de consentimiento y el kit de $79.",
    },
  },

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
            "01.03.2027 — entran en vigor las reglas de marcado del art. 9 de la 243-FZ: las plataformas con más de 500.000 usuarios diarios de Rusia deberán ofrecer la posibilidad de marcar contenido de IA, mientras que el marcado sigue siendo un derecho del usuario. El marcado obligatorio para desarrolladores de grandes modelos fundacionales solo aplica si se aprueba el proyecto de ley n.º 131978-8.",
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
          a: "El marcado es un derecho del usuario, no una obligación del titular, y sigue siéndolo después del 01.03.2027. Desde esa fecha la única obligación nueva recae en las plataformas con más de 500.000 usuarios diarios de Rusia: ofrecer la posibilidad de marcar; el marcado obligatorio para desarrolladores de modelos fundacionales solo aplica si se aprueba el proyecto de ley n.º 131978-8. Aun así, construya la mecánica con tiempo: cambiar el producto a última hora cuesta más.",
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

  "korea-ai-act": {
    data: {
      badge: "Actualizado: diciembre de 2026 · AI Basic Act (Law No. 20676) + PIPA",
      title: "Ley Básica de IA de Corea: lo que proveedores y usuarios deben hacer desde el 22.01.2026",
      subtitle:
        "Un mapa en español del Framework Act on the Development of AI and the Establishment of a Trust Base de Corea — transparencia para la IA generativa, deberes de IA de alto impacto, la regla del representante nacional y multas de hasta 30 millones de wones — con plantillas listas que se rellenan en una tarde.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Fechas clave",
          bullets: [
            "21.01.2025 — se promulgó la AI Basic Act (Law No. 20676).",
            "22.01.2026 — la ley está en vigor, junto con su decreto de aplicación: deberes de transparencia para la IA generativa y de alto impacto, autoevaluación de alto impacto, umbrales del representante nacional.",
            "31.12.2025 — se adoptó el decreto de aplicación, que completa la lista de áreas de alto impacto y los umbrales.",
            "Enero de 2027 — termina el período de gracia de un año: empiezan a imponerse las multas administrativas (de hasta 30 millones de wones).",
          ],
        },
        {
          h2: "Qué hacer ahora mismo",
          bullets: [
            "Elabore una lista de los sistemas y servicios de IA que proporciona a usuarios en Corea o que los afectan — la ley se aplica extraterritorialmente a la IA utilizada desde fuera de Corea.",
            "Compruebe cada caso de uso frente a las áreas de alto impacto (salud, energía, transporte, contratación, análisis biométrico y otras mencionadas en el decreto) y conserve el registro de la autoevaluación.",
            "Añada avisos previos de uso de IA y etiquetas de contenido generado por IA a sus funciones generativas (art. 31).",
            "Si no tiene oficina en Corea, revise los umbrales del representante nacional: ingresos superiores a 1 billón de wones, ingresos por servicios de IA superiores a 10 mil millones de wones o más de 1 millón de usuarios diarios de promedio en Corea.",
            "Si entrena modelos con 10^26 FLOPs o más, prepare el plan de gestión de riesgos que el MSIT puede exigir.",
          ],
        },
        {
          h2: "Responsabilidad",
          paragraphs: [
            "Las multas administrativas alcanzan los 30 millones de wones por no avisar a los usuarios del uso de IA, no designar un representante nacional, ignorar órdenes correctivas o negarse a las inspecciones. Las multas se imponen tras un período de gracia de un año — a partir de enero de 2027. No hay multas sobre la facturación a escala de la UE, pero la fiscalización pública contra un servicio extranjero es exactamente el escenario reputacional que conviene evitar.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El Korea AI Kit Core (₩199,000) es un paquete de documentos de autoservicio: hoja de trabajo de autoevaluación de alto impacto, pack de aviso previo de uso de IA, guía de etiquetado de contenido de IA, lista de verificación y registro del representante nacional, además del mapeo de la PIPA para las funciones de IA. Word/PDF + Excel, 2–4 horas para completar, licencia para una empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "¿Se aplica la AI Basic Act a empresas fuera de Corea?",
          a: "Sí. Cubre a los operadores de negocios de IA cuyos sistemas afectan a usuarios o mercados en Corea, incluso operando desde el extranjero. Las empresas extranjeras que superen los umbrales de ingresos o de usuarios deben designar un representante nacional en Corea.",
        },
        {
          q: "¿Qué cuenta como IA de alto impacto?",
          a: "La IA que afecta significativamente la vida, la seguridad o los derechos fundamentales de las personas — el decreto de aplicación menciona áreas como salud, energía, transporte, contratación y análisis biométrico. Usted se autoevalúa antes del despliegue y puede solicitar al MSIT que evalúe.",
        },
        {
          q: "¿Tengo que etiquetar el contenido generado por IA?",
          a: "Los operadores de IA generativa deben identificar el contenido generado por IA, y se exige un aviso claro cuando un sonido, una imagen o un vídeo generado por IA sea difícil de distinguir del creado por humanos. Es paralelo a los deberes de transparencia del art. 50 del EU AI Act.",
        },
        {
          q: "¿Cuáles son las multas?",
          a: "Hasta 30 millones de wones por infracción por avisos de usuario ausentes, falta de representante nacional, órdenes correctivas ignoradas o inspecciones rechazadas — se imponen tras el período de gracia de un año (a partir de enero de 2027).",
        },
        {
          q: "¿Necesito un abogado?",
          a: "Para funciones generativas típicas — no: los deberes son aviso, etiquetado y autoevaluación, todos realizables con plantillas. Un abogado tiene sentido para despliegues de alto impacto (contratación, salud, finanzas) y para revisar el nombramiento del representante nacional.",
        },
      ],
      cta: {
        title: "Deje listo Corea en una tarde",
        text: "Primero pase la comprobación gratuita — verá sus obligaciones conforme a la AI Basic Act mapeadas a fechas. Después tome el kit: rellene las plantillas siguiendo las instrucciones.",
        primaryLabel: "Korea AI Kit Core — ₩199,000",
        primaryHref: "/pay/ko/",
        checkerLabel: "Comprobación gratuita",
        telegramNote: "Seguimos los cambios de la normativa de IA a diario —",
        telegramLabel: "Resumen de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("korea-ai-act", "es"),
        { href: "/tools/ai-label", label: "Generador de etiquetas de contenido de IA" },
        { href: "/tools/chatbot-disclosure", label: "Generador de aviso para chatbot" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoramiento jurídico. Fechas y requisitos a diciembre de 2026; verifique la redacción vigente de la ley, del decreto de aplicación y de las directrices del MSIT antes de decidir.",
    },
    meta: {
      title: "Ley Básica de IA de Corea: deberes desde el 22.01.2026 — checklist para proveedores",
      description:
        "La AI Basic Act de Corea (Law No. 20676) en vigor desde el 22.01.2026: transparencia para la IA generativa, autoevaluación de alto impacto, umbrales del representante nacional, multas de hasta 30 millones de wones. Plantillas y checklist en español.",
    },
  },

  "japan-ai-act": {
    data: {
      badge: "Actualizado: diciembre de 2026 · AI Promotion Act (Act No. 74 of 2025) + APPI",
      title: "AI Promotion Act y APPI de Japón: un mapa ligero para su producto",
      subtitle:
        "Japón regula la IA con un enfoque ligero: la AI Promotion Act (Act No. 74 of 2025, en vigor desde el 04.06.2025) no tiene multas y pide a las empresas cooperar con las medidas del gobierno — mientras el APPI gobierna los datos personales en la IA. Esto es lo que hay que documentar y lo que hay que vigilar.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Fechas clave",
          bullets: [
            "28.05.2025 — la AI Promotion Act (Act No. 74 of 2025) fue aprobada por la Dieta.",
            "04.06.2025 — entraron en vigor la mayoría de las disposiciones: la Sede Estratégica de IA en el Gabinete y el deber de las empresas de cooperar con las medidas del gobierno.",
            "2025–2026 — las AI Guidelines for Business son la referencia intersectorial de gobernanza del gobierno; el Basic AI Plan está en fase de finalización.",
            "Siempre — el APPI se aplica íntegramente al tratamiento de datos personales mediante IA: límites de finalidad, notificación de brechas a la PPC, derechos de divulgación.",
          ],
        },
        {
          h2: "Qué hacer ahora mismo",
          bullets: [
            "Mantenga un inventario de IA con responsables — la capa base para cualquier marco japonés.",
            "Actualice su política de privacidad y sus avisos para cubrir el tratamiento de datos personales mediante IA (APPI): finalidad, transferencias a terceros, derechos de divulgación/corrección.",
            "Adopte la autoevaluación de las AI Guidelines for Business y conserve el registro — es la referencia que reguladores y tribunales consultan.",
            "Añada divulgaciones flexibles de IA y etiquetas de contenido para las funciones generativas.",
            "Vigile el Basic AI Plan y las directrices de la PPC; actualice su política cuando cambien.",
          ],
        },
        {
          h2: "Responsabilidad",
          paragraphs: [
            "La AI Promotion Act no impone sanciones; la fiscalización es cooperativa — pero la publicación de casos es posible ante infracciones significativas de derechos, y en Japón la publicidad es en sí misma un riesgo de negocio. El APPI sí tiene dientes: órdenes de la PPC, fiscalización publicada y responsabilidad penal por robo o uso indebido de bases de datos. La capa práctica de cumplimiento para la IA en Japón es la protección de datos más una gobernanza documentada de soft law.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El Japan AI Kit Core (¥23,000) es un paquete de documentos de autoservicio: política de uso de IA alineada con las AI Guidelines for Business, plantillas de aviso y divulgación del APPI para funciones de IA, una lista de verificación de decisiones automatizadas y un seguimiento del Basic AI Plan. Word/PDF + Excel, 2–4 horas para completar, licencia para una empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "¿La AI Promotion Act impone obligaciones a mi empresa?",
          a: "No hay obligaciones estrictas: se pide a las empresas hacer esfuerzos razonables para cooperar con las medidas del gobierno. No hay sanciones — pero el gobierno puede investigar infracciones significativas de derechos y responder, incluida la publicación de casos.",
        },
        {
          q: "¿Entonces Japón es un mercado seguro para productos de IA?",
          a: "Japón prioriza la innovación, pero el APPI se aplica íntegramente a la IA: finalidades lícitas, avisos, notificación de brechas a la PPC, derechos de divulgación y corrección, y manejo cuidadoso de las decisiones automatizadas. La mayoría del riesgo de fiscalización en Japón es riesgo de protección de datos.",
        },
        {
          q: "¿Qué son las AI Guidelines for Business?",
          a: "Las directrices intersectoriales de soft law del gobierno para desarrollar y usar IA: gobernanza, evaluación de riesgos y prácticas de transparencia. Son voluntarias — pero son la referencia que todo el mundo en Japón consulta, y adoptarlas es documentación barata.",
        },
        {
          q: "¿Tengo que etiquetar el contenido generado por IA en Japón?",
          a: "No por ley hoy. Las AI Guidelines for Business recomiendan transparencia sobre el uso de IA y etiquetado cuando sea viable — recomendamos seguirlos para usuarios en Japón; son la base de una futura fiscalización flexible.",
        },
        {
          q: "¿Qué debo vigilar?",
          a: "El Basic AI Plan, las actualizaciones de las AI Guidelines for Business y las directrices de la PPC sobre LLM y servicios de IA. RegKit Monitor sigue las tres por usted.",
        },
      ],
      cta: {
        title: "Construya su capa de gobernanza para Japón esta misma noche",
        text: "Primero pase la comprobación gratuita — verá dónde tocan el APPI y el marco flexible a su producto. Después tome el kit: rellene las plantillas siguiendo las instrucciones.",
        primaryLabel: "Japan AI Kit Core — ¥23,000",
        primaryHref: "/pay/ja/",
        checkerLabel: "Comprobación gratuita",
        telegramNote: "Seguimos los cambios de la normativa de IA a diario —",
        telegramLabel: "Resumen de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("japan-ai-act", "es"),
        { href: "/tools/chatbot-disclosure", label: "Generador de aviso para chatbot" },
        { href: "/tools/deadline-calculator", label: "Calculadora de plazos" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoramiento jurídico. Fechas y requisitos a diciembre de 2026; verifique el texto vigente del Act No. 74 of 2025, del APPI y de las directrices antes de decidir.",
    },
    meta: {
      title: "AI Promotion Act de Japón (Act No. 74 of 2025) + APPI: qué documentar",
      description:
        "La AI Promotion Act de Japón (en vigor desde el 04.06.2025) no tiene sanciones — cooperación primero. El APPI se aplica a los datos personales en la IA. AI Guidelines for Business, Basic AI Plan, directrices de la PPC: checklist y plantillas en español.",
    },
  },

  "uu-pdp": {
    data: {
      badge: "Actualizado: diciembre de 2026 · Ley PDP 27/2022 + GR 33/2026",
      title: "Ley PDP de Indonesia y GR 33/2026: lo que los proveedores deben hacer ahora",
      subtitle:
        "Un mapa en español de los deberes de protección de datos de Indonesia — en vigor desde el 17.10.2024, detallados por el Reglamento Gubernamental 33/2026 desde el 16.01.2027 — más el registro PSE y las reglas voluntarias de ética de la IA. Fechas, multas y plantillas listas.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Fechas clave",
          bullets: [
            "17.10.2024 — la Ley PDP (Law 27/2022) está plenamente en vigor tras la transición de dos años: bases lícitas, avisos, derechos, seguridad, notificación de brechas.",
            "16.07.2026 — se promulgó el Reglamento Gubernamental n.º 33 de 2026 (la norma de desarrollo).",
            "16.01.2027 — la GR 33/2026 entra en vigor: reglas detalladas sobre bases lícitas, EIPD/DPIA, DPO, transferencias y sanciones (multas de hasta el 2 % de los ingresos anuales, calculados sobre los ingresos brutos).",
            "Siempre — el deber de notificación de brechas en 72 horas corre desde el momento en que la brecha se establece con certeza, incluso para una sola persona afectada.",
          ],
        },
        {
          h2: "Qué hacer ahora mismo",
          bullets: [
            "Mapee los datos personales que trata sobre personas en Indonesia y sus bases lícitas — la Ley PDP se aplica extraterritorialmente a tratamientos con efectos jurídicos en Indonesia.",
            "Verifique el registro PSE de cada sistema electrónico que sirva a Indonesia (sitio web, aplicación, API) — la falta de registro se sanciona con el bloqueo.",
            "Añada la vía de oposición a decisiones automatizadas: los interesados pueden rechazar decisiones tomadas exclusivamente por medios automatizados, incluido el perfilado (art. 10).",
            "Prepare la plantilla de notificación de brechas en 72 horas y la lista de contactos antes de necesitarla.",
            "Redacte una EIPD/DPIA y designe o revise el DPO — la GR 33/2026 menciona explícitamente la IA y el aprendizaje automático como «nuevas tecnologías» para las evaluaciones de impacto.",
          ],
        },
        {
          h2: "Responsabilidad",
          paragraphs: [
            "Las multas administrativas alcanzan el 2 % de los ingresos anuales, además de advertencias, suspensión y órdenes de borrado; existe responsabilidad penal por la divulgación ilícita y el robo de datos. Indonesia aún no tiene una ley vinculante de IA — la Circular SE 9/2023 de Komdigi establece principios voluntarios de ética de la IA. Pero la fiscalización de la PDP pasa a la nueva autoridad supervisora, y el mayor riesgo para un producto pequeño es una solicitud de derechos mal gestionada o un aviso de brecha tardío.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El Indonesia PDP Kit ($99) es un paquete de documentos de autoservicio: registro de cumplimiento PDP, plantillas de aviso de privacidad y de base lícita, proceso de oposición a decisiones automatizadas del art. 10, pack de notificación de brechas en 72 horas, hojas de trabajo de EIPD/DPIA y DPO, y una lista de verificación del registro PSE. Word/PDF + Excel, 2–4 horas para completar, licencia para una empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "¿Se aplica la Ley PDP a empresas fuera de Indonesia?",
          a: "Sí — tiene efecto extraterritorial: cubre tratamientos fuera de Indonesia con consecuencias jurídicas en Indonesia. La GR 33/2026 confirma el mismo alcance.",
        },
        {
          q: "¿Qué es el registro PSE y por qué importa?",
          a: "Los proveedores de sistemas electrónicos que sirven a Indonesia deben registrarse como PSE conforme al marco del GR 71/2019. Indonesia lo sanciona bloqueando los servicios no registrados — verifique su estado antes que nada.",
        },
        {
          q: "¿Qué cambia con la GR 33/2026?",
          a: "La norma de desarrollo (promulgada el 16.07.2026, en vigor desde el 16.01.2027) detalla las bases lícitas, los deberes de EIPD/DPIA y DPO, los mecanismos de transferencia, la regla de brechas de 72 horas y el cálculo de las multas — ingresos significa ingresos brutos, y el tope sigue siendo el 2 % anual.",
        },
        {
          q: "¿Puedo usar IA con datos personales en Indonesia?",
          a: "Sí, conforme a las reglas de la Ley PDP: una base lícita, transparencia y el derecho del interesado a oponerse a decisiones exclusivamente automatizadas con efectos significativos (art. 10). La GR 33/2026 trata la IA como una «nueva tecnología» relevante para las evaluaciones de impacto. La circular de ética SE 9/2023 es voluntaria.",
        },
        {
          q: "¿Cuáles son las multas?",
          a: "Multas administrativas de hasta el 2 % de los ingresos anuales, además de advertencias, suspensión y órdenes de borrado; responsabilidad penal por la divulgación ilícita y el robo de datos. La fiscalización pasa a la nueva autoridad supervisora.",
        },
      ],
      cta: {
        title: "Deje lista la PDP antes de la GR 33/2026",
        text: "Primero pase la comprobación gratuita — verá sus obligaciones de la PDP mapeadas a fechas. Después tome el kit: rellene las plantillas siguiendo las instrucciones.",
        primaryLabel: "Indonesia PDP Kit — $99",
        primaryHref: "/pay/id/",
        checkerLabel: "Comprobación gratuita",
        telegramNote: "Seguimos los cambios de la normativa de IA a diario —",
        telegramLabel: "Resumen de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("uu-pdp", "es"),
        { href: "/tools/ai-label", label: "Generador de etiquetas de contenido de IA" },
        { href: "/tools/deadline-calculator", label: "Calculadora de plazos" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoramiento jurídico. Fechas y requisitos a diciembre de 2026; verifique la redacción vigente de la Law 27/2022 y de la GR 33/2026 antes de decidir.",
    },
    meta: {
      title: "Ley PDP de Indonesia 27/2022 y GR 33/2026: deberes, registro PSE, multas",
      description:
        "Ley PDP de Indonesia en vigor desde el 17.10.2024; GR 33/2026 en vigor desde el 16.01.2027 (EIPD/DPIA, DPO, transferencias, multas del 2 %); registro PSE; oposición a decisiones automatizadas del art. 10; aviso de brechas en 72 horas. Checklist en español.",
    },
  },

  "lgpd-brasil": {
    data: {
      badge: "Actualizado: diciembre de 2026 · LGPD (Lei 13.709/2018) + PL 2338/2023",
      title: "Brasil para productos de IA: deberes de la LGPD hoy, PL 2338/2023 mañana",
      subtitle:
        "Un mapa en español de Brasil: la LGPD la fiscaliza la ANPD con multas de hasta el 2 % de los ingresos (tope de 50 millones de reales) — incluido el entrenamiento de IA con datos personales — y el proyecto de ley de IA PL 2338/2023 añade una capa basada en riesgo. Construya una vez, cubra ambos.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Fechas clave",
          bullets: [
            "01.08.2021 — las sanciones de la ANPD bajo la LGPD están en vigor: multas de hasta el 2 % de los ingresos con tope de 50 millones de reales por infracción.",
            "10.12.2024 — el Senado aprobó el proyecto de ley de IA PL 2338/2023 (basado en riesgo, con un SIA coordinado por la ANPD).",
            "2026 — el PL 2338/2023 está en la Cámara de Diputados: a noviembre de 2026 aguarda el informe del ponente en una comisión especial. Aún no es ley.",
            "2024 — la ANPD ya restringió el entrenamiento de IA de Meta con datos personales de brasileños: las reglas de datos aplican a la IA hoy.",
          ],
        },
        {
          h2: "Qué hacer ahora mismo",
          bullets: [
            "Mapee las bases jurídicas de la LGPD para cada uso de IA, incluidos los datos de entrenamiento — la documentación es su principal defensa.",
            "Implante la vía del art. 20: las personas pueden solicitar la revisión de decisiones tomadas exclusivamente sobre la base del tratamiento automatizado (crédito, scoring, acceso). Proporcione criterios y un revisor humano.",
            "Actualice los avisos de privacidad para cubrir las funciones de IA y el perfilado.",
            "Registre o confirme al encarregado (DPO) y los canales de contacto con la ANPD.",
            "Ejecute la clasificación de riesgo del texto del Senado para sus usos de IA y prepárese para el PL 2338/2023 — su lógica refleja la del EU AI Act, así que un solo programa puede cubrir ambos.",
          ],
        },
        {
          h2: "Responsabilidad",
          paragraphs: [
            "Las sanciones de la LGPD están en vigor: multas de hasta el 2 % de los ingresos (tope de 50 millones de reales) por infracción, advertencias públicas, bloqueo y prohibiciones parciales. El proyecto de ley de IA pendiente replica esa escala para las infracciones de IA. La fiscalización tiene ejemplos reales: la orden preventiva de la ANPD de 2024 contra el entrenamiento de IA de Meta mostró que trata el entrenamiento de IA como tratamiento de datos personales.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El Brazil LGPD+AI Kit (R$549) es un paquete de documentos de autoservicio: mapa de bases jurídicas de la LGPD para la IA, proceso de revisión de decisiones automatizadas del art. 20, plantillas de aviso de privacidad y de encarregado, una hoja de trabajo de base jurídica para los datos de entrenamiento y una lista de verificación de preparación para el PL 2338/2023 mapeada al texto del Senado. Word/PDF + Excel, 2–4 horas para completar, licencia para una empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "¿Tiene Brasil una ley de IA?",
          a: "Todavía no. El PL 2338/2023 fue aprobado por el Senado el 10.12.2024 y sigue en la Cámara de Diputados — a noviembre de 2026, aguardando el informe del ponente. Hasta su promulgación, la LGPD es la capa vinculante para la IA que trata datos personales.",
        },
        {
          q: "¿Qué exige la LGPD para la IA hoy?",
          a: "Una base jurídica para cada tratamiento (incluidos los datos de entrenamiento), transparencia, derechos de los titulares y el derecho del art. 20 a solicitar la revisión de decisiones exclusivamente automatizadas. La ANPD fiscaliza con multas de hasta el 2 % de los ingresos (tope de 50 millones de reales).",
        },
        {
          q: "¿Puedo entrenar modelos con datos personales de brasileños?",
          a: "Solo con una base jurídica válida y un cumplimiento documentado. En 2024 la ANPD restringió el uso que hacía Meta de los datos de brasileños para el entrenamiento de IA precisamente por estos motivos. Mapee sus datos, elija la base, conserve los registros.",
        },
        {
          q: "¿Qué cambiará el PL 2338/2023?",
          a: "El texto del Senado prohíbe los usos de riesgo excesivo, añade deberes para la IA de alto riesgo (evaluaciones de impacto, gobernanza, supervisión humana), crea un sistema nacional (SIA) coordinado por la ANPD y fija sanciones de hasta 50 millones de reales / el 2 % de la facturación. La lógica de riesgo sigue de cerca al EU AI Act.",
        },
        {
          q: "¿Necesito un abogado?",
          a: "Para un SaaS típico — no: los deberes de la LGPD son procesos y documentos, realizables con plantillas. Un abogado tiene sentido para el scoring de crédito/empleo, los datos sensibles y cuando se promulgue el PL 2338/2023.",
        },
      ],
      cta: {
        title: "Cubra Brasil en una tarde",
        text: "Primero pase la comprobación gratuita — verá sus obligaciones de la LGPD y la exposición al PL 2338/2023. Después tome el kit: rellene las plantillas siguiendo las instrucciones.",
        primaryLabel: "Brazil LGPD+AI Kit — R$549",
        primaryHref: "/pay/pt/",
        checkerLabel: "Comprobación gratuita",
        telegramNote: "Seguimos los cambios de la normativa de IA a diario —",
        telegramLabel: "Resumen de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("lgpd-brasil", "es"),
        { href: "/tools/deadline-calculator", label: "Calculadora de plazos" },
        { href: "/tools/chatbot-disclosure", label: "Generador de aviso para chatbot" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoramiento jurídico. Fechas y requisitos a diciembre de 2026; verifique la redacción vigente de la LGPD y el estado del PL 2338/2023 antes de decidir.",
    },
    meta: {
      title: "LGPD de Brasil para IA y estado del PL 2338/2023: checklist para proveedores",
      description:
        "Brasil: LGPD fiscalizada por la ANPD (multas de hasta el 2 %, tope de 50 millones de reales), revisión de decisiones automatizadas del art. 20, bases jurídicas para el entrenamiento de IA; PL 2338/2023 en la Cámara. Checklist y plantillas en español.",
    },
  },

  "mexico-datos": {
    data: {
      badge: "Actualizado: diciembre de 2026 · nueva LFPDPPP (DOF 20.03.2025)",
      title: "El nuevo régimen mexicano de protección de datos: lo que deben hacer los productos de IA",
      subtitle:
        "Un mapa en español de la nueva LFPDPPP de México — en vigor desde el 21.03.2025, con la supervisión trasladada del disuelto INAI a la Secretaría Anticorrupción y Buen Gobierno y multas de hasta 320,000 UMA — y lo que significa para el entrenamiento de IA y las decisiones automatizadas.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Fechas clave",
          bullets: [
            "20.03.2025 — se publicó en el DOF la nueva Ley Federal de Protección de Datos Personales en Posesión de Sujetos Privados (LFPDPPP).",
            "21.03.2025 — el nuevo régimen está en vigor y sustituye a la ley de 2010; el INAI queda disuelto y la supervisión pasa a la Secretaría Anticorrupción y Buen Gobierno.",
            "Siempre — derechos ARCO (acceso, rectificación, cancelación, oposición) y el derecho a oponerse al tratamiento automatizado con efectos jurídicos o significativos (art. 26).",
            "Aún sin ley de IA — México no tiene una ley específica de IA; la LFPDPPP no define la IA. Las normas de datos son la capa práctica de cumplimiento de IA.",
          ],
        },
        {
          h2: "Qué hacer ahora mismo",
          bullets: [
            "Actualice su aviso de privacidad a la nueva redacción de la ley y cubra el uso de datos personales en IA.",
            "Añada la vía de oposición del art. 26: las personas pueden oponerse al tratamiento automatizado que produzca efectos jurídicos o las afecte significativamente — ofrezca una alternativa manual.",
            "Mantenga el entrenamiento de IA dentro de las finalidades del aviso de privacidad; una finalidad distinta requiere consentimiento nuevo.",
            "Designe a la persona o al departamento encargado de atender las solicitudes ARCO y verifique los plazos legales de respuesta.",
            "Mapee las medidas de seguridad y los registros de rendición de cuentas — el nuevo régimen conserva los principios (licitud, limitación de finalidades, lealtad, calidad, proporcionalidad) y añade dientes.",
          ],
        },
        {
          h2: "Responsabilidad",
          paragraphs: [
            "Las multas administrativas alcanzan las 320,000 UMA (aprox. 36 millones de pesos mexicanos) y hasta el doble por infracciones con datos sensibles, además de amonestaciones públicas. México no tiene una ley específica de IA — pero la oposición a decisiones automatizadas y los límites de finalidad convierten la protección de datos en la vía de fiscalización para los productos de IA.",
          ],
        },
        {
          h2: "Cómo ayuda RegKit",
          paragraphs: [
            "El Mexico Data+AI Kit (MX$2,490) es un paquete de documentos de autoservicio: plantilla de aviso de privacidad alineada con la nueva LFPDPPP, proceso de oposición al tratamiento automatizado del art. 26, anexo de consentimiento para finalidades de IA, plantillas de solicitudes ARCO y una lista de verificación de medidas de seguridad. Word/PDF + Excel, 2–4 horas para completar, licencia para una empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "¿Qué cambió en México en 2025?",
          a: "La nueva LFPDPPP (DOF 20.03.2025, en vigor desde el 21.03.2025) sustituyó a la ley de 2010, el INAI fue disuelto (reforma constitucional de diciembre de 2024) y la supervisión pasó a la Secretaría Anticorrupción y Buen Gobierno. Las sanciones se calculan en UMA en lugar del salario mínimo.",
        },
        {
          q: "¿Regula México la IA?",
          a: "No mediante una ley dedicada — no hay ley de IA y la LFPDPPP no define la IA. Pero el art. 26 de la nueva ley (oposición al tratamiento automatizado con efectos jurídicos o significativos) y los límites de finalidad cubren en la práctica a los productos de IA.",
        },
        {
          q: "¿Puedo entrenar IA con datos personales en México?",
          a: "Sí, si el uso se ajusta a las finalidades del aviso de privacidad; una finalidad distinta requiere consentimiento nuevo, salvo que aplique una excepción legal. Documente la base y mantenga el aviso actualizado.",
        },
        {
          q: "¿Cuáles son las multas?",
          a: "Hasta 320,000 UMA (aprox. 36 millones de pesos mexicanos), hasta el doble por infracciones con datos sensibles, más advertencias públicas — fiscalizadas por la Secretaría Anticorrupción y Buen Gobierno.",
        },
        {
          q: "¿Necesito un abogado?",
          a: "Para productos típicos — no: los deberes son aviso, procesos y registros, realizables con plantillas. Un abogado tiene sentido para datos sensibles a gran escala y para reglas sectoriales (finanzas, salud).",
        },
      ],
      cta: {
        title: "Deje listo México en una tarde",
        text: "Primero pase la comprobación gratuita — verá sus obligaciones de la LFPDPPP mapeadas a sus respuestas. Después tome el kit: rellene las plantillas siguiendo las instrucciones.",
        primaryLabel: "Mexico Data+AI Kit — MX$2,490",
        primaryHref: "/pay/es/",
        checkerLabel: "Comprobación gratuita",
        telegramNote: "Seguimos los cambios de la normativa de IA a diario —",
        telegramLabel: "Resumen de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("mexico-datos", "es"),
        { href: "/tools/chatbot-disclosure", label: "Generador de aviso para chatbot" },
        { href: "/tools/deadline-calculator", label: "Calculadora de plazos" },
      ],
      disclaimer:
        "Esta página ofrece información general, no asesoramiento jurídico. Fechas y requisitos a diciembre de 2026; verifique la redacción vigente de la nueva LFPDPPP antes de decidir.",
    },
    meta: {
      title: "LFPDPPP 2025 de México: nuevo régimen de datos — deberes de IA, ARCO, multas",
      description:
        "La nueva LFPDPPP de México en vigor desde el 21.03.2025: INAI disuelto, fiscaliza la Secretaría Anticorrupción, multas de hasta 320,000 UMA, oposición al tratamiento automatizado del art. 26, entrenamiento de IA dentro de las finalidades del aviso. Checklist en español.",
    },
  },
};

export default pages;
