/** Spanish dictionary — translated from the EN source. */
import type { Dictionary } from "@/types";

const ES_OPTS = {
  yes: "Sí",
  no: "No",
  unsure: "No estoy seguro",
  unknown: "No lo sé",
  plan: "Estamos planeándolo",
};

export const es: Dictionary = {
  ui: {
    langLabel: "Idioma",
    free: "Gratis",
    hero: {
      badge: "Autoevaluación gratuita",
      title: "Compruebe el cumplimiento de su IA en 5 minutos",
      subtitle:
        "Responda un breve cuestionario y obtenga un mapa orientativo de sus obligaciones conforme al Reglamento de IA de la UE (AI Act), la Ley de IA de Vietnam y el PDPL, o el 243-FZ de Rusia — con un dictamen de riesgo, plazos y próximos pasos recomendados.",
      trust: "No es necesario registrarse. Sus respuestas nunca salen de su navegador.",
    },
    steps: {
      jurisdiction: "Jurisdicción",
      quiz: "Cuestionario",
      result: "Resultado",
    },
    jurisdictionCards: {
      eu: {
        name: "Reglamento de IA de la UE (AI Act)",
        laws: "Reglamento (UE) 2024/1689",
        desc: "Para organizaciones que desarrollan o utilizan IA en la UE: clases de riesgo, obligaciones de transparencia y multas de hasta el 7 % del volumen de negocios mundial.",
        start: "Comenzar",
        more: "Más información",
      },
      vn: {
        name: "Vietnam AI Law + PDPL",
        laws: "Ley 134/2025/QH15 · PDPL 91/2025/QH15",
        desc: "Para proveedores e implantadores de sistemas de IA en Vietnam: clasificación de riesgos antes del lanzamiento y normas de datos personales basadas en el consentimiento.",
        start: "Comenzar",
        more: "Más información",
      },
      ru: {
        name: "Rusia 243-FZ",
        laws: "243-FZ · 152-FZ",
        desc: "Para empresas que trabajan con IA en Rusia: marcado del contenido de IA desde el 01.03.2027, regímenes jurídicos experimentales y obligaciones de datos conforme al 152-FZ.",
        start: "Comenzar",
        more: "Más información",
      },
    },
    quiz: {
      progressOf: "Pregunta {n} de {total}",
      back: "Atrás",
      next: "Siguiente",
      seeResults: "Ver resultados",
      selectHint: "Seleccione una opción para continuar.",
    },
    result: {
      title: "Su panorama de cumplimiento",
      riskLevelLabel: "Dictamen de riesgo",
      meter: { minimal: "Mínimo", limited: "Limitado", high: "Alto" },
      obligationsTitle: "Obligaciones aplicables",
      stepsTitle: "Próximos pasos recomendados",
      chipNow: "Ya en vigor",
      chipFrom: "Desde",
      priorityBadge: "Prioridad",
      ctaTitle: "¿Quiere profundizar más?",
      ctaPrimary: "Obtenga el kit de cumplimiento — {price}",
      ctaSecondary: "Hable con nosotros",
      restart: "Empezar de nuevo",
      print: "Imprimir / Guardar como PDF",
      tripwire: {
        badge: "Complemento de pago",
        title: "Informe personal completo (PDF)",
        text:
          "Un PDF personalizado elaborado a partir de sus respuestas: el mapa completo de obligaciones, un calendario de plazos vinculado a su fecha de lanzamiento y un plan de acción listo para su equipo. El informe incluye un cupón para el kit completo — en la práctica, se amortiza por sí solo.",
        btn: "Solicite el informe — {price}",
      },
      email: {
        title: "¿Quiere este resultado en PDF con un calendario de plazos?",
        placeholder: "nombre@empresa.com",
        button: "Envíeme el informe + calendario por correo electrónico",
        note:
          "Solo con su consentimiento: sus respuestas nunca salen de su navegador — únicamente recibimos su correo electrónico y el nivel de resultado.",
        success: "Listo — el informe llegará a su bandeja de entrada en ~1 día laborable.",
        fallback: "¿Prefiere un correo directo? Escríbanos",
      },
      telegram: "Seguimos a diario los cambios en la normativa de IA — resumen breve, sin spam:",
    },
    telegramLabel: "Resumen de Telegram",
    footer:
      "Esta herramienta ofrece información general, no asesoramiento jurídico. © 2026 AI Compliance Checker.",
  },

  quiz: {
    eu: {
      questions: {
        role: {
          text: "¿Su organización crea/desarrolla sistemas de IA, o principalmente los compra y los utiliza/implanta?",
          options: {
            build: "Desarrollamos / proporcionamos sistemas de IA",
            deploy: "Los compramos y los utilizamos / implantamos",
            both: "Ambas",
            unsure: ES_OPTS.unsure,
          },
        },
        ml: {
          text: "¿Sus sistemas de IA utilizan aprendizaje automático o generación basada en LLM (p. ej., chatbots, generadores de contenido, generadores de imágenes, modelos de análisis/ML)?",
          options: ES_OPTS,
        },
        euUsers: {
          text: "¿Interactúan con sus sistemas de IA usuarios o clientes ubicados en la UE?",
          options: ES_OPTS,
        },
        highRiskArea: {
          text: "¿Algún uso de la IA se enmarca en estas áreas: empleo (selección de currículums, decisiones de ascenso), educación (calificación, admisión), scoring crediticio o tarificación de seguros, infraestructura crítica, identificación biométrica, apoyo a las autoridades policiales, migración/asilo?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        chatbots: {
          text: "¿Opera chatbots en su sitio web, sus aplicaciones o sus servicios de mensajería?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        content: {
          text: "¿Publica imágenes, vídeos, audios o textos generados por IA para el público (marketing, redes sociales)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        staffUse: {
          text: "¿Sus empleados utilizan herramientas de IA (ChatGPT, Copilot, etc.) en su trabajo?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        gpai: {
          text: "¿Integra modelos de IA de propósito general (GPAI) de terceros (OpenAI, Google, Anthropic, etc.)?",
          options: ES_OPTS,
        },
      },
    },
    vn: {
      questions: {
        role: {
          text: "¿Proporciona sistemas de IA al mercado o implanta sistemas de IA en Vietnam (propios o de terceros)?",
          options: {
            provide: "Proporcionamos sistemas de IA al mercado",
            deploy: "Implantamos sistemas de IA (propios o de terceros)",
            both: "Ambas",
            no: "No / todavía no",
          },
        },
        timing: {
          text: "¿Sus sistemas de IA ya están operativos antes del 01.03.2026, o se lanzan después?",
          options: {
            before: "Ya operativos antes del 01.03.2026",
            after: "Lanzados / lanzamiento después del 01.03.2026",
          },
        },
        content: {
          text: "¿Sus sistemas incluyen chatbots, contenido generado por IA, deepfakes o motores de recomendación?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        sensitiveArea: {
          text: "¿Podría el sistema utilizarse en áreas como crédito, empleo, educación, salud o servicios públicos?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        pdata: {
          text: "¿Recopila datos personales de personas en Vietnam (clientes, visitantes del sitio web, usuarios de la aplicación)?",
          options: ES_OPTS,
        },
        sensitive: {
          text: "¿Trata datos sensibles (salud, biometría, localización, datos financieros, datos de comportamiento en línea)?",
          options: ES_OPTS,
        },
      },
    },
    ru: {
      questions: {
        use: {
          text: "¿Su empresa utiliza sistemas de IA (chatbots, generación de contenido, analítica de ML)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no, plan: ES_OPTS.plan },
        },
        aicontent: {
          text: "¿Crea contenido generado por IA para publicaciones, publicidad o documentos?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        pdata: {
          text: "¿Trata datos personales de clientes o empleados (incluidos sitios web con formularios)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        deploy: {
          text: "¿Planea implantar IA en productos o servicios para clientes?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        epr: {
          text: "¿Sabe cuál de sus sistemas podría quedar sujeto a un régimen jurídico experimental (EPR)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no, unknown: ES_OPTS.unknown },
        },
      },
    },
  },

  results: {
    eu: {
      intro:
        "Según sus respuestas, esta es su posición orientativa conforme al Reglamento (UE) 2024/1689 (el Reglamento de IA de la UE, «AI Act»).",
      verdicts: {
        high: {
          label: "Probablemente de alto riesgo (anexo III)",
          detail:
            "Su uso de la IA entra en las áreas de alto riesgo del anexo III (empleo, educación, crédito/seguros, infraestructura crítica, biometría, aplicación de la ley, migración). Conforme al paquete Omnibus de IA (Reg. 2026/1744), las obligaciones de alto riesgo se aplican desde el 02.12.2027 (sistemas embebidos del anexo I — desde el 02.08.2028): se exigen gestión de riesgos, gobernanza de datos, registro de eventos, supervisión humana y evaluación de la conformidad.",
        },
        limited: {
          label: "Riesgo limitado (transparencia obligatoria)",
          detail:
            "Interactúa con usuarios a través de chatbots o publica contenido generado por IA. Se aplican las obligaciones de transparencia del artículo 50: debe indicarse a los usuarios cuándo hablan con una IA, y el contenido generado por IA debe estar etiquetado.",
        },
        minimal: {
          label: "Riesgo mínimo",
          detail:
            "No se han detectado en sus respuestas elementos que activen el alto riesgo o las obligaciones de transparencia. Las obligaciones básicas siguen aplicando a todos: la alfabetización en materia de IA (art. 4) y la prohibición de las prácticas prohibidas (art. 5).",
        },
      },
      obligations: {
        literacy: {
          title: "art. 4 — alfabetización en materia de IA: formación del personal",
          desc: "La formación del personal en IA es obligatoria y se aplica desde el 02.02.2025 — asegúrese de que todas las personas que operan o supervisan IA en su nombre tienen las competencias y los conocimientos necesarios.",
        },
        prohibited: {
          title: "art. 5 — comprobación de las prácticas prohibidas",
          desc: "Desde el 02.02.2025 están prohibidos: la puntuación social, el reconocimiento de emociones en el lugar de trabajo o en la educación, la policía predictiva, la extracción indiscriminada de imágenes faciales y la IA manipuladora o explotadora. Revise cada caso de uso frente a esta lista.",
        },
        transparency: {
          title: "art. 50 — transparencia para chatbots y contenido de IA",
          desc: "Desde el 02.08.2026: los chatbots deben indicar a los usuarios que hablan con una IA; las imágenes, los vídeos, los audios y los textos generados por IA deben estar etiquetados; los deepfakes deben marcarse.",
        },
        gpai: {
          title: "Obligaciones de los proveedores de GPAI",
          desc: "Desde el 02.08.2025, los proveedores de modelos de IA de propósito general deben mantener documentación técnica, políticas relacionadas con los derechos de autor y resúmenes de los datos de entrenamiento, y cooperar con los implantadores aguas abajo.",
        },
      },
      fines: {
        title: "Multas conforme al Reglamento de IA de la UE (AI Act)",
        text: "Hasta 35 M€ o el 7 % del volumen de negocios mundial por prácticas prohibidas; hasta 15 M€ o el 3 % para la mayoría de las demás infracciones. Se aplican topes inferiores a las pymes y a los pequeños proveedores.",
      },
      note: {
        title: "Manténgase al día",
        text: "El paquete Omnibus de IA (Reg. 2026/1744) trasladó los plazos de alto riesgo al 02.12.2027 (anexo III) y al 02.08.2028 (anexo I), y añadió una nueva práctica prohibida a partir del 02.12.2026. Suscríbase a las novedades para seguir los próximos cambios antes de finalizar su plan de cumplimiento.",
      },
      steps: [
        "Inventaríe todos los sistemas de IA que desarrolla o utiliza y asigne un responsable interno a cada uno.",
        "Compruebe cada caso de uso frente a la lista de prácticas prohibidas del art. 5 y documente la revisión.",
        "Si opera chatbots o publica contenido generado por IA, añada avisos de IA y etiquetas de contenido (art. 50).",
        "Si se aplica el anexo III, realice un análisis de brechas frente a los requisitos de alto riesgo (gestión de riesgos, gobernanza de datos, registro de eventos, supervisión humana, evaluación de la conformidad) antes del 02.12.2027 — el plazo pospuesto por el paquete Omnibus de IA.",
        "Imparta la formación en alfabetización en materia de IA (art. 4) y conserve los registros de finalización.",
      ],
    },
    vn: {
      intro:
        "Según sus respuestas, esta es su posición orientativa conforme a la Ley de IA de Vietnam 134/2025/QH15 (en vigor desde el 01.03.2026 — la primera ley integral de IA del Sudeste Asiático), al PDPL 91/2025/QH15 y a la Ley de Industrias Digitales 71/2025/QH15.",
      verdicts: {
        high: {
          label: "Probablemente de alto riesgo",
          detail:
            "Su sistema podría utilizarse en crédito, empleo, educación, salud o servicios públicos. Conforme a la Ley de IA, los proveedores y los implantadores deben clasificar el sistema por nivel de riesgo, notificar al regulador los sistemas de riesgo medio y alto, y cumplir los requisitos de conformidad de la Ley de Industrias Digitales para la IA de alto riesgo.",
        },
        limited: {
          label: "Riesgo limitado (transparencia obligatoria)",
          detail:
            "Sus sistemas incluyen chatbots, contenido generado por IA, deepfakes o motores de recomendación. La identificación de los chatbots y el etiquetado de deepfakes y contenido son obligatorios conforme a la Ley de IA.",
        },
        minimal: {
          label: "Riesgo mínimo",
          detail:
            "No se han detectado en sus respuestas elementos que activen un riesgo elevado. Las obligaciones básicas de la Ley de IA siguen aplicando: la clasificación por riesgo antes del lanzamiento y la transparencia si añade más adelante chatbots o contenido generado por IA.",
        },
      },
      obligations: {
        classifyNew: {
          title: "Ley de IA — clasificar los sistemas por riesgo antes del lanzamiento",
          desc: "Conforme a la Ley de IA 134/2025/QH15 (en vigor desde el 01.03.2026), los proveedores y los implantadores deben clasificar los sistemas de IA por nivel de riesgo antes del lanzamiento. Los sistemas de riesgo medio y alto deben notificarse al regulador.",
        },
        classifyExisting: {
          title: "Ley de IA — clasificar los sistemas existentes antes del 01.03.2027",
          desc: "Los sistemas ya en operación antes del 01.03.2026 disponen de un período de gracia: complete la clasificación por riesgo y la notificación al regulador antes del 01.03.2027.",
        },
        transparency: {
          title: "Ley de IA — identificación de los chatbots y etiquetado del contenido",
          desc: "Los chatbots deben indicar que los usuarios hablan con una IA; los deepfakes y el contenido generado por IA deben etiquetarse. De aplicación inmediata.",
        },
        dti: {
          title: "Ley de Industrias Digitales 71/2025/QH15 — conformidad para la IA de alto riesgo",
          desc: "A partir del 01.01.2026, los sistemas de IA de alto riesgo deben cumplir los requisitos de conformidad establecidos en la Ley de Industrias Digitales.",
        },
        pdpl: {
          title: "PDPL 91/2025/QH15 — consentimiento, evaluaciones y derechos de los interesados",
          desc: "En vigor desde el 01.01.2026: el consentimiento es la base jurídica principal (no cabe un interés legítimo amplio). Se exigen evaluaciones de impacto. Los interesados tienen 11 derechos — acuse recibo de las solicitudes en un plazo de 2 días laborables y responda de fondo en un plazo de 7-10 días laborables. Aplicación: Ministerio de Seguridad Pública (A05). Las organizaciones extranjeras que traten a gran escala datos de personas en Vietnam deben designar un punto de contacto local.",
        },
        sensitive: {
          title: "PDPL — consentimiento explícito para los datos sensibles",
          desc: "Los datos sensibles (salud, biometría, localización, datos financieros, datos de comportamiento en línea) requieren consentimiento explícito. El Decreto 356/2025/ND-CP añade a las categorías de datos sensibles los datos de comportamiento en línea, las imágenes de documentos de identidad y las credenciales de cuentas.",
        },
      },
      fines: {
        title: "Riesgo sancionador",
        text: "Las infracciones de la Ley de IA y del PDPL conllevan sanciones administrativas, incluidas multas, la suspensión de sistemas o servicios y otras medidas de aplicación. La aplicación de la normativa corre a cargo del Ministerio de Seguridad Pública (A05), junto con los reguladores sectoriales.",
      },
      note: {
        title: "Directrices de aplicación",
        text: "El Decreto de aplicación 142/2026/ND-CP se emitió el 30.04.2026 (en vigor desde el 01.05.2026). Siga las nuevas directrices a medida que se publiquen — las plantillas de clasificación y los formularios de notificación pueden actualizarse. Suscríbase a las novedades.",
      },
      steps: [
        "Clasifique cada sistema de IA por nivel de riesgo — antes del lanzamiento para los sistemas nuevos, antes del 01.03.2027 para los sistemas ya operativos.",
        "Notifique al regulador los sistemas de riesgo medio y alto y conserve el registro de clasificación.",
        "Actualice las políticas de privacidad y los flujos de consentimiento para que el consentimiento sea la base jurídica principal conforme al PDPL.",
        "Prepare las evaluaciones de impacto y un procedimiento para los derechos de los interesados: acuse recibo en un plazo de 2 días laborables y responda en un plazo de 7-10 días laborables.",
        "Si trata datos sensibles, implante el consentimiento explícito — también para los datos de comportamiento en línea, las imágenes de documentos de identidad y las credenciales de cuentas.",
      ],
    },
    ru: {
      intro:
        "Según sus respuestas, esta es su posición orientativa conforme a la Ley Federal n.º 243-FZ sobre inteligencia artificial (aprobada el 26.07.2026) y a la Ley Federal n.º 152-FZ sobre datos personales.",
      verdicts: {
        high: {
          label: "Probablemente de alto riesgo",
          detail:
            "Implantar IA en productos o servicios orientados a clientes, unido al tratamiento de datos personales, implica la aplicación íntegra del 152-FZ, la comprobación de la aplicabilidad de un régimen jurídico experimental (EPR) y la preparación del marcado del contenido de IA antes del 01.03.2027.",
        },
        limited: {
          label: "Riesgo limitado (transparencia obligatoria)",
          detail:
            "Crea contenido de IA o planea productos de IA orientados a clientes. Las reglas de marcado del contenido de IA (art. 9 del 243-FZ) entran en vigor el 01.03.2027 — hasta esa fecha, el marcado es un derecho del usuario, no una obligación.",
        },
        minimal: {
          label: "Riesgo mínimo",
          detail:
            "No se han detectado en sus respuestas elementos que activen requisitos elevados. Las obligaciones principales se relacionan con el 152-FZ si se tratan datos personales; la formación del personal en IA es una práctica recomendada.",
        },
      },
      obligations: {
        fz152: {
          title: "152-FZ — datos personales",
          desc: "La ley se aplica en su totalidad: consentimientos de los interesados, notificación a Roskomnadzor (registro de operadores), localización de las bases de datos de ciudadanos de la Federación de Rusia y una política de tratamiento de datos personales actualizada.",
        },
        marking: {
          title: "243-FZ, art. 9 — marcado del contenido de IA",
          desc: "Las reglas de marcado del contenido de IA entran en vigor el 01.03.2027 — hasta esa fecha el marcado es un derecho del usuario, no una obligación. Ya se están debatiendo proyectos de enmiendas — prepare con antelación sus mecanismos de marcado.",
        },
        epr: {
          title: "EPR — regímenes jurídicos experimentales",
          desc: "Los EPR para la IA se establecen mediante actos del Gobierno. Compruebe si su producto queda sujeto a los EPR existentes y supervise la aparición de nuevos regímenes.",
        },
        training: {
          title: "Formación del personal en IA",
          desc: "Formar al personal para trabajar con la IA es una práctica recomendada: reduce el riesgo de errores y fugas, y prepara al equipo para el marcado del contenido de IA.",
        },
      },
      fines: {
        title: "Riesgo sancionador",
        text: "Las infracciones de los requisitos del 152-FZ conllevan responsabilidad administrativa: multas por la ausencia de consentimientos, defectos de la política y la falta de notificación a Roskomnadzor. A partir del 01.03.2027 el marcado del contenido de IA se vuelve obligatorio — establecer antes los mecanismos de marcado reduce el riesgo sancionador.",
      },
      note: {
        title: "Un beneficio añadido",
        text: "Una preparación cuidadosa del marcado aporta una ventaja reputacional: la transparencia sobre el uso de la IA aumenta la confianza de clientes y socios.",
      },
      steps: [
        "Cree un registro de los sistemas de IA y de los procesos de tratamiento de datos personales.",
        "Revise los EPR existentes y evalúe si se aplican a su producto.",
        "Prepare los mecanismos de marcado del contenido de IA antes del 01.03.2027 (art. 9 del 243-FZ).",
        "Actualice la política de tratamiento de datos personales, los formularios de consentimiento y la notificación a Roskomnadzor.",
        "Ponga en marcha la formación del personal en IA y registre las finalizaciones.",
      ],
    },
  },
};
