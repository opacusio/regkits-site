/** Portuguese dictionary — translated from the EN source. */
import type { Dictionary } from "@/types";

const PT_OPTS = {
  yes: "Sim",
  no: "Não",
  unsure: "Não tenho a certeza",
  unknown: "Não sei",
  plan: "Estamos a planear",
};

export const pt: Dictionary = {
  ui: {
    langLabel: "Idioma",
    free: "Gratuito",
    hero: {
      badge: "Autoavaliação gratuita",
      title: "Verifique a conformidade da sua IA em 5 minutos",
      subtitle:
        "Responda a um breve questionário e receba um mapa indicativo das suas obrigações sob o Regulamento IA da UE (AI Act), a Lei Básica de IA da Coreia, a Lei de Fomento da IA do Japão, a Lei da IA e o PDPL do Vietnã, a Lei PDP da Indonésia, a LGPD do Brasil, a LFPDPPP do México ou a Lei 243-FZ da Rússia — com um parecer de risco, prazos e próximos passos recomendados.",
      trust: "Não é necessário registo. As suas respostas nunca saem do navegador.",
    },
    steps: {
      jurisdiction: "Jurisdição",
      quiz: "Questionário",
      result: "Resultado",
    },
    jurisdictionCards: {
      eu: {
        name: "Regulamento IA da UE (AI Act)",
        laws: "Regulamento (UE) 2024/1689",
        desc: "Para organizações que desenvolvem ou utilizam IA na UE: classes de risco, deveres de transparência e coimas de até 7% do volume de negócios global.",
        start: "Iniciar",
        more: "Saber mais",
      },
      us: {
        name: "Leis estaduais de IA (EUA)",
        laws: "CO SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA · NYC LL 144 · UT SB 149",
        desc: "Para produtos com utilizadores nos EUA: deveres de ADMT no Colorado a partir de 01.01.2027, regras de transparência da Califórnia, proibições do Texas, biometria e recrutamento segundo Illinois, auditorias de viés em NYC.",
        start: "Começar",
        more: "Saber mais",
      },
      vn: {
        name: "Vietnam AI Law + PDPL",
        laws: "Lei 134/2025/QH15 · PDPL 91/2025/QH15",
        desc: "Para fornecedores e implantadores de sistemas de IA no Vietname: classificação de risco antes do lançamento e regras de dados pessoais centradas no consentimento.",
        start: "Iniciar",
        more: "Saber mais",
      },
      ru: {
        name: "Rússia 243-FZ",
        laws: "243-FZ · 152-FZ",
        desc: "Para empresas que trabalham com IA na Rússia: marcação de conteúdos de IA a partir de 01.03.2027, regimes jurídicos experimentais e deveres de dados ao abrigo da 152-FZ.",
        start: "Iniciar",
        more: "Saber mais",
      },
      kr: {
        name: "Coreia: Lei Básica de IA",
        laws: "Framework Act on AI (Law No. 20676) · PIPA",
        desc: "Para fornecedores e usuários de IA com impacto sobre usuários na Coreia: deveres para IA de alto impacto, transparência e rotulagem, regras de agente doméstico — em vigor desde 22.01.2026.",
        start: "Iniciar",
        more: "Saber mais",
      },
      jp: {
        name: "Japão: IA + APPI",
        laws: "AI Promotion Act (Act No. 74 of 2025) · APPI",
        desc: "Para equipes que desenvolvem ou usam IA para o Japão: a Lei de Fomento da IA (AI Promotion Act), centrada na inovação, as diretrizes para empresas e os deveres da APPI para dados de IA.",
        start: "Iniciar",
        more: "Saber mais",
      },
      id: {
        name: "Indonésia: Lei PDP",
        laws: "Law 27/2022 · GR 33/2026",
        desc: "Para provedores que tratam dados pessoais na Indonésia: deveres da Lei PDP em vigor desde 17.10.2024, o GR 33/2026 a partir de 16.01.2027, registro como PSE e regras de ética de IA.",
        start: "Iniciar",
        more: "Saber mais",
      },
      br: {
        name: "Brasil: LGPD + PL de IA",
        laws: "LGPD (Lei 13.709/2018) · PL 2338/2023",
        desc: "Para empresas que atendem o Brasil: obrigações da LGPD fiscalizadas pela ANPD, revisão de decisões automatizadas e preparação para o projeto de lei de IA PL 2338/2023.",
        start: "Iniciar",
        more: "Saber mais",
      },
      mx: {
        name: "México: dados + IA",
        laws: "LFPDPPP 2025 (DOF 20.03.2025)",
        desc: "Para empresas que tratam dados pessoais no México: o novo regime da LFPDPPP em vigor desde 21.03.2025, direitos ARCO e oposição a decisões automatizadas.",
        start: "Iniciar",
        more: "Saber mais",
      },
    },
    quiz: {
      progressOf: "Pergunta {n} de {total}",
      back: "Voltar",
      next: "Seguinte",
      seeResults: "Ver resultados",
      selectHint: "Selecione uma opção para continuar.",
    },
    result: {
      title: "Panorama da sua conformidade",
      riskLevelLabel: "Parecer de risco",
      meter: { minimal: "Mínimo", limited: "Limitado", high: "Elevado" },
      obligationsTitle: "Obrigações aplicáveis",
      stepsTitle: "Próximos passos recomendados",
      chipNow: "Aplica-se agora",
      chipFrom: "A partir de",
      priorityBadge: "Prioridade",
      ctaTitle: "Deseja aprofundar?",
      ctaPrimary: "Obter o kit de conformidade — {price}",
      ctaSecondary: "Falar connosco",
      restart: "Recomeçar",
      print: "Imprimir / Guardar como PDF",
      tripwire: {
        badge: "Complemento pago",
        title: "Relatório pessoal completo (PDF)",
        text:
          "Um PDF personalizado com base no resultado do checker e num breve formulário (enviado logo após a encomenda): o mapa completo das obrigações, um calendário de prazos ajustado à sua data de lançamento e um plano de ação pronto para a sua equipa. O relatório inclui um cupão para o kit completo — na prática, paga o próprio preço.",
        btn: "Encomendar o relatório — {price}",
      },
      email: {
        title: "Deseja este resultado em PDF com um calendário de prazos?",
        placeholder: "nome@empresa.com",
        button: "Receber o relatório + calendário por e-mail",
        note:
          "Apenas por adesão: as suas respostas nunca saem do navegador — recebemos apenas o seu e-mail e o nível do resultado.",
        success: "Concluído — o relatório chegará à sua caixa de entrada no prazo de cerca de 1 dia útil.",
        fallback: "Prefere um e-mail direto? Escreva-nos",
      },
      telegram: "Acompanhamos diariamente as alterações à legislação sobre IA — resumo breve, sem spam:",
    },
    telegramLabel: "Resumo no Telegram",
    footer:
      "Esta ferramenta fornece informação geral, não aconselhamento jurídico. © 2026 AI Compliance Checker.",
  },

  quiz: {
    eu: {
      questions: {
        role: {
          text: "A sua organização constrói/desenvolve sistemas de IA, ou sobretudo compra e utiliza/implanta esses sistemas?",
          options: {
            build: "Construímos / fornecemos sistemas de IA",
            deploy: "Compramos e utilizamos / implantamos esses sistemas",
            both: "Ambos",
            unsure: PT_OPTS.unsure,
          },
        },
        ml: {
          text: "Os seus sistemas de IA utilizam aprendizagem automática (machine learning) ou geração baseada em LLM (p. ex. chatbots, geradores de conteúdos, geradores de imagens, modelos de análise/ML)?",
          options: PT_OPTS,
        },
        euUsers: {
          text: "Utilizadores ou clientes localizados na UE interagem com os seus sistemas de IA?",
          options: PT_OPTS,
        },
        highRiskArea: {
          text: "Alguma utilização de IA incide sobre estas áreas: emprego (triagem de currículos, decisões de promoção), educação (avaliação, admissão), pontuação de crédito ou tarifação de seguros, infraestruturas críticas, identificação biométrica, apoio à aplicação da lei, migração/asilo?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        chatbots: {
          text: "Opera chatbots no seu website, nas suas apps ou nos seus serviços de mensagens?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        content: {
          text: "Publica imagens, vídeos, áudios ou textos gerados por IA para o público (marketing, redes sociais)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        staffUse: {
          text: "Os seus colaboradores utilizam ferramentas de IA (ChatGPT, Copilot, etc.) no seu trabalho?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        gpai: {
          text: "Integra modelos de IA para fins gerais (GPAI) de terceiros (OpenAI, Google, Anthropic, etc.)?",
          options: PT_OPTS,
        },
      },
    },
    us: {
      questions: {
        usUsers: {
          text: "Oferece o seu produto ou serviço a utilizadores, clientes ou funcionários localizados nos Estados Unidos?",
          options: PT_OPTS,
        },
        biometrics: {
          text: "Recolhe identificadores biométricos (reconhecimento facial, impressões digitais, voz) de candidatos, funcionários ou clientes — login facial, verificação de identidade, controlo de presença biométrico?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        hiring: {
          text: "Usa IA ou ferramentas automatizadas para pré-selecionar, pontuar ou filtrar candidatos (ranking de CV, análise de entrevistas em vídeo, testes gamificados)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        consequential: {
          text: "Usa IA para tomar ou influenciar materialmente decisões sobre pessoas em emprego, habitação, crédito/empréstimos, seguros, educação, saúde ou serviços públicos essenciais?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        chatbots: {
          text: "Opera chatbots ou IA de companhia que interagem com consumidores (apoio ao cliente, bots afetivos ou de apoio ao bem-estar emocional)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        genContent: {
          text: "Gera ou distribui conteúdos criados por IA (imagens, vídeo, áudio, texto) para utilizadores na Califórnia, ou treina/publica modelos generativos?",
          options: PT_OPTS,
        },
      },
    },
    vn: {
      questions: {
        role: {
          text: "Coloca sistemas de IA no mercado ou implanta sistemas de IA no Vietname (próprios ou de terceiros)?",
          options: {
            provide: "Colocamos sistemas de IA no mercado",
            deploy: "Implantamos sistemas de IA (próprios ou de terceiros)",
            both: "Ambos",
            no: "Não / ainda não",
          },
        },
        timing: {
          text: "Os seus sistemas de IA já estão em funcionamento antes de 01.03.2026, ou serão lançados depois?",
          options: {
            before: "Já em funcionamento antes de 01.03.2026",
            after: "Lançados / a lançar depois de 01.03.2026",
          },
        },
        content: {
          text: "Os seus sistemas incluem chatbots, conteúdos gerados por IA, deepfakes ou motores de recomendação?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        sensitiveArea: {
          text: "O sistema poderia ser utilizado em áreas como crédito, emprego, educação, saúde ou serviços públicos?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        pdata: {
          text: "Recolhe dados pessoais de pessoas no Vietname (clientes, visitantes do site, utilizadores de aplicações)?",
          options: PT_OPTS,
        },
        sensitive: {
          text: "Trata dados sensíveis (saúde, biometria, localização, dados financeiros, dados de comportamento online)?",
          options: PT_OPTS,
        },
      },
    },
    ru: {
      questions: {
        use: {
          text: "A sua empresa utiliza sistemas de IA (chatbots, geração de conteúdos, análises com ML)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no, plan: PT_OPTS.plan },
        },
        aicontent: {
          text: "Cria conteúdos gerados por IA para publicações, publicidade ou documentos?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        pdata: {
          text: "Trata dados pessoais de clientes ou colaboradores (incluindo sites com formulários)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        deploy: {
          text: "Planeia implementar IA em produtos ou serviços para clientes?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        epr: {
          text: "Sabe quais dos seus sistemas poderão estar abrangidos por um regime jurídico experimental (EPR)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no, unknown: PT_OPTS.unknown },
        },
      },
    },
    kr: {
      questions: {
        role: {
          text: "Sua organização constrói/desenvolve sistemas de IA, ou principalmente compra e usa/implanta esses sistemas?",
          options: {
            build: "Construímos / fornecemos sistemas de IA",
            deploy: "Compramos e usamos / implantamos esses sistemas",
            both: "Ambos",
            unsure: PT_OPTS.unsure,
          },
        },
        krUsers: {
          text: "Usuários ou clientes na Coreia do Sul interagem com seus produtos ou serviços de IA?",
          options: PT_OPTS,
        },
        highImpactArea: {
          text: "Sua IA é usada em áreas que a AI Basic Act trata como de alto impacto: saúde, energia, transporte, contratação/emprego, análise biométrica ou outras áreas nomeadas no decreto de execução?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        genContent: {
          text: "Você gera ou publica imagens, vídeos, áudios ou textos gerados por IA (incluindo conteúdos difíceis de distinguir de criações humanas)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        chatbots: {
          text: "Você opera IA generativa ou chatbots para usuários na Coreia?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        noKrOffice: {
          text: "Sua empresa opera fora da Coreia do Sul sem um escritório coreano?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        bigModel: {
          text: "Você treina modelos de IA com poder computacional de 10^26 FLOPs ou mais, ou opera serviços de IA em larga escala?",
          options: PT_OPTS,
        },
      },
    },
    jp: {
      questions: {
        role: {
          text: "Sua organização constrói/desenvolve sistemas de IA, ou principalmente compra e usa/implanta esses sistemas?",
          options: {
            build: "Construímos / fornecemos sistemas de IA",
            deploy: "Compramos e usamos / implantamos esses sistemas",
            both: "Ambos",
            unsure: PT_OPTS.unsure,
          },
        },
        jpUsers: {
          text: "Usuários ou clientes no Japão interagem com seus produtos ou serviços de IA?",
          options: PT_OPTS,
        },
        pdata: {
          text: "Você trata dados pessoais de pessoas no Japão (clientes, visitantes do site, usuários de aplicativos) — inclusive por meio de IA?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        genContent: {
          text: "Você gera ou publica imagens, vídeos, áudios ou textos gerados por IA?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        chatbots: {
          text: "Você opera chatbots ou serviços de IA generativa?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        autoDecisions: {
          text: "Seus sistemas tomam decisões automatizadas com efeitos significativos sobre as pessoas (pontuação, precificação, contratação, bloqueio, recomendações que determinam acesso)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
      },
    },
    id: {
      questions: {
        role: {
          text: "Sua organização constrói/desenvolve sistemas de IA, ou principalmente compra e usa/implanta esses sistemas?",
          options: {
            build: "Construímos / fornecemos sistemas de IA",
            deploy: "Compramos e usamos / implantamos esses sistemas",
            both: "Ambos",
            unsure: PT_OPTS.unsure,
          },
        },
        idUsers: {
          text: "Usuários ou clientes na Indonésia interagem com seus produtos ou serviços de IA?",
          options: PT_OPTS,
        },
        pdata: {
          text: "Você trata dados pessoais de pessoas na Indonésia (clientes, visitantes do site, usuários de aplicativos)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        pse: {
          text: "Você opera um sistema eletrônico para o mercado indonésio (site, aplicativo, API)? Em caso afirmativo — está registrado como PSE?",
          options: {
            yes: "Sim, registrado como PSE",
            plan: "Em operação, ainda não registrado",
            no: "Não tenho sistema eletrônico",
            unknown: "Não tenho certeza",
          },
        },
        autoDecisions: {
          text: "Seus sistemas tomam decisões automatizadas ou fazem perfilamento com efeitos significativos (pontuação, precificação, acesso, moderação)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        aicontent: {
          text: "Você gera ou publica conteúdos gerados por IA para o público?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
      },
    },
    br: {
      questions: {
        role: {
          text: "Sua organização constrói/desenvolve sistemas de IA, ou principalmente compra e usa/implanta esses sistemas?",
          options: {
            build: "Construímos / fornecemos sistemas de IA",
            deploy: "Compramos e usamos / implantamos esses sistemas",
            both: "Ambos",
            unsure: PT_OPTS.unsure,
          },
        },
        brUsers: {
          text: "Usuários ou clientes no Brasil interagem com seus produtos ou serviços de IA?",
          options: PT_OPTS,
        },
        pdata: {
          text: "Você trata dados pessoais de pessoas no Brasil (clientes, visitantes do site, usuários de aplicativos)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        autoDecisions: {
          text: "Seus sistemas tomam decisões automatizadas que afetam pessoas (crédito, pontuação, precificação, contratação, acesso, moderação)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        aitrain: {
          text: "Você treina ou faz fine-tuning de modelos de IA com dados pessoais (seus ou de clientes)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        aiRiskyArea: {
          text: "A IA é usada em áreas que o projeto de lei trata como de alto risco: emprego, crédito, educação, saúde, serviços essenciais, segurança?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
      },
    },
    mx: {
      questions: {
        role: {
          text: "Sua organização constrói/desenvolve sistemas de IA, ou principalmente compra e usa/implanta esses sistemas?",
          options: {
            build: "Construímos / fornecemos sistemas de IA",
            deploy: "Compramos e usamos / implantamos esses sistemas",
            both: "Ambos",
            unsure: PT_OPTS.unsure,
          },
        },
        mxUsers: {
          text: "Usuários ou clientes no México interagem com seus produtos ou serviços de IA?",
          options: PT_OPTS,
        },
        pdata: {
          text: "Você trata dados pessoais de pessoas no México (clientes, visitantes do site, usuários de aplicativos)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        autoDecisions: {
          text: "Seus sistemas realizam tratamento automatizado que produz efeitos jurídicos ou afeta significativamente as pessoas (pontuação, precificação, acesso, bloqueio)?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        aitrain: {
          text: "Você usa dados pessoais para treinar ou executar modelos de IA?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
        notice: {
          text: "Você tem um aviso de privacidade (aviso de privacidad) atualizado para o uso de IA?",
          options: { yes: PT_OPTS.yes, no: PT_OPTS.no },
        },
      },
    },
  },

  results: {
    eu: {
      intro:
        "Com base nas suas respostas, eis a sua posição indicativa ao abrigo do Regulamento (UE) 2024/1689 (o Regulamento IA da UE — AI Act).",
      verdicts: {
        high: {
          label: "Provável risco elevado (Anexo III)",
          detail:
            "A sua utilização de IA enquadra-se nas áreas de risco elevado do Anexo III (emprego, educação, crédito/seguros, infraestruturas críticas, biometria, aplicação da lei, migração). Ao abrigo do Pacote Omnibus de IA (Reg. 2026/1744), as obrigações para sistemas de risco elevado aplicam-se a partir de 02.12.2027 (sistemas embebidos do Anexo I — a partir de 02.08.2028): são exigidas a gestão de riscos, a governação de dados, o registo de eventos (logs), a supervisão humana e a avaliação da conformidade.",
        },
        limited: {
          label: "Risco limitado (transparência exigida)",
          detail:
            "Interage com utilizadores através de chatbots ou publica conteúdos gerados por IA. Aplicam-se os deveres de transparência do artigo 50.º: os utilizadores devem ser informados quando falam com uma IA e os conteúdos gerados por IA devem ser marcados como tal.",
        },
        minimal: {
          label: "Risco mínimo",
          detail:
            "As suas respostas não revelaram fatores de risco elevado ou de transparência. As obrigações básicas aplicam-se na mesma a todos: a literacia em IA (art. 4.º) e a interdição das práticas interditas (art. 5.º).",
        },
      },
      obligations: {
        literacy: {
          title: "Art. 4.º — Literacia em IA: formação do pessoal",
          desc: "A formação do pessoal em IA é obrigatória e está em vigor desde 02.02.2025 — garanta que todas as pessoas que operam ou supervisionam IA em seu nome possuem as competências e a compreensão exigidas.",
        },
        prohibited: {
          title: "Art. 5.º — Verificação das práticas interditas",
          desc: "Desde 02.02.2025 estão interditas: a pontuação social, o reconhecimento de emoções no local de trabalho ou na educação, a polícia preditiva, a recolha indiscriminada de imagens faciais e a IA manipuladora ou exploradora. Verifique cada caso de utilização contra esta lista.",
        },
        transparency: {
          title: "Art. 50.º — Transparência para chatbots e conteúdos de IA",
          desc: "Desde 02.08.2026: os chatbots devem informar os utilizadores de que falam com uma IA; as imagens, vídeos, áudios e textos gerados por IA devem ser marcados como tal; os deepfakes devem ser assinalados.",
        },
        gpai: {
          title: "Obrigações dos fornecedores de GPAI",
          desc: "Desde 02.08.2025, os fornecedores de modelos de IA para fins gerais (GPAI) devem manter documentação técnica, políticas em matéria de direitos de autor e resumos dos dados de treino, bem como cooperar com os implantadores a jusante.",
        },
      },
      fines: {
        title: "Coimas ao abrigo do Regulamento IA da UE",
        text: "Até 35 milhões de euros ou 7% do volume de negócios global para práticas interditas; até 15 milhões de euros ou 3% para a maioria das outras violações. Limites inferiores aplicam-se às PME e aos pequenos fornecedores.",
      },
      note: {
        title: "Mantenha-se atualizado",
        text: "O Pacote Omnibus de IA (Reg. 2026/1744) adiou os prazos dos sistemas de risco elevado para 02.12.2027 (Anexo III) e 02.08.2028 (Anexo I) e acrescentou uma nova prática interdita a partir de 02.12.2026. Subscreva as atualizações para acompanhar novas alterações antes de finalizar o seu plano de conformidade.",
      },
      steps: [
        "Inventarie todos os sistemas de IA que constrói ou utiliza e atribua um responsável interno a cada um.",
        "Examine cada caso de utilização à luz da lista de práticas interditas do art. 5.º e documente a análise.",
        "Se opera chatbots ou publica conteúdos gerados por IA, acrescente avisos de IA e marcações nos conteúdos (art. 50.º).",
        "Se o Anexo III se aplica, realize uma avaliação de lacunas face aos requisitos de risco elevado (gestão de riscos, governação de dados, registo de eventos, supervisão humana, avaliação da conformidade) antes de 02.12.2027 — o prazo adiado pelo Pacote Omnibus de IA.",
        "Proporcione a formação em literacia em IA (art. 4.º) e guarde os registos de conclusão.",
      ],
    },
    us: {
      intro:
        "Com base nas suas respostas, esta é a sua posição indicativa sob as principais leis estaduais de IA dos EUA: Colorado SB 26-189 (ADMT Act), o pacote de transparência da Califórnia, Texas TRAIGA, Illinois BIPA/AIVIA/HB 3773, NYC LL 144 e Utah SB 149.",
      verdicts: {
        high: {
          label: "Vários deveres estaduais provavelmente aplicáveis (Alto)",
          detail:
            "Identificadores biométricos, recrutamento assistido por IA ou decisões consequentes colocam-no no âmbito de Illinois BIPA, NYC LL 144, Illinois AIVIA/HB 3773 e da ADMT Act do Colorado — as regras com dinheiro real em jogo: ações coletivas e sanções dos procuradores-gerais estaduais.",
        },
        limited: {
          label: "Risco limitado (deveres de transparência)",
          detail:
            "Chatbots ou conteúdos gerados por IA desencadeiam deveres de divulgação: Utah SB 149 (divulgação a pedido — já em vigor), regras de proveniência da Califórnia (SB 942/SB 1000 — desde 02.08.2026) e, a partir de 01.01.2027, a Lei de Segurança de Chatbots do Colorado e os deveres de chatbots da California SB 243.",
        },
        minimal: {
          label: "Risco mínimo (boas práticas)",
          detail:
            "Não foram encontrados gatilhos de leis estaduais nas suas respostas. Mantenha o inventário de sistemas de IA e repita esta verificação sempre que adicionar uma função de IA — as leis estaduais mudam a cada trimestre (só em 2025 foram apresentados 1.208 projetos de lei sobre IA nos estados).",
        },
      },
      obligations: {
        txScreen: {
          title: "Texas TRAIGA — triagem de práticas proibidas",
          desc: "Desde 01.01.2026, a IA não pode ser desenvolvida ou implementada para incitar a automutilação ou violência, encorajar atos criminosos, discriminar ilegalmente, criar deepfakes/CSAM de menores ou infringir direitos constitucionais. O procurador-geral do Texas é o único executor; antes da sanção aplica-se um prazo de correção de 60 dias ($10.000–12.000 corrigíveis, $80.000–200.000 não corrigíveis, $2.000–40.000/dia por violações continuadas).",
        },
        bipa: {
          title: "Illinois BIPA — consentimento biométrico e calendário de retenção",
          desc: "Consentimento escrito antes de recolher dados de rosto/voz/impressões digitais, calendário público de retenção e eliminação, venda de identificadores biométricos proibida. Executado através de ações coletivas: $1.000 (negligência) / $5.000 (dolo) por violação; a emenda de 2024 limita a uma indemnização por método de recolha.",
        },
        aedt: {
          title: "NYC LL 144 — auditoria de viés e avisos para AEDT de recrutamento",
          desc: "Auditoria de viés independente pelo menos uma vez por ano, publicação do resumo de resultados com datas de auditoria, aviso ao candidato com pelo menos 10 dias úteis de antecedência antes do uso da ferramenta (30 dias úteis para funcionários em usos de promoção) e um processo alternativo a pedido. Sanções DCWP: $500 pela primeira violação, $500–1.500 pelas seguintes — cada dia conta como violação separada.",
        },
        aivia: {
          title: "Illinois AI Video Interview Act — aviso, explicação, consentimento",
          desc: "Antes de gravar: explique como a IA avalia o vídeo e que características procura, obtenha o consentimento, partilhe as gravações apenas com revisores formados e elimine em 30 dias a pedido do candidato. Quando a IA pré-seleciona candidatos, Illinois recolhe estatísticas demográficas; coimas civis até $1.000 por violação.",
        },
        il3773: {
          title: "Illinois HB 3773 — proibição de IA discriminatória no emprego",
          desc: "Desde 01.01.2026, os empregadores não podem usar IA (incluindo métricas substitutas) que discrimine em decisões de emprego e devem notificar funcionários e candidatos da sua utilização. Conserve registos durante 4 anos; as regras da IDHR sobre o conteúdo do aviso estão em fase final.",
        },
        coAdmt: {
          title: "Colorado SB 26-189 (ADMT Act) — avisos, divulgações e registos",
          desc: "A partir de 01.01.2027, se a sua ADMT influenciar materialmente decisões consequentes (emprego, habitação, crédito, seguros, educação, saúde, serviços públicos essenciais): documentação do desenvolvedor, aviso no ponto de interação, explicação em linguagem simples no prazo de 30 dias após um resultado adverso, direitos do consumidor para corrigir dados e obter revisão humana, retenção de registos 3 anos. Execução pelo procurador-geral com prazo de correção de 60 dias; regras finais previstas até 01.01.2027.",
        },
        caAdmt: {
          title: "Regras CPPA da Califórnia — aviso e opt-out para ADMT",
          desc: "A partir de 01.01.2027, a regulamentação ADMT da CPPA acrescenta um aviso prévio ao uso, um opt-out e direitos de acesso para decisões automatizadas significativas (coimas ajustadas pela inflação até $7.988 por violação intencional). O dever de avaliação de riscos já se aplica desde 01.01.2026.",
        },
        utDisclosure: {
          title: "Utah SB 149 — divulgue que o utilizador fala com uma IA",
          desc: "Desde 2024/2025: a pedido, informe os consumidores de que estão a interagir com IA; a divulgação proativa é obrigatória para profissões reguladas em interações de alto risco. Chatbots de saúde mental (HB 452) devem divulgar antes do uso, após uma pausa de 7 dias e a pedido, e não podem vender dados de saúde identificáveis nem exibir publicidade direcionada com base no que o utilizador escreve. Sanções até $2.500 por violação.",
        },
        chatbotSafety: {
          title: "Lei de Segurança de Chatbots do Colorado + California SB 243 — proteção de menores",
          desc: "A partir de 01.01.2027: os operadores de chatbots devem estimar a idade do utilizador, divulgar a interação com IA, proteger adolescentes de conteúdo sexual explícito e dependência emocional simulada, implementar protocolos de resposta à automutilação e deixar de fazer-se passar por serviços profissionais licenciados; a California SB 243 acrescenta divulgações para chatbots de companhia e encaminhamento em crises.",
        },
        caTransparency: {
          title: "California SB 942/SB 1000 — dados de proveniência e ferramentas de deteção",
          desc: "Desde 02.08.2026 (SB 942 + AB 853; ampliada pela SB 1000 a 30.09.2026 — o limiar de 1 milhão de utilizadores foi removido): os fornecedores abrangidos devem fornecer dados de proveniência do conteúdo gerado, marcas latentes/visíveis e uma interface de deteção/verificação. $5.000 por violação.",
        },
        ab2013: {
          title: "California AB 2013 — publicar a documentação dos dados de treino",
          desc: "Desde 01.01.2026, os developers de IA generativa lançada a 01.01.2022 ou depois devem publicar documentação dos conjuntos de dados de treino (fontes, se incluem dados pessoais ou material protegido, períodos de recolha).",
        },
      },
      fines: {
        title: "Exposição sancionatória nos EUA",
        text: "Ações coletivas por Illinois BIPA: $1.000–$5.000 por pessoa e por violação. Texas TRAIGA: $10.000–$200.000 por violação (só procurador-geral, prazo de 60 dias). California SB 942/SB 1000: $5.000 por violação. NYC LL 144: $500–$1.500 por violação, cada dia em separado. Colorado: execução como prática comercial enganosa com prazo de correção de 60 dias.",
      },
      note: {
        title: "Regras em curso de aprovação",
        text: "As regras finais de ADMT do procurador-geral do Colorado são esperadas até 01.01.2027, as regras de aviso da IDHR de Illinois (Subpart J) estão a ser reapresentadas, e uma ordem executiva federal (EO 14365) mais o litígio xAI v. Weiser estão a moldar o panorama. Reveja esta fotografia mensalmente.",
      },
      steps: [
        "Mapeie a sua presença nos EUA: onde estão os seus utilizadores, candidatos e funcionários e que domínios regulados toca (recrutamento, crédito, habitação, seguros, educação, saúde).",
        "Revise primeiro os fluxos biométricos — as ações coletivas por BIPA são o maior risco de litígio: consentimento escrito, calendário de retenção e proibição de vender biometria.",
        "Se recruta com IA: agende a auditoria de viés da NYC LL 144, acrescente o aviso de 10 dias úteis e um processo alternativo, e verifique os fluxos de consentimento da Illinois AIVIA e os avisos da HB 3773.",
        "Prepare o pacote ADMT do Colorado antes de 01.01.2027: aviso no ponto de interação, modelo de explicação de resultados adversos, pedidos de documentação ao desenvolvedor, retenção de registos 3 anos.",
        "Acrescente a divulgação de IA para chatbots (Utah — a pedido, já em vigor; proteção de adolescentes no Colorado — a partir de 01.01.2027) e a documentação de proveniência/dados de treino da Califórnia se publicar IA generativa — depois repita esta verificação a cada trimestre.",
      ],
    },
    vn: {
      intro:
        "Com base nas suas respostas, eis a sua posição indicativa ao abrigo da Lei da IA do Vietname (Lei 134/2025/QH15, em vigor desde 01.03.2026 — a primeira lei abrangente sobre IA no Sudeste Asiático), do PDPL 91/2025/QH15 e da Lei das Indústrias Digitais 71/2025/QH15.",
      verdicts: {
        high: {
          label: "Provável risco elevado",
          detail:
            "O seu sistema poderá ser utilizado em crédito, emprego, educação, saúde ou serviços públicos. Ao abrigo da Lei da IA, fornecedores e implantadores devem classificar o sistema por nível de risco, notificar o regulador relativamente aos sistemas de risco médio e elevado e cumprir os requisitos de conformidade da Lei das Indústrias Digitais para a IA de risco elevado.",
        },
        limited: {
          label: "Risco limitado (transparência exigida)",
          detail:
            "Os seus sistemas incluem chatbots, conteúdos gerados por IA, deepfakes ou motores de recomendação. A divulgação nos chatbots e a marcação de deepfakes e conteúdos são exigidas pela Lei da IA.",
        },
        minimal: {
          label: "Risco mínimo",
          detail:
            "As suas respostas não revelaram fatores de risco acrescido. Os deveres básicos da Lei da IA aplicam-se na mesma: a classificação de risco antes do lançamento e a transparência, caso acrescente mais tarde chatbots ou conteúdos gerados por IA.",
        },
      },
      obligations: {
        classifyNew: {
          title: "Lei da IA — classificar os sistemas por risco antes do lançamento",
          desc: "Ao abrigo da Lei da IA 134/2025/QH15 (em vigor desde 01.03.2026), fornecedores e implantadores devem classificar os sistemas de IA por nível de risco antes do lançamento. Os sistemas de risco médio e elevado devem ser notificados ao regulador.",
        },
        classifyExisting: {
          title: "Lei da IA — classificar os sistemas existentes até 01.03.2027",
          desc: "Os sistemas já em funcionamento antes de 01.03.2026 beneficiam de um período de adaptação: conclua a classificação de risco e a notificação ao regulador até 01.03.2027.",
        },
        transparency: {
          title: "Lei da IA — divulgação nos chatbots e marcação de conteúdos",
          desc: "Os chatbots devem divulgar que os utilizadores falam com uma IA; os deepfakes e os conteúdos gerados por IA devem ser marcados. Em vigor desde já.",
        },
        dti: {
          title: "Lei das Indústrias Digitais 71/2025/QH15 — conformidade para IA de risco elevado",
          desc: "A partir de 01.01.2026, os sistemas de IA de risco elevado devem cumprir os requisitos de conformidade da Lei das Indústrias Digitais.",
        },
        pdpl: {
          title: "PDPL 91/2025/QH15 — consentimento, avaliações e direitos dos titulares dos dados",
          desc: "Em vigor desde 01.01.2026: o consentimento é a principal base jurídica (não há interesse legítimo amplo). São exigidas avaliações de impacto. Os titulares dos dados têm 11 direitos — acusar receção dos pedidos no prazo de 2 dias úteis e responder de forma fundamentada no prazo de 7 a 10 dias úteis. Fiscalização: Ministério da Segurança Pública (A05). As organizações estrangeiras que tratem dados de pessoas no Vietname em grande escala devem designar um ponto de contacto local.",
        },
        sensitive: {
          title: "PDPL — consentimento explícito para dados sensíveis",
          desc: "Os dados sensíveis (saúde, biometria, localização, dados financeiros, dados de comportamento online) exigem consentimento explícito. O Decreto 356/2025/ND-CP acrescenta aos dados sensíveis os dados de comportamento online, as imagens de documentos de identificação e as credenciais de conta.",
        },
      },
      fines: {
        title: "Exposição a sanções",
        text: "As violações da Lei da IA e do PDPL estão sujeitas a sanções administrativas, incluindo multas, suspensão de sistemas ou serviços e outras medidas de aplicação. A fiscalização é liderada pelo Ministério da Segurança Pública (A05) em conjunto com os reguladores setoriais.",
      },
      note: {
        title: "Orientações de aplicação",
        text: "O Decreto de aplicação 142/2026/ND-CP foi publicado em 30.04.2026 (em vigor desde 01.05.2026). Acompanhe as novas orientações à medida que forem publicadas — os modelos de classificação e os formulários de notificação podem ser atualizados. Subscreva as atualizações.",
      },
      steps: [
        "Classifique cada sistema de IA por nível de risco — antes do lançamento para os novos sistemas, até 01.03.2027 para os sistemas já em funcionamento.",
        "Notifique os sistemas de risco médio e elevado ao regulador e guarde o registo da classificação.",
        "Atualize os avisos de privacidade e os fluxos de consentimento para que o consentimento seja a principal base jurídica ao abrigo do PDPL.",
        "Prepare avaliações de impacto e um processo para os direitos dos titulares dos dados: acusar receção no prazo de 2 dias úteis e responder no prazo de 7 a 10 dias úteis.",
        "Se trata dados sensíveis, implemente o consentimento explícito — incluindo para dados de comportamento online, imagens de documentos de identificação e credenciais de conta.",
      ],
    },
    ru: {
      intro:
        "Com base nas suas respostas, eis a sua posição indicativa ao abrigo da Lei Federal n.º 243-FZ sobre Inteligência Artificial (adotada em 26.07.2026) e da Lei Federal n.º 152-FZ sobre dados pessoais.",
      verdicts: {
        high: {
          label: "Provável risco elevado",
          detail:
            "Introduzir IA em produtos ou serviços destinados a clientes, combinada com o tratamento de dados pessoais, implica a aplicação integral da 152-FZ, a verificação da aplicabilidade de um regime jurídico experimental (EPR) e a preparação da marcação de conteúdos de IA antes de 01.03.2027.",
        },
        limited: {
          label: "Risco limitado (transparência exigida)",
          detail:
            "Cria conteúdos de IA ou planeia produtos de IA destinados a clientes. As regras de marcação de conteúdos de IA (art. 9.º da 243-FZ) entram em vigor em 01.03.2027 — até essa data, a marcação é um direito do utilizador, não uma obrigação.",
        },
        minimal: {
          label: "Risco mínimo",
          detail:
            "As suas respostas não revelaram fatores que acionem requisitos acrescidos. Os deveres principais relacionam-se com a 152-FZ, se tratar dados pessoais; a formação do pessoal em IA é uma prática recomendada.",
        },
      },
      obligations: {
        fz152: {
          title: "152-FZ — dados pessoais",
          desc: "A lei aplica-se na íntegra: consentimentos dos titulares dos dados, notificação ao Roskomnadzor (registo de operadores), localização das bases de dados dos cidadãos da Federação Russa e uma política de tratamento de dados pessoais atualizada.",
        },
        marking: {
          title: "243-FZ, art. 9.º — marcação de conteúdos de IA",
          desc: "As regras de marcação de conteúdos de IA entram em vigor em 01.03.2027 — até essa data, a marcação é um direito do utilizador, não uma obrigação. O projeto de alterações n.º 131978-8 já foi apresentado à Duma Estatal — prepare atempadamente a sua mecânica de marcação.",
        },
        epr: {
          title: "EPR — regimes jurídicos experimentais",
          desc: "Os EPR para a IA são estabelecidos por atos do Governo. Verifique se o seu produto está abrangido pelos EPR existentes e acompanhe os novos regimes.",
        },
        training: {
          title: "Formação do pessoal em IA",
          desc: "Formar o pessoal para trabalhar com IA é uma prática recomendada: reduz o risco de erros e fugas de informação e prepara a equipa para a marcação de conteúdos de IA.",
        },
      },
      fines: {
        title: "Exposição a sanções",
        text: "As violações dos requisitos da 152-FZ implicam responsabilidade administrativa: multas por consentimentos em falta, deficiências na política e omissão da notificação ao Roskomnadzor. A partir de 01.03.2027, as plataformas com mais de 500 mil utilizadores diários da Rússia deverão proporcionar a possibilidade de marcar conteúdos de IA, mantendo-se a marcação como um direito do utilizador; só se tornará obrigatória para os desenvolvedores de grandes modelos fundacionais caso seja aprovado o projeto de lei n.º 131978-8 — construir a mecânica de marcação atempadamente reduz o risco de sanções.",
      },
      note: {
        title: "Um bónus bem-vindo",
        text: "Uma preparação cuidada da marcação proporciona uma vantagem reputacional: a transparência sobre a utilização de IA aumenta a confiança de clientes e parceiros.",
      },
      steps: [
        "Elabore um registo dos sistemas de IA e dos processos de tratamento de dados pessoais.",
        "Verifique os EPR existentes e avalie se se aplicam ao seu produto.",
        "Prepare a mecânica de marcação de conteúdos de IA antes de 01.03.2027 (art. 9.º da 243-FZ).",
        "Atualize a política de tratamento de dados pessoais, os formulários de consentimento e a notificação ao Roskomnadzor.",
        "Lance a formação do pessoal em IA e registe as conclusões.",
      ],
    },
    kr: {
      intro:
        "Com base nas suas respostas, eis a sua posição indicativa sob a AI Basic Act da Coreia (Framework Act on the Development of AI and Establishment of a Trust Base, Law No. 20676 — em vigor desde 22.01.2026).",
      verdicts: {
        high: {
          label: "Provável IA de alto impacto",
          detail:
            "Sua IA é usada em uma área que a lei trata como de alto impacto (saúde, energia, transporte, contratação, biometria e outras nomeadas no decreto de execução). Desde a implantação, você deve adotar medidas de segurança e confiabilidade: explicação significativa dos resultados, um plano de proteção ao usuário, supervisão humana, documentação e uma avaliação de impacto sobre direitos fundamentais.",
        },
        limited: {
          label: "Risco limitado (transparência e rotulagem)",
          detail:
            "Você interage com usuários por meio de IA generativa ou publica conteúdos gerados por IA. A lei exige aviso prévio de que a IA é usada e identificação clara dos conteúdos gerados por IA — incluindo conteúdos difíceis de distinguir de criações humanas.",
        },
        minimal: {
          label: "Risco mínimo",
          detail:
            "Nas suas respostas não há gatilhos de alto impacto ou de transparência. Os deveres básicos continuam valendo: um inventário de IA atualizado, cooperação com as medidas do governo e acompanhamento do decreto de execução e das diretrizes do MSIT.",
        },
      },
      obligations: {
        notice: {
          title: "Aviso prévio sobre o uso de IA (art. 31)",
          desc: "Fornecedores de IA generativa e de alto impacto devem informar os usuários antecipadamente que o produto ou serviço usa IA. O aviso deve ser claro e estar posicionado onde os usuários realmente veem.",
        },
        labeling: {
          title: "Rotulagem de conteúdos gerados por IA",
          desc: "Quando som, imagem ou vídeo gerado por IA for difícil de distinguir de conteúdo feito por humanos, você deve avisar os usuários com clareza — e, quando exigido, aplicar marcação legível por máquina à saída da IA generativa.",
        },
        highImpact: {
          title: "Avaliação de IA de alto impacto e medidas de segurança",
          desc: "Antes de implantar IA em uma área de alto impacto, faça a autoavaliação de impacto (você pode pedir ao MSIT que avalie). Depois mantenha: explicação significativa dos resultados e dos critérios, um resumo dos dados de treinamento, um plano de proteção ao usuário, supervisão humana e documentação.",
        },
        agent: {
          title: "Agente doméstico (국내대리인)",
          desc: "Empresas estrangeiras sem escritório na Coreia devem nomear um agente doméstico se ultrapassarem os limiares: receita total acima de 1 trilhão de wones, receita de serviços de IA acima de 10 bilhões de wones ou mais de 1 milhão de usuários ativos diários médios na Coreia.",
        },
        safety: {
          title: "Gestão de riscos de IA de alto desempenho",
          desc: "Sistemas treinados com poder computacional de 10^26 FLOPs ou mais podem precisar de um plano de gestão de riscos e de medidas de proteção ao usuário, com resultados reportados ao MSIT.",
        },
      },
      fines: {
        title: "Multas sob a AI Basic Act",
        text: "Multas administrativas de até 30 milhões de wones por não informar os usuários, não nomear um agente doméstico ou ignorar ordens de correção. As multas começam a ser aplicadas após um período de carência de um ano (a partir de janeiro de 2027) — corrija o básico agora.",
      },
      note: {
        title: "Por que agir agora",
        text: "A lei está em vigor desde 22.01.2026 e o decreto de execução detalha a lista de alto impacto e os limiares. Estar documentado e com autoavaliação feita é a proteção mais barata enquanto o MSIT e a PIPC publicam as diretrizes detalhadas.",
      },
      steps: [
        "Liste todos os sistemas e serviços de IA que você fornece à Coreia ou que afetam usuários na Coreia, com um responsável interno.",
        "Verifique cada caso de uso contra as áreas de alto impacto (saúde, energia, transporte, contratação, biometria) e registre a avaliação.",
        "Adicione avisos prévios de uso de IA e rótulos de conteúdo de IA às funcionalidades generativas (art. 31).",
        "Se você não tem escritório na Coreia e atende a Coreia em escala, verifique os limiares do agente doméstico e nomeie um, se necessário.",
        "Monte uma rotina leve de acompanhamento das diretrizes do MSIT e das atualizações do decreto de execução.",
      ],
    },
    jp: {
      intro:
        "Com base nas suas respostas, eis a sua posição indicativa sob a AI Promotion Act do Japão (Act No. 74 of 2025, em vigor desde 04.06.2025) e a APPI.",
      verdicts: {
        high: {
          label: "Elevado — foco na APPI",
          detail:
            "Você trata dados pessoais no Japão e seus sistemas tomam decisões automatizadas significativas. A AI Promotion Act em si não tem sanções, mas a APPI se aplica integralmente: limites de finalidade, divulgação dos dados retidos e tratamento cuidadoso das decisões automatizadas. Documente as duas camadas.",
        },
        limited: {
          label: "Risco limitado (transparência flexível)",
          detail:
            "Você usa IA generativa com usuários no Japão. A AI Promotion Act pede que as empresas cooperem com as medidas do governo; as AI Guidelines for Business estabelecem práticas flexíveis de transparência — informe os usuários sobre o uso de IA e rotule os conteúdos de IA quando viável.",
        },
        minimal: {
          label: "Risco mínimo",
          detail:
            "Nas suas respostas não há gatilhos da APPI ou de transparência. Mantenha a higiene básica: um inventário de IA, orientação ao pessoal e acompanhamento do futuro Plano Básico de IA.",
        },
      },
      obligations: {
        act74: {
          title: "Act No. 74 — dever de cooperar",
          desc: "Espera-se que as empresas façam esforços razoáveis para cooperar com as medidas governamentais de IA. Não há sanções, mas a divulgação pública dos nomes é possível em caso de violações significativas de direitos — cooperação e documentação são proteção reputacional.",
        },
        guidelines: {
          title: "AI Guidelines for Business (soft law)",
          desc: "As diretrizes intersetoriais do governo definem práticas de governança: uma política de IA, revisão de casos de uso, avaliação de riscos e transparência. São voluntárias — mas são a referência que reguladores e tribunais consultam.",
        },
        appi: {
          title: "APPI — dados pessoais em IA",
          desc: "O tratamento de dados pessoais por meio de IA exige uma finalidade lícita, aviso, medidas de segurança, comunicação de incidentes à PPC e direitos de divulgação/correção. Para treinamento, prefira dados anonimizados ou tratados de forma pseudonimizada e documente a base.",
        },
        transparency: {
          title: "Transparência flexível para conteúdos de IA",
          desc: "Informe os usuários quando interagirem com IA e rotule os conteúdos gerados por IA quando prático — alinhado às AI Guidelines for Business.",
        },
      },
      fines: {
        title: "Exposição a sanções",
        text: "A AI Promotion Act não tem multas. A APPI tem: ordens da PPC, sanções publicadas e responsabilidade criminal por roubo ou uso indevido de bancos de dados. A publicidade das infrações é, em si, um risco de negócio no Japão.",
      },
      note: {
        title: "O que muda a seguir",
        text: "O governo está finalizando o Plano Básico de IA e atualizando as AI Guidelines for Business. O Japão seguirá priorizando a inovação — construa uma camada leve de governança documentada e revise-a quando o Plano for publicado.",
      },
      steps: [
        "Mantenha um inventário de sistemas e usos de IA, com responsáveis.",
        "Atualize sua política de privacidade e avisos para cobrir o tratamento de dados pessoais por IA (APPI).",
        "Adote a autoavaliação das AI Guidelines for Business e guarde o registro.",
        "Adicione divulgações flexíveis de IA e rótulos de conteúdo para as funcionalidades generativas.",
        "Acompanhe o Plano Básico de IA e as orientações da PPC; atualize sua política quando mudarem.",
      ],
    },
    id: {
      intro:
        "Com base nas suas respostas, eis a sua posição indicativa sob a Lei PDP da Indonésia (Law 27/2022, em vigor desde 17.10.2024), o seu regulamento de implementação GR 33/2026 e as regras de registro como PSE.",
      verdicts: {
        high: {
          label: "Risco elevado (PDP)",
          detail:
            "Você trata dados pessoais e realiza decisões automatizadas ou perfilamento com efeitos significativos. Os titulares de dados podem se opor a decisões exclusivamente automatizadas (art. 10), e o GR 33/2026 detalha DPIAs, DPOs e avaliações de impacto para novas tecnologias — a IA é explicitamente citada.",
        },
        limited: {
          label: "Risco limitado",
          detail:
            "Você trata dados pessoais ou publica conteúdos gerados por IA. Os deveres da PDP se aplicam integralmente: bases legais, avisos, segurança, notificação de incidentes em até 72 horas — e registro como PSE se você opera um sistema eletrônico.",
        },
        minimal: {
          label: "Risco mínimo",
          detail:
            "Nas suas respostas não há gatilhos de dados pessoais ou de transparência. Ainda assim, verifique o registro como PSE do seu site ou aplicativo e acompanhe o GR 33/2026 (em vigor desde 16.01.2027).",
        },
      },
      obligations: {
        pdp: {
          title: "Deveres centrais da Lei PDP",
          desc: "Em vigor desde 17.10.2024: bases legais de tratamento, avisos de privacidade, direitos dos titulares (acesso, correção, exclusão, oposição), medidas de segurança e prestação de contas. Extraterritorial — abrange tratamentos realizados fora da Indonésia com efeitos jurídicos na Indonésia.",
        },
        pse: {
          title: "Registro como PSE",
          desc: "Provedores de sistemas eletrônicos que atendem à Indonésia devem se registrar como PSE (marco do GR 71/2019). A falta de registro é punida com bloqueio — verifique primeiro seu status de registro.",
        },
        dpiadpo: {
          title: "DPIA e DPO",
          desc: "Para tratamentos em larga escala ou de alto risco (o GR 33/2026 cita IA e aprendizado de máquina como \"novas tecnologias\"), realize uma avaliação de impacto à proteção de dados (DPIA) e nomeie um DPO quando exigido.",
        },
        adm: {
          title: "Direito de se opor a decisões automatizadas (art. 10)",
          desc: "Os titulares de dados podem rejeitar decisões tomadas exclusivamente por meios automatizados, incluindo perfilamento com efeitos jurídicos ou significativos. Ofereça um caminho de revisão humana e documente-o.",
        },
        breach: {
          title: "Notificação de incidentes em 72 horas",
          desc: "Notifique as pessoas afetadas e a autoridade em até 72 horas após a violação ser constatada com certeza — mesmo uma única pessoa afetada deve ser notificada. Prepare o modelo agora.",
        },
        aiEthics: {
          title: "Ética de IA (Circular SE 9/2023, voluntária)",
          desc: "A Indonésia não tem lei vinculante de IA; a circular do Komdigi estabelece princípios de ética voluntários. Segui-los é uma proteção reputacional de baixo custo enquanto não existem regras vinculantes.",
        },
      },
      fines: {
        title: "Exposição a sanções",
        text: "Multas administrativas de até 2% da receita anual (receita bruta segundo o GR 33/2026), além de advertências, suspensão e ordens de exclusão; responsabilidade criminal por divulgação ilícita e roubo de dados. A fiscalização está migrando para a nova autoridade supervisora.",
      },
      note: {
        title: "Cronograma do GR 33/2026",
        text: "O regulamento de implementação foi promulgado em 16.07.2026 e entra em vigor em 16.01.2027 — construa os modelos de DPIA, DPO e notificação de incidentes antes dessa data para evitar retrabalho.",
      },
      steps: [
        "Mapeie o tratamento de dados pessoais indonésios e suas bases legais.",
        "Verifique o registro como PSE de cada sistema eletrônico que atende à Indonésia.",
        "Acrescente o caminho de oposição a decisões automatizadas (art. 10) aos seus processos.",
        "Prepare o modelo de notificação de incidentes em 72 horas e a lista de contatos.",
        "Elabore uma DPIA e nomeie ou revise o DPO antes que o GR 33/2026 entre em vigor.",
      ],
    },
    br: {
      intro:
        "Com base nas suas respostas, eis a sua posição indicativa sob a LGPD do Brasil (Lei 13.709/2018) e o projeto de lei de IA PL 2338/2023, ainda pendente.",
      verdicts: {
        high: {
          label: "Risco elevado (LGPD)",
          detail:
            "Você trata dados pessoais e toma decisões automatizadas que afetam pessoas. A LGPD garante o direito de pedir revisão de decisões tomadas exclusivamente com base em tratamento automatizado (art. 20) — e a ANPD já restringe o treinamento de IA com dados pessoais sem base legal válida.",
        },
        limited: {
          label: "Risco limitado",
          detail:
            "Você trata dados pessoais, treina modelos com dados ou usa IA em áreas sensíveis. Os princípios e as bases legais da LGPD e a fiscalização da ANPD valem hoje; o PL 2338/2023 acrescentará uma camada de IA baseada em risco quando for sancionado.",
        },
        minimal: {
          label: "Risco mínimo",
          detail:
            "Nas suas respostas não há gatilhos de dados pessoais. Mantenha um inventário de IA bem organizado e acompanhe a tramitação do PL 2338/2023 na Câmara dos Deputados.",
        },
      },
      obligations: {
        lgpd: {
          title: "Deveres centrais da LGPD",
          desc: "Bases legais para cada tratamento, avisos de privacidade, direitos dos titulares, medidas de segurança e de incidentes, encarregado (DPO) quando exigido. A ANPD aplica sanções desde 01.08.2021.",
        },
        review: {
          title: "Art. 20 — revisão de decisões automatizadas",
          desc: "As pessoas podem pedir revisão de decisões tomadas exclusivamente com base no tratamento automatizado dos seus dados (crédito, pontuação, acesso). Ofereça o caminho, os critérios e um revisor humano — e documente os resultados.",
        },
        train: {
          title: "Base legal para treinamento de IA",
          desc: "A ANPD já restringiu o treinamento de IA com dados pessoais de brasileiros sem base legal válida (caso Meta, 2024). Mapeie seus dados de treinamento, escolha a base e guarde os registros.",
        },
        pl2338: {
          title: "Preparação para o PL 2338/2023",
          desc: "O projeto de lei de IA (aprovado pelo Senado em 10.12.2024) está na Câmara dos Deputados. O texto do Senado segue a lógica de risco da UE: proibições, deveres para IA de alto risco, avaliações de impacto e um sistema nacional coordenado pela ANPD. Construa uma vez só — reaproveite o trabalho do EU AI Act para o Brasil.",
        },
        anpd: {
          title: "Fiscalização pela ANPD",
          desc: "Multas de até 2% da receita, com teto de R$ 50 milhões por infração, advertências públicas, bloqueio e suspensões parciais. As orientações da ANPD sobre IA apontam a direção a seguir.",
        },
      },
      fines: {
        title: "Exposição a sanções",
        text: "As sanções da LGPD estão em vigor: até 2% da receita (teto de R$ 50 milhões) por violação. O projeto de lei de IA pendente replica essa escala para violações de IA. Documentação é sua principal defesa.",
      },
      note: {
        title: "Acompanhe a votação na Câmara",
        text: "No fim de 2026, o PL 2338/2023 aguarda o relatório do relator em uma comissão especial. Se você vende para o Brasil, alinhe agora seu trabalho com a LGPD às classes de risco do projeto — a sobreposição com o EU AI Act é grande.",
      },
      steps: [
        "Mapeie as bases legais da LGPD para cada uso de IA, incluindo dados de treinamento.",
        "Implemente o caminho de revisão de decisões automatizadas do art. 20 com um revisor humano designado.",
        "Atualize os avisos de privacidade para cobrir funcionalidades de IA e perfilamento.",
        "Registre ou confirme o encarregado (DPO) e os canais de contato com a ANPD.",
        "Faça a classificação de risco dos seus usos de IA conforme o texto do Senado para se antecipar ao PL 2338/2023.",
      ],
    },
    mx: {
      intro:
        "Com base nas suas respostas, eis a sua posição indicativa sob a nova LFPDPPP do México (publicada no DOF em 20.03.2025, em vigor desde 21.03.2025).",
      verdicts: {
        high: {
          label: "Risco elevado (LFPDPPP)",
          detail:
            "Você trata dados pessoais e realiza tratamento automatizado com efeitos jurídicos ou significativos. Os titulares podem se opor a esse tratamento (art. 26) — ofereça uma alternativa humana e documente-a. O órgão fiscalizador é a Secretaría Anticorrupción y Buen Gobierno (o INAI foi extinto).",
        },
        limited: {
          label: "Risco limitado",
          detail:
            "Você trata dados pessoais ou usa dados pessoais em IA. O novo regime se aplica: princípios, aviso de privacidade, direitos ARCO, medidas de segurança — e o treinamento de IA deve permanecer dentro das finalidades do aviso.",
        },
        minimal: {
          label: "Risco mínimo",
          detail:
            "Nas suas respostas não há gatilhos de dados. Mantenha um inventário organizado e acompanhe as regras secundárias da nova LFPDPPP à medida que forem publicadas.",
        },
      },
      obligations: {
        lfpdppp: {
          title: "Deveres da nova LFPDPPP",
          desc: "Em vigor desde 21.03.2025: licitude, limitação de finalidade, consentimento, qualidade dos dados, medidas de segurança e prestação de contas. A lei de 2010 foi revogada — atualize seus documentos para a nova redação.",
        },
        adm: {
          title: "Oposição ao tratamento automatizado (art. 26)",
          desc: "As pessoas podem se opor a tratamento automatizado que produza efeitos jurídicos ou afete significativamente seus interesses, direitos ou liberdades. Ofereça uma alternativa manual e registre as oposições.",
        },
        ainotice: {
          title: "Treinamento de IA dentro das finalidades do aviso",
          desc: "Usar dados pessoais para treinamento ou implantação de IA deve se enquadrar nas finalidades declaradas no aviso de privacidade; uma finalidade diferente exige novo consentimento. Atualize os avisos para as funcionalidades de IA.",
        },
        arco: {
          title: "Direitos ARCO + contato designado",
          desc: "Pedidos de acesso, retificação, cancelamento e oposição devem ser respondidos dentro dos prazos legais; designe a pessoa ou o departamento responsável por eles.",
        },
        regime: {
          title: "Sanções no novo regime",
          desc: "A Secretaría Anticorrupción y Buen Gobierno fiscaliza: multas administrativas de até 320,000 UMA (cerca de MX$36 milhões), até o dobro para dados sensíveis, além de advertências públicas.",
        },
      },
      fines: {
        title: "Exposição a sanções",
        text: "As multas são contadas em UMA (até 320,000 UMA; violações envolvendo dados sensíveis, até o dobro), com admoestações públicas. O México não tem lei específica de IA — as regras de dados são o caminho de fiscalização.",
      },
      note: {
        title: "Sem lei de IA — por enquanto",
        text: "O México não tem lei de IA; a LFPDPPP não define IA. Mas a oposição a decisões automatizadas e os limites de finalidade fazem da proteção de dados a camada prática de conformidade em IA. Acompanhe as disposições secundárias da lei e as diretrizes da Secretaria.",
      },
      steps: [
        "Atualize o aviso de privacidad para cobrir o uso de IA e a nova redação da lei.",
        "Acrescente o caminho de oposição do art. 26 para tratamento automatizado, com uma alternativa manual.",
        "Mapeie os dados de treinamento de IA nas finalidades do aviso; obtenha novo consentimento quando as finalidades diferirem.",
        "Designe quem trata os pedidos ARCO e verifique os prazos legais de resposta.",
        "Assine as atualizações sobre as diretrizes da Secretaría e as disposições secundárias.",
      ],
    },
  },
};
