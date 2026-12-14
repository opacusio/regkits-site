/**
 * Brazilian payment-page copy for the Brazil market (see marketContent.ts).
 */
import type { PayMarketCopy } from "../marketContent";

export const PAY_PT: PayMarketCopy = {
  title: "Pagamento e entrega — RegKit (Brasil: BRL e Pix via Paddle)",
  description:
    "Pague os kits RegKit do Brasil: checkout Paddle em BRL com Pix e cartões. Os arquivos chegam por e-mail em um dia útil. Código promocional FIRST10 — 20% de desconto para os dez primeiros compradores.",
  badge: "Pagamento — Brasil",
  heading: "Pagamento e entrega — RegKit",
  introBefore:
    "Você paga uma única fatura — sem intermediários, assinaturas ou cobranças automáticas. Os arquivos chegam por e-mail em um dia útil. Código promocional ",
  introAfter:
    " dá 20% de desconto para os dez primeiros compradores: basta mencioná-lo no e-mail do pedido.",
  contactLabel: "Dúvidas de pagamento:",
  marketHeading: "Brasil — Checkout Paddle (BRL + Pix)",
  marketChip: "BR · R$",
  methodsHeading: "Formas de pagamento",
  methods: [
    {
      name: "Checkout Paddle (conectando)",
      note: "O link de pagamento direto aparecerá aqui assim que a conta Paddle for aprovada; enquanto isso, peça por e-mail e pague pelo link da fatura.",
    },
    {
      name: "Pix (via Paddle)",
      note: "O Paddle aceita Pix para compras à vista, com preço em BRL; tributos tratados pelo Paddle como merchant of record.",
    },
    {
      name: "Cartão de crédito",
      note: "Preços em BRL; cartões brasileiros e internacionais aceitos no checkout.",
    },
    {
      name: "Fatura / transferência",
      note: "Para empresas que precisam de fatura formal: responda ao e-mail do pedido e emitimos uma.",
    },
  ],
  stepsHeading: "Como receber seu kit",
  steps: [
    "Envie um e-mail para hello@regkits.com (ou Telegram @regkits): qual kit você quer e o e-mail de entrega. Mencione FIRST10 para o desconto de lançamento de 20%.",
    "Respondemos com a fatura e o link de pagamento (ou dados para transferência corporativa).",
    "Pague — o comprovante é sua prova de compra.",
    "O kit (PDF/Word/Excel + nota de licença) chega em um dia útil.",
  ],
  pricesHeading: "Preços (BRL / USD)",
  prices: [
    [
      "Brazil LGPD+AI Kit",
      "R$549",
      "mapa de bases legais da LGPD para IA, processo de revisão do Art. 20, modelos de política de privacidade e encarregado, planilha de dados de treinamento, checklist PL 2338/2023 — PDF/Word/Excel",
    ],
    [
      "Relatório pessoal de conformidade",
      "R$97",
      "baseado no resultado do checker e num breve formulário: mapa de obrigações + calendário de prazos",
    ],
    [
      "EU AI Act Kit Core (EN)",
      "$149",
      "transparência Art. 50 + treinamento Art. 4",
    ],

    ["US State AI Kit (EN)", "$79", "ADMT do Colorado + transparência da Califórnia + Texas TRAIGA + Illinois BIPA/AIVIA + NYC LL 144: mapa de leis, avisos, modelo de avaliação de impacto, registo"],
    [
      "Agency License",
      "$399/yr",
      "entregue os kits aos seus clientes + 20% de comissão de afiliado",
    ],
  ],
  note: "O link de checkout do Paddle será publicado aqui assim que a conta for aprovada — o botão muda para pagamento instantâneo automaticamente. Em paralelo estamos a abrir uma loja Gumroad com os mesmos produtos — as encomendas por e-mail continuam a funcionar normalmente.",
};
