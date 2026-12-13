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
        "Responda a um breve questionário e obtenha um mapa indicativo das suas obrigações ao abrigo do Regulamento IA da UE (AI Act), da Lei da IA e do PDPL do Vietname, ou da Lei 243-FZ da Rússia — com um parecer de risco, prazos e próximos passos recomendados.",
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
          "Um PDF personalizado com base nas suas respostas: o mapa completo das obrigações, um calendário de prazos ajustado à sua data de lançamento e um plano de ação pronto para a sua equipa. O relatório inclui um cupão para o kit completo — na prática, paga o próprio preço.",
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
          desc: "As regras de marcação de conteúdos de IA entram em vigor em 01.03.2027 — até essa data, a marcação é um direito do utilizador, não uma obrigação. Estão já em discussão alterações legislativas — prepare atempadamente a sua mecânica de marcação.",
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
        text: "As violações dos requisitos da 152-FZ implicam responsabilidade administrativa: multas por consentimentos em falta, deficiências na política e omissão da notificação ao Roskomnadzor. A partir de 01.03.2027, a marcação de conteúdos de IA torna-se obrigatória — construir a mecânica de marcação atempadamente reduz o risco de sanções.",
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
  },
};
