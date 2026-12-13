/**
 * Legal documents for regkits.com — Español (México, tratamiento en usted).
 * Translated from the English source (src/components/legal/{terms,privacy,refund}.ts).
 * Verbatim items preserved: ИП Копылов Андрей Петрович, INN 870700356425,
 * hello@regkits.com, Telegram @regkits, regkits.com, PDF/Word/Excel, FIRST10,
 * СБП, BIDV, VietQR, Paddle, formsubmit.co and all legal / pay URLs.
 * Market route for Mexico: e-mail invoice with MXN checkout, Paddle card
 * checkout being connected — see /pay/es/. No OXXO/SPEI claims.
 */

import type { LegalDoc, LegalDocsBundle } from "../types";

const TERMS_ES: LegalDoc = {
  title: "Términos de venta (oferta pública)",
  updated: "Borrador v1.0 · Diciembre de 2026",
  intro:
    "Estos términos regulan la venta de kits de cumplimiento digitales (conjuntos de documentos en PDF/Word/Excel) por parte del vendedor indicado a continuación a través de regkits.com. Al pagar un pedido, usted acepta estos términos. Este documento es una plantilla en lenguaje sencillo para el propietario del sitio — pida que un abogado la revise antes de apoyarse en ella.",
  sections: [
    {
      h: "1. Vendedor",
      p: [
        "Vendedor: ИП Копылов Андрей Петрович (persona física con actividad empresarial, Rusia), INN 870700356425. Los datos bancarios se muestran en la página de pago por la que usted paga (Sberbank para pagos en RUB vía СБП; BIDV para transferencias en VND; facturación por correo electrónico para pedidos en USD/globales).",
        "Contacto: hello@regkits.com · Telegram @regkits.",
      ],
    },
    {
      h: "2. Productos y entrega",
      p: [
        "Los productos son kits de documentos digitales: listas de verificación, registros, políticas, plantillas de avisos y materiales de capacitación. No se envía nada de forma física.",
        "Tras confirmarse el pago, los archivos y una nota de licencia se envían al correo electrónico que usted indicó dentro de un día há. Si no llega nada, escríbanos un correo — los fallos de entrega se corrigen sin costo.",
      ],
    },
    {
      h: "3. Pedidos y precios",
      p: [
        "Usted hace su pedido por correo electrónico o Telegram (nombre del producto + su correo) y luego paga por una de las rutas de las páginas de pago: para compradores en México — factura por correo electrónico con checkout en MXN (el checkout con tarjeta de Paddle se está conectando), vea la página del mercado /pay/es/; para RUB — СБП o transferencia bancaria a la cuenta del vendedor (página /pay/ru/); para VND — VietQR BIDV (página /pay/vn/).",
        "Los precios se muestran en las páginas de pago y se cotizan por producto. El código promocional FIRST10 otorga 20% de descuento a los primeros diez compradores en cualquier kit (anuncio en nuestro canal de Telegram).",
      ],
    },
    {
      h: "4. Licencia",
      p: [
        "Una compra = una licencia para una empresa (la persona jurídica del comprador) para usar los documentos de forma interna, incluida la adaptación a sus propios contratos y sitio web.",
        "Revender, publicar o entregar los kits a terceros requiere la Agency License. Los materiales son informativos y no constituyen asesoría legal.",
      ],
    },
    {
      h: "5. Ley aplicable y disputas",
      p: [
        "Para las compras facturadas bajo la oferta rusa se aplica la ley rusa, y las normas obligatorias de protección al consumidor de la jurisdicción del comprador se aplican en la medida en que resulten aplicables. Para los pedidos internacionales, los derechos obligatorios del consumidor del país del comprador no se ven afectados. Las disposiciones obligatorias de la legislación mexicana (incluido el régimen federal de protección de datos personales, en su caso) no se ven afectadas.",
        "Por favor, escríbanos primero — los problemas prácticos (entrega, formato del archivo, producto equivocado) se resuelven más rápido por correo que mediante reclamaciones formales.",
      ],
    },
  ],
  note: "English: /legal/terms/ · Русская: /legal/ru/terms/ · Tiếng Việt: /legal/vi/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · Documentos rectores: estos términos + las páginas de pago de regkits.com.",
};

