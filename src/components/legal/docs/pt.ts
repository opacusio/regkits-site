/**
 * Brazilian Portuguese bundle of the three legal docs for regkits.com.
 * Translated from the EN versions in terms.ts / privacy.ts / refund.ts;
 * payment routes adapted for Brazil (BRL + Pix via Paddle, see /pay/pt/).
 */

import type { LegalDoc, LegalDocsBundle } from "../types";

export const DOCS_PT: LegalDocsBundle = {
  terms: {
    title: "Termos de venda (oferta pública)",
    updated: "Rascunho v1.0 · Dezembro de 2026",
    intro:
      "Estes termos regulam a venda de kits digitais de conformidade (conjuntos de documentos em PDF/Word/Excel) pelo vendedor abaixo por meio do regkits.com. Ao pagar um pedido, você aceita estes termos. Este documento é um modelo em linguagem simples para o dono do site — peça a um advogado para revisá-lo antes de confiar nele.",
    sections: [
      {
        h: "1. Vendedor",
        p: [
          "Vendedor: ИП Копылов Андрей Петрович (empresário individual, Rússia), ИНН 870700356425. Os dados bancários são exibidos na página de pagamento pela qual você paga (Sberbank para pagamentos em rublos via СБП; BIDV para transferências em VND; faturamento por e-mail para pedidos em USD/globais).",
          "Contato: hello@regkits.com · Telegram @regkits.",
        ],
      },
      {
        h: "2. Produtos e entrega",
        p: [
          "Os produtos são kits digitais de documentos: checklists, registros, políticas, avisos e materiais de treinamento. Nada é enviado fisicamente.",
          "Após a confirmação do pagamento, os arquivos e uma nota de licença são enviados para o e-mail que você informou dentro de um dia útil. Se nada chegar, envie-nos um e-mail — falhas de entrega são corrigidas gratuitamente.",
        ],
      },
      {
        h: "3. Pedidos e preços",
        p: [
          "Você faz o pedido por e-mail ou Telegram (nome do produto + seu e-mail) e depois paga por uma das rotas nas páginas de pagamento: rota global — fatura por e-mail (o checkout por cartão via Paddle está sendo conectado), veja /pay/pt/ para a página do Brasil (BRL + Pix via Paddle); RUB via СБП/transferência bancária para a conta do vendedor em /pay/ru/; VND via VietQR BIDV em /pay/vn/.",
          "Os preços são exibidos nas páginas de pagamento e são cotados por produto. O código promocional FIRST10 dá aos dez primeiros compradores 20% de desconto em qualquer kit (anúncio no nosso canal do Telegram).",
        ],
      },
      {
        h: "4. Licença",
        p: [
          "Uma compra = licença para uma empresa (a entidade jurídica do comprador) usar os documentos internamente, incluindo a adaptação aos seus próprios contratos e site.",
          "Revender, publicar ou repassar os kits a terceiros exige a Agency License. Os materiais têm caráter informativo e não constituem consultoria jurídica.",
        ],
      },
      {
        h: "5. Lei aplicável e disputas",
        p: [
          "Para compras faturadas sob a oferta russa, aplica-se o direito russo, e as normas obrigatórias de proteção ao consumidor da jurisdição do comprador aplicam-se na medida em que forem aplicáveis. Para pedidos internacionais, os direitos obrigatórios do consumidor do país do comprador permanecem assegurados. As disposições imperativas da legislação brasileira (incluída a LGPD, quando aplicável) permanecem igualmente inafetadas.",
          "Por favor, envie-nos um e-mail primeiro — questões práticas (entrega, formato do arquivo, produto errado) são resolvidas mais rápido por e-mail do que por reclamações formais.",
        ],
      },
    ],
    note: "English: /legal/terms/ · Русская: /legal/ru/terms/ · Tiếng Việt: /legal/vi/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · Documentos reguladores: estes termos + as páginas de pagamento do regkits.com.",
  },
  privacy: {
    title: "Política de privacidade",
    updated: "Rascunho v1.0 · Dezembro de 2026",
    intro:
      "Esta política explica quais dados pessoais o regkits.com trata e por quê. O site é deliberadamente minimalista: o próprio verificador de conformidade não coleta nada. Peça a um advogado para revisar este modelo antes de confiar nele.",
    sections: [
      {
        h: "1. Controlador de dados",
        p: [
          "Controlador: ИП Копылов Андрей Петрович (empresário individual, Rússia), ИНН 870700356425 — contato hello@regkits.com. Como controlador de dados pessoais de pessoas físicas, o vendedor se sujeita à lei russa de dados pessoais (152-FZ); para visitantes de outros países, as normas locais obrigatórias também se aplicam quando aplicável. As disposições imperativas da legislação brasileira (incluída a LGPD, quando aplicável) permanecem inafetadas.",
        ],
      },
      {
        h: "2. O que coletamos e por quê",
        list: [
          "Endereço de e-mail — somente quando você mesmo o digita: para encomendar um kit, solicitar uma fatura ou optar por receber o e-mail de relatório e calendário. Finalidade: entrega, suporte e, se você optou por participar, envio dos materiais que você pediu.",
          "Correspondência do pedido — seus e-mails com o nome do produto e o comprovante de pagamento (se você anexar um). Finalidade: confirmar o pagamento e entregar os arquivos.",
          "Respostas do verificador — nunca coletadas. O questionário roda inteiramente no seu navegador; os resultados não saem dele, a menos que você mesmo os imprima ou envie por e-mail.",
        ],
        p: [
          "O formulário de e-mail é processado por um serviço de formulários de terceiros (formsubmit.co), que encaminha os envios para a caixa de correio do vendedor. Atualmente, o site não renderiza analytics, cookies nem scripts de rastreamento.",
        ],
      },
      {
        h: "3. Armazenamento e segurança",
        p: [
          "Os e-mails de pedidos ficam na caixa de correio do vendedor apenas pelo tempo necessário para entregar os produtos e atender o suporte; depois, são excluídos mediante solicitação ou após 12 meses de inatividade. Sem bancos de dados, sem exportações para CRM, sem perfis de publicidade.",
          "Você pode pedir a exclusão do seu e-mail da nossa correspondência a qualquer momento: escreva para hello@regkits.com — confirmamos e excluímos.",
        ],
      },
      {
        h: "4. Seus direitos",
        list: [
          "Solicitar uma cópia dos dados pessoais que mantemos sobre você (seus e-mails).",
          "Pedir correção ou exclusão.",
          "Retirar a qualquer momento o consentimento para novos envios.",
          "Para solicitações relacionadas à lei russa, você também pode contatar o Roskomnadzor; detalhes mediante solicitação.",
        ],
        p: [
          "Respondemos a solicitações do titular dos dados em até 10 dias úteis. Nada nesta política limita direitos que a legislação local obrigatória concede a você.",
        ],
      },
      {
        h: "5. Alterações",
        p: [
          "Se o site vier a adicionar analytics ou um serviço de newsletter, esta política será atualizada antes que os scripts entrem em operação, e os dados coletados serão listados aqui de forma explícita.",
        ],
      },
    ],
    note: "English: /legal/privacy/ · Русская: /legal/ru/privacy/ · Tiếng Việt: /legal/vi/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · Contato: hello@regkits.com.",
  },
  refund: {
    title: "Política de reembolso",
    updated: "Rascunho v1.0 · Dezembro de 2026",
    intro:
      "Os produtos RegKit são arquivos digitais entregues por e-mail. Esta página fixa quando o dinheiro é devolvido. A política é uma escolha do vendedor, redigida para permanecer compatível com as regras obrigatórias de venda à distância e de proteção ao consumidor; peça a um advogado para revisá-la antes de confiar nela.",
    sections: [
      {
        h: "1. Prazo para reembolso",
        p: [
          "7 dias a partir da entrega: se você não baixou os arquivos, envie um e-mail para hello@regkits.com e devolvemos o valor integral pelo mesmo meio pelo qual você pagou (СБП / VietQR / fatura bancária / Paddle).",
          "Depois que os arquivos são baixados, a venda é definitiva — o produto digital não pode ser «devolvido» — mas os casos abaixo sempre se aplicam.",
        ],
      },
      {
        h: "2. Casos sempre reembolsados ou corrigidos gratuitamente",
        p: [],
        list: [
          "Os arquivos não chegaram ou chegaram corrompidos — reenviamos dentro de um dia útil ou reembolsamos.",
          "Você comprou o kit errado por engano e não baixou os arquivos — trocamos pelo kit correto ou reembolsamos a diferença.",
          "Pagamento em duplicidade — o valor excedente é reembolsado integralmente.",
        ],
      },
      {
        h: "3. Como solicitar",
        p: [
          "Envie um e-mail para hello@regkits.com com o nome do produto, a data do pagamento e a referência do pagamento (ou uma captura de tela). Respondemos em até 2 dias úteis e, para reembolsos aprovados, devolvemos o dinheiro em até 7 dias úteis pelo mesmo meio de pagamento original.",
          "Pela legislação consumerista obrigatória, você pode ter, além disso, direitos legais de arrependimento ou de garantia; nada nesta política limita esses direitos.",
        ],
      },
      {
        h: "4. Compras com código promocional",
        p: [
          "Os reembolsos de pedidos com FIRST10 são calculados sobre o valor efetivamente pago (o preço com desconto).",
        ],
      },
    ],
    note: "English: /legal/refund/ · Русская: /legal/ru/refund/ · Tiếng Việt: /legal/vi/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · Contato: hello@regkits.com · Telegram @regkits.",
  },
};
