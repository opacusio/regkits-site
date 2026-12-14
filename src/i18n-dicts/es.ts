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
        "Responda un breve cuestionario y obtenga un mapa orientativo de sus obligaciones conforme al Reglamento de IA de la UE (EU AI Act), la Ley Básica de IA de Corea, la AI Promotion Act de Japón, la Ley de IA de Vietnam y el PDPL, la Ley PDP de Indonesia, la LGPD de Brasil, la LFPDPPP de México o el 243-FZ de Rusia — con un dictamen de riesgo, plazos y próximos pasos recomendados.",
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
      us: {
        name: "Leyes estatales de IA (EE. UU.)",
        laws: "CO SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA · NYC LL 144 · UT SB 149",
        desc: "Para productos con usuarios en EE. UU.: deberes de ADMT en Colorado desde el 01.01.2027, reglas de transparencia de California, prohibiciones de Texas, biometría y contratación según Illinois, auditorías de sesgo en NYC.",
        start: "Empezar",
        more: "Saber más",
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
      kr: {
        name: "Ley Básica de IA de Corea",
        laws: "Framework Act on AI (Law No. 20676) · PIPA",
        desc: "Para proveedores y usuarios de IA que afecta a usuarios en Corea: deberes de IA de alto impacto, transparencia y etiquetado, reglas del representante nacional — en vigor desde el 22.01.2026.",
        start: "Comenzar",
        more: "Más información",
      },
      jp: {
        name: "Japón: AI Promotion Act + APPI",
        laws: "AI Promotion Act (Act No. 74 of 2025) · APPI",
        desc: "Para equipos que desarrollan o utilizan IA para Japón: la AI Promotion Act orientada a la innovación, las directrices empresariales y los deberes del APPI para los datos usados en IA.",
        start: "Comenzar",
        more: "Más información",
      },
      id: {
        name: "Indonesia: Ley PDP",
        laws: "Law 27/2022 · GR 33/2026",
        desc: "Para proveedores que tratan datos personales en Indonesia: deberes de la Ley PDP en vigor desde el 17.10.2024, GR 33/2026 desde el 16.01.2027, registro PSE y reglas de ética de la IA.",
        start: "Comenzar",
        more: "Más información",
      },
      br: {
        name: "Brasil: LGPD + proyecto de ley de IA",
        laws: "LGPD (Lei 13.709/2018) · PL 2338/2023",
        desc: "Para empresas que operan en Brasil: obligaciones de la LGPD fiscalizadas por la ANPD, revisión de decisiones automatizadas y preparación para el proyecto de ley de IA PL 2338/2023.",
        start: "Comenzar",
        more: "Más información",
      },
      mx: {
        name: "México: Datos + IA",
        laws: "LFPDPPP 2025 (DOF 20.03.2025)",
        desc: "Para empresas que tratan datos personales en México: el nuevo régimen de la LFPDPPP en vigor desde el 21.03.2025, derechos ARCO y oposición al tratamiento automatizado.",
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
          "Un PDF personalizado elaborado a partir del resultado del checker y un breve formulario (enviado justo después del pedido): el mapa completo de obligaciones, un calendario de plazos vinculado a su fecha de lanzamiento y un plan de acción listo para su equipo. El informe incluye un cupón para el kit completo — en la práctica, se amortiza por sí solo.",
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
    us: {
      questions: {
        usUsers: {
          text: "¿Ofrece su producto o servicio a usuarios, clientes o empleados ubicados en Estados Unidos?",
          options: ES_OPTS,
        },
        biometrics: {
          text: "¿Recoge identificadores biométricos (reconocimiento facial, huellas dactilares, huella de voz) de candidatos, empleados o clientes — inicio de sesión facial, verificación de identidad, fichajes biométricos?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        hiring: {
          text: "¿Usa IA o herramientas automatizadas para preseleccionar, puntuar o filtrar candidatos (ranking de CV, análisis de entrevistas en vídeo, pruebas gamificadas)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        consequential: {
          text: "¿Usa IA para tomar o influir de forma material en decisiones sobre personas en empleo, vivienda, préstamos/crédito, seguros, educación, sanidad o servicios públicos esenciales?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        chatbots: {
          text: "¿Opera chatbots o IA de compañía que interactúan con consumidores (soporte al cliente, bots afectivos o de apoyo al bienestar emocional)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        genContent: {
          text: "¿Genera o distribuye contenido creado por IA (imágenes, vídeo, audio, texto) para usuarios de California, o entrena/publica modelos generativos?",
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
    kr: {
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
        krUsers: {
          text: "¿Interactúan con sus productos o servicios de IA usuarios o clientes en Corea del Sur?",
          options: ES_OPTS,
        },
        highImpactArea: {
          text: "¿Se utiliza su IA en áreas que la Ley Básica de IA considera de alto impacto: salud, energía, transporte, contratación/empleo, análisis biométrico u otras áreas mencionadas en el decreto de aplicación?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        genContent: {
          text: "¿Genera o publica imágenes, vídeos, audios o textos generados por IA (incluido contenido difícil de distinguir del creado por humanos)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        chatbots: {
          text: "¿Opera IA generativa o chatbots para usuarios en Corea?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        noKrOffice: {
          text: "¿Su empresa opera fuera de Corea del Sur sin una oficina en Corea?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        bigModel: {
          text: "¿Entrena modelos de IA con capacidad de cómputo de 10^26 FLOPs o más, u opera servicios de IA a gran escala?",
          options: ES_OPTS,
        },
      },
    },
    jp: {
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
        jpUsers: {
          text: "¿Interactúan con sus productos o servicios de IA usuarios o clientes en Japón?",
          options: ES_OPTS,
        },
        pdata: {
          text: "¿Trata datos personales de personas en Japón (clientes, visitantes del sitio web, usuarios de la aplicación), también mediante IA?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        genContent: {
          text: "¿Genera o publica imágenes, vídeos, audios o textos generados por IA?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        chatbots: {
          text: "¿Opera chatbots o servicios de IA generativa?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        autoDecisions: {
          text: "¿Sus sistemas toman decisiones automatizadas con efectos significativos sobre las personas (scoring, tarificación, contratación, bloqueo, recomendaciones que determinan el acceso)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
      },
    },
    id: {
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
        idUsers: {
          text: "¿Interactúan con sus productos o servicios de IA usuarios o clientes en Indonesia?",
          options: ES_OPTS,
        },
        pdata: {
          text: "¿Trata datos personales de personas en Indonesia (clientes, visitantes del sitio web, usuarios de la aplicación)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        pse: {
          text: "¿Opera un sistema electrónico para el mercado de Indonesia (sitio web, aplicación, API)? En caso afirmativo, ¿está registrado como PSE?",
          options: {
            yes: "Sí, registrado como PSE",
            plan: "Operando, aún sin registrar",
            no: "Sin sistema electrónico",
            unknown: ES_OPTS.unsure,
          },
        },
        autoDecisions: {
          text: "¿Sus sistemas toman decisiones automatizadas o hacen perfilado con efectos significativos (scoring, tarificación, acceso, moderación)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        aicontent: {
          text: "¿Genera o publica contenido generado por IA para el público?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
      },
    },
    br: {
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
        brUsers: {
          text: "¿Interactúan con sus productos o servicios de IA usuarios o clientes en Brasil?",
          options: ES_OPTS,
        },
        pdata: {
          text: "¿Trata datos personales de personas en Brasil (clientes, visitantes del sitio web, usuarios de la aplicación)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        autoDecisions: {
          text: "¿Sus sistemas toman decisiones automatizadas que afectan a las personas (crédito, scoring, tarificación, contratación, acceso, moderación)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        aitrain: {
          text: "¿Entrena o ajusta (fine-tune) modelos de IA con datos personales (suyos o de sus clientes)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        aiRiskyArea: {
          text: "¿Se utiliza la IA en áreas que el proyecto de ley considera de alto riesgo: empleo, crédito, educación, salud, servicios esenciales, seguridad?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
      },
    },
    mx: {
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
        mxUsers: {
          text: "¿Interactúan con sus productos o servicios de IA usuarios o clientes en México?",
          options: ES_OPTS,
        },
        pdata: {
          text: "¿Trata datos personales de personas en México (clientes, visitantes del sitio web, usuarios de la aplicación)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        autoDecisions: {
          text: "¿Sus sistemas realizan tratamiento automatizado que produce efectos jurídicos o afecta significativamente a las personas (scoring, tarificación, acceso, bloqueo)?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        aitrain: {
          text: "¿Utiliza datos personales para entrenar o ejecutar modelos de IA?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
        },
        notice: {
          text: "¿Dispone de un aviso de privacidad actualizado para el uso de IA?",
          options: { yes: ES_OPTS.yes, no: ES_OPTS.no },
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
    us: {
      intro:
        "Según sus respuestas, esta es su posición indicativa bajo las principales leyes estatales de IA de EE. UU.: Colorado SB 26-189 (ADMT Act), el paquete de transparencia de California, Texas TRAIGA, Illinois BIPA/AIVIA/HB 3773, NYC LL 144 y Utah SB 149.",
      verdicts: {
        high: {
          label: "Probablemente aplican varios deberes estatales (Alto)",
          detail:
            "Identificadores biométricos, contratación asistida por IA o decisiones consecuentes le sitúan en el ámbito de Illinois BIPA, NYC LL 144, Illinois AIVIA/HB 3773 y la ADMT Act de Colorado — las normas con dinero real en juego: demandas colectivas y sanciones de los fiscales generales estatales.",
        },
        limited: {
          label: "Riesgo limitado (deberes de transparencia)",
          detail:
            "Los chatbots o el contenido generado por IA activan deberes de divulgación: Utah SB 149 (divulgación a petición — ya vigente), reglas de procedencia de California (SB 942/SB 1000 — desde el 02.08.2026) y, desde el 01.01.2027, la Ley de Seguridad de Chatbots de Colorado y los deberes de chatbots de California SB 243.",
        },
        minimal: {
          label: "Riesgo mínimo (buenas prácticas)",
          detail:
            "No se han encontrado disparadores de leyes estatales en sus respuestas. Mantenga el inventario de sistemas de IA y repita esta comprobación al añadir cualquier función de IA — las leyes estatales cambian cada trimestre (solo en 2025 se presentaron 1.208 proyectos de ley sobre IA en los estados).",
        },
      },
      obligations: {
        txScreen: {
          title: "Texas TRAIGA — cribado de prácticas prohibidas",
          desc: "Desde el 01.01.2026 no se puede desarrollar ni desplegar IA para incitar a la autolesión o la violencia, alentar actos delictivos, discriminar ilegalmente, crear deepfakes/CSAM de menores o infringir derechos constitucionales. El fiscal general de Texas es el único ejecutor; antes de la sanción rige una ventana de corrección de 60 días ($10.000–12.000 subsanables, $80.000–200.000 no subsanables, $2.000–40.000 al día por violaciones continuadas).",
        },
        bipa: {
          title: "Illinois BIPA — consentimiento biométrico y calendario de conservación",
          desc: "Consentimiento escrito antes de recoger datos de cara/voz/huella, calendario público de conservación y borrado, prohibida la venta de identificadores biométricos. Se ejecuta vía demandas colectivas: $1.000 (negligencia) / $5.000 (dolo) por violación; la enmienda de 2024 limita a una indemnización por método de captura.",
        },
        aedt: {
          title: "NYC LL 144 — auditoría de sesgo y avisos para AEDT de contratación",
          desc: "Auditoría de sesgo independiente al menos una vez al año, publicación del resumen de resultados con fechas de auditoría, aviso al candidato al menos 10 días hábiles antes de usar la herramienta (30 días hábiles para empleados en usos de promoción) y un proceso alternativo a petición. Sanciones DCWP: $500 por la primera violación, $500–1.500 por las siguientes — cada día cuenta como violación separada.",
        },
        aivia: {
          title: "Illinois AI Video Interview Act — aviso, explicación, consentimiento",
          desc: "Antes de grabar: explique cómo la IA evalúa el vídeo y qué características busca, obtenga el consentimiento, comparta las grabaciones solo con revisores formados y borre en 30 días a petición del candidato. Cuando la IA preselecciona, Illinois recoge estadísticas demográficas; multas civiles de hasta $1.000 por violación.",
        },
        il3773: {
          title: "Illinois HB 3773 — prohibición de IA discriminatoria en el empleo",
          desc: "Desde el 01.01.2026, los empleadores no pueden usar IA (incluidas métricas sustitutivas) que discrimine en decisiones de empleo y deben avisar a empleados y candidatos de su uso. Conserve registros 4 años; las reglas de IDHR sobre el contenido del aviso están en fase final.",
        },
        coAdmt: {
          title: "Colorado SB 26-189 (ADMT Act) — avisos, divulgaciones y registros",
          desc: "Desde el 01.01.2027, si su ADMT influye materialmente en decisiones consecuentes (empleo, vivienda, crédito, seguros, educación, sanidad, servicios públicos esenciales): documentación del desarrollador, aviso en el punto de interacción, explicación en lenguaje claro dentro de los 30 días tras un resultado adverso, derechos del consumidor a corregir datos y obtener revisión humana, conservación de registros 3 años. Ejecución del fiscal general con ventana de corrección de 60 días; reglas finales previstas antes del 01.01.2027.",
        },
        caAdmt: {
          title: "Reglas CPPA de California — aviso y exclusión para ADMT",
          desc: "Desde el 01.01.2027, la regulación ADMT de la CPPA añade un aviso previo al uso, un opt-out y derechos de acceso para decisiones automatizadas significativas (multas ajustadas por inflación de hasta $7.988 por violación intencionada). El deber de evaluación de riesgos ya rige desde el 01.01.2026.",
        },
        utDisclosure: {
          title: "Utah SB 149 — divulgue que el usuario habla con una IA",
          desc: "Desde 2024/2025: a petición, informe a los consumidores de que interactúan con IA; la divulgación proactiva es obligatoria para profesiones reguladas en interacciones de alto riesgo. Los chatbots de salud mental (HB 452) deben divulgar antes del uso, tras una pausa de 7 días y a petición, y no pueden vender datos de salud identificables ni mostrar anuncios dirigidos según lo que escribe el usuario. Multas de hasta $2.500 por violación.",
        },
        chatbotSafety: {
          title: "Ley de Seguridad de Chatbots de Colorado + California SB 243 — protección de menores",
          desc: "Desde el 01.01.2027: los operadores de chatbots deben estimar la edad del usuario, divulgar la interacción con IA, proteger a adolescentes de contenido sexual explícito y dependencia emocional simulada, implantar protocolos de respuesta ante autolesiones y dejar de hacerse pasar por servicios profesionales con licencia; California SB 243 añade divulgaciones para chatbots de compañía y derivación en crisis.",
        },
        caTransparency: {
          title: "California SB 942/SB 1000 — datos de procedencia y herramientas de detección",
          desc: "Desde el 02.08.2026 (SB 942 + AB 853; ampliada por SB 1000 el 30.09.2026 — se elimina el umbral de 1 millón de usuarios): los proveedores cubiertos deben facilitar datos de procedencia del contenido generado, marcas latentes/visibles y una interfaz de detección/verificación. $5.000 por violación.",
        },
        ab2013: {
          title: "California AB 2013 — publicar la documentación de datos de entrenamiento",
          desc: "Desde el 01.01.2026, los desarrolladores de IA generativa publicada el 01.01.2022 o después deben publicar documentación de los conjuntos de datos de entrenamiento (fuentes, si incluyen datos personales o material protegido, periodos de recogida).",
        },
      },
      fines: {
        title: "Exposición sancionadora en EE. UU.",
        text: "Demandas colectivas por Illinois BIPA: $1.000–$5.000 por persona y violación. Texas TRAIGA: $10.000–$200.000 por violación (solo fiscal general, ventana de 60 días). California SB 942/SB 1000: $5.000 por violación. NYC LL 144: $500–$1.500 por violación, cada día por separado. Colorado: ejecución como práctica comercial engañosa con ventana de corrección de 60 días.",
      },
      note: {
        title: "Reglamentos en marcha",
        text: "Las reglas finales de ADMT del fiscal general de Colorado se esperan antes del 01.01.2027, las reglas de aviso de IDHR de Illinois (Subpart J) se están volviendo a presentar, y una orden ejecutiva federal (EO 14365) más el litigio xAI v. Weiser están moldeando el panorama. Revise esta instantánea cada mes.",
      },
      steps: [
        "Mapa su presencia en EE. UU.: dónde están sus usuarios, candidatos y empleados y qué dominios regulados toca (contratación, crédito, vivienda, seguros, educación, sanidad).",
        "Revise primero los flujos biométricos — las demandas colectivas por BIPA son el mayor riesgo: consentimiento escrito, calendario de conservación y prohibición de vender biometría.",
        "Si contrata con IA: programe la auditoría de sesgo de NYC LL 144, añada el aviso de 10 días hábiles y un proceso alternativo, y revise los flujos de consentimiento de Illinois AIVIA y los avisos de HB 3773.",
        "Prepare el paquete ADMT de Colorado antes del 01.01.2027: aviso en el punto de interacción, plantilla de explicación de resultados adversos, solicitudes de documentación al desarrollador, conservación de registros 3 años.",
        "Añada la divulgación de IA para chatbots (Utah — a petición, ya vigente; protección adolescente en Colorado — desde el 01.01.2027) y la documentación de procedencia/datos de entrenamiento de California si publica IA generativa — después repita esta comprobación cada trimestre.",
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
          desc: "Las reglas de marcado del contenido de IA entran en vigor el 01.03.2027 — hasta esa fecha el marcado es un derecho del usuario, no una obligación. El proyecto de enmienda n.º 131978-8 ya se ha presentado en la Duma Estatal — prepare con antelación sus mecanismos de marcado.",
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
        text: "Las infracciones de los requisitos del 152-FZ conllevan responsabilidad administrativa: multas por la ausencia de consentimientos, defectos de la política y la falta de notificación a Roskomnadzor. A partir del 01.03.2027 las plataformas con más de 500.000 usuarios diarios de Rusia deberán ofrecer la posibilidad de marcar contenido de IA, mientras que el marcado seguirá siendo un derecho del usuario; solo será obligatorio para los desarrolladores de grandes modelos fundacionales si se aprueba el proyecto de ley n.º 131978-8 — establecer antes los mecanismos de marcado reduce el riesgo sancionador.",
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
    kr: {
      intro:
        "Según sus respuestas, esta es su posición orientativa conforme a la Ley Básica de IA de Corea (Framework Act on the Development of AI and Establishment of a Trust Base, Law No. 20676 — en vigor desde el 22.01.2026).",
      verdicts: {
        high: {
          label: "Probablemente IA de alto impacto",
          detail:
            "Su IA se utiliza en un área que la ley considera de alto impacto (salud, energía, transporte, contratación, biometría y otras mencionadas en el decreto de aplicación). Desde su implantación debe aplicar medidas de seguridad y fiabilidad: explicación significativa de los resultados, un plan de protección del usuario, supervisión humana, documentación y una evaluación de impacto sobre los derechos fundamentales.",
        },
        limited: {
          label: "Riesgo limitado (transparencia y etiquetado)",
          detail:
            "Interactúa con usuarios mediante IA generativa o publica contenido generado por IA. La ley exige avisar con antelación de que se utiliza IA e identificar con claridad el contenido generado por IA — incluido el difícil de distinguir del creado por humanos.",
        },
        minimal: {
          label: "Riesgo mínimo",
          detail:
            "No hay desencadenantes de alto impacto o de transparencia en sus respuestas. Las obligaciones básicas siguen aplicando: un inventario de IA actualizado, cooperar con las medidas del gobierno y seguir el decreto de aplicación y las directrices del MSIT.",
        },
      },
      obligations: {
        notice: {
          title: "Aviso previo del uso de IA (art. 31)",
          desc: "Los proveedores de IA generativa y de IA de alto impacto deben informar con antelación a los usuarios de que el producto o servicio utiliza IA. El aviso debe ser claro y estar colocado donde los usuarios realmente lo vean.",
        },
        labeling: {
          title: "Etiquetado del contenido generado por IA",
          desc: "Cuando un sonido, una imagen o un vídeo generado por IA sea difícil de distinguir del contenido creado por humanos, debe notificarlo con claridad a los usuarios y, cuando sea exigible, aplicar marcado legible por máquina a la salida de la IA generativa.",
        },
        highImpact: {
          title: "Evaluación y medidas de seguridad para la IA de alto impacto",
          desc: "Antes de implantar IA en un área de alto impacto, autoevalúe el impacto (puede solicitar al MSIT que evalúe). Después mantenga: explicación significativa de los resultados y de los criterios, un resumen de los datos de entrenamiento, un plan de protección del usuario, supervisión humana y documentación.",
        },
        agent: {
          title: "Representante nacional (국내대리인)",
          desc: "Las empresas extranjeras sin oficina en Corea deben designar un representante nacional si superan los umbrales: ingresos totales superiores a 1 billón de wones, ingresos por servicios de IA superiores a 10 mil millones de wones o más de 1 millón de usuarios diarios de promedio en Corea.",
        },
        safety: {
          title: "Gestión de riesgos de la IA de alto rendimiento",
          desc: "Los sistemas entrenados con 10^26 FLOPs o más pueden necesitar un plan de gestión de riesgos y medidas de protección del usuario, con resultados reportados al MSIT.",
        },
      },
      fines: {
        title: "Multas conforme a la Ley Básica de IA",
        text: "Multas administrativas de hasta 30 millones de wones por no avisar a los usuarios, no designar un representante nacional o ignorar órdenes correctivas. Las multas se imponen tras un período de gracia de un año (a partir de enero de 2027) — corrija lo básico ahora.",
      },
      note: {
        title: "Por qué actuar ahora",
        text: "La ley está en vigor desde el 22.01.2026 y el decreto de aplicación completa la lista de alto impacto y los umbrales. Tener la documentación y la autoevaluación hechas es la protección más barata mientras el MSIT y la PIPC publican las directrices detalladas.",
      },
      steps: [
        "Elabore una lista de todos los sistemas y servicios de IA que proporciona a usuarios en Corea o que los afectan, con un responsable interno.",
        "Compruebe cada caso de uso frente a las áreas de alto impacto (salud, energía, transporte, contratación, biometría) y registre la evaluación.",
        "Añada avisos previos de uso de IA y etiquetas de contenido de IA a las funciones generativas (art. 31).",
        "Si no tiene oficina en Corea y atiende al país a gran escala, revise los umbrales del representante nacional y designe uno si es necesario.",
        "Establezca una rutina ligera de seguimiento de las directrices del MSIT y de las actualizaciones del decreto de aplicación.",
      ],
    },
    jp: {
      intro:
        "Según sus respuestas, esta es su posición orientativa conforme a la AI Promotion Act de Japón (Act No. 74 of 2025, en vigor desde el 04.06.2025) y al APPI.",
      verdicts: {
        high: {
          label: "Elevado — foco en el APPI",
          detail:
            "Trata datos personales en Japón y sus sistemas toman decisiones automatizadas significativas. La AI Promotion Act en sí no tiene sanciones, pero el APPI se aplica íntegramente: límites de finalidad, divulgación de los datos retenidos y manejo cuidadoso de las decisiones automatizadas. Documente ambas capas.",
        },
        limited: {
          label: "Riesgo limitado (transparencia flexible)",
          detail:
            "Utiliza IA generativa con usuarios en Japón. La AI Promotion Act pide a las empresas cooperar con las medidas del gobierno; las AI Guidelines for Business establecen prácticas de transparencia flexibles — informe a los usuarios del uso de IA y etiquete el contenido de IA cuando sea viable.",
        },
        minimal: {
          label: "Riesgo mínimo",
          detail:
            "No hay desencadenantes del APPI ni de transparencia en sus respuestas. Mantenga la higiene básica: un inventario de IA, directrices para el personal y seguimiento del próximo Basic AI Plan.",
        },
      },
      obligations: {
        act74: {
          title: "Act No. 74 — deber de cooperación",
          desc: "Se espera que las empresas hagan esfuerzos razonables para cooperar con las medidas gubernamentales de IA. No hay sanciones, pero la publicación de casos es posible ante infracciones significativas de derechos — la cooperación y la documentación son su protección reputacional.",
        },
        guidelines: {
          title: "AI Guidelines for Business (soft law)",
          desc: "Las directrices intersectoriales del gobierno definen prácticas de gobernanza: una política de IA, revisión de casos de uso, evaluación de riesgos y transparencia. Son voluntarias — pero son la referencia que reguladores y tribunales consultan.",
        },
        appi: {
          title: "APPI — datos personales en la IA",
          desc: "Tratar datos personales mediante IA exige una finalidad lícita, información, medidas de seguridad, notificación de brechas a la PPC y derechos de divulgación/corrección. Para el entrenamiento, prefiera datos anonimizados o procesados de forma seudonimizada y documente la base.",
        },
        transparency: {
          title: "Transparencia flexible para el contenido de IA",
          desc: "Informe a los usuarios cuando interactúen con una IA y etiquete el contenido generado por IA cuando sea viable — en línea con las AI Guidelines for Business.",
        },
      },
      fines: {
        title: "Riesgo sancionador",
        text: "La AI Promotion Act no prevé multas. El APPI sí: órdenes de la PPC, fiscalización publicada y responsabilidad penal por robo o uso indebido de bases de datos. La publicidad de las infracciones es en sí misma un riesgo de negocio en Japón.",
      },
      note: {
        title: "Qué cambia después",
        text: "El gobierno está finalizando el Basic AI Plan y actualizando las AI Guidelines for Business. Japón seguirá priorizando la innovación — construya una capa ligera de gobernanza documentada y revísela cuando se publique el Plan.",
      },
      steps: [
        "Mantenga un inventario de sistemas y usos de IA, con responsables.",
        "Actualice su política de privacidad y sus avisos para cubrir el tratamiento de datos personales mediante IA (APPI).",
        "Adopte la autoevaluación de las AI Guidelines for Business y conserve el registro.",
        "Añada divulgaciones flexibles de IA y etiquetas de contenido para las funciones generativas.",
        "Siga el Basic AI Plan y las directrices de la PPC; actualice su política cuando cambien.",
      ],
    },
    id: {
      intro:
        "Según sus respuestas, esta es su posición orientativa conforme a la Ley PDP de Indonesia (Law 27/2022, en vigor desde el 17.10.2024), a su norma de desarrollo GR 33/2026 y a las reglas de registro PSE.",
      verdicts: {
        high: {
          label: "Alto riesgo (PDP)",
          detail:
            "Trata datos personales y ejecuta decisiones automatizadas o perfilado con efectos significativos. Los interesados pueden oponerse a las decisiones exclusivamente automatizadas (art. 10), y la GR 33/2026 añade detalle sobre EIPD/DPIA, DPO y evaluaciones de impacto para las nuevas tecnologías — la IA se menciona explícitamente.",
        },
        limited: {
          label: "Riesgo limitado",
          detail:
            "Trata datos personales o publica contenido generado por IA. Las obligaciones de la PDP se aplican íntegramente: bases lícitas, avisos, seguridad, notificación de brechas en 72 horas — y registro PSE si opera un sistema electrónico.",
        },
        minimal: {
          label: "Riesgo mínimo",
          detail:
            "No se detectaron desencadenantes de datos personales o de transparencia. Aun así, verifique el registro PSE de su sitio o aplicación y esté atento a la GR 33/2026 (en vigor desde el 16.01.2027).",
        },
      },
      obligations: {
        pdp: {
          title: "Obligaciones básicas de la Ley PDP",
          desc: "En vigor desde el 17.10.2024: bases de tratamiento lícitas, avisos de privacidad, derechos de los interesados (acceso, corrección, supresión, oposición), medidas de seguridad y rendición de cuentas. Extraterritorial — cubre tratamientos fuera de Indonesia con efectos jurídicos en Indonesia.",
        },
        pse: {
          title: "Registro PSE",
          desc: "Los proveedores de sistemas electrónicos que sirven a Indonesia deben registrarse como PSE (marco del GR 71/2019). La falta de registro se sanciona con el bloqueo — verifique primero su estado de registro.",
        },
        dpiadpo: {
          title: "EIPD/DPIA y DPO",
          desc: "Para tratamientos a gran escala o de alto riesgo (la GR 33/2026 menciona la IA y el aprendizaje automático como «nuevas tecnologías»), realice una evaluación de impacto de protección de datos y designe un DPO donde sea exigible.",
        },
        adm: {
          title: "Derecho a oponerse a las decisiones automatizadas (art. 10)",
          desc: "Los interesados pueden rechazar las decisiones tomadas exclusivamente por medios automatizados, incluido el perfilado con efectos jurídicos o significativos. Ofrezca una vía de revisión humana y documente.",
        },
        breach: {
          title: "Notificación de brechas en 72 horas",
          desc: "Notifique a las personas afectadas y a la autoridad en un plazo de 72 horas desde que la brecha se establece con certeza — incluso una sola persona afectada debe ser notificada. Prepare la plantilla ahora.",
        },
        aiEthics: {
          title: "Ética de la IA (Circular SE 9/2023, voluntaria)",
          desc: "Indonesia no tiene una ley vinculante de IA; la circular de Komdigi establece principios éticos voluntarios. Seguirlos es una protección reputacional barata mientras no haya reglas vinculantes.",
        },
      },
      fines: {
        title: "Riesgo sancionador",
        text: "Multas administrativas de hasta el 2 % de los ingresos anuales (ingresos brutos conforme a la GR 33/2026), además de advertencias, suspensión y órdenes de borrado; responsabilidad penal por la divulgación ilícita y el robo de datos. La fiscalización pasa a la nueva autoridad supervisora.",
      },
      note: {
        title: "Calendario de la GR 33/2026",
        text: "La norma de desarrollo se promulgó el 16.07.2026 y entra en vigor el 16.01.2027 — prepare las plantillas de EIPD/DPIA, DPO y de brechas antes de esa fecha para no tener que rehacer el trabajo.",
      },
      steps: [
        "Mapee el tratamiento de datos personales de personas en Indonesia y sus bases lícitas.",
        "Verifique el registro PSE de cada sistema electrónico que sirva a Indonesia.",
        "Añada a sus procesos la vía de oposición a decisiones automatizadas (art. 10).",
        "Prepare la plantilla de notificación de brechas en 72 horas y la lista de contactos.",
        "Redacte una EIPD/DPIA y designe o revise el DPO antes de que se aplique la GR 33/2026.",
      ],
    },
    br: {
      intro:
        "Según sus respuestas, esta es su posición orientativa conforme a la LGPD de Brasil (Lei 13.709/2018) y al proyecto de ley de IA PL 2338/2023 pendiente.",
      verdicts: {
        high: {
          label: "Alto riesgo (LGPD)",
          detail:
            "Trata datos personales y toma decisiones automatizadas que afectan a las personas. La LGPD otorga el derecho a solicitar la revisión de decisiones tomadas exclusivamente sobre la base del tratamiento automatizado (art. 20) — y la ANPD ya restringe el entrenamiento de IA con datos personales sin una base jurídica válida.",
        },
        limited: {
          label: "Riesgo limitado",
          detail:
            "Trata datos personales, entrena modelos con datos o utiliza IA en áreas sensibles. Los principios de la LGPD, las bases jurídicas y la fiscalización de la ANPD aplican hoy; el PL 2338/2023 añadirá una capa de IA basada en riesgo cuando se promulgue.",
        },
        minimal: {
          label: "Riesgo mínimo",
          detail:
            "No hay desencadenantes de datos personales en sus respuestas. Mantenga un inventario de IA limpio y siga la tramitación del PL 2338/2023 en la Cámara de Diputados.",
        },
      },
      obligations: {
        lgpd: {
          title: "Obligaciones básicas de la LGPD",
          desc: "Base jurídica para cada tratamiento, avisos de privacidad, derechos de los titulares, medidas de seguridad y de incidentes, DPO (encarregado) donde sea exigible. La ANPD aplica sanciones desde el 01.08.2021.",
        },
        review: {
          title: "Art. 20 — revisión de decisiones automatizadas",
          desc: "Las personas pueden solicitar la revisión de decisiones tomadas exclusivamente sobre la base del tratamiento automatizado de sus datos (crédito, scoring, acceso). Proporcione la vía, los criterios y un revisor humano — y documente los resultados.",
        },
        train: {
          title: "Base jurídica para el entrenamiento de IA",
          desc: "La ANPD ya restringió el entrenamiento de IA con datos personales de brasileños sin una base jurídica válida (caso Meta, 2024). Mapee sus datos de entrenamiento, elija la base y conserve los registros.",
        },
        pl2338: {
          title: "Preparación para el PL 2338/2023",
          desc: "El proyecto de ley de IA (aprobado por el Senado el 10.12.2024) está en la Cámara de Diputados. Su texto del Senado sigue la lógica de riesgo de la UE: prohibiciones, deberes de alto riesgo, evaluaciones de impacto y un sistema nacional coordinado por la ANPD. Construya una sola vez — traslade su trabajo del EU AI Act a Brasil.",
        },
        anpd: {
          title: "Fiscalización de la ANPD",
          desc: "Multas de hasta el 2 % de los ingresos con tope de 50 millones de reales por infracción, advertencias públicas, bloqueo y prohibiciones parciales. Las directrices de la ANPD sobre IA marcan la dirección.",
        },
      },
      fines: {
        title: "Riesgo sancionador",
        text: "Las sanciones de la LGPD están en vigor: hasta el 2 % de los ingresos (tope de 50 millones de reales) por infracción. El proyecto de ley de IA pendiente replica esa escala para las infracciones de IA. La documentación es su principal defensa.",
      },
      note: {
        title: "Atención a la votación en la Cámara",
        text: "A finales de 2026 el PL 2338/2023 aguarda el informe del ponente en una comisión especial. Si vende a Brasil, alinee ahora su trabajo de LGPD con las clases de riesgo del proyecto — el solapamiento con el EU AI Act es amplio.",
      },
      steps: [
        "Mapee las bases jurídicas de la LGPD para cada uso de IA, incluidos los datos de entrenamiento.",
        "Implante la vía de revisión de decisiones automatizadas del art. 20 con un revisor humano designado.",
        "Actualice los avisos de privacidad para cubrir las funciones de IA y el perfilado.",
        "Registre o confirme al encarregado (DPO) y los canales de contacto con la ANPD.",
        "Ejecute la clasificación de riesgo del texto del Senado para sus usos de IA y prepárese para el PL 2338/2023.",
      ],
    },
    mx: {
      intro:
        "Según sus respuestas, esta es su posición orientativa conforme a la nueva LFPDPPP de México (publicada en el DOF el 20.03.2025, en vigor desde el 21.03.2025).",
      verdicts: {
        high: {
          label: "Alto riesgo (LFPDPPP)",
          detail:
            "Trata datos personales y ejecuta tratamiento automatizado con efectos jurídicos o significativos. Los titulares pueden oponerse a dicho tratamiento (art. 26) — ofrezca una alternativa humana y documente. La autoridad supervisora es la Secretaría Anticorrupción y Buen Gobierno (el INAI está disuelto).",
        },
        limited: {
          label: "Riesgo limitado",
          detail:
            "Trata datos personales o usa datos personales en IA. Aplica el nuevo régimen: principios, aviso de privacidad, derechos ARCO, medidas de seguridad — y el entrenamiento de IA debe mantenerse dentro de las finalidades del aviso.",
        },
        minimal: {
          label: "Riesgo mínimo",
          detail:
            "No hay desencadenantes de datos en sus respuestas. Mantenga un inventario limpio y revise las normas secundarias de la nueva LFPDPPP a medida que se emitan.",
        },
      },
      obligations: {
        lfpdppp: {
          title: "Obligaciones de la nueva LFPDPPP",
          desc: "En vigor desde el 21.03.2025: licitud, limitación de finalidades, consentimiento, calidad de los datos, medidas de seguridad y rendición de cuentas. La ley de 2010 queda abrogada — actualice sus documentos a la nueva redacción.",
        },
        adm: {
          title: "Oposición al tratamiento automatizado (art. 26)",
          desc: "Las personas pueden oponerse al tratamiento automatizado que produzca efectos jurídicos o afecte significativamente sus intereses, derechos o libertades. Ofrezca una alternativa manual y registre las oposiciones.",
        },
        ainotice: {
          title: "Entrenamiento de IA dentro de las finalidades del aviso",
          desc: "Utilizar datos personales para entrenar o desplegar IA debe ajustarse a las finalidades del aviso de privacidad; una finalidad distinta requiere consentimiento nuevo. Actualice los avisos para las funciones de IA.",
        },
        arco: {
          title: "Derechos ARCO + responsable designado",
          desc: "Las solicitudes de acceso, rectificación, cancelación y oposición deben responderse dentro de los plazos legales; designe a la persona o al departamento encargado de atenderlas.",
        },
        regime: {
          title: "Sanciones bajo el nuevo régimen",
          desc: "La Secretaría Anticorrupción y Buen Gobierno fiscaliza: multas administrativas de hasta 320,000 UMA (aprox. 36 millones de pesos mexicanos), hasta el doble para datos sensibles, además de advertencias públicas.",
        },
      },
      fines: {
        title: "Riesgo sancionador",
        text: "Las multas se calculan en UMA (hasta 320,000 UMA; hasta el doble por infracciones con datos sensibles), con amonestaciones públicas. México no tiene una ley específica de IA — las normas de datos son la vía de fiscalización.",
      },
      note: {
        title: "Sin ley de IA — por ahora",
        text: "México no tiene una ley de IA; la LFPDPPP no define la IA. Pero la oposición a decisiones automatizadas y los límites de finalidad convierten la protección de datos en la capa práctica de cumplimiento de IA. Siga las disposiciones secundarias de la ley y las directrices de la Secretaría.",
      },
      steps: [
        "Actualice el aviso de privacidad para cubrir el uso de IA y la nueva redacción de la ley.",
        "Añada la vía de oposición del art. 26 para el tratamiento automatizado con una alternativa manual.",
        "Mapee los datos de entrenamiento de IA con las finalidades del aviso; obtenga consentimiento nuevo cuando las finalidades difieran.",
        "Designe al responsable de las solicitudes ARCO y verifique los plazos legales de respuesta.",
        "Suscríbase a las novedades sobre las directrices de la Secretaría y las disposiciones secundarias.",
      ],
    },
  },
};
