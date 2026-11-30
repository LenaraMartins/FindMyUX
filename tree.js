const ARVORE = {
 "fases": [
  {
   "slug": "descoberta",
   "nome": "Descoberta",
   "cor": "#3B7A1E",
   "objetivos": [
    {
     "objetivo": "Entender o contexto real e as necessidades dos usuários",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você tem acesso a observar os usuários no ambiente real deles (casa, trabalho, etc.)?",
         "resposta": "Sim, consigo ir a campo"
        }
       ],
       "metodoTexto": "Entrevista Contextual (Contextual Inquiry)",
       "metodoIds": [
        "entrevista-contextual-contextual-inquiry-2"
       ],
       "justificativa": "Observação + entrevista no ambiente natural do usuário geram os insights mais ricos sobre contexto real de uso."
      },
      {
       "passos": [
        {
         "pergunta": "Você tem acesso a observar os usuários no ambiente real deles (casa, trabalho, etc.)?",
         "resposta": "Não, só consigo conversar remotamente ou em grupo"
        }
       ],
       "metodoTexto": "Focus Group de Usabilidade",
       "metodoIds": [
        "focus-group-de-usabilidade-6"
       ],
       "justificativa": "Quando não há acesso ao ambiente real, um grupo de discussão ainda capta percepções e necessidades coletivas."
      }
     ]
    },
    {
     "objetivo": "Entender como as pessoas usam algo parecido ao longo do tempo (uso longitudinal)",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Diary Study",
       "metodoIds": [
        "diary-study-48"
       ],
       "justificativa": "É o único método pensado para captar mudança de comportamento e padrões de uso ao longo de dias/semanas."
      }
     ]
    }
   ]
  },
  {
   "slug": "exploracao",
   "nome": "Exploração (Lo-Fi)",
   "cor": "#1F5FCC",
   "objetivos": [
    {
     "objetivo": "Validar a organização de conteúdo/menus (arquitetura de informação)",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você já tem uma proposta de estrutura de menu para testar, ou está criando as categorias do zero?",
         "resposta": "Já tenho uma proposta de estrutura"
        }
       ],
       "metodoTexto": "Tree Testing",
       "metodoIds": [
        "tree-testing-10"
       ],
       "justificativa": "Tree Testing isola problemas de nomenclatura/estrutura em uma árvore de navegação já proposta, sem interferência visual."
      },
      {
       "passos": [
        {
         "pergunta": "Você já tem uma proposta de estrutura de menu para testar, ou está criando as categorias do zero?",
         "resposta": "Estou criando as categorias do zero"
        }
       ],
       "metodoTexto": "Card Sorting",
       "metodoIds": [
        "card-sorting-11"
       ],
       "justificativa": "Card Sorting é o método indicado para definir ou validar como agrupar conteúdo em categorias com base em dados reais de usuários."
      }
     ]
    },
    {
     "objetivo": "Verificar se o fluxo é fácil de aprender para um usuário novo",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você consegue reunir várias pessoas (desenvolvedores, especialistas, talvez usuários) na mesma sessão, ou prefere algo mais rápido, com poucas pessoas avaliando sozinhas?",
         "resposta": "Consigo reunir várias pessoas na mesma sessão"
        }
       ],
       "metodoTexto": "Pluralistic Walkthrough",
       "metodoIds": [
        "pluralistic-walkthrough-15"
       ],
       "justificativa": "Reúne diferentes perspectivas (equipe e usuários) na mesma sessão, gerando alinhamento direto sobre o que é ou não intuitivo para um novo usuário."
      },
      {
       "passos": [
        {
         "pergunta": "Você consegue reunir várias pessoas (desenvolvedores, especialistas, talvez usuários) na mesma sessão, ou prefere algo mais rápido, com poucas pessoas avaliando sozinhas?",
         "resposta": "Prefiro algo mais rápido, com poucas pessoas avaliando sozinhas"
        }
       ],
       "metodoTexto": "Cognitive Walkthrough",
       "metodoIds": [
        "cognitive-walkthrough-14"
       ],
       "justificativa": "Simula o raciocínio de um novo usuário passo a passo, sem precisar organizar uma sessão colaborativa com várias pessoas."
      }
     ]
    },
    {
     "objetivo": "Testar uma ideia de interação que ainda não existe tecnicamente (ex.: IA conversacional)",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Wizard of Oz Testing",
       "metodoIds": [
        "wizard-of-oz-testing-4"
       ],
       "justificativa": "Permite validar a interação simulando o sistema com um humano nos bastidores, sem precisar desenvolvê-lo de verdade."
      }
     ]
    },
    {
     "objetivo": "Obter feedback informal e rápido, com poucos recursos",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você tem acesso a pessoas parecidas com seus usuários-alvo, mesmo que informalmente (café, evento)?",
         "resposta": "Sim, consigo abordar público parecido com o usuário-alvo"
        }
       ],
       "metodoTexto": "Guerrilla Usability Testing",
       "metodoIds": [
        "guerrilla-usability-testing-50"
       ],
       "justificativa": "Testes rápidos e informais em espaços públicos são ideais para validações iniciais com poucos recursos."
      },
      {
       "passos": [
        {
         "pergunta": "Você tem acesso a pessoas parecidas com seus usuários-alvo, mesmo que informalmente (café, evento)?",
         "resposta": "Não, só tenho colegas de trabalho disponíveis"
        }
       ],
       "metodoTexto": "Hallway Testing",
       "metodoIds": [
        "hallway-testing-51"
       ],
       "justificativa": "Mesmo não sendo usuários-alvo, colegas conseguem identificar erros óbvios rapidamente e a custo quase zero."
      }
     ]
    }
   ]
  },
  {
   "slug": "refinamento",
   "nome": "Refinamento (Protótipo)",
   "cor": "#C9990A",
   "objetivos": [
    {
     "objetivo": "Encontrar problemas de usabilidade de forma rápida e barata, por inspeção",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você tem acesso a especialistas em UX/IHC para fazer a inspeção?",
         "resposta": "Sim, e minha equipe já precisa seguir um checklist ou norma específica (ex.: um guia interno, uma norma de acessibilidade)"
        }
       ],
       "metodoTexto": "Outros Checklists de Inspeção (Ergolist, Consistency, Standards, FUI)",
       "metodoIds": [
        "outros-checklists-de-inspecao-ergolist-consistency-standards-fui-19"
       ],
       "justificativa": "Quando há uma norma ou checklist obrigatório a seguir, ele estrutura e padroniza a inspeção melhor que uma heurística genérica (exemplos: Ergolist, WCAG, MoLIC)."
      },
      {
       "passos": [
        {
         "pergunta": "Você tem acesso a especialistas em UX/IHC para fazer a inspeção?",
         "resposta": "Sim, mas não tenho uma norma específica — quero uma inspeção geral"
        }
       ],
       "metodoTexto": "Avaliação Heurística + Heurísticas de Shneiderman (8 Regras de Ouro)",
       "metodoIds": [
        "avaliacao-heuristica-13",
        "heuristicas-de-shneiderman-8-regras-de-ouro-18"
       ],
       "justificativa": "As duas são conjuntos de heurísticas equivalentes para uma inspeção geral — a diferença é mais de tradição da equipe do que de resultado. A Avaliação Heurística de Nielsen é a mais usada e documentada (encontra cerca de 75% dos problemas de usabilidade); as 8 Regras de Ouro de Shneiderman cobrem princípios semelhantes com outra organização. Pode usar qualquer uma das duas, ou as duas juntas."
      },
      {
       "passos": [
        {
         "pergunta": "Você tem acesso a especialistas em UX/IHC para fazer a inspeção?",
         "resposta": "Não tenho especialistas, só usuários reais disponíveis"
        }
       ],
       "metodoTexto": "Think-Aloud Protocol (TAP)",
       "metodoIds": [
        "think-aloud-protocol-tap-0"
       ],
       "justificativa": "Sem especialistas disponíveis, um teste com poucos usuários reais usando think-aloud já revela boa parte dos problemas de usabilidade."
      }
     ]
    },
    {
     "objetivo": "Prever o tempo de execução de uma tarefa sem testar usuários reais",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "GOMS / KLM",
       "metodoIds": [
        "goms-klm-17"
       ],
       "justificativa": "Modelos preditivos (Goals, Operators, Methods, Selection) estimam tempo de tarefa por modelagem, sem precisar recrutar usuários — muito usado em sistemas críticos e repetitivos."
      }
     ]
    },
    {
     "objetivo": "Cobrir mais ângulos de uso combinando diferentes perspectivas de avaliação (novato, especialista, PcD)",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Prefere reunir todo mundo (desenvolvedores, especialistas e usuários) numa mesma sessão, ou ter avaliadores individuais analisando sozinhos, cada um simulando um tipo de usuário?",
         "resposta": "Reunir todo mundo numa mesma sessão colaborativa"
        }
       ],
       "metodoTexto": "Pluralistic Walkthrough",
       "metodoIds": [
        "pluralistic-walkthrough-15"
       ],
       "justificativa": "Reúne diferentes perspectivas na mesma sessão, gerando alinhamento direto entre equipe e usuários."
      },
      {
       "passos": [
        {
         "pergunta": "Prefere reunir todo mundo (desenvolvedores, especialistas e usuários) numa mesma sessão, ou ter avaliadores individuais analisando sozinhos, cada um simulando um tipo de usuário?",
         "resposta": "Avaliadores individuais, cada um simulando um tipo de usuário"
        }
       ],
       "metodoTexto": "Perspective-Based Inspection",
       "metodoIds": [
        "perspective-based-inspection-16"
       ],
       "justificativa": "Amplia a cobertura de problemas fazendo cada avaliador assumir um papel diferente (novato, especialista, PcD), sem precisar reunir todo mundo ao mesmo tempo."
      }
     ]
    },
    {
     "objetivo": "Entender o raciocínio do usuário ao executar tarefas (o 'porquê' dos erros)",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Como prefere coletar o raciocínio do usuário?",
         "resposta": "Presencial, o usuário verbaliza sozinho enquanto executa"
        }
       ],
       "metodoTexto": "Think-Aloud Protocol (TAP)",
       "metodoIds": [
        "think-aloud-protocol-tap-0"
       ],
       "justificativa": "Padrão-ouro para captar o raciocínio do usuário em tempo real, com controle total do ambiente."
      },
      {
       "passos": [
        {
         "pergunta": "Como prefere coletar o raciocínio do usuário?",
         "resposta": "Presencial, em dupla, para verbalização mais natural"
        }
       ],
       "metodoTexto": "Co-discovery / Paired Testing",
       "metodoIds": [
        "co-discovery-paired-testing-3"
       ],
       "justificativa": "Dois participantes colaborando reduzem a artificialidade do think-aloud individual."
      },
      {
       "passos": [
        {
         "pergunta": "Como prefere coletar o raciocínio do usuário?",
         "resposta": "O usuário verbaliza só depois, revendo a gravação (não quero interferir na execução)"
        }
       ],
       "metodoTexto": "Retrospective Think-Aloud (RTA)",
       "metodoIds": [
        "retrospective-think-aloud-rta-1"
       ],
       "justificativa": "Não interfere no desempenho da tarefa em si, ao custo de depender da memória do participante."
      },
      {
       "passos": [
        {
         "pergunta": "Como prefere coletar o raciocínio do usuário?",
         "resposta": "Precisa ser remoto, mas com facilitador"
        }
       ],
       "metodoTexto": "Teste Remoto Moderado",
       "metodoIds": [
        "teste-remoto-moderado-8"
       ],
       "justificativa": "Mantém a riqueza de sondagem do think-aloud, mas com flexibilidade geográfica via videoconferência."
      }
     ]
    },
    {
     "objetivo": "Complementar qualquer um dos testes acima com a percepção subjetiva do usuário logo depois",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Entrevista Pós-Teste",
       "metodoIds": [
        "entrevista-pos-teste-5"
       ],
       "justificativa": "Método complementar (não excludente): captura frustrações e sugestões que a observação sozinha não revela, e é rápido de aplicar após qualquer sessão."
      }
     ]
    },
    {
     "objetivo": "Avaliar a clareza visual/primeira impressão de uma tela específica",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Five-Second Test",
       "metodoIds": [
        "five-second-test-9"
       ],
       "justificativa": "Método rápido e barato para avaliar hierarquia visual e primeira impressão de uma tela isolada."
      }
     ]
    },
    {
     "objetivo": "Verificar se o primeiro clique do usuário está correto",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "First Click Test",
       "metodoIds": [
        "first-click-test-12"
       ],
       "justificativa": "O primeiro clique correto prediz cerca de 87% de sucesso na tarefa (Tullis & Albert)."
      }
     ]
    },
    {
     "objetivo": "Avaliar acessibilidade da interface",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você quer uma primeira verificação ampla de conformidade, ou já quer aprofundar testando com uma tecnologia assistiva real (leitor de tela)?",
         "resposta": "Uma primeira verificação ampla de conformidade"
        }
       ],
       "metodoTexto": "Auditoria WCAG (A/AA/AAA)",
       "metodoIds": [
        "auditoria-wcag-a-aa-aaa-40"
       ],
       "justificativa": "Cobre conformidade geral com as diretrizes de acessibilidade e é o ponto de partida padrão antes de aprofundar em uma tecnologia assistiva específica."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer uma primeira verificação ampla de conformidade, ou já quer aprofundar testando com uma tecnologia assistiva real (leitor de tela)?",
         "resposta": "Aprofundar testando com uma tecnologia assistiva real"
        }
       ],
       "metodoTexto": "Screen Reader Testing",
       "metodoIds": [
        "screen-reader-testing-41"
       ],
       "justificativa": "Valida diretamente a compatibilidade da interface com leitores de tela (NVDA, JAWS, VoiceOver), indo além da conformidade genérica da auditoria WCAG."
      }
     ]
    },
    {
     "objetivo": "Medir o esforço mental (carga cognitiva) ao realizar tarefas",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "NASA-TLX",
       "metodoIds": [
        "nasa-tlx-25"
       ],
       "justificativa": "É o instrumento padrão-ouro, validado e amplamente usado para medir carga cognitiva subjetiva após uma tarefa."
      }
     ]
    },
    {
     "objetivo": "Obter feedback informal e rápido, com poucos recursos, já com um protótipo mais avançado",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Guerrilla Usability Testing",
       "metodoIds": [
        "guerrilla-usability-testing-50"
       ],
       "justificativa": "Assim como na fase de Exploração, testes rápidos e informais continuam sendo uma opção de baixo custo mesmo com um protótipo mais avançado em mãos."
      }
     ]
    },
    {
     "objetivo": "Testar um protótipo em ambiente imersivo (VR/AR/XR) antes da validação final",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Teste de Usabilidade em VR/AR/XR",
       "metodoIds": [
        "teste-de-usabilidade-em-vr-ar-xr-53"
       ],
       "justificativa": "Os mesmos ajustes para avaliar presença e conforto em ambientes imersivos já valem a pena testar cedo, em versões de protótipo, e não só na validação final."
      }
     ]
    }
   ]
  },
  {
   "slug": "validacao",
   "nome": "Validação (Hi-Fi)",
   "cor": "#B5301C",
   "objetivos": [
    {
     "objetivo": "Medir satisfação/experiência do usuário com instrumento(s) padronizado(s)",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Por tarefa específica, logo após cada tarefa"
        },
        {
         "pergunta": "Prefere uma única pergunta bem rápida ou um questionário curto mais completo?",
         "resposta": "Uma única pergunta, o mais rápido possível"
        }
       ],
       "metodoTexto": "SEQ - Single Ease Question",
       "metodoIds": [
        "seq-single-ease-question-33"
       ],
       "justificativa": "Extremamente simples e rápido (1 item, escala 1-7), com boa correlação com medidas mais longas."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Por tarefa específica, logo após cada tarefa"
        },
        {
         "pergunta": "Prefere uma única pergunta bem rápida ou um questionário curto mais completo?",
         "resposta": "Um questionário curto validado (3 itens)"
        }
       ],
       "metodoTexto": "ASQ - After-Scenario Questionnaire",
       "metodoIds": [
        "asq-after-scenario-questionnaire-30"
       ],
       "justificativa": "Dá granularidade por tarefa mantendo a aplicação rápida, complementando métricas gerais como o SUS."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Pela experiência geral com o produto, ao final do estudo"
        },
        {
         "pergunta": "O que você quer capturar principalmente?",
         "resposta": "Usabilidade percebida, de forma rápida e comparável entre estudos"
        },
        {
         "pergunta": "O tempo de resposta do participante é uma restrição forte (ele responderá em segundos)?",
         "resposta": "Sim, precisa ser muito curto"
        }
       ],
       "metodoTexto": "UMUX / UMUX-LITE",
       "metodoIds": [
        "umux-umux-lite-22"
       ],
       "justificativa": "Com apenas 2-4 itens, é o instrumento validado mais rápido de aplicar, com boa correlação ao SUS."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Pela experiência geral com o produto, ao final do estudo"
        },
        {
         "pergunta": "O que você quer capturar principalmente?",
         "resposta": "Usabilidade percebida, de forma rápida e comparável entre estudos"
        },
        {
         "pergunta": "O tempo de resposta do participante é uma restrição forte (ele responderá em segundos)?",
         "resposta": "Não, alguns minutos estão OK"
        }
       ],
       "metodoTexto": "SUS - System Usability Scale",
       "metodoIds": [
        "sus-system-usability-scale-20"
       ],
       "justificativa": "É o instrumento mais validado e usado na literatura para medir usabilidade percebida de forma comparável entre estudos."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Pela experiência geral com o produto, ao final do estudo"
        },
        {
         "pergunta": "O que você quer capturar principalmente?",
         "resposta": "Dimensões mais amplas de experiência (prazer, estética, emoção)"
        },
        {
         "pergunta": "Seu contexto é mais acadêmico/de pesquisa (quer comparar com estudos consolidados na literatura) ou mais de mercado/produto (quer algo mais aplicado ao dia a dia de um produto real)?",
         "resposta": "Acadêmico/pesquisa"
        }
       ],
       "metodoTexto": "AttrakDiff",
       "metodoIds": [
        "attrakdiff-24"
       ],
       "justificativa": "É o instrumento mais consolidado na literatura acadêmica para diferenciar qualidade pragmática (funcional) de qualidade hedônica (prazer/estética), facilitando comparação com outros estudos."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Pela experiência geral com o produto, ao final do estudo"
        },
        {
         "pergunta": "O que você quer capturar principalmente?",
         "resposta": "Dimensões mais amplas de experiência (prazer, estética, emoção)"
        },
        {
         "pergunta": "Seu contexto é mais acadêmico/de pesquisa (quer comparar com estudos consolidados na literatura) ou mais de mercado/produto (quer algo mais aplicado ao dia a dia de um produto real)?",
         "resposta": "Mercado/produto"
        }
       ],
       "metodoTexto": "UEQ - User Experience Questionnaire",
       "metodoIds": [
        "ueq-user-experience-questionnaire-23"
       ],
       "justificativa": "É um instrumento mais recente e amplamente adotado no mercado, cobrindo dimensões pragmáticas e hedônicas de forma mais aplicada ao contexto de produto."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Pela experiência geral com o produto, ao final do estudo"
        },
        {
         "pergunta": "O que você quer capturar principalmente?",
         "resposta": "Usabilidade específica de um site, com benchmark de mercado"
        }
       ],
       "metodoTexto": "SUPR-Q",
       "metodoIds": [
        "supr-q-21"
       ],
       "justificativa": "Inclui benchmark comparativo com outros sites, além de medir usabilidade percebida."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Pela experiência geral com o produto, ao final do estudo"
        },
        {
         "pergunta": "O que você quer capturar principalmente?",
         "resposta": "Satisfação pontual simples, estilo métrica comercial"
        }
       ],
       "metodoTexto": "CSAT - Customer Satisfaction",
       "metodoIds": [
        "csat-customer-satisfaction-27"
       ],
       "justificativa": "Muito simples e rápido de coletar em escala, ainda que com baixa granularidade diagnóstica."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Pela experiência geral com o produto, ao final do estudo"
        },
        {
         "pergunta": "O que você quer capturar principalmente?",
         "resposta": "Fiz um estudo com várias tarefas e quero uma medida padronizada de usabilidade ao final do estudo inteiro"
        }
       ],
       "metodoTexto": "PSSUQ - Post-Study System Usability Questionnaire",
       "metodoIds": [
        "pssuq-post-study-system-usability-questionnaire-29"
       ],
       "justificativa": "Amplamente validado no contexto de estudos com múltiplas tarefas."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer medir por tarefa específica ou pela experiência geral com o produto?",
         "resposta": "Pela experiência geral com o produto, ao final do estudo"
        },
        {
         "pergunta": "O que você quer capturar principalmente?",
         "resposta": "Alta granularidade diagnóstica sobre vários aspectos específicos da interface"
        }
       ],
       "metodoTexto": "QUIS - Questionnaire for User Interaction Satisfaction",
       "metodoIds": [
        "quis-questionnaire-for-user-interaction-satisfaction-28"
       ],
       "justificativa": "Questionário mais extenso (27-73 itens), mas com maior poder diagnóstico sobre aspectos específicos da interface."
      }
     ]
    },
    {
     "objetivo": "Medir eficiência/eficácia objetivas (tempo, taxa de sucesso, erros)",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você precisa de volume/escala de participantes (dezenas ou centenas)?",
         "resposta": "Sim"
        }
       ],
       "metodoTexto": "Teste Remoto Não-Moderado",
       "metodoIds": [
        "teste-remoto-nao-moderado-7"
       ],
       "justificativa": "Escala facilmente para dezenas ou centenas de participantes e já registra automaticamente tempo, erros e taxa de sucesso da tarefa — não é preciso um método à parte para coletar essas métricas."
      },
      {
       "passos": [
        {
         "pergunta": "Você precisa de volume/escala de participantes (dezenas ou centenas)?",
         "resposta": "Não, poucos participantes bastam"
        }
       ],
       "metodoTexto": "Task Time / Error Rate / Success Rate",
       "metodoIds": [
        "task-time-error-rate-success-rate-32"
       ],
       "justificativa": "Métricas objetivas de eficiência/eficácia (ISO 9241-11) coletadas em sessão moderada já respondem à pergunta com poucos participantes."
      }
     ]
    },
    {
     "objetivo": "Comparar duas ou mais alternativas de design com impacto real",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você já tem tráfego/usuários reais suficientes para significância estatística?",
         "resposta": "Sim"
        }
       ],
       "metodoTexto": "A/B Testing",
       "metodoIds": [
        "a-b-testing-45"
       ],
       "justificativa": "Com tráfego suficiente, o A/B Testing dá evidência causal robusta do impacto de cada alternativa."
      },
      {
       "passos": [
        {
         "pergunta": "Você já tem tráfego/usuários reais suficientes para significância estatística?",
         "resposta": "Não"
        }
       ],
       "metodoTexto": "Teste Remoto Moderado",
       "metodoIds": [
        "teste-remoto-moderado-8"
       ],
       "justificativa": "Sem tráfego para significância estatística, um teste comparativo moderado com poucos usuários já traz sinais qualitativos de qual alternativa funciona melhor."
      }
     ]
    },
    {
     "objetivo": "Entender padrões visuais de atenção (onde o usuário olha)",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Eye Tracking",
       "metodoIds": [
        "eye-tracking-34"
       ],
       "justificativa": "É o método que revela diretamente onde o usuário foca, lê e ignora — dado que não é possível obter por autorrelato."
      }
     ]
    },
    {
     "objetivo": "Entender reações emocionais/fisiológicas inconscientes do usuário (pesquisa avançada)",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Qual sinal você quer capturar?",
         "resposta": "Expressões faciais (frustração, surpresa, satisfação)"
        }
       ],
       "metodoTexto": "FACS - Facial Action Coding System",
       "metodoIds": [
        "facs-facial-action-coding-system-37"
       ],
       "justificativa": "Capta reações emocionais não verbalizadas pelo usuário via microexpressões faciais."
      },
      {
       "passos": [
        {
         "pergunta": "Qual sinal você quer capturar?",
         "resposta": "Resposta da pele (excitação/estresse emocional)"
        }
       ],
       "metodoTexto": "GSR / EDA - Condutância da Pele",
       "metodoIds": [
        "gsr-eda-condutancia-da-pele-35"
       ],
       "justificativa": "Identifica momentos de frustração, surpresa ou engajamento não sujeitos a viés de autorrelato."
      },
      {
       "passos": [
        {
         "pergunta": "Qual sinal você quer capturar?",
         "resposta": "Frequência cardíaca (estresse/carga)"
        }
       ],
       "metodoTexto": "HRV / PPG - Frequência Cardíaca",
       "metodoIds": [
        "hrv-ppg-frequencia-cardiaca-38"
       ],
       "justificativa": "Cada vez mais viável com wearables comuns; usa a variabilidade da frequência cardíaca como proxy de estresse/carga cognitiva."
      },
      {
       "passos": [
        {
         "pergunta": "Qual sinal você quer capturar?",
         "resposta": "Atividade cerebral detalhada"
        },
        {
         "pergunta": "Você tem orçamento e infraestrutura de pesquisa científica (equipe médica, equipamento de ressonância)?",
         "resposta": "Sim, é um estudo científico com recursos altos"
        }
       ],
       "metodoTexto": "fMRI em UX (Consumer Neuroscience)",
       "metodoIds": [
        "fmri-em-ux-consumer-neuroscience-39"
       ],
       "justificativa": "Altíssima precisão de localização de atividade cerebral, mas custo altíssimo — restrito a contexto de pesquisa científica."
      },
      {
       "passos": [
        {
         "pergunta": "Qual sinal você quer capturar?",
         "resposta": "Atividade cerebral detalhada"
        },
        {
         "pergunta": "Você tem orçamento e infraestrutura de pesquisa científica (equipe médica, equipamento de ressonância)?",
         "resposta": "Não, mas tenho acesso a equipamento de EEG"
        }
       ],
       "metodoTexto": "EEG - Eletroencefalografia",
       "metodoIds": [
        "eeg-eletroencefalografia-36"
       ],
       "justificativa": "Mede carga cognitiva e engajamento em tempo real via atividade cerebral, com custo bem menor que fMRI."
      }
     ]
    },
    {
     "objetivo": "Medir a percepção de personalidade/atratividade emocional do produto",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Desirability Testing (Reaction Cards)",
       "metodoIds": [
        "desirability-testing-reaction-cards-52"
       ],
       "justificativa": "Usuários selecionam adjetivos que descrevem o produto, capturando uma dimensão emocional/atitudinal difícil de obter com métricas de tarefa."
      }
     ]
    },
    {
     "objetivo": "Comparar a evolução do produto ao longo do tempo ou frente a concorrentes",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Usability Benchmarking",
       "metodoIds": [
        "usability-benchmarking-49"
       ],
       "justificativa": "Medição sistemática e repetida de métricas-padrão (sucesso, tempo, SUS) que permite rastrear evolução e comunicar ROI de design a stakeholders. Também aplicável na fase de Produção Contínua."
      }
     ]
    },
    {
     "objetivo": "Validar usabilidade com usuários com deficiência",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Teste com Usuários com Deficiência (PcD)",
       "metodoIds": [
        "teste-com-usuarios-com-deficiencia-pcd-42"
       ],
       "justificativa": "É o padrão-ouro para validação real de acessibilidade, com usuários que de fato dependem de tecnologia assistiva no dia a dia. Se ainda não foi feito, vale complementar com uma Auditoria WCAG e Screen Reader Testing antes desta etapa (ver fase de Refinamento)."
      }
     ]
    },
    {
     "objetivo": "Avaliar em contexto especializado (VR/AR ou sistema crítico/regulatório)",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "O contexto é imersivo (VR/AR/XR) ou regulatório/de alto risco (saúde, aviação)?",
         "resposta": "Imersivo (VR/AR/XR)"
        }
       ],
       "metodoTexto": "Teste de Usabilidade em VR/AR/XR",
       "metodoIds": [
        "teste-de-usabilidade-em-vr-ar-xr-53"
       ],
       "justificativa": "Adapta os métodos tradicionais para avaliar também presença e conforto (cybersickness) em ambientes imersivos."
      },
      {
       "passos": [
        {
         "pergunta": "O contexto é imersivo (VR/AR/XR) ou regulatório/de alto risco (saúde, aviação)?",
         "resposta": "Regulatório/alto risco"
        }
       ],
       "metodoTexto": "Usability Testing em Sistemas Críticos",
       "metodoIds": [
        "usability-testing-em-sistemas-criticos-54"
       ],
       "justificativa": "Contextos como saúde e aviação exigem protocolos rígidos e conformidade com normas específicas (ex.: IEC 62366)."
      }
     ]
    },
    {
     "objetivo": "Entender o raciocínio do usuário durante uma tarefa, mesmo já nesta fase mais avançada",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Prefere que o usuário verbalize durante a tarefa, ou só depois, sem interferir na execução (revendo a gravação)?",
         "resposta": "Durante a tarefa"
        }
       ],
       "metodoTexto": "Think-Aloud Protocol (TAP)",
       "metodoIds": [
        "think-aloud-protocol-tap-0"
       ],
       "justificativa": "O mesmo método usado no protótipo continua útil aqui para entender o raciocínio por trás de qualquer erro remanescente."
      },
      {
       "passos": [
        {
         "pergunta": "Prefere que o usuário verbalize durante a tarefa, ou só depois, sem interferir na execução (revendo a gravação)?",
         "resposta": "Só depois, sem interferir na execução"
        }
       ],
       "metodoTexto": "Retrospective Think-Aloud (RTA)",
       "metodoIds": [
        "retrospective-think-aloud-rta-1"
       ],
       "justificativa": "Não interfere no desempenho da tarefa em si — útil quando medir o desempenho real (tempo, erros) importa nesta fase."
      }
     ]
    },
    {
     "objetivo": "Complementar qualquer teste ou métrica acima com a percepção subjetiva do usuário logo depois",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Entrevista Pós-Teste",
       "metodoIds": [
        "entrevista-pos-teste-5"
       ],
       "justificativa": "Método complementar (não excludente) em qualquer fase com usuários reais: captura frustrações e sugestões que números sozinhos não revelam."
      }
     ]
    },
    {
     "objetivo": "Coletar percepções e atitudes de um grupo sobre a versão quase final do produto",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Focus Group de Usabilidade",
       "metodoIds": [
        "focus-group-de-usabilidade-6"
       ],
       "justificativa": "Assim como na fase de Descoberta, um grupo de discussão capta percepções coletivas — aqui, sobre uma versão já quase pronta, útil para captar reação geral antes do lançamento."
      }
     ]
    },
    {
     "objetivo": "Prever/validar o tempo de execução de tarefas por modelagem, sem depender só de testes empíricos",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "GOMS / KLM",
       "metodoIds": [
        "goms-klm-17"
       ],
       "justificativa": "Tão útil quanto no protótipo: em sistemas críticos ou repetitivos, modelar o tempo previsto complementa (ou substitui) testes empíricos nesta fase final."
      }
     ]
    },
    {
     "objetivo": "Verificar conformidade com uma norma ou checklist específico antes do lançamento",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Outros Checklists de Inspeção (Ergolist, Consistency, Standards, FUI)",
       "metodoIds": [
        "outros-checklists-de-inspecao-ergolist-consistency-standards-fui-19"
       ],
       "justificativa": "Uma checagem final contra a norma/checklist obrigatório (a mesma usada no protótipo) garante que nada regrediu antes do lançamento."
      }
     ]
    },
    {
     "objetivo": "Medir o esforço mental (carga cognitiva) em uma versão quase final",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "NASA-TLX",
       "metodoIds": [
        "nasa-tlx-25"
       ],
       "justificativa": "O mesmo instrumento usado no protótipo continua sendo o padrão-ouro para medir carga cognitiva percebida também nesta fase, e permite comparar se a carga caiu entre as versões."
      }
     ]
    },
    {
     "objetivo": "Fazer uma checagem heurística final antes do lançamento",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Avaliação Heurística",
       "metodoIds": [
        "avaliacao-heuristica-13"
       ],
       "justificativa": "A Avaliação Heurística não se limita à fase de protótipo — uma checagem final antes do lançamento ainda pega problemas que passaram despercebidos, com o mesmo baixo custo."
      }
     ]
    }
   ]
  },
  {
   "slug": "producao",
   "nome": "Produção (Contínuo)",
   "cor": "#7A2350",
   "objetivos": [
    {
     "objetivo": "Monitorar o comportamento de uso em escala, de forma passiva",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Heatmaps & Session Recording",
       "metodoIds": [
        "heatmaps-session-recording-43"
       ],
       "justificativa": "Coleta dados passivos e em escala real de uso, sem precisar recrutar participantes."
      }
     ]
    },
    {
     "objetivo": "Identificar onde os usuários abandonam um fluxo (onboarding, checkout, etc.)",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Análise de Funil & Fluxo",
       "metodoIds": [
        "analise-de-funil-fluxo-44"
       ],
       "justificativa": "Aponta exatamente em qual etapa do fluxo ocorre o maior abandono."
      }
     ]
    },
    {
     "objetivo": "Medir lealdade/satisfação continuamente",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você quer algo simples de monitorar ou um framework mais estruturado, ligado a metas de produto?",
         "resposta": "Algo simples"
        }
       ],
       "metodoTexto": "NPS - Net Promoter Score",
       "metodoIds": [
        "nps-net-promoter-score-26"
       ],
       "justificativa": "Simples de implementar e monitorar como métrica contínua de negócio."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer algo simples de monitorar ou um framework mais estruturado, ligado a metas de produto?",
         "resposta": "Framework mais estruturado"
        }
       ],
       "metodoTexto": "HEART Framework (Google)",
       "metodoIds": [
        "heart-framework-google-31"
       ],
       "justificativa": "Conecta UX a métricas de negócio em produção de forma mais completa (Happiness, Engagement, Adoption, Retention, Task Success)."
      }
     ]
    },
    {
     "objetivo": "Testar uma mudança específica de design com impacto mensurável",
     "caminhos": [
      {
       "passos": [
        {
         "pergunta": "Você quer testar um único elemento por vez ou vários elementos e suas interações simultaneamente?",
         "resposta": "Um elemento por vez"
        }
       ],
       "metodoTexto": "A/B Testing",
       "metodoIds": [
        "a-b-testing-45"
       ],
       "justificativa": "É o desenho experimental padrão para medir o impacto causal de uma única mudança."
      },
      {
       "passos": [
        {
         "pergunta": "Você quer testar um único elemento por vez ou vários elementos e suas interações simultaneamente?",
         "resposta": "Vários elementos ao mesmo tempo"
        }
       ],
       "metodoTexto": "Multivariate Testing (MVT)",
       "metodoIds": [
        "multivariate-testing-mvt-46"
       ],
       "justificativa": "Revela interações entre múltiplos componentes testados simultaneamente, mas exige tráfego muito mais alto."
      }
     ]
    },
    {
     "objetivo": "Coletar feedback contextual rápido no momento exato de uso",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Micro-surveys / Interceptação In-App",
       "metodoIds": [
        "micro-surveys-interceptacao-in-app-47"
       ],
       "justificativa": "Captura contexto in-the-moment com baixo atrito para o usuário."
      }
     ]
    },
    {
     "objetivo": "Entender como o uso do produto muda ao longo de dias/semanas, já em produção",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Diary Study",
       "metodoIds": [
        "diary-study-48"
       ],
       "justificativa": "Assim como na Descoberta, é o método indicado para captar mudança de comportamento ao longo do tempo — aqui, com usuários reais do produto já lançado."
      }
     ]
    },
    {
     "objetivo": "Comparar a evolução do produto ao longo do tempo ou frente a concorrentes, já em produção",
     "caminhos": [
      {
       "passos": [],
       "metodoTexto": "Usability Benchmarking",
       "metodoIds": [
        "usability-benchmarking-49"
       ],
       "justificativa": "A mesma lógica de medição repetida e padronizada usada antes do lançamento continua valendo em produção, para rastrear evolução contínua e comparar com concorrentes."
      }
     ]
    }
   ]
  }
 ]
};
