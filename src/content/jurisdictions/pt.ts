/**
 * PT content for the eight jurisdiction detail pages. Facts mirror the source
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "us-ai-laws": {
    data: {
      badge:
        "Atualizado: dezembro de 2026 · Colorado SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA/AIVIA · NYC LL 144 · UT SB 149",
      title:
        "Leis estaduais de IA dos EUA para equipas pequenas: Colorado, Califórnia, Texas, Illinois, NYC — o que se aplica, e quando",
      subtitle:
        "Ainda não há lei federal de IA nos EUA, mas os estados não esperam: deveres sobre decisões consequentes no Colorado a partir de 01.01.2027, regras de proveniência na Califórnia, proibições no Texas desde 01.01.2026, ações coletivas por biometria em Illinois e auditorias de viés em NYC. Um único mapa dos deveres que tocam um SaaS ou negócio online pequeno — com modelos prontos a usar.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Os prazos que importam",
          bullets: [
            "Desde 01.01.2026 vigora o Texas TRAIGA (HB 149): proibições baseadas na intenção (incitação à automutilação ou violência, discriminação, deepfakes/CSAM de menores, violação de direitos constitucionais), deveres de IA do governo; execução exclusiva pelo procurador-geral, prazo de correção de 60 dias, sanções de $10.000–12.000 (corrigíveis) / $80.000–200.000 (não corrigíveis) / $2.000–40.000 por dia para violações continuadas.",
            "Desde 01.01.2026 — California AB 2013: documentação pública dos dados de treino para modelos generativos lançados a 01.01.2022 ou depois; o dever de avaliação de riscos da CPPA também se aplica; a California SB 53 acrescenta um enquadramento para modelos de fronteira (≥ 10^26 FLOP).",
            "Desde 02.08.2026 — California AI Transparency Act (SB 942, movida pela AB 853): dados de proveniência, marcas latentes/visíveis e deveres de deteção para fornecedores abrangidos — ampliada pela SB 1000 (assinada a 30.09.2026): o limiar de 1 milhão de utilizadores foi removido e acrescentados deveres de licenciatários/plataformas para 2027–2028. $5.000 por violação.",
            "Desde 2024–2025 — Utah SB 149: divulgação de IA a pedido em transações de consumo, divulgação proativa para profissões reguladas, sanções até $2.500; a Utah HB 452 acrescenta deveres para chatbots de saúde mental; a Illinois HB 3773 (desde 01.01.2026) proíbe IA discriminatória no emprego e exige avisos.",
            "Em vigor desde 05.07.2023 — NYC Local Law 144: auditoria de viés independente anual para ferramentas automatizadas de decisão de emprego, publicação do resumo de resultados e aviso ao candidato pelo menos 10 dias úteis antes do uso; sanções DCWP de $500 na primeira / $500–1.500 nas seguintes, cada dia uma violação separada. A Illinois BIPA (ações coletivas privadas, $1.000–$5.000 por violação) aplica-se desde 2008.",
            "A partir de 01.01.2027 — Colorado SB 26-189 (ADMT Act, assinada a 14.05.2026, substitui a SB 24-205): documentação do developer, aviso no ponto de interação, explicação em linguagem simples no prazo de 30 dias após um resultado adverso, direitos do consumidor a corrigir dados e obter revisão humana, retenção de registos 3 anos; regras do AG até 01.01.2027. No mesmo dia: Colorado HB 26-1263 (Lei de Segurança de Chatbots) e deveres de chatbots da California SB 243; os deveres de aviso/opt-out ADMT da CPPA também começam a 01.01.2027.",
          ],
        },
        {
          h2: "O que fazer agora",
          bullets: [
            "Mapeie a sua presença nos EUA: onde estão os seus utilizadores, candidatos e funcionários e que domínios regulados toca — emprego, habitação, crédito, seguros, educação, saúde, serviços públicos essenciais.",
            "Revise primeiro os fluxos biométricos: consentimento escrito (Illinois BIPA), calendário de retenção e eliminação, proibição de vender biometria — é a maior exposição a ações coletivas do país.",
            "Se recruta com IA: agende a auditoria de viés da NYC LL 144, acrescente o aviso ao candidato de 10 dias úteis e um processo alternativo, verifique os fluxos de consentimento da Illinois AIVIA (e a eliminação em 30 dias) e os avisos da HB 3773.",
            "Prepare o pacote ADMT do Colorado antes de 01.01.2027: aviso no ponto de interação, modelo de explicação de resultados adversos, pedidos de documentação ao developer, retenção de registos 3 anos. O mesmo pacote cobre os deveres da CPPA que começam no mesmo dia.",
            "Se opera chatbots — divulgue a IA (Utah — a pedido, já em vigor; proteção de adolescentes no Colorado — a partir de 01.01.2027). Se lança IA generativa — publique a documentação dos dados de treino (AB 2013) e verifique os deveres de proveniência (SB 942/SB 1000).",
          ],
        },
        {
          h2: "Responsabilidade",
          paragraphs: [
            "A execução nos EUA é mista por desenho. A Illinois BIPA é executada através de ações coletivas privadas ($1.000 por negligência / $5.000 por dolo por violação, uma indemnização por método de recolha após a emenda de 2024). O Texas e o Colorado são executados apenas pelo procurador-geral — com um prazo de correção de 60 dias (o do Colorado vence a 01.01.2030) — e a DCWP de Nova Iorque conta cada dia de incumprimento como uma violação separada.",
            "Dois eventos de nível federal merecem acompanhamento mas não suspendem os deveres: a Ordem Executiva 14365 (assinada a 11.12.2025) pressiona a regulamentação estadual via financiamento, e o litígio xAI v. Weiser (D. Colo.) suspendeu a execução da antiga SB 24-205 — que de qualquer forma é substituída pela ADMT Act a partir de 01.01.2027.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O US State AI Kit ($79) transforma este mapa em documentos: uma matriz de leis estaduais com o estado de dezembro de 2026 de cada dever, um modelo de avaliação de impacto ADMT, um pacote de avisos e divulgações (aviso ao candidato de NYC, consentimento da Illinois AIVIA, divulgação de chatbot de Utah, aviso no ponto de interação do Colorado), um registo de inventário de IA, um questionário de diligência devida de fornecedores e um guia de auditoria de NYC. Word/PDF + Excel, 2–4 horas para completar — cada facto é verificado contra as fontes primárias listadas no ficheiro SOURCES do kit.",
          ],
        },
      ],
      faq: [
        {
          q: "Não há lei federal de IA — as leis estaduais aplicam-se mesmo à minha empresa?",
          a: "Sim, e não esperam por Washington. Em 2025 foram apresentados 1.208 projetos de lei sobre IA nos estados (145 aprovados) e mais 1.561 até março de 2026. As leis estaduais alcançam empresas fora dos EUA sempre que os seus sistemas afetam utilizadores aí. A EO 14365 pressiona via financiamento, mas o único realmente suspenso é a Colorado SB 24-205 litigada — e é substituída pela SB 26-189.",
        },
        {
          q: "Que lei única é a mais perigosa para uma equipa pequena?",
          a: "Illinois BIPA — ações coletivas privadas de $1.000–$5.000 por pessoa e por violação, e as funções biométricas (login facial, verificação de identidade) acrescentam-se facilmente sem perceber o dever. A segunda é a NYC LL 144: $500–$1.500 por violação contando cada dia, mais a papelada de avisos. A partir de 01.01.2027 junta-se o Colorado.",
        },
        {
          q: "O que exige exatamente a Colorado SB 26-189?",
          a: "Substitui a SB 24-205 por um enquadramento de «avisos e divulgações» para ADMT que influencia materialmente decisões consequentes: documentação do developer (usos previstos, categorias de dados de treino, limitações, instruções de revisão humana), aviso no ponto de interação, explicação em linguagem simples no prazo de 30 dias após um resultado adverso, direitos de corrigir dados e obter revisão humana, e retenção de registos 3 anos. Já não há mandato anual de avaliação de impacto — mas as regras finais do AG são esperadas até 01.01.2027.",
        },
        {
          q: "As regras de transparência da Califórnia aplicam-se se a minha empresa não está na Califórnia?",
          a: "Se o seu serviço generativo chega a utilizadores da Califórnia, sim: os deveres da SB 942/SB 1000 (dados de proveniência, divulgações, interface de deteção) aplicam-se a fornecedores abrangidos que servem californianos, e a SB 1000 removeu o limiar anterior de 1 milhão de utilizadores mensais. Os deveres de documentação da AB 2013 aplicam-se a modelos lançados a 01.01.2022 ou depois.",
        },
        {
          q: "A SB 24-205 do Colorado está morta?",
          a: "Na prática, sim: a execução foi suspensa pelo tribunal em xAI v. Weiser (abril de 2026) e em maio de 2026 o legislativo revogou-a e voltou a promulgá-la como SB 26-189, vigente a partir de 01.01.2027. Prepare-se para o enquadramento ADMT — avisos, divulgações, registos — e não para o antigo regime de gestão de riscos e avaliações anuais.",
        },
      ],
      cta: {
        title: "Prepare a onda de 01.01.2027 numa noite",
        text: "Corra primeiro a verificação gratuita — verá que leis estaduais o seu produto aciona. Depois pegue no kit e preencha os modelos: avisos, consentimentos, o guia de auditoria e o registo.",
        primaryLabel: "US State AI Kit — $79",
        primaryHref: "/pay/en/",
        checkerLabel: "Verificação gratuita primeiro",
        telegramNote: "Acompanhamos as mudanças nas leis de IA diariamente —",
        telegramLabel: "Digest de Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("us-ai-laws", "pt"),
        { href: "/tools/chatbot-disclosure", label: "Grátis: gerador de divulgação para chatbots" },
        { href: "/tools/deadline-calculator", label: "Grátis: calculadora de prazos" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. Os factos estão verificados contra fontes primárias (leg.colorado.gov, leginfo.ca.gov, capitol.texas.gov, le.utah.gov, ilga.gov, nyc.gov) a 13 de dezembro de 2026; o normativo continua em elaboração — verifique antes de decidir.",
    },
    meta: {
      title: "Leis estaduais de IA dos EUA 2026–2027: Colorado ADMT, transparência da Califórnia, Texas TRAIGA — o que fazer",
      description:
        "Mapa de leis estaduais de IA para equipas pequenas: deveres do Colorado SB 26-189 a partir de 01.01.2027, regras de proveniência da California SB 942/SB 1000, proibições do Texas TRAIGA desde 01.01.2026, Illinois BIPA/AIVIA, auditorias NYC LL 144, Utah SB 149. Avisos, modelos de consentimento e o kit de $79.",
    },
  },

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
            "01.03.2027 — entram em vigor as regras de marcação do art. 9.º da 243-FZ: as plataformas com mais de 500 mil utilizadores diários da Rússia deverão proporcionar a possibilidade de marcar conteúdos de IA, mantendo-se a marcação como um direito do utilizador. A marcação obrigatória para desenvolvedores de grandes modelos fundacionais só se aplica se for aprovado o projeto de lei n.º 131978-8.",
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
          a: "A marcação é um direito do utilizador, não um dever do titular, e continua a sê-lo depois de 01.03.2027. A partir dessa data a única obrigação nova recai sobre as plataformas com mais de 500 mil utilizadores diários da Rússia: proporcionar a possibilidade de marcação; a marcação obrigatória para desenvolvedores de modelos fundacionais só se aplica se for aprovado o projeto de lei n.º 131978-8. Mesmo assim, construa a mecânica com antecedência: mexer no produto à última da hora custa mais.",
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
  "korea-ai-act": {
    data: {
      badge: "Atualizado: dezembro de 2026 · AI Basic Act (Law No. 20676) + PIPA",
      title: "AI Basic Act da Coreia: o que fornecedores e usuários devem fazer desde 22.01.2026",
      subtitle:
        "Um mapa em português da Framework Act on the Development of AI and Establishment of a Trust Base da Coreia — transparência para IA generativa, deveres de alto impacto, a regra do agente doméstico e multas de até 30 milhões de wones — com modelos prontos para preencher em uma noite.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Datas-chave",
          bullets: [
            "21.01.2025 — a AI Basic Act (Law No. 20676) foi promulgada.",
            "22.01.2026 — a lei entra em vigor, junto com o seu Enforcement Decree (decreto de execução): deveres de transparência para IA generativa e de alto impacto, autoavaliação de alto impacto e limiares do agente doméstico.",
            "31.12.2025 — o Enforcement Decree foi adotado, detalhando a lista de alto impacto e os limiares.",
            "Janeiro de 2027 — termina o período de carência de um ano: as multas administrativas (de até 30 milhões de wones) começam a ser aplicadas.",
          ],
        },
        {
          h2: "O que fazer já",
          bullets: [
            "Liste os sistemas e serviços de IA que você fornece à Coreia ou que afetam usuários na Coreia — a lei se aplica extraterritorialmente à IA usada de fora da Coreia.",
            "Verifique cada caso de uso contra as áreas de alto impacto (saúde, energia, transporte, contratação, análise biométrica e outras nomeadas no decreto) e guarde o registro da autoavaliação.",
            "Adicione avisos prévios de uso de IA e rótulos de conteúdo gerado por IA às suas funcionalidades generativas (art. 31).",
            "Se você não tem escritório na Coreia, verifique os limiares do agente doméstico: receita acima de 1 trilhão de wones, receita de serviços de IA acima de 10 bilhões de wones ou mais de 1 milhão de usuários diários médios na Coreia.",
            "Se você treina modelos com 10^26 FLOPs ou mais, prepare o plano de gestão de riscos que o MSIT pode exigir.",
          ],
        },
        {
          h2: "Responsabilidade",
          paragraphs: [
            "As multas administrativas chegam a 30 milhões de wones por não informar os usuários sobre o uso de IA, não nomear um agente doméstico, ignorar ordens de correção ou recusar inspeções. As multas são aplicadas após um período de carência de um ano — a partir de janeiro de 2027. Não há multas proporcionais ao faturamento na escala da UE, mas uma fiscalização pública contra um serviço estrangeiro é exatamente o cenário reputacional a evitar.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O Korea AI Kit Core (₩199,000) é um pacote de documentos autosserviço: planilha de autoavaliação de alto impacto, pack de aviso prévio de uso de IA, guia de rotulagem de conteúdo de IA, checklist e registro do agente doméstico, além de mapeamento da PIPA para funcionalidades de IA. Word/PDF + Excel, 2–4 horas para completar, licença para uma empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "A AI Basic Act se aplica a empresas fora da Coreia?",
          a: "Sim. Ela abrange operadores de negócios de IA cujos sistemas afetam usuários ou mercados na Coreia, mesmo quando operados do exterior. Empresas estrangeiras acima dos limiares de receita/usuários devem nomear um agente doméstico coreano.",
        },
        {
          q: "O que conta como IA de alto impacto?",
          a: "IA que afeta significativamente a vida, a segurança ou os direitos fundamentais das pessoas — o decreto de execução cita áreas como saúde, energia, transporte, contratação e análise biométrica. Você faz a autoavaliação antes da implantação e pode pedir ao MSIT que avalie.",
        },
        {
          q: "Preciso rotular conteúdos gerados por IA?",
          a: "Operadores de IA generativa devem identificar os conteúdos gerados por IA, e um aviso claro é exigido quando som, imagem ou vídeo gerado por IA é difícil de distinguir de criação humana. Isso espelha os deveres de transparência do art. 50 do EU AI Act.",
        },
        {
          q: "Quais são as multas?",
          a: "Até 30 milhões de wones por violação por falta de avisos aos usuários, falta de agente doméstico, ordens de correção ignoradas ou inspeções recusadas — aplicadas após o período de carência de um ano (a partir de janeiro de 2027).",
        },
        {
          q: "Preciso de um advogado?",
          a: "Para funcionalidades generativas típicas — não: os deveres são aviso, rotulagem e autoavaliação, todos possíveis com modelos. Um advogado faz sentido para implantações de alto impacto (contratação, saúde, finanças) e para revisar a nomeação do agente doméstico.",
        },
      ],
      cta: {
        title: "Fique pronto para a Coreia em uma noite",
        text: "Primeiro rode a verificação gratuita — veja suas obrigações sob a AI Basic Act mapeadas por datas. Depois pegue o kit: preencha os modelos seguindo as instruções.",
        primaryLabel: "Korea AI Kit Core — ₩199,000",
        primaryHref: "/pay/ko/",
        checkerLabel: "Verificação gratuita",
        telegramNote: "Acompanhamos diariamente as alterações às leis da IA —",
        telegramLabel: "Resumo no Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("korea-ai-act", "pt"),
        { href: "/tools/ai-label", label: "Gerador de etiquetas de conteúdo de IA" },
        { href: "/tools/chatbot-disclosure", label: "Gerador de aviso para chatbot" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. Datas e requisitos atuais até dezembro de 2026; verifique a redação vigente da lei, do Enforcement Decree e das diretrizes do MSIT antes de decidir.",
    },
    meta: {
      title: "AI Basic Act da Coreia: deveres desde 22.01.2026 — checklist para fornecedores",
      description:
        "AI Basic Act da Coreia (Law No. 20676) em vigor desde 22.01.2026: transparência para IA generativa, autoavaliação de alto impacto, limiares do agente doméstico, multas de até 30 milhões de wones. Modelos e checklist em português.",
    },
  },

  "japan-ai-act": {
    data: {
      badge: "Atualizado: dezembro de 2026 · AI Promotion Act (Act No. 74 of 2025) + APPI",
      title: "AI Promotion Act e APPI do Japão: um mapa leve para o seu produto",
      subtitle:
        "O Japão regula a IA com leveza: a AI Promotion Act (Act No. 74 of 2025, em vigor desde 04.06.2025) não tem multas e pede que as empresas cooperem com as medidas do governo — enquanto a APPI governa os dados pessoais em IA. Eis o que documentar e o que acompanhar.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Datas-chave",
          bullets: [
            "28.05.2025 — a AI Promotion Act (Act No. 74 of 2025) foi aprovada pela Dieta.",
            "04.06.2025 — a maioria das disposições entrou em vigor: o AI Strategy Headquarters no Gabinete e o dever das empresas de cooperar com as medidas do governo.",
            "2025–2026 — as AI Guidelines for Business são a referência intersetorial de governança do governo; o Plano Básico de IA está sendo finalizado.",
            "Sempre — a APPI se aplica integralmente ao tratamento de dados pessoais por IA: limites de finalidade, comunicação de incidentes à PPC, direitos de divulgação.",
          ],
        },
        {
          h2: "O que fazer já",
          bullets: [
            "Mantenha um inventário de IA com responsáveis — a camada de base de todo marco japonês.",
            "Atualize sua política de privacidade e avisos para cobrir o tratamento de dados pessoais por IA (APPI): finalidade, transferências a terceiros, direitos de divulgação/correção.",
            "Adote a autoavaliação das AI Guidelines for Business e guarde o registro — é a referência que reguladores e tribunais consultam.",
            "Adicione divulgações flexíveis de IA e rótulos de conteúdo para as funcionalidades generativas.",
            "Acompanhe o Plano Básico de IA e as orientações da PPC; atualize sua política quando mudarem.",
          ],
        },
        {
          h2: "Responsabilidade",
          paragraphs: [
            "A AI Promotion Act não impõe sanções; a fiscalização é cooperativa — mas a divulgação pública é possível em violações significativas de direitos, e no Japão a publicidade é, em si, um risco de negócio. A APPI tem dentes reais: ordens da PPC, sanções publicadas e responsabilidade criminal por roubo ou uso indevido de bancos de dados. A camada prática de conformidade para IA no Japão é a proteção de dados mais a governança documentada de soft law.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O Japan AI Kit Core (¥23,000) é um pacote de documentos autosserviço: política de uso de IA alinhada às AI Guidelines for Business, modelos de aviso e divulgação da APPI para funcionalidades de IA, uma checklist de decisões automatizadas e um quadro de acompanhamento do Plano Básico de IA. Word/PDF + Excel, 2–4 horas para completar, licença para uma empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "A AI Promotion Act impõe obrigações à minha empresa?",
          a: "Sem obrigações rigorosas: pede-se que as empresas façam esforços razoáveis para cooperar com as medidas do governo. Não há sanções — mas o governo pode investigar violações significativas de direitos e responder, inclusive publicando casos.",
        },
        {
          q: "Então o Japão é seguro para produtos de IA?",
          a: "O Japão prioriza a inovação, mas a APPI se aplica integralmente à IA: finalidades lícitas, avisos, comunicação de incidentes à PPC, direitos de divulgação e correção e tratamento cuidadoso das decisões automatizadas. A maior parte do risco de fiscalização no Japão é risco de proteção de dados.",
        },
        {
          q: "O que são as AI Guidelines for Business?",
          a: "As orientações intersetoriais de soft law do governo para desenvolver e usar IA: práticas de governança, avaliação de riscos e transparência. Voluntárias — mas são a referência que todos no Japão consultam, e adotá-las é documentação de baixo custo.",
        },
        {
          q: "Preciso rotular conteúdos gerados por IA no Japão?",
          a: "Não por lei, hoje. As AI Guidelines for Business recomendam transparência sobre o uso de IA e rotulagem quando viável — recomendamos segui-las para usuários no Japão; elas são a base da futura fiscalização informal.",
        },
        {
          q: "O que devo acompanhar?",
          a: "O Plano Básico de IA, as atualizações das AI Guidelines for Business e as orientações da PPC sobre LLMs e serviços de IA. O RegKit Monitor acompanha os três para você.",
        },
      ],
      cta: {
        title: "Monte sua camada de governança para o Japão hoje à noite",
        text: "Primeiro rode a verificação gratuita — veja onde a APPI e o marco informal tocam o seu produto. Depois pegue o kit: preencha os modelos seguindo as instruções.",
        primaryLabel: "Japan AI Kit Core — ¥23,000",
        primaryHref: "/pay/ja/",
        checkerLabel: "Verificação gratuita",
        telegramNote: "Acompanhamos diariamente as alterações às leis da IA —",
        telegramLabel: "Resumo no Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("japan-ai-act", "pt"),
        { href: "/tools/chatbot-disclosure", label: "Gerador de aviso para chatbot" },
        { href: "/tools/deadline-calculator", label: "Calculadora de prazos" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. Datas e requisitos atuais até dezembro de 2026; verifique o texto vigente do Act No. 74 of 2025, da APPI e das diretrizes antes de decidir.",
    },
    meta: {
      title: "AI Promotion Act (Act No. 74 of 2025) e APPI do Japão: o que documentar",
      description:
        "A AI Promotion Act do Japão (em vigor desde 04.06.2025) não tem sanções — cooperação em primeiro lugar. A APPI se aplica aos dados pessoais em IA. AI Guidelines for Business, Plano Básico de IA, orientações da PPC: checklist e modelos em português.",
    },
  },

  "uu-pdp": {
    data: {
      badge: "Atualizado: dezembro de 2026 · PDP Law 27/2022 + GR 33/2026",
      title: "Lei PDP da Indonésia e GR 33/2026: o que os provedores devem fazer agora",
      subtitle:
        "Um mapa em português dos deveres de proteção de dados pessoais da Indonésia — em vigor desde 17.10.2024, detalhados pelo Government Regulation 33/2026 a partir de 16.01.2027 — mais o registro como PSE e as regras voluntárias de ética de IA. Datas, multas e modelos prontos.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Datas-chave",
          bullets: [
            "17.10.2024 — a Lei PDP (Law 27/2022) está integralmente em vigor após a transição de dois anos: bases legais, avisos, direitos, segurança, notificação de incidentes.",
            "16.07.2026 — o Government Regulation No. 33 of 2026 (o regulamento de implementação) foi promulgado.",
            "16.01.2027 — o GR 33/2026 entra em vigor: regras detalhadas sobre bases legais, DPIAs, DPOs, transferências e sanções (multas de até 2% da receita anual, calculada sobre a receita bruta).",
            "Sempre — o dever de notificação de incidentes em 72 horas corre a partir do momento em que a violação é constatada com certeza, mesmo para uma única pessoa afetada.",
          ],
        },
        {
          h2: "O que fazer já",
          bullets: [
            "Mapeie os dados pessoais que você trata sobre pessoas na Indonésia e suas bases legais — a Lei PDP se aplica extraterritorialmente a tratamentos com efeitos jurídicos na Indonésia.",
            "Verifique o registro como PSE de cada sistema eletrônico que atende à Indonésia (site, aplicativo, API) — a falta de registro é punida com bloqueio.",
            "Acrescente o caminho de oposição a decisões automatizadas: os titulares podem rejeitar decisões tomadas exclusivamente por meios automatizados, incluindo perfilamento (art. 10).",
            "Prepare o modelo de notificação de incidentes em 72 horas e a lista de contatos antes de precisar deles.",
            "Elabore uma DPIA e nomeie ou revise o DPO — o GR 33/2026 cita explicitamente IA e aprendizado de máquina como \"novas tecnologias\" para avaliações de impacto.",
          ],
        },
        {
          h2: "Responsabilidade",
          paragraphs: [
            "As multas administrativas chegam a 2% da receita anual, com advertências, suspensão e ordens de exclusão; há responsabilidade criminal por divulgação ilícita e roubo de dados. A Indonésia ainda não tem lei vinculante de IA — a Circular SE 9/2023 do Komdigi estabelece princípios voluntários de ética de IA. Mas a fiscalização da PDP está migrando para a nova autoridade supervisora, e o maior risco para um produto pequeno é um pedido de direitos mal tratado ou uma notificação de incidente atrasada.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O Indonesia PDP Kit ($99) é um pacote de documentos autosserviço: registro de conformidade PDP, modelos de aviso de privacidade e de base legal, processo de oposição a decisões automatizadas do art. 10, pack de notificação de incidentes em 72 horas, planilhas de DPIA e de DPO e uma checklist de registro como PSE. Word/PDF + Excel, 2–4 horas para completar, licença para uma empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "A Lei PDP se aplica a empresas fora da Indonésia?",
          a: "Sim — ela tem efeito extraterritorial: cobre tratamentos fora da Indonésia que tenham consequências jurídicas na Indonésia. O GR 33/2026 confirma o mesmo escopo.",
        },
        {
          q: "O que é o registro como PSE e por que importa?",
          a: "Provedores de sistemas eletrônicos que atendem à Indonésia devem se registrar como PSE sob o marco do GR 71/2019. A Indonésia fiscaliza bloqueando serviços não registrados — verifique seu status antes de qualquer outra coisa.",
        },
        {
          q: "O que muda com o GR 33/2026?",
          a: "O regulamento de implementação (promulgado em 16.07.2026, em vigor em 16.01.2027) detalha bases legais, deveres de DPIA e DPO, mecanismos de transferência, a regra dos 72 horas e o cálculo das multas — receita significa receita bruta, e o teto segue em 2% ao ano.",
        },
        {
          q: "Posso usar IA com dados pessoais na Indonésia?",
          a: "Sim, sob as regras da Lei PDP: uma base legal, transparência e o direito do titular de se opor a decisões exclusivamente automatizadas com efeitos significativos (art. 10). O GR 33/2026 trata a IA como uma \"nova tecnologia\" relevante para avaliações de impacto. A circular de ética SE 9/2023 é voluntária.",
        },
        {
          q: "Quais são as multas?",
          a: "Multas administrativas de até 2% da receita anual, além de advertências, suspensão e ordens de exclusão; responsabilidade criminal por divulgação ilícita e roubo de dados. A fiscalização está migrando para a nova autoridade supervisora.",
        },
      ],
      cta: {
        title: "Fique pronto para a PDP antes do GR 33/2026",
        text: "Primeiro rode a verificação gratuita — veja suas obrigações da PDP mapeadas por datas. Depois pegue o kit: preencha os modelos seguindo as instruções.",
        primaryLabel: "Indonesia PDP Kit — $99",
        primaryHref: "/pay/id/",
        checkerLabel: "Verificação gratuita",
        telegramNote: "Acompanhamos diariamente as alterações às leis da IA —",
        telegramLabel: "Resumo no Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("uu-pdp", "pt"),
        { href: "/tools/ai-label", label: "Gerador de etiquetas de conteúdo de IA" },
        { href: "/tools/deadline-calculator", label: "Calculadora de prazos" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. Datas e requisitos atuais até dezembro de 2026; verifique a redação vigente da Law 27/2022 e do GR 33/2026 antes de decidir.",
    },
    meta: {
      title: "Lei PDP da Indonésia (Law 27/2022) e GR 33/2026: deveres, registro PSE, multas",
      description:
        "Lei PDP da Indonésia em vigor desde 17.10.2024; GR 33/2026 em vigor em 16.01.2027 (DPIA, DPO, transferências, multas de 2%); registro como PSE; oposição a decisões automatizadas do art. 10; notificação de incidentes em 72 horas. Checklist em português.",
    },
  },

  "lgpd-brasil": {
    data: {
      badge: "Atualizado: dezembro de 2026 · LGPD (Lei 13.709/2018) + PL 2338/2023",
      title: "Brasil para produtos de IA: deveres da LGPD hoje, PL 2338/2023 amanhã",
      subtitle:
        "Um mapa em português do Brasil: a LGPD é fiscalizada pela ANPD com multas de até 2% da receita (teto de R$ 50 milhões) — incluindo treinamento de IA com dados pessoais — e o projeto de lei de IA PL 2338/2023 acrescenta uma camada baseada em risco. Construa uma vez, cubra os dois.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Datas-chave",
          bullets: [
            "01.08.2021 — as sanções da ANPD sob a LGPD estão em vigor: multas de até 2% da receita, com teto de R$ 50 milhões por infração.",
            "10.12.2024 — o Senado aprovou o projeto de lei de IA PL 2338/2023 (baseado em risco, com o SIA coordenado pela ANPD).",
            "2026 — o PL 2338/2023 está na Câmara dos Deputados: em novembro de 2026 aguarda o relatório do relator em uma comissão especial. Ainda não é lei.",
            "2024 — a ANPD já restringiu o treinamento de IA da Meta com dados pessoais de brasileiros: as regras de dados se aplicam à IA hoje.",
          ],
        },
        {
          h2: "O que fazer já",
          bullets: [
            "Mapeie as bases legais da LGPD para cada uso de IA, incluindo dados de treinamento — documentação é sua principal defesa.",
            "Implemente o caminho do art. 20: as pessoas podem pedir revisão de decisões tomadas exclusivamente com base em tratamento automatizado (crédito, pontuação, acesso). Ofereça critérios e um revisor humano.",
            "Atualize os avisos de privacidade para cobrir funcionalidades de IA e perfilamento.",
            "Registre ou confirme o encarregado (DPO) e os canais de contato com a ANPD.",
            "Faça a classificação de risco dos seus usos de IA conforme o texto do Senado para se antecipar ao PL 2338/2023 — sua lógica espelha o EU AI Act, então um só programa pode cobrir os dois.",
          ],
        },
        {
          h2: "Responsabilidade",
          paragraphs: [
            "As sanções da LGPD estão em vigor: multas de até 2% da receita (teto de R$ 50 milhões) por violação, advertências públicas, bloqueio e suspensões parciais. O projeto de lei de IA pendente replica essa escala para violações de IA. A fiscalização tem exemplos reais: a ordem preventiva de 2024 da ANPD contra o treinamento de IA da Meta mostrou que ela trata o treinamento de IA como tratamento de dados pessoais.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O Brazil LGPD+AI Kit (R$549) é um pacote de documentos autosserviço: mapa de bases legais da LGPD para IA, processo de revisão de decisões automatizadas do art. 20, modelos de aviso de privacidade e de encarregado, planilha de base legal dos dados de treinamento e uma checklist de preparação para o PL 2338/2023 mapeada no texto do Senado. Word/PDF + Excel, 2–4 horas para completar, licença para uma empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "O Brasil tem uma lei de IA?",
          a: "Ainda não. O PL 2338/2023 passou pelo Senado em 10.12.2024 e segue na Câmara dos Deputados — em novembro de 2026, aguardando o relatório do relator. Até sua sanção, a LGPD é a camada vinculante para IA que trata dados pessoais.",
        },
        {
          q: "O que a LGPD exige para IA hoje?",
          a: "Base legal para cada tratamento (incluindo dados de treinamento), transparência, direitos dos titulares e o direito do art. 20 de pedir revisão de decisões exclusivamente automatizadas. A ANPD fiscaliza com multas de até 2% da receita (teto de R$ 50 milhões).",
        },
        {
          q: "Posso treinar modelos com dados pessoais de brasileiros?",
          a: "Somente com base legal válida e conformidade documentada. Em 2024, a ANPD restringiu o uso de dados de brasileiros pela Meta para treinamento de IA por exatamente esses fundamentos. Mapeie seus dados, escolha a base e guarde os registros.",
        },
        {
          q: "O que o PL 2338/2023 vai mudar?",
          a: "O texto do Senado proíbe usos de risco excessivo, acrescenta deveres para IA de alto risco (avaliações de impacto, governança, supervisão humana), cria um sistema nacional (SIA) coordenado pela ANPD e fixa sanções de até R$ 50 milhões / 2% do faturamento. A lógica de risco segue de perto o EU AI Act.",
        },
        {
          q: "Preciso de um advogado?",
          a: "Para SaaS típico — não: os deveres da LGPD são processos e documentos, possíveis com modelos. Um advogado faz sentido para pontuação de crédito/emprego, dados sensíveis e quando o PL 2338/2023 for sancionado.",
        },
      ],
      cta: {
        title: "Cubra o Brasil em uma noite",
        text: "Primeiro rode a verificação gratuita — veja suas obrigações da LGPD e a exposição ao PL 2338/2023. Depois pegue o kit: preencha os modelos seguindo as instruções.",
        primaryLabel: "Brazil LGPD+AI Kit — R$549",
        primaryHref: "/pay/pt/",
        checkerLabel: "Verificação gratuita",
        telegramNote: "Acompanhamos diariamente as alterações às leis da IA —",
        telegramLabel: "Resumo no Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("lgpd-brasil", "pt"),
        { href: "/tools/deadline-calculator", label: "Calculadora de prazos" },
        { href: "/tools/chatbot-disclosure", label: "Gerador de aviso para chatbot" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. Datas e requisitos atuais até dezembro de 2026; verifique a redação vigente da LGPD e o status do PL 2338/2023 antes de decidir.",
    },
    meta: {
      title: "LGPD para IA no Brasil + status do PL 2338/2023: checklist para provedores",
      description:
        "Brasil: LGPD fiscalizada pela ANPD (multas de até 2%, teto de R$ 50 milhões), revisão de decisões automatizadas do art. 20, bases legais para treinamento de IA; PL 2338/2023 na Câmara. Checklist e modelos em português.",
    },
  },

  "mexico-datos": {
    data: {
      badge: "Atualizado: dezembro de 2026 · nova LFPDPPP (DOF 20.03.2025)",
      title: "O novo regime de proteção de dados do México: o que os produtos de IA devem fazer",
      subtitle:
        "Um mapa em português da nova LFPDPPP do México — em vigor desde 21.03.2025, com a fiscalização transferida do INAI, extinto, para a Secretaría Anticorrupción y Buen Gobierno, e multas de até 320,000 UMA — mais o que isso significa para o treinamento de IA e decisões automatizadas.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Datas-chave",
          bullets: [
            "20.03.2025 — a nova Ley Federal de Protección de Datos Personales en Posesión de Sujetos Privados (LFPDPPP) foi publicada no DOF.",
            "21.03.2025 — o novo regime está em vigor, substituindo a lei de 2010; o INAI foi extinto e a fiscalização passou à Secretaría Anticorrupción y Buen Gobierno.",
            "Sempre — direitos ARCO (acesso, retificação, cancelamento, oposição) e o direito de se opor a tratamento automatizado com efeitos jurídicos ou significativos (art. 26).",
            "Sem lei de IA por enquanto — o México não tem lei específica de IA; a LFPDPPP não define IA. As regras de dados são a camada prática de conformidade em IA.",
          ],
        },
        {
          h2: "O que fazer já",
          bullets: [
            "Atualize seu aviso de privacidad para a redação da nova lei e cubra o uso de dados pessoais em IA.",
            "Acrescente o caminho de oposição do art. 26: as pessoas podem se opor a tratamento automatizado que produza efeitos jurídicos ou as afete significativamente — ofereça uma alternativa manual.",
            "Mantenha o treinamento de IA dentro das finalidades declaradas no aviso de privacidade; uma finalidade diferente exige novo consentimento.",
            "Designe a pessoa ou o departamento que trata os pedidos ARCO e verifique os prazos legais de resposta.",
            "Mapeie as medidas de segurança e os registros de prestação de contas — o novo regime mantém os princípios (licitude, limitação de finalidade, lealdade, qualidade, proporcionalidade) e acrescenta dentes.",
          ],
        },
        {
          h2: "Responsabilidade",
          paragraphs: [
            "As multas administrativas chegam a 320,000 UMA (cerca de MX$36 milhões) e até o dobro para violações envolvendo dados sensíveis, além de admoestações públicas. O México não tem lei específica de IA — mas a oposição a decisões automatizadas e os limites de finalidade fazem da proteção de dados o caminho de fiscalização para produtos de IA.",
          ],
        },
        {
          h2: "Como a RegKit ajuda",
          paragraphs: [
            "O Mexico Data+AI Kit (MX$2,490) é um pacote de documentos autosserviço: modelo de aviso de privacidade alinhado à nova LFPDPPP, processo de oposição a tratamento automatizado do art. 26, adendo de consentimento para finalidades de IA, modelos de pedidos ARCO e uma checklist de medidas de segurança. Word/PDF + Excel, 2–4 horas para completar, licença para uma empresa.",
          ],
        },
      ],
      faq: [
        {
          q: "O que mudou no México em 2025?",
          a: "A nova LFPDPPP (DOF 20.03.2025, em vigor desde 21.03.2025) substituiu a lei de 2010, o INAI foi extinto (reforma constitucional de dezembro de 2024) e a fiscalização passou à Secretaría Anticorrupción y Buen Gobierno. As sanções são contadas em UMA em vez do salário mínimo.",
        },
        {
          q: "O México regula a IA?",
          a: "Não por uma lei dedicada — não há lei de IA e a LFPDPPP não define IA. Mas o art. 26 da nova lei (oposição a tratamento automatizado com efeitos jurídicos ou significativos) e os limites de finalidade cobrem produtos de IA na prática.",
        },
        {
          q: "Posso treinar IA com dados pessoais no México?",
          a: "Sim, se o uso se enquadrar nas finalidades declaradas no aviso de privacidade; uma finalidade diferente exige novo consentimento, salvo exceção legal. Documente a base e mantenha o aviso atualizado.",
        },
        {
          q: "Quais são as multas?",
          a: "Até 320,000 UMA (cerca de MX$36 milhões), até o dobro para violações de dados sensíveis, além de advertências públicas — fiscalizadas pela Secretaría Anticorrupción y Buen Gobierno.",
        },
        {
          q: "Preciso de um advogado?",
          a: "Para produtos típicos — não: os deveres são aviso, processos e registros, possíveis com modelos. Um advogado faz sentido para dados sensíveis em escala e para regras setoriais (finanças, saúde).",
        },
      ],
      cta: {
        title: "Fique pronto para o México em uma noite",
        text: "Primeiro rode a verificação gratuita — veja suas obrigações da LFPDPPP mapeadas nas suas respostas. Depois pegue o kit: preencha os modelos seguindo as instruções.",
        primaryLabel: "Mexico Data+AI Kit — MX$2,490",
        primaryHref: "/pay/es/",
        checkerLabel: "Verificação gratuita",
        telegramNote: "Acompanhamos diariamente as alterações às leis da IA —",
        telegramLabel: "Resumo no Telegram",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("mexico-datos", "pt"),
        { href: "/tools/chatbot-disclosure", label: "Gerador de aviso para chatbot" },
        { href: "/tools/deadline-calculator", label: "Calculadora de prazos" },
      ],
      disclaimer:
        "Esta página fornece informação geral, não aconselhamento jurídico. Datas e requisitos atuais até dezembro de 2026; verifique a redação vigente da nova LFPDPPP antes de decidir.",
    },
    meta: {
      title: "LFPDPPP 2025 do México: novo regime de dados — deveres de IA, ARCO, multas",
      description:
        "A nova LFPDPPP do México em vigor desde 21.03.2025: INAI extinto, Secretaría Anticorrupción fiscaliza, multas de até 320,000 UMA, oposição a tratamento automatizado do art. 26, treinamento de IA dentro das finalidades do aviso. Checklist em português.",
    },
  },
};

export default pages;
