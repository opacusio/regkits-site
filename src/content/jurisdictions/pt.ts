/**
 * PT content for all three jurisdiction detail pages. Facts mirror the source
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "eu-ai-act": {
    data: {
      badge: "Atualizado: dezembro de 2026 · reflete o AI Omnibus (Regulamento 2026/1744)",
      title: "EU AI Act para pequenas equipas de SaaS: o que se aplica e quando",
      subtitle:
        "Um mapa em linguagem simples do EU AI Act (Regulamento (UE) 2024/1689) após o AI Omnibus — os prazos que importam para chatbots, conteúdos gerados por IA e casos de utilização de alto risco, e modelos que permitem implementar tudo numa noite em vez de contratar um escritório de advogados.",
      ogImage: "/og/og-eu.png",
      sections: [
        {
          h2: "Os prazos que importam (2025–2028)",
          bullets: [
            "Desde 02.02.2025 — literacia em IA (art. 4.º) e proibição de práticas proibidas (art. 5.º): pontuação social, reconhecimento de emoções no trabalho e na educação, recolha indiscriminada de imagens faciais e mais.",
            "Desde 02.08.2025 — obrigações para modelos de uso geral (GPAI): documentação técnica, política de direitos de autor, resumos de dados de treino.",
            "Desde 02.08.2026 — transparência do art. 50.º: os chatbots têm de avisar que o utilizador fala com uma IA; os sistemas de reconhecimento de emoções e categorização biométrica têm de notificar as pessoas expostas; os deepfakes têm de ser divulgados.",
            "A partir de 02.12.2026 — a marcação de conteúdos de IA legível por máquina (art. 50.º(2)) aplica-se aos sistemas já no mercado; mais uma nova prática proibida (geração por IA de imagens íntimas sem consentimento e CSAM).",
            "02.12.2027 — aplicam-se as obrigações de alto risco (Anexo III): gestão de riscos, governação de dados, registos, supervisão humana, avaliação da conformidade. Adiado de 02.08.2026 pelo AI Omnibus.",
            "02.08.2028 — IA de alto risco incorporada em produtos regulados (Anexo I).",
          ],
        },
        {
          h2: "O que uma pequena equipa de SaaS tem de fazer já",
          bullets: [
            "Inventarie todas as funcionalidades de IA que lança ou usa e registe o fornecedor de cada modelo.",
            "Peneire cada caso de utilização contra a lista de práticas proibidas do art. 5.º e guarde o registo da revisão.",
            "Se tem um chatbot, adicione o aviso de interação com IA; se publica imagens, áudio ou vídeo gerados por IA, adicione marcação legível por máquina e etiquetas visíveis (art. 50.º).",
            "Faça formação de literacia em IA para o pessoal que opera ou supervisiona IA e guarde os registos de conclusão (art. 4.º).",
            "Se o seu sistema se enquadra no Anexo III (emprego, crédito, educação, serviços essenciais), comece já a análise de lacunas — até 02.12.2027 há menos tempo do que parece.",
          ],
        },
        {
          h2: "Coimas",
          paragraphs: [
            "Até 35 M€ ou 7% do volume de negócios global por práticas proibidas; até 15 M€ ou 3% pela maioria das restantes obrigações. Limites inferiores aplicam-se a PME e pequenos fornecedores — mas uma exposição à escala de 15 M€ é existencial para uma equipa pequena, razão pela qual a disciplina documental importa mais do que a prosa jurídica.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O EU AI Act Kit Core ($149) é um pacote de documentos autosserviço: um pack de divulgação e etiquetagem do art. 50.º (aviso de chatbot pronto a colar, etiquetas de conteúdo de IA), um registo de sistemas de IA, uma checklist de triagem do art. 5.º, formação de literacia em IA com questionário e certificados, e um modelo de pedido de documentação GPAI ao fornecedor. Word/PDF + Excel, 2–4 horas para completar, licença para uma empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "O EU AI Act aplica-se ao meu SaaS se a empresa está fora da UE?",
          a: "Sim. O Regulamento aplica-se aos fornecedores que introduzem sistemas de IA no mercado da UE e aos implantadores cuja produção é usada na UE. Se clientes da UE usam o seu produto, está no âmbito de aplicação independentemente de onde está registado.",
        },
        {
          q: "O aviso do chatbot é mesmo obrigatório desde agosto de 2026?",
          a: "Sim — o art. 50.º(1) aplica-se desde 02.08.2026: os utilizadores têm de ser avisados de que interagem com um sistema de IA, salvo se for óbvio para uma pessoa atenta. O AI Omnibus não adiou esse dever; apenas passou a marcação legível por máquina para sistemas já no mercado a 02.12.2026.",
        },
        {
          q: "O que alterou exatamente o AI Omnibus?",
          a: "Publicado no Jornal Oficial em 24.07.2026 (Regulamento 2026/1744): as obrigações de alto risco (Anexo III) passaram para 02.12.2027 e os sistemas integrados do Anexo I para 02.08.2028; uma nova prática proibida (geradores de NCII/CSAM) aplica-se desde 02.12.2026; a literacia em IA foi suavizada para um dever de apoiar a literacia do pessoal.",
        },
        {
          q: "Preciso já de uma avaliação da conformidade?",
          a: "Apenas se o seu sistema é de alto risco (Anexo III ou Anexo I). A maioria do SaaS — chatbots, geração de conteúdos, recomendações — é de risco limitado e precisa de medidas de transparência, não de avaliação da conformidade. Corra a verificação gratuita para saber a classe do seu caso de utilização.",
        },
        {
          q: "Quais são as sanções?",
          a: "Coimas administrativas até 35 M€ ou 7% do volume de negócios mundial por práticas proibidas, até 15 M€ ou 3% pela maioria das restantes infrações, com limites inferiores para PME e pequenos fornecedores. As autoridades dos Estados-Membros fiscalizam desde 02.08.2026.",
        },
      ],
      cta: {
        title: "Implemente o art. 50.º numa noite",
        text: "Modelos, um gerador de avisos para chatbot e a verificação gratuita — comece pela autoavaliação gratuita e compre o kit quando estiver pronto para preencher os documentos.",
        primaryLabel: "EU AI Act Kit Core — $149",
        primaryHref: "/landing/en/#pricing-en",
        checkerLabel: "Primeiro a verificação gratuita",
        telegramNote: "Acompanhamos diariamente as alterações às leis da IA —",
        telegramLabel: "Resumo no Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("eu-ai-act", "pt"),
        { href: "/tools/chatbot-disclosure", label: "Gerador de aviso para chatbot" },
        { href: "/tools/deadline-calculator", label: "Calculadora de prazos" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. As datas refletem o AI Omnibus (Regulamento (UE) 2026/1744) até dezembro de 2026 — verifique o texto vigente antes de confiar num prazo específico.",
    },
    meta: {
      title: "EU AI Act em português: prazos, obrigações, modelos (2026–2028)",
      description:
        "EU AI Act após o AI Omnibus: o que se aplica a chatbots e conteúdos de IA desde 02.08.2026, prazos de alto risco (02.12.2027 / 02.08.2028), coimas e modelos para implementar o art. 50.º numa noite.",
    },
  },

  "243-fz": {
    data: {
      badge: "Atualizado: dezembro de 2026 · Lei 243-FZ, com a camada 152-FZ",
      title: "Lei federal russa 243-FZ e marcação de conteúdos de IA: o que um site ou SaaS tem de fazer",
      subtitle:
        "Um mapa em linguagem simples das obrigações da Lei Federal russa n.º 243-FZ sobre inteligência artificial e da camada de dados pessoais da 152-FZ — com datas, sem pânico e com modelos prontos que se preenchem numa noite.",
      ogImage: "/og/og-ru.png",
      sections: [
        {
          h2: "Datas-chave",
          bullets: [
            "01.09.2026 — as normas-quadro da 243-FZ estão em vigor: a abordagem aos sistemas de IA, o registo e os requisitos de base.",
            "01.03.2027 — marcação obrigatória de conteúdos gerados por IA (art. 9.º da 243-FZ). Até essa data a marcação é um direito do utilizador; depois, um dever do titular do serviço e do site.",
            "Em vigor já, sem prazo — a camada da 152-FZ: política de tratamento de dados pessoais, formulários de consentimento, notificação à Roskomnadzor para operadores e localização das bases de dados de cidadãos russos.",
            "Os atos regulamentares (modelos de classificação, formulários de notificação) saem por etapas — acompanhe as atualizações para não repetir trabalho.",
          ],
        },
        {
          h2: "O que fazer já",
          bullets: [
            "Monte um registo de sistemas de IA: onde usa IA — própria ou de terceiros, para quê, quem é o fornecedor do modelo.",
            "Prepare a mecânica de marcação antes de 01.03.2027: onde o conteúdo de IA aparece no site e no produto, como é a etiqueta, como é aplicada automaticamente.",
            "Atualize a política de tratamento de dados pessoais e os formulários de consentimento; verifique se a notificação à Roskomnadzor foi entregue.",
            "Se o lançamento é novo, construa a marcação no produto desde o início — refazer depois de 01.03.2027 custa mais.",
          ],
        },
        {
          h2: "Responsabilidade",
          paragraphs: [
            "Violar as regras de marcação de conteúdos de IA e falhas no tratamento de dados pessoais geram responsabilidade administrativa nos termos do Código Russa de Infrações Administrativas (KoAP): coimas, ordens de correção e, para certas infrações da 152-FZ, coimas proporcionais ao volume de negócios. O tipo e o montante exatos dependem da infração; verifique a redação vigente do KoAP antes de decidir.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O kit «243-FZ Start» (9 900 RUB) inclui um registo de sistemas de IA, uma política de uso de IA, uma checklist de marcação e modelos de notificação: Word/PDF + Excel, 2–4 horas para completar. O kit «152-FZ Site» (4 900 RUB) acrescenta uma política de privacidade para o site, formulários de consentimento, a notificação à Roskomnadzor e uma checklist de página. Ambos permitem produzir os documentos por si próprio, seguindo instruções passo a passo — sem os 4.000–20.000 RUB de um advogado.",
          ],
        },
      ],
      faq: [
        {
          q: "Quem é abrangido pela 243-FZ?",
          a: "Todos os que criam ou usam sistemas de IA na Rússia: sites com conteúdos de IA, serviços com chatbots, SaaS com geração de conteúdos. Para as pequenas empresas, a lei fixa requisitos de base sem apertos setoriais.",
        },
        {
          q: "Tenho de marcar conteúdos de IA já?",
          a: "Até 01.03.2027 a marcação é um direito do utilizador, não um dever do titular. Mas construa a mecânica com antecedência: depois de 01.03.2027 a falta de marcação passa a ser infração, e mexer no produto à última da hora custa mais.",
        },
        {
          q: "E a 152-FZ para um site normal?",
          a: "A camada da 152-FZ vigorou há anos: é preciso uma política de tratamento de dados pessoais atualizada, consentimento para a recolha (cookies, formulários, analítica) e notificação à Roskomnadzor para operadores. É o motivo mais comum de queixas contra sites — e o mais barato de corrigir.",
        },
        {
          q: "Que coimas há por falta de marcação?",
          a: "Infrações às regras de IA e de dados pessoais geram coimas administrativas ao abrigo do KoAP russo. Os montantes exatos dependem do tipo de infração e da redação vigente do KoAP — o kit inclui uma tabela de sanções atualizada e o pacote de Monitorização mantém-na ao dia.",
        },
        {
          q: "Preciso de um advogado?",
          a: "Para um site típico ou um SaaS pequeno — não: os kits trazem documentos prontos e instruções. O advogado é preciso para casos não standard: scoring de clientes, dados médicos, algoritmos de RH — aí começa o regime de alto risco.",
        },
      ],
      cta: {
        title: "Deixe a marcação pronta numa noite",
        text: "Primeiro corra a verificação gratuita — verá as suas obrigações por datas. Depois o kit: preencha os modelos seguindo as instruções.",
        primaryLabel: "Kit «243-FZ Start» — 9 900 RUB",
        primaryHref: "/pay/ru/",
        checkerLabel: "Verificação gratuita",
        telegramNote: "Acompanhamos diariamente as alterações às leis da IA —",
        telegramLabel: "Resumo no Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("243-fz", "pt"),
        { href: "/tools/ai-label", label: "Gerador de etiquetas de conteúdo de IA" },
        { href: "/tools/deadline-calculator", label: "Calculadora de prazos" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. Datas e requisitos a dezembro de 2026; verifique as redações vigentes das leis e atos regulamentares antes de decidir.",
    },
    meta: {
      title: "Lei russa 243-FZ: marcação de conteúdos de IA desde 01.03.2027 — o que fazer",
      description:
        "243-FZ sobre IA e a camada 152-FZ: datas-chave (01.09.2026, 01.03.2027), registo de sistemas de IA, marcação de conteúdos de IA, política e consentimentos, notificação à Roskomnadzor. Modelos e checklists no kit «243-FZ Start», 9 900 RUB.",
    },
  },

  "luat-ai-vn": {
    data: {
      badge: "Atualizado: dezembro de 2026 · Lei da IA 134/2025/QH15 + PDPL 91/2025/QH15",
      title: "Lei da IA do Vietname 134/2025 e PDPL 91/2025: checklist para o seu produto",
      subtitle:
        "Um mapa em português das obrigações de IA do Vietname: classificação de risco, transparência de chatbots, etiquetagem de conteúdos de IA, dados pessoais — com prazos concretos e modelos prontos a usar, sem advogado pago à hora.",
      ogImage: "/og/og-vn.png",
      sections: [
        {
          h2: "Os prazos que importam",
          bullets: [
            "01.01.2026 — entra em vigor a PDPL 91/2025/QH15: consentimento como base jurídica principal, avaliações de impacto, 11 direitos do titular dos dados. A Lei da Indústria de Tecnologias Digitais 71/2025/QH15 começa a aplicar as suas disposições de IA.",
            "01.03.2026 — entra em vigor a Lei da IA 134/2025/QH15: classificar os sistemas por risco antes do lançamento, transparência de chatbots, etiquetagem de conteúdos de IA e deepfakes.",
            "01.05.2026 — entra em vigor o Decreto 142/2026/NĐ-CP (orientações de implementação detalhadas).",
            "01.03.2027 — prazo de transição: sistemas já operacionais antes de 01.03.2026 têm de concluir a classificação de risco e notificar o regulador.",
          ],
        },
        {
          h2: "O que fazer já",
          bullets: [
            "Classifique todos os sistemas de IA por nível de risco (alto/médio/baixo) e guarde o registo da classificação.",
            "Revele os chatbots: o utilizador tem de saber que fala com uma IA; etiquete os conteúdos gerados por IA e os deepfakes.",
            "Reveja os fluxos de consentimento à luz da PDPL: a base ampla de \"interesse legítimo\" desapareceu — é preciso consentimento explícito para cada finalidade.",
            "Dados sensíveis (saúde, biometria, localização, finanças, comportamento online, imagens de documentos de identidade): consentimento explícito obrigatório pelo Decreto 356/2025/NĐ-CP.",
            "Prepare o processo de direitos do titular dos dados: confirmação em 2 dias úteis, resposta em 7–10 dias úteis.",
            "Organizações estrangeiras que tratem grandes volumes de dados de pessoas no Vietname: designem um ponto de contacto no Vietname.",
          ],
        },
        {
          h2: "Fiscalização",
          paragraphs: [
            "A principal autoridade de fiscalização é o Ministério da Segurança Pública (unidade A05) com os reguladores setoriais. Violar a Lei da IA e a PDPL pode levar a coimas administrativas, suspensão do sistema ou serviço e outras sanções. Para uma equipa pequena, o maior risco é uma queixa de utilizador sobre dados pessoais — construa cedo os registos de consentimento e o processo de direitos.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O kit em vietnamita para a Lei da IA 134/2025 + PDPL está a ser finalizado (revisto por advogado vietnamita) — deixe o e-mail para receber o aviso de lançamento e o preço de lançamento. Entretanto: corra a verificação gratuita para ver as suas obrigações por prazo e use o EU AI Act Kit Core ($149) se serve clientes da UE.",
          ],
        },
      ],
      faq: [
        {
          q: "A Lei da IA 134/2025 aplica-se a produtos pequenos?",
          a: "Sim. A lei aplica-se a fornecedores e implantadores de sistemas de IA no Vietname, incluindo equipas pequenas. A maioria das obrigações atuais é de transparência (chatbots, conteúdos de IA) e classificação de risco — não a dispendiosa avaliação da conformidade dos sistemas de alto risco.",
        },
        {
          q: "O meu chatbot tem de avisar que é uma IA?",
          a: "Sim. Desde 01.03.2026, os chatbots têm de informar o utilizador de que conversa com um sistema de IA, e os conteúdos gerados por IA e os deepfakes têm de ser etiquetados. É o dever mais direto e simples — faça-o já.",
        },
        {
          q: "O que muda com a PDPL em relação a antes?",
          a: "A PDPL 91/2025 (em vigor desde 01.01.2026) faz do consentimento a base jurídica principal — a base ampla de \"interesse legítimo\" desapareceu; exige avaliações de impacto do tratamento; estabelece 11 direitos do titular com prazos de resposta concretos; dados sensíveis exigem consentimento explícito.",
        },
        {
          q: "O nosso sistema funcionava antes de 01.03.2026 — e agora?",
          a: "Há um período de transição até 01.03.2027: concluam a classificação de risco e notifiquem o regulador. Sistemas lançados depois de 01.03.2026 têm de ser classificados antes do lançamento.",
        },
        {
          q: "O que conta como dados sensíveis?",
          a: "Saúde, biometria, localização, finanças, dados de comportamento online, imagens de documentos de identidade e credenciais de acesso — pelo Decreto 356/2025/NĐ-CP. O tratamento destes dados exige consentimento explícito; não pode ficar escondido nas condições gerais.",
        },
      ],
      cta: {
        title: "Verificação gratuita de 5 minutos",
        text: "Corra a verificação para ver as suas obrigações por prazo. O kit em vietnamita chega em breve — deixe o e-mail para receber o aviso.",
        primaryLabel: "Correr a verificação gratuita",
        primaryHref: "/pt",
        checkerLabel: "Ver o kit da UE (EN)",
        telegramNote: "Acompanhamos diariamente as alterações às leis da IA —",
        telegramLabel: "Resumo no Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("luat-ai-vn", "pt"),
        { href: "/tools/deadline-calculator", label: "Calculadora de prazos" },
        { href: "/tools/chatbot-disclosure", label: "Gerador de aviso para chatbot" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. Os prazos e requisitos refletem a situação de dezembro de 2026 — verifique o texto vigente antes de decidir.",
    },
    meta: {
      title: "Lei da IA do Vietname 134/2025 e PDPL 91/2025: prazos e checklist",
      description:
        "Vietname: Lei da IA 134/2025/QH15 (em vigor 01.03.2026), PDPL 91/2025/QH15 (01.01.2026), Decreto 142/2026/NĐ-CP (01.05.2026). Classificação de risco, transparência de chatbots, etiquetagem de conteúdos de IA, consentimento PDPL — checklist em português.",
    },
  },
};

export default pages;
