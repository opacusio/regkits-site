/**
 * Spanish payment-page copy for the Mexico market (see marketContent.ts).
 */
import type { PayMarketCopy } from "../marketContent";

export const PAY_ES: PayMarketCopy = {
  title: "Pago y entrega — RegKit (México: MXN vía Paddle)",
  description:
    "Paga los kits de RegKit desde México: checkout de Paddle en MXN con tarjetas y PayPal. Los archivos llegan por correo electrónico en un día há. Código promocional FIRST10 — 20% de descuento para los primeros diez compradores.",
  badge: "Pago — México",
  heading: "Pago y entrega — RegKit",
  introBefore:
    "Usted paga una sola factura — sin intermediarios, suscripciones ni cargos automáticos. Los archivos llegan por correo electrónico en un día há. Código promocional ",
  introAfter:
    " otorga 20% de descuento a los primeros diez compradores: solo menciónelo en su correo de pedido.",
  contactLabel: "Preguntas de pago:",
  marketHeading: "México — Checkout Paddle (MXN)",
  marketChip: "MX · MX$",
  methodsHeading: "Formas de pago",
  methods: [
    {
      name: "Checkout Paddle (conectando)",
      note: "El enlace de pago directo aparecerá aquí en cuanto se apruebe la cuenta de Paddle; mientras tanto, pida por correo electrónico y pague con tarjeta desde el enlace de la factura.",
    },
    {
      name: "Tarjetas de crédito y débito (MXN)",
      note: "Paddle admite el cobro en MXN; el IVA se gestiona a través de Paddle como merchant of record.",
    },
    {
      name: "PayPal",
      note: "Disponible en el checkout de Paddle en MXN.",
    },
    {
      name: "Factura / transferencia",
      note: "Para empresas que requieren factura formal: responda a su correo de pedido y la emitimos.",
    },
  ],
  stepsHeading: "Cómo recibir su kit",
  steps: [
    "Escriba a hello@regkits.com (o Telegram @regkits): qué kit desea y su correo para la entrega. Mencione FIRST10 para el 20% de descuento de lanzamiento.",
    "Respondemos con la factura y el enlace de pago con tarjeta (o datos de transferencia para empresas).",
    "Pague — el comprobante es su constancia de compra.",
    "El kit (PDF/Word/Excel + nota de licencia) llega en un día há.",
  ],
  pricesHeading: "Precios (MXN / USD)",
  prices: [
    [
      "Mexico Data+AI Kit",
      "MX$2,490",
      "aviso de privacidad alineado con la nueva LFPDPPP, proceso de oposición del Art. 26, anexo de consentimiento para IA, plantillas ARCO y lista de medidas de seguridad — PDF/Word/Excel",
    ],
    [
      "Reporte personal de cumplimiento",
      "MX$390",
      "basado en el resultado del checker y un breve formulario: mapa de obligaciones + calendario de plazos",
    ],
    ["EU AI Act Kit Core (EN)", "$149", "transparencia Art. 50 + capacitación Art. 4"],

    ["US State AI Kit (EN)", "$79", "ADMT de Colorado + transparencia de California + Texas TRAIGA + Illinois BIPA/AIVIA + NYC LL 144: mapa de leyes, avisos, plantilla de evaluación de impacto, registro"],
    [
      "Agency License",
      "$399/yr",
      "entregue los kits a sus clientes + 20% de comisión de afiliado",
    ],
  ],
  note: "El enlace de checkout de Paddle se publicará aquí en cuanto se apruebe la cuenta — el botón cambiará a pago instantáneo automáticamente. En paralelo abrimos una tienda en Gumroad con los mismos productos — los pedidos por correo siguen funcionando con normalidad.",
};