const PRIVACY_ES: LegalDoc = {
  title: "Política de privacidad",
  updated: "Borrador v1.0 · Diciembre de 2026",
  intro:
    "Esta política explica qué datos personales procesa regkits.com y con qué fin. El sitio es deliberadamente minimalista: el propio checker no recaba nada. Pida que un abogado revise esta plantilla antes de apoyarse en ella.",
  sections: [
    {
      h: "1. Responsable del tratamiento",
      p: [
        "Responsable: ИП Копылов Андрей Петрович (persona física con actividad empresarial, Rusia), INN 870700356425 — contacto hello@regkits.com. Como responsable de datos personales de personas físicas, el vendedor se rige por la ley rusa de protección de datos personales (152-FZ); para los visitantes de otros países, también aplican las normas locales obligatorias en la medida en que resulten aplicables. Las disposiciones obligatorias de la legislación mexicana (incluido el régimen federal de protección de datos personales, en su caso) no se ven afectadas.",
      ],
    },
    {
      h: "2. Qué recabamos y para qué",
      list: [
        "Dirección de correo electrónico — solo cuando usted la escribe: para pedir un kit, solicitar una factura o suscribirse al correo con el reporte y el calendario de plazos. Finalidad: entrega, soporte y, si usted se suscribió, el envío de los materiales solicitados.",
        "Correspondencia del pedido — sus correos con el nombre del producto y la captura de pantalla del pago (si la adjuntó). Finalidad: confirmar el pago y entregar los archivos.",
        "Respuestas del checker — nunca se recaban. El cuestionario corre por completo en su navegador; los resultados no salen de ahí a menos que usted mismo los imprima o los envíe.",
      ],
      p: [
        "El formulario de correo lo procesa un servicio de formularios de terceros (formsubmit.co) que reenvía los envíos al buzón del vendedor. Actualmente el sitio no renderiza analíticas, cookies ni scripts de rastreo.",
      ],
    },
    {
      h: "3. Conservación y seguridad",
      p: [
        "Los correos de pedidos se conservan en el buzón del vendedor solo el tiempo necesario para entregar los productos y atender el soporte, y después se eliminan a petición o tras 12 meses de inactividad. Sin bases de datos, sin exportaciones a CRM, sin perfiles publicitarios.",
        "Usted puede solicitar en cualquier momento la eliminación de su correo de nuestra correspondencia: escriba a hello@regkits.com — confirmamos y eliminamos.",
      ],
    },
    {
      h: "4. Sus derechos",
      list: [
        "Solicitar una copia de los datos personales que conservamos sobre usted (sus correos).",
        "Solicitar la corrección o la eliminación.",
        "Retirar en cualquier momento el consentimiento para envíos posteriores.",
        "Para solicitudes relacionadas con la ley rusa, usted también puede acudir a Roskomnadzor; los detalles se proporcionan a petición.",
      ],
      p: [
        "Respondemos a las solicitudes de los titulares dentro de 10 días hábiles. Nada en esta política limita los derechos que la ley local obligatoria le otorga.",
      ],
    },
    {
      h: "5. Cambios",
      p: [
        "Si el sitio añade más adelante analíticas o un servicio de boletín, esta política se actualizará antes de que los scripts entren en operación, y los datos recabados se enumerarán aquí de forma explícita.",
      ],
    },
  ],
  note: "English: /legal/privacy/ · Русская: /legal/ru/privacy/ · Tiếng Việt: /legal/vi/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · Contacto: hello@regkits.com.",
};

const REFUND_ES: LegalDoc = {
  title: "Política de reembolso",
  updated: "Borrador v1.0 · Diciembre de 2026",
  intro:
    "Los productos RegKit son archivos digitales entregados por correo electrónico. Esta página fija cuándo se devuelve el dinero. La política es una decisión del vendedor, redactada para mantenerse compatible con las normas obligatorias de venta a distancia y de protección al consumidor; pida que un abogado la revise antes de apoyarse en ella.",
  sections: [
    {
      h: "1. Plazo de reembolso",
      p: [
        "7 días desde la entrega: si usted no ha descargado los archivos, escriba a hello@regkits.com y reembolsaremos el importe completo por la misma vía con la que pagó (СБП / VietQR / factura bancaria).",
        "Una vez descargados los archivos, la venta es definitiva — el producto no puede \"devolverse\" — pero los casos siguientes siempre aplican.",
      ],
    },
    {
      h: "2. Casos siempre reembolsados o corregidos sin costo",
      p: [],
      list: [
        "Los archivos no llegaron o llegaron dañados — reenviamos dentro de un día há o reembolsamos.",
        "Usted pidió el kit equivocado por error y no lo ha descargado — lo cambiamos por el kit correcto o reembolsamos la diferencia.",
        "Pago duplicado — el importe de más se reembolsa por completo.",
      ],
    },
    {
      h: "3. Cómo solicitarlo",
      p: [
        "Escriba a hello@regkits.com con el nombre del producto, la fecha de pago y la referencia de pago (o una captura de pantalla). Respondemos dentro de 2 días hábiles y, para los reembolsos aprobados, devolvemos el dinero dentro de 7 días hábiles por la vía de pago original.",
        "Bajo la ley de protección al consumidor obligatoria, usted puede tener además derechos de desistimiento o de garantía reconocidos por la ley; nada en esta política limita esos derechos. Las disposiciones obligatorias de la legislación mexicana (incluido el régimen federal de protección de datos personales, en su caso) no se ven afectadas.",
      ],
    },
    {
      h: "4. Compras con código promocional",
      p: [
        "Los reembolsos de los pedidos FIRST10 se calculan sobre el importe efectivamente pagado (el precio con descuento).",
      ],
    },
  ],
  note: "English: /legal/refund/ · Русская: /legal/ru/refund/ · Tiếng Việt: /legal/vi/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · Contacto: hello@regkits.com · Telegram @regkits.",
};

/** Bundle of the three legal documents in Spanish (Mexico). */
export const DOCS_ES: LegalDocsBundle = {
  terms: TERMS_ES,
  privacy: PRIVACY_ES,
  refund: REFUND_ES,
};
