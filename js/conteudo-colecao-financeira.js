window.PACK_CONTEUDO = window.PACK_CONTEUDO || {};
window.PACK_CONTEUDO.colecoes = window.PACK_CONTEUDO.colecoes || [];
window.PACK_CONTEUDO.colecoes.push({
  id: "educacao-financeira",
  nome: "Educação Financeira",
  etiqueta: "Transversal · Ensino Médio",
  descricao: "Doze planos de aula de educação financeira para o Ensino Médio, alinhados à BNCC e à ENEF (Estratégia Nacional de Educação Financeira): matemática aplicada à vida, pensamento crítico sobre consumo, crédito, golpes, impostos, trabalho e futuro. Educação, não consultoria: sem promessa de ganho e sem recomendação de produto ou investimento específico. Todos os exemplos de famílias e valores são fictícios, para nunca expor a realidade de nenhum aluno.",
  planos: [
    {
      id: "fin-juros-compostos-tempo",
      titulo: "Juros compostos e o tempo: o mesmo motor, a favor e contra",
      serie: "1ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Por que uma dívida pequena pode virar uma bola de neve — e por que guardar pouco, por muito tempo, também cresce?",
      objetivos: [
        "Diferenciar juros simples de juros compostos calculando os dois passo a passo.",
        "Explicar por que o tempo é a variável decisiva nos juros compostos, tanto ao guardar quanto ao dever.",
        "Reconhecer situações reais em que os juros compostos aparecem (parcelamentos, rotativo do cartão, poupança e outros rendimentos) sem cair em promessa de ganho fácil."
      ],
      bncc: "Competência Geral 2 (pensamento científico, crítico e criativo) e Competência Geral 6 (trabalho e projeto de vida); área de Matemática e suas Tecnologias — porcentagem e função exponencial em contexto financeiro. Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Matemática (porcentagem, progressões, função exponencial); Língua Portuguesa (leitura de contrato e de propaganda); Projeto de Vida.",
      abertura: "Escreva no quadro duas frases e peça votação rápida, sem conta: 'Quem deve R$ 500 e não paga nada por 3 meses, devendo 10% ao mês, deve quanto no fim?' e 'Quem guarda R$ 1.000 rendendo 1% ao mês por um ano termina com quanto?'. Anote os palpites. A distância entre palpite e conta é o gancho: nosso cérebro soma; os juros compostos multiplicam. Avise desde já: todos os valores da aula são fictícios e ninguém precisa falar da situação da própria família.",
      desenvolvimento: [
        "Passo 1 — Juros simples x compostos com números redondos. Capital fictício de R$ 1.000 a 2% ao mês por 3 meses. Juros simples: rende R$ 20 por mês, sempre sobre os R$ 1.000 iniciais; em 3 meses, R$ 60 de juros e total de R$ 1.060. Juros compostos: mês 1, R$ 1.000 × 1,02 = R$ 1.020; mês 2, R$ 1.020 × 1,02 = R$ 1.040,40; mês 3, R$ 1.040,40 × 1,02 = R$ 1.061,21. A diferença em 3 meses é pequena (R$ 1,21) — e é exatamente aí que mora a lição: o efeito composto aparece com o tempo.",
        "Passo 2 — O tempo a favor. Mesmos R$ 1.000 fictícios, agora a 1% ao mês por 12 meses, calculando mês a mês na lousa ou em tabela: mês 1, R$ 1.010; mês 2, R$ 1.020,10; mês 3, R$ 1.030,30; seguindo a multiplicação por 1,01, ao fim de 12 meses chega-se a aproximadamente R$ 1.126,83. Se fosse juros simples de 1% ao mês, seriam R$ 10 × 12 = R$ 120 de juros, total R$ 1.120. Mostre a fórmula M = C × (1 + i)^t apenas depois da tabela: a fórmula resume a multiplicação repetida, não é mágica.",
        "Passo 3 — O tempo contra. Dívida fictícia de R$ 500 a 10% ao mês (taxa ilustrativa, do tamanho das que aparecem em crédito caro), sem pagar nada: mês 1, R$ 550; mês 2, R$ 605; mês 3, R$ 665,50. Em 3 meses a dívida cresceu R$ 165,50, ou seja, 33,1% sobre o valor inicial — bem mais que os 30% que uma soma simples (10% + 10% + 10%) sugeriria. Compare com o Passo 2: a taxa e o tempo mandam; quem deve a taxa alta está no lado errado do mesmo motor.",
        "Passo 4 — Leitura crítica. Mostre (ou descreva) uma propaganda fictícia do tipo 'dobre seu dinheiro em poucos meses'. Pergunte: que taxa mensal isso exigiria? Dobrar em 12 meses exige cerca de 5,95% ao mês, todo mês, sem falhar (conferência: 1,0595^12 ≈ 2,00) — muito acima de rendimentos comuns de baixo risco. Conclusão da turma: promessa de retorno alto e rápido é sinal de alerta, não de oportunidade. Educação financeira não promete ganho; ensina a fazer a conta antes de acreditar."
      ],
      atividade: "Em duplas, no papel (calculadora do celular só se já houver na sala; a conta cabe no papel): (a) calcule mês a mês uma dívida fictícia de R$ 200 a 10% ao mês por 4 meses sem pagamento (resposta esperada: R$ 220; R$ 242; R$ 266,20; R$ 292,82); (b) calcule um valor guardado fictício de R$ 200 a 1% ao mês por 4 meses (R$ 202; R$ 204,02; R$ 206,06; R$ 208,12, arredondando os centavos); (c) escreva uma frase explicando por que, no item (a), a dívida cresceu 46,41% em 4 meses, e não 40%. Feche comparando as duas curvas em um gráfico simples desenhado à mão.",
      avaliacao: "Formativa: recolha a frase do item (c) e a tabela da atividade. Critério: o aluno multiplica pelo fator (1 + i) a cada mês em vez de somar a taxa, e explica o papel do tempo com as próprias palavras. Quem somou as taxas refaz um mês com acompanhamento, sem nota punitiva.",
      adaptacao: "Tabela mês a mês já impressa ou copiada com as colunas prontas (mês, valor inicial, juros do mês, valor final) para quem tem dificuldade de organização; valores ainda mais redondos (R$ 100 a 10%) como versão de entrada; leitura da propaganda em voz alta pelo professor; dupla com papéis definidos (quem calcula, quem confere). Para alunos avançados, pedir a fórmula geral e o tempo para dobrar a 1% ao mês por tentativas.",
      fechamento: "Síntese em três frases construídas com a turma: juros compostos são multiplicação repetida; o tempo amplifica tanto o guardar quanto o dever; taxa alta contra você exige pressa para negociar, taxa a seu favor exige paciência — e nenhuma promessa de ganho rápido sobrevive à conta.",
      diario: "Educação financeira: juros simples e compostos calculados passo a passo, com exemplos fictícios de valor guardado e de dívida. Discussão sobre o papel do tempo e leitura crítica de promessas de ganho rápido. Atividade em duplas com tabela mês a mês e gráfico.",
      referencias: [
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "Banco Central do Brasil, Eu e Meu Dinheiro (material de educação financeira)",
        "ENEF — Estratégia Nacional de Educação Financeira (Decreto nº 7.397/2010; nova ENEF, Decreto nº 10.393/2020)",
        "OECD/INFE, princípios de educação financeira para jovens"
      ]
    },
    {
      id: "fin-inflacao-poder-compra",
      titulo: "Inflação e poder de compra: quando o dinheiro encolhe sem sair da carteira",
      serie: "1ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Se o salário fica igual e os preços sobem, quem 'cortou' o seu salário — e como medir isso?",
      objetivos: [
        "Definir inflação como alta generalizada de preços e explicar o que o IPCA do IBGE mede (e o que ele não mede).",
        "Calcular perda de poder de compra e diferença entre reajuste nominal e ganho real.",
        "Construir uma cesta de preços da turma e discutir por que a inflação sentida varia entre famílias."
      ],
      bncc: "Competência Geral 2 (pensamento científico, crítico e criativo) e Competência Geral 7 (argumentação); áreas de Matemática e suas Tecnologias (porcentagem, índices) e Ciências Humanas e Sociais Aplicadas (economia e sociedade). Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Matemática (porcentagem e números-índice); Geografia e História (economia brasileira, moeda); Língua Portuguesa (notícia econômica).",
      abertura: "Pergunte: 'Quanto custava um lanche na cantina ou um item que vocês compram sempre, há uns dois anos? E hoje?'. Anote 4 ou 5 itens com preço lembrado e preço atual, deixando claro que memória de preço é imprecisa — por isso existe medição oficial. Gancho: inflação não é 'um preço subiu'; é o conjunto dos preços subindo e o dinheiro comprando menos.",
      desenvolvimento: [
        "Passo 1 — O que é o IPCA. Explique: o IBGE coleta preços de uma cesta ampla de produtos e serviços consumidos pelas famílias e calcula a variação média; esse é o IPCA, índice oficial de inflação do Brasil, usado por exemplo nas metas do Banco Central. Ele é uma média: quem gasta mais com aluguel e comida sente uma inflação diferente de quem gasta mais com transporte. Nenhum número atual é necessário para a aula; se quiser citar o IPCA recente, traga o dado do site do IBGE no dia, com a data da consulta.",
        "Passo 2 — Poder de compra com conta redonda. Exemplo fictício: uma cesta que custava R$ 100 passa a custar R$ 110 — inflação de 10% no período. Um salário fictício de R$ 2.000, sem reajuste, comprava 20 cestas (2.000 ÷ 100) e passa a comprar cerca de 18,18 cestas (2.000 ÷ 110). Em 'dinheiro de antes', o salário vale R$ 2.000 ÷ 1,10 ≈ R$ 1.818,18: perdeu cerca de R$ 181,82 de poder de compra, mesmo sem nenhum desconto no contracheque.",
        "Passo 3 — Reajuste nominal x ganho real. Mesmo exemplo fictício: salário de R$ 2.000 reajustado em 5% vai a R$ 2.100. Mas a cesta subiu 10%, de R$ 100 para R$ 110. Cestas compradas: antes 20; depois, 2.100 ÷ 110 ≈ 19,09. Houve aumento no papel e perda na vida real. Regra prática aproximada para a turma guardar: ganho real ≈ reajuste − inflação (5% − 10% = −5%, aproximadamente). Só há ganho de verdade quando o reajuste supera a inflação.",
        "Passo 4 — Salário mínimo e história, sem número incerto. Em vez de decorar valores históricos, trabalhe o conceito: o salário mínimo é reajustado por lei e, em diferentes épocas, o reajuste repôs só a inflação, repôs com ganho real ou ficou abaixo dela. Se for mostrar série histórica, use a tabela oficial (IBGE/IPEA) impressa ou projetada, lendo a fonte com a turma — nunca número de memória. Pergunta crítica: 'reajuste de salário mínimo é sempre aumento de verdade?' (Resposta: depende da inflação do período.)"
      ],
      atividade: "Cesta de preços da turma: em grupos, escolham 5 itens comuns (ex.: arroz 5 kg, feijão 1 kg, leite 1 L, passagem de ônibus, recarga de celular). Com preços fictícios fornecidos pelo professor em dois momentos — 'ano passado' e 'hoje' — calculem a variação de cada item e a variação da cesta inteira. Exemplo de gabarito do professor: cesta fictícia de R$ 200 que passa a R$ 224 teve inflação de 12% (24 ÷ 200). Depois, cada grupo responde: com renda fictícia fixa de R$ 1.500, quantas cestas compravam antes e quantas compram agora? (7,5 cestas; aproximadamente 6,70 cestas.) Sem internet e sem pesquisa de preço real obrigatória: quem quiser pode comparar com preço que conhece, rotulando como observação pessoal, não como dado oficial.",
      avaliacao: "Formativa: bilhete de saída com duas perguntas — 'Explique com um exemplo por que reajuste de 5% pode ser perda' e 'O IPCA mede o preço de um produto só? Justifique'. Critério: distinguir valor nominal de poder de compra e entender o IPCA como média de cesta.",
      adaptacao: "Itens da cesta com figuras ou nomes grandes para quem tem baixa visão; calculadora liberada para todos na atividade, com a conta montada no papel antes de apertar as teclas; versão simplificada com cesta de 3 itens e valores múltiplos de 10. Alunos que já trabalham podem trazer (se quiserem, sem obrigação) um exemplo de preço que mudou — nunca salário ou renda da família.",
      fechamento: "Síntese: inflação é o dinheiro comprando menos; o IPCA do IBGE mede essa perda em média; reajuste só é ganho quando vence a inflação. Quem entende isso lê notícia econômica sem ser enganado pelo número grande do reajuste.",
      diario: "Educação financeira: inflação, IPCA/IBGE e poder de compra, com cálculo de perda real e diferença entre reajuste nominal e ganho real. Atividade em grupos com cesta de preços fictícia da turma. Bilhete de saída formativo.",
      referencias: [
        "IBGE, Índice Nacional de Preços ao Consumidor Amplo — IPCA (metodologia e resultados)",
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "ENEF — Estratégia Nacional de Educação Financeira",
        "Banco Central do Brasil, materiais sobre inflação e meta de inflação"
      ]
    },
    {
      id: "fin-orcamento-real",
      titulo: "Orçamento real: para onde o dinheiro vai antes de acabar o mês",
      serie: "1ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Por que o dinheiro 'some' antes do fim do mês — e como enxergar para onde ele foi sem culpar ninguém?",
      objetivos: [
        "Classificar receitas e despesas em fixas, variáveis e eventuais, e montar um orçamento mensal completo.",
        "Aplicar um método simples de registro (caderno, planilha ou aplicativo) e acompanhar o saldo semana a semana.",
        "Avaliar criticamente regras prontas de divisão de renda, reconhecendo quando não cabem numa família real."
      ],
      bncc: "Competência Geral 6 (trabalho e projeto de vida) e Competência Geral 10 (responsabilidade e cidadania); área de Matemática e suas Tecnologias (operações, porcentagem, tabelas). Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Matemática (porcentagem, tabelas e gráficos); Projeto de Vida; Língua Portuguesa (registro e planejamento escrito).",
      abertura: "Apresente a família fictícia da aula — deixe o 'fictícia' bem claro e repita que ninguém vai falar da própria casa: 'Família fictícia: renda mensal de R$ 3.500. No dia 20, acabou o dinheiro. Eles não sabem para onde foi. Vamos descobrir com eles.' A pergunta não é 'quem gastou errado?', e sim 'o que o registro mostra?'.",
      desenvolvimento: [
        "Passo 1 — Receitas e tipos de despesa. Receita: tudo que entra (salário, benefício, trabalho eventual). Despesa fixa: valor parecido todo mês (aluguel, mensalidade, plano). Variável: muda conforme o uso (mercado, luz, transporte). Eventual: aparece de vez em quando e pega de surpresa (remédio, conserto, material escolar) — é a que mais desorganiza quem não prevê uma reserva, por menor que seja.",
        "Passo 2 — Montando o orçamento da família fictícia. Renda: R$ 3.500. Despesas do mês (valores fictícios e plausíveis): aluguel R$ 1.200; alimentação R$ 1.100; transporte R$ 300; água, luz, internet e celular R$ 350; escola e saúde R$ 150; lazer e outros R$ 200. Soma: 1.200 + 1.100 + 300 + 350 + 150 + 200 = R$ 3.300. Saldo: R$ 3.500 − R$ 3.300 = R$ 200. Em porcentagem da renda: aluguel ≈ 34,3%; alimentação ≈ 31,4%; sobra ≈ 5,7%. O orçamento 'fecha', mas com folga pequena: uma despesa eventual de R$ 250 já colocaria o mês no vermelho (200 − 250 = −50).",
        "Passo 3 — Método de registro que cabe na vida real. Três opções equivalentes: caderno na cozinha, nota no celular ou planilha simples. Regras do método: anotar no dia (memória falha), separar por categoria, fechar a semana comparando o previsto com o gasto. Mostre o efeito dos gastos pequenos repetidos com conta fictícia: R$ 15 por dia útil em lanche e aplicativo, 20 dias no mês, são R$ 300 — mais que toda a folga da família fictícia. Não é moralismo: é visibilidade. Quem vê, decide; quem não vê, só sente o susto no dia 20.",
        "Passo 4 — Regra pronta sob crítica. Apresente a divisão conhecida como 50-30-20 (50% necessidades, 30% desejos, 20% reserva) como referência, não como lei. Na família fictícia, 20% da renda seriam R$ 700 de reserva — impossível quando só o aluguel consome cerca de 34,3% e a alimentação 31,4% (juntos, cerca de 65,7%, acima dos 50% 'das necessidades'). Conclusão crítica: regra importada sem olhar renda e custo de moradia vira culpa, não planejamento. Orçamento bom é o que parte da realidade e melhora aos poucos: registrar, prever o eventual, proteger o essencial."
      ],
      atividade: "Em grupos, recebam o orçamento fictício do Passo 2 e um imprevisto sorteado (geladeira quebrou: R$ 400; remédio: R$ 180; material escolar: R$ 220 — valores fictícios). Tarefa: reorganizar o mês sem 'mágica' — nada de 'ganhar na loteria' nem cortar alimentação pela metade. Cada grupo entrega: novo total de despesas, saldo final e duas decisões justificadas (o que adiar, o que renegociar, o que reduzir temporariamente). Exemplo de conferência: com imprevisto de R$ 400 e saldo inicial de R$ 200, faltam R$ 200; uma saída possível é reduzir lazer de R$ 200 para R$ 50 (libera R$ 150) e transporte de R$ 300 para R$ 250 (libera R$ 50), fechando os R$ 200 que faltavam.",
      avaliacao: "Formativa: observar se o grupo soma corretamente, mantém o essencial protegido e justifica as escolhas sem soluções fantasiosas. Fechamento oral de 1 minuto por grupo: 'qual foi a decisão mais difícil e por quê?'. Sem exposição pessoal em nenhum momento.",
      adaptacao: "Tabela de orçamento com categorias já nomeadas e espaço para os valores; cartões de imprevisto com letras grandes; permitir calculadora. Para quem termina rápido: montar a versão 'semana a semana' do mesmo orçamento e marcar em que semana o dinheiro apertaria. Alunos com dificuldade de leitura trabalham com os cartões de valores e ditam as justificativas para um colega escriba.",
      fechamento: "Síntese: orçamento não é planilha bonita, é enxergar antes de faltar. Registrar, separar fixo de variável, prever o eventual e desconfiar de regra pronta que ignora aluguel e comida. A família fictícia não ficou rica; ficou no controle do próprio mês.",
      diario: "Educação financeira: orçamento familiar com família fictícia — receitas, despesas fixas, variáveis e eventuais, método de registro e crítica a regras prontas de divisão de renda. Atividade em grupos reorganizando o mês diante de um imprevisto.",
      referencias: [
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "Banco Central do Brasil, Eu e Meu Dinheiro",
        "ENEF — Estratégia Nacional de Educação Financeira",
        "OECD/INFE, educação financeira para jovens"
      ]
    },
    {
      id: "fin-consumo-publicidade-vieses",
      titulo: "Consumo, publicidade e vieses: quem está decidindo a sua compra?",
      serie: "1ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Quando você 'precisa' comprar algo que viu no celular há cinco minutos, quem tomou essa decisão?",
      objetivos: [
        "Identificar vieses e gatilhos usados pela publicidade e pelas redes sociais (urgência, prova social, ancoragem, aversão à perda).",
        "Desmontar o parcelamento 'sem juros' comparando preço à vista e preço total parcelado.",
        "Criar defesas práticas de consumo: pausa, lista, custo por uso e custo anual de assinaturas."
      ],
      bncc: "Competência Geral 5 (cultura digital), Competência Geral 2 (pensamento científico, crítico e criativo) e Competência Geral 7 (argumentação); áreas de Ciências Humanas e Sociais Aplicadas e Linguagens. Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Língua Portuguesa (linguagem publicitária); Ciências Humanas (consumo e sociedade); Matemática (porcentagem e custo total); cultura digital.",
      abertura: "Mostre (ou leia) três frases típicas de anúncio, criadas para a aula: 'Só hoje! Últimas unidades!', 'Todo mundo já tem o seu', 'De R$ 499 por R$ 299'. Pergunte: 'O que cada frase quer que você sinta — e o que ela não quer que você pense?'. Anote as respostas: pressa, medo de ficar de fora, sensação de ganho. Nomear o truque é o primeiro passo para não cair nele.",
      desenvolvimento: [
        "Passo 1 — Vieses com nome e exemplo. Ancoragem: o primeiro preço visto ('de R$ 499') vira referência e faz R$ 299 parecer barato, mesmo sem saber se o produto vale isso. Prova social: 'todo mundo tem' substitui a pergunta 'eu preciso?'. Urgência e escassez: 'só hoje' impede comparar preço e pensar. Aversão à perda: perder a 'promoção' dói mais do que o prazer de economizar o mesmo valor. Referência para o professor: Daniel Kahneman, Rápido e Devagar (2011) — usar os conceitos com cuidado, como ferramentas de leitura crítica, não como rótulo para julgar pessoas.",
        "Passo 2 — Redes sociais e desejo fabricado. Influenciador mostrando produto nem sempre é opinião: pode ser publicidade paga, e a identificação de anúncio nem sempre é clara para o adolescente. O algoritmo mostra mais do que prende a atenção, não do que faz bem ao bolso. Pergunta de defesa para guardar: 'Se ninguém fosse ver que eu tenho isso, eu ainda compraria?'. E outra: 'Estou comprando o objeto ou a vida que a foto promete?'.",
        "Passo 3 — O 'sem juros' na ponta do lápis. Exemplo fictício 1: celular anunciado por 12 parcelas de R$ 110 'sem juros' — total pago: 12 × 110 = R$ 1.320. À vista, o mesmo aparelho fictício custa R$ 1.200. Diferença: R$ 120, ou seja, 10% a mais sobre o preço à vista (120 ÷ 1.200). 'Sem juros' no anúncio não significa sem custo: o custo pode estar embutido no preço parcelado. Exemplo fictício 2: tênis de 10 × R$ 120 = R$ 1.200 no parcelado, ou R$ 1.080 à vista com desconto — quem parcela paga R$ 120 a mais. Regra de bolso: sempre multiplicar a parcela pelo número de meses e comparar com o preço à vista antes de decidir.",
        "Passo 4 — Custo invisível das assinaturas e custo por uso. Assinatura fictícia de R$ 29,90 por mês parece pouco; em 12 meses são R$ 358,80 (29,90 × 12). Três assinaturas esquecidas nesse valor somam R$ 1.076,40 por ano. Custo por uso: um item fictício de R$ 300 usado 100 vezes custa R$ 3 por uso; usado 3 vezes, custa R$ 100 por uso. Defesas práticas da turma: esperar 48 horas antes de compra não essencial, lista fechada antes de abrir o aplicativo, desligar notificações de loja, revisar assinaturas a cada três meses."
      ],
      atividade: "Análise de anúncio fictício criado pelo professor (cartaz ou texto no quadro): produto, preço 'de/por', parcelamento, frase de urgência e depoimento de 'influenciador'. Em duplas: (a) sublinhem cada gatilho e nomeiem o viés; (b) calculem o total parcelado e a diferença para o preço à vista informado no anúncio; (c) reescrevam o anúncio de forma honesta, só com informação verificável (o que é, quanto custa no total, para que serve). Sem celular e sem internet: tudo no papel. Feche com duas ou três reescritas lidas em voz alta.",
      avaliacao: "Formativa: a reescrita honesta é a avaliação — critério: a dupla nomeou os gatilhos, fez a conta do total parcelado corretamente e manteve só informação verificável. Pergunta final oral: 'qual defesa vocês levam para a próxima compra?'.",
      adaptacao: "Anúncio fictício impresso em fonte grande ou lido em voz alta; lista de vieses com exemplo curto ao lado, como cola permitida durante a atividade. Quem tem dificuldade de escrita pode apresentar a reescrita oralmente. Para avançados: pesquisar (na biblioteca ou em material impresso pelo professor) como a publicidade para crianças e adolescentes é regulada no Brasil, sem transformar a aula em palestra jurídica.",
      fechamento: "Síntese: desejo nem sempre nasce da gente; muitas vezes é plantado com pressa, comparação e preço âncora. Multiplicar a parcela, esperar 48 horas e perguntar 'eu compraria se ninguém visse?' devolve a decisão para quem paga.",
      diario: "Educação financeira: consumo, publicidade e economia comportamental — vieses, redes sociais e parcelamento 'sem juros' desmontado com cálculo do custo total. Atividade em duplas de análise e reescrita honesta de anúncio fictício.",
      referencias: [
        "Kahneman, Daniel. Rápido e Devagar: Duas Formas de Pensar (2011) — vieses e heurísticas, uso conceitual",
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "ENEF — Estratégia Nacional de Educação Financeira",
        "Código de Defesa do Consumidor (Lei nº 8.078/1990), publicidade enganosa e abusiva"
      ]
    },
    {
      id: "fin-credito-cet",
      titulo: "Crédito e custo efetivo total: a parcela engana, o total não",
      serie: "2ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Duas propostas de empréstimo: parcela menor é sempre a mais barata?",
      objetivos: [
        "Comparar propostas de crédito pelo custo efetivo total (CET) e pelo total pago, não só pela parcela.",
        "Entender como funcionam rotativo do cartão, cheque especial e consignado, e por que os custos diferem tanto.",
        "Ler uma oferta de crédito identificando taxa, prazo, seguros e tarifas embutidos."
      ],
      bncc: "Competência Geral 2 (pensamento científico, crítico e criativo) e Competência Geral 10 (responsabilidade e cidadania); área de Matemática e suas Tecnologias (porcentagem, juros). Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Matemática (juros e porcentagem); Língua Portuguesa (leitura de contrato e de oferta); Ciências Humanas (sistema financeiro e direitos do consumidor).",
      abertura: "Escreva duas propostas fictícias no quadro e peça voto: 'Empréstimo de R$ 1.000. Proposta A: 12 parcelas de R$ 95. Proposta B: 10 parcelas de R$ 118. Qual é mais barata?'. A maioria tende a olhar a parcela. Guarde o resultado da votação para conferir depois da conta — o susto é pedagógico.",
      desenvolvimento: [
        "Passo 1 — A conta que decide. Proposta A fictícia: 12 × R$ 95 = R$ 1.140 no total; custo do crédito: R$ 140 acima dos R$ 1.000 recebidos. Proposta B fictícia: 10 × R$ 118 = R$ 1.180; custo: R$ 180. A parcela menor (A) é também a mais barata no total neste exemplo — mas nem sempre: alongar o prazo costuma baixar a parcela e aumentar o total pago. Regra da aula: comparar sempre três números — quanto recebo, quanto pago no total, em quanto tempo. O CET (custo efetivo total) é a taxa que resume juros, tarifas, seguros e outros encargos da operação; por regra do Banco Central, ele deve ser informado ao consumidor antes da contratação. É o CET, não a 'taxa de juros' isolada do anúncio, que permite comparar propostas.",
        "Passo 2 — Rotativo do cartão: o crédito mais caro do bolso. Exemplo fictício e simplificado: fatura de R$ 1.000, pagamento mínimo de R$ 150, saldo restante de R$ 850. Com taxa fictícia ilustrativa de 10% no mês sobre o saldo, são R$ 85 de juros e a dívida seguinte já nasce em R$ 935 — antes de qualquer compra nova. Pagar só o mínimo mantém a dívida viva e cara. Regras reais de rotativo mudaram nos últimos anos por norma do Banco Central; se for citar a regra vigente, confira na fonte oficial no dia da aula. O conceito que fica: cartão é meio de pagamento; virar empréstimo pelo rotativo é a forma mais cara de dever.",
        "Passo 3 — Cheque especial: o limite não é salário. Exemplo fictício: usar R$ 500 do cheque especial por um mês, a taxa ilustrativa de 8% ao mês, gera R$ 40 de juros e saldo devedor de R$ 540. O problema não é só a taxa: é a ilusão de que o limite faz parte da renda. Quem 'mora' no cheque especial paga juros todo mês para sustentar um padrão que a renda não sustenta — sinal de que o orçamento, e não o limite, precisa de ajuste.",
        "Passo 4 — Consignado e por que custa menos. No consignado, a parcela é descontada direto do salário ou benefício: o risco de não receber é menor para quem empresta, e por isso a taxa tende a ser menor que a do crédito pessoal comum e muito menor que a do rotativo. Mas 'mais barato' não é 'sem risco': a parcela compromete a renda por muitos meses, reduz a margem para imprevistos e existe limite legal de comprometimento da renda (a margem consignável). Comparação honesta entre modalidades usa CET e total pago, nunca só a parcela mensal."
      ],
      atividade: "Feira de propostas fictícias: cada grupo recebe três cartões de oferta de empréstimo de R$ 2.000 (valores fictícios criados pelo professor), por exemplo: A) 12 × R$ 190 = R$ 2.280, custo de R$ 280; B) 18 × R$ 140 = R$ 2.520, custo de R$ 520; C) 10 × R$ 225 = R$ 2.250, custo de R$ 250. Tarefas: calcular total e custo de cada uma, ordenar da mais barata para a mais cara e responder: 'Se a família fictícia só consegue pagar até R$ 150 por mês, qual proposta cabe — e quanto ela paga a mais por essa escolha?' (Resposta esperada: só a B cabe na parcela, e ela custa R$ 270 a mais que a C: 2.520 − 2.250.) Discussão final: caber na parcela e ser barato são coisas diferentes; às vezes a decisão certa é não pegar o crédito agora.",
      avaliacao: "Formativa: conferir a ordenação e a justificativa escrita de cada grupo. Critério: usa total pago e custo do crédito na comparação e percebe o conflito entre parcela que cabe e custo total. Retome a votação da abertura: quem mudou de ideia explica por quê.",
      adaptacao: "Cartões de oferta com os três números já destacados (recebe, parcela, número de meses) para reduzir a carga de leitura; calculadora permitida. Versão de entrada com empréstimo de R$ 1.000 e duas propostas. Para avançados: incluir uma tarifa fictícia de R$ 50 na proposta 'mais barata' e recalcular o custo real, mostrando o sentido do CET.",
      fechamento: "Síntese: parcela é o que cabe no mês; CET e total pago são o que o crédito custa de verdade. Rotativo e cheque especial são emergência cara, consignado é mais barato mas compromete a renda. Antes de assinar: quanto recebo, quanto pago no total, em quanto tempo — e qual é o CET?",
      diario: "Educação financeira: crédito e custo efetivo total (CET), comparando propostas pelo total pago. Rotativo do cartão, cheque especial e consignado com exemplos fictícios calculados. Atividade em grupos de comparação de ofertas.",
      referencias: [
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "Banco Central do Brasil, materiais sobre CET, rotativo do cartão e cheque especial (regras vigentes na fonte oficial)",
        "ENEF — Estratégia Nacional de Educação Financeira",
        "Código de Defesa do Consumidor (Lei nº 8.078/1990), informação clara sobre custo do crédito"
      ]
    },
    {
      id: "fin-endividamento-direitos",
      titulo: "Endividamento e superendividamento: direitos de quem deve",
      serie: "2ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Quando a dívida passa do tamanho da renda, a pessoa perde todos os direitos — ou a lei protege um mínimo para viver?",
      objetivos: [
        "Diferenciar estar endividado de estar superendividado e reconhecer sinais de alerta.",
        "Conhecer os direitos do consumidor previstos na Lei nº 14.181/2021 (Lei do Superendividamento) e no CDC.",
        "Montar, com números fictícios, um plano de renegociação que preserve o mínimo existencial."
      ],
      bncc: "Competência Geral 10 (responsabilidade e cidadania), Competência Geral 7 (argumentação) e Competência Geral 9 (empatia e cooperação); áreas de Ciências Humanas e Sociais Aplicadas e Matemática. Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Ciências Humanas (direitos e cidadania); Matemática (porcentagem da renda); Língua Portuguesa (negociação e argumentação).",
      abertura: "Comece com cuidado e combinados claros: 'Hoje falamos de dívida com números inventados. Ninguém precisa contar nada da própria casa, e dever não é vergonha nem falha de caráter: é uma situação que pode acontecer com qualquer família, por desemprego, doença ou crédito caro.' Apresente a personagem fictícia: renda de R$ 3.000 e três parcelas que somam mais da metade da renda. Pergunta: 'Isso ainda é só uma fase apertada ou já é superendividamento?'.",
      desenvolvimento: [
        "Passo 1 — A conta do aperto. Personagem fictícia: renda mensal de R$ 3.000. Parcelas: cartão R$ 900, empréstimo R$ 600, crediário R$ 400. Total de parcelas: R$ 1.900, ou seja, cerca de 63,3% da renda (1.900 ÷ 3.000). Sobram R$ 1.100 para moradia, comida, transporte e contas — que, no exemplo fictício, custam R$ 1.400. Faltam R$ 300 todo mês: a pessoa paga uma dívida fazendo outra. Esse é o retrato do superendividamento: impossibilidade de pagar o conjunto das dívidas sem comprometer o básico para viver, sem ter agido de má-fé.",
        "Passo 2 — O que a Lei nº 14.181/2021 mudou. A Lei do Superendividamento, que alterou o Código de Defesa do Consumidor, reconhece essa situação e cria caminhos: direito à informação clara sobre o custo do crédito, proibição de assédio e pressão para contratar, e a possibilidade de renegociação conjunta das dívidas com um plano de pagamento que preserve o mínimo existencial — o valor necessário para as despesas básicas de sobrevivência. Órgãos de defesa do consumidor (como o Procon) e a Defensoria Pública podem orientar e mediar; o processo pode envolver audiência de conciliação com os credores. Não cite valor fixo de mínimo existencial de memória: ele é regulamentado e pode mudar; o conceito é o que importa na aula.",
        "Passo 3 — Renegociar com número, não com desespero. Antes de aceitar qualquer proposta: listar todas as dívidas (credor, saldo, parcela, taxa), somar as parcelas, calcular quanto da renda elas consomem e definir quanto é possível pagar sem tirar comida e moradia. No exemplo fictício: se a renegociação reduz o total de parcelas de R$ 1.900 para R$ 900, sobram R$ 2.100 da renda de R$ 3.000 — cobrindo os R$ 1.400 de despesas básicas e ainda deixando R$ 700 de folga para imprevistos e reserva. Prazo maior com parcela que cabe pode custar mais no total, mas devolve a vida ao orçamento; essa troca deve ser consciente, com a conta na mesa.",
        "Passo 4 — Armadilhas de quem está apertado. Trocar dívida cara por outra ainda mais cara ('empréstimo para negativado' com taxa altíssima), pagar 'empresa que limpa o nome' sem garantia, assinar renegociação sem ler o total, e sofrer cobrança abusiva (ameaça, exposição, ligação em horário impróprio) — o CDC proíbe cobrança vexatória. Nome negativado tem prazo e regras; ninguém pode ser exposto ou humilhado por dever. Informação e órgão público gratuito (Procon, Defensoria) vêm antes de qualquer pagamento a intermediário."
      ],
      atividade: "Simulação de renegociação com a personagem fictícia: em grupos, um aluno representa a consumidora, outro o credor, outro o mediador do Procon (papéis sorteados, sem relação com a vida real de ninguém). O grupo recebe a tabela de dívidas fictícias do Passo 1 e precisa fechar um plano: parcela total mensal que preserve as despesas básicas de R$ 1.400, prazo estimado e justificativa. Conferência do professor: parcela total máxima razoável no exemplo é de até R$ 1.600 (3.000 − 1.400), e um plano saudável fica abaixo disso para deixar folga. Cada grupo apresenta o plano em 2 minutos; a turma avalia se o mínimo existencial foi respeitado.",
      avaliacao: "Formativa: qualidade do plano apresentado — soma correta, mínimo existencial preservado, argumentação respeitosa na negociação. Bilhete de saída anônimo: 'Um direito de quem está superendividado que eu não conhecia é...'. Nenhuma pergunta sobre a situação real das famílias.",
      adaptacao: "Tabela de dívidas já somada parcialmente para quem tem dificuldade com operações; roteiro de falas da simulação com frases de apoio ('Preciso de uma parcela que caiba depois das despesas básicas, que são...'). Quem não quiser atuar pode ser o calculista do grupo. Linguagem simples e acolhedora durante toda a aula, com atenção a alunos que possam estar vivendo isso em casa.",
      fechamento: "Síntese: superendividamento tem nome, lei e caminho — Lei nº 14.181/2021, mínimo existencial, renegociação com conta na mesa e ajuda gratuita do Procon e da Defensoria. Dever não retira dignidade nem direitos; informação é a primeira parcela do plano.",
      diario: "Educação financeira: endividamento e superendividamento, Lei nº 14.181/2021, direitos do consumidor e mínimo existencial. Simulação de renegociação com personagem fictícia e cálculo do comprometimento da renda.",
      referencias: [
        "Lei nº 14.181/2021 — Lei do Superendividamento (altera o Código de Defesa do Consumidor)",
        "Código de Defesa do Consumidor (Lei nº 8.078/1990)",
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "ENEF — Estratégia Nacional de Educação Financeira"
      ]
    },
    {
      id: "fin-golpes-digitais-bets",
      titulo: "Golpes digitais e apostas: a matemática por trás da perda",
      serie: "2ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Se tanta gente 'ganha' nas apostas e nos links que chegam pelo celular, por que a conta quase sempre fecha no prejuízo?",
      objetivos: [
        "Reconhecer golpes comuns envolvendo Pix, phishing e engenharia social, e saber como se proteger e reagir.",
        "Calcular o valor esperado de uma aposta simples e entender por que a casa tem vantagem matemática.",
        "Proteger dados pessoais e identificar sinais de site, mensagem e 'oportunidade' fraudulenta."
      ],
      bncc: "Competência Geral 5 (cultura digital) e Competência Geral 2 (pensamento científico, crítico e criativo); áreas de Matemática e suas Tecnologias (probabilidade) e Linguagens. Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Matemática (probabilidade e valor esperado); cultura digital e Língua Portuguesa (leitura crítica de mensagens); Ciências Humanas (consumo e vulnerabilidade).",
      abertura: "Leia duas mensagens fictícias criadas para a aula: 'Banco: sua conta será bloqueada hoje. Clique no link e confirme sua senha' e 'Você ganhou um Pix de R$ 500! Para liberar, pague a taxa de R$ 29,90'. Pergunte: 'O que essas mensagens têm em comum?'. Pressa, medo ou ganância, link estranho e pedido de senha ou pagamento. Combinado da aula: ninguém conta se já caiu em golpe; analisamos as mensagens, não as pessoas.",
      desenvolvimento: [
        "Passo 1 — Como o golpe funciona. Phishing: mensagem que imita banco, loja ou órgão público para roubar senha e dados. Golpes com Pix: comprovante falso, 'Pix agendado' que não caiu, pedido de devolução de um Pix que nunca existiu, clonagem de conta de mensagem pedindo dinheiro 'para um parente'. Engenharia social é o coração de todos: o golpista não quebra o sistema, convence a pessoa. Defesas: nunca clicar em link de mensagem inesperada; abrir o aplicativo oficial por conta própria; conferir nome e chave antes de confirmar o Pix; desconfiar de urgência; ativar verificação em duas etapas; senha de banco não se passa para ninguém, nem para 'funcionário do banco'.",
        "Passo 2 — Caiu, e agora? Agir rápido: avisar o banco imediatamente pelos canais oficiais e pedir o bloqueio e o registro da contestação; guardar prints e comprovantes; registrar boletim de ocorrência; trocar senhas. O Pix tem mecanismo de devolução em casos de fraude (o chamado MED, Mecanismo Especial de Devolução, regulado pelo Banco Central), mas ele depende de rapidez e de saldo na conta de destino — não é garantia de recuperar tudo. Prevenção continua sendo a proteção principal.",
        "Passo 3 — Bets e a matemática da perda. Exemplo fictício e simplificado: um jogo em que a chance de ganhar é 1 em 10 e o prêmio é 8 vezes o valor apostado. Apostando R$ 10 por vez, em 100 apostas gastam-se R$ 1.000. O esperado é ganhar cerca de 10 vezes, recebendo 10 × R$ 80 = R$ 800. Resultado esperado: perder R$ 200 a cada R$ 1.000 apostados, ou seja, perder em média R$ 2 por aposta de R$ 10. Isso é o valor esperado negativo: a casa não precisa de sorte, precisa só de volume — a matemática trabalha para ela. Ganhar uma vez é possível e é o que a propaganda mostra; perder no conjunto é o desenho do jogo. Aposta não é investimento, não é renda e não resolve dívida; para menores de 18 anos, apostas são proibidas no Brasil.",
        "Passo 4 — Dados pessoais valem dinheiro. CPF, data de nascimento, foto de documento e código recebido por mensagem são chaves para abrir conta e fazer empréstimo no nome de outra pessoa. Regras práticas: não enviar documento por mensagem para desconhecido, não compartilhar código de verificação com ninguém, revisar permissões de aplicativos, usar senhas diferentes e desconfiar de 'emprego fácil' que pede pagamento ou dados bancários. Se a oferta promete dinheiro rápido sem esforço, o produto provavelmente é você."
      ],
      atividade: "Detetives de mensagens: cada grupo recebe 4 mensagens fictícias impressas ou copiadas do quadro (golpe do Pix, phishing de banco, 'investimento garantido' e uma mensagem legítima de exemplo). Tarefas: marcar os sinais de alerta em cada uma, decidir 'clico, ignoro ou confiro no canal oficial' e justificar. Segunda parte, conta das apostas: com o jogo fictício do Passo 3, calculem quanto se espera perder apostando R$ 20 por dia durante 30 dias. Conferência: gasto total de R$ 600; perda esperada de 20% do apostado, ou seja, cerca de R$ 120 no mês — sem contar a chance real de perder bem mais. Sem celular e sem acesso a nenhum site de aposta: tudo fictício, no papel.",
      avaliacao: "Formativa: sinais de alerta identificados e justificativas na atividade; conta do valor esperado conferida em grupo. Bilhete de saída: 'Três coisas que eu confiro antes de fazer um Pix ou clicar num link são...'.",
      adaptacao: "Mensagens fictícias em fonte grande, lidas em voz alta; lista de sinais de alerta como apoio visual durante a atividade. Na conta das apostas, começar com 10 apostas em vez de 100 para quem precisa de números menores. Sensibilidade: alunos podem ter familiares envolvidos com apostas ou golpes — tratar sempre como desenho do sistema, nunca como falha de quem perdeu.",
      fechamento: "Síntese: golpe usa pressa e emoção; aposta usa matemática com vantagem da casa. Pausar, conferir no canal oficial e fazer a conta do valor esperado são defesas que cabem no bolso de qualquer pessoa.",
      diario: "Educação financeira: golpes digitais (Pix, phishing, engenharia social), proteção de dados e matemática das apostas com cálculo de valor esperado. Atividade de análise de mensagens fictícias e conta de perda esperada.",
      referencias: [
        "Banco Central do Brasil, materiais de segurança sobre Pix e Mecanismo Especial de Devolução (MED)",
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "ENEF — Estratégia Nacional de Educação Financeira",
        "Lei nº 14.790/2023 — apostas de quota fixa no Brasil (proibição para menores de 18 anos)"
      ]
    },
    {
      id: "fin-impostos-servicos-publicos",
      titulo: "Impostos e serviços públicos: para onde vai o dinheiro de todo mundo",
      serie: "2ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Se todo mundo reclama de imposto, quem pagaria a escola, o posto de saúde e a rua asfaltada?",
      objetivos: [
        "Explicar para que servem os tributos e diferenciar imposto, taxa e contribuição com exemplos do cotidiano.",
        "Entender a nota fiscal como instrumento de cidadania e de combate à sonegação.",
        "Ler, de forma simplificada, como um orçamento público distribui recursos entre áreas."
      ],
      bncc: "Competência Geral 10 (responsabilidade e cidadania) e Competência Geral 7 (argumentação); áreas de Ciências Humanas e Sociais Aplicadas e Matemática. Tema transversal Educação Financeira (ENEF) e educação fiscal.",
      transversalidade: "História e Geografia (Estado, município e serviços); Matemática (porcentagem e leitura de gráficos); Língua Portuguesa (debate argumentativo).",
      abertura: "Pergunte: 'Quem aqui já usou hoje algo pago com dinheiro público?'. Vá listando: a escola, a rua, o ônibus subsidiado ou a via por onde ele passa, a água tratada, a iluminação, o posto de saúde. A maioria usou vários antes das 8h da manhã. Gancho: imposto não é um tema distante de Brasília; é o financiamento invisível do dia a dia — e por isso merece ser entendido e cobrado, não só reclamado.",
      desenvolvimento: [
        "Passo 1 — Tipos de tributo sem juridiquês. Imposto: financia o Estado de forma geral, sem destino amarrado a um serviço específico para quem pagou (ex.: imposto de renda, ICMS sobre mercadorias, IPTU sobre imóvel). Taxa: paga por um serviço público específico ou pelo exercício de fiscalização (ex.: taxa de coleta de lixo em muitos municípios, taxa de emissão de documento). Contribuição: tem finalidade definida, como as contribuições que financiam a seguridade social (previdência, saúde e assistência). Esferas: União, estados e municípios cobram tributos diferentes e prestam serviços diferentes — por isso o orçamento da cidade importa tanto para a vida concreta.",
        "Passo 2 — Imposto embutido no preço. Exemplo fictício e rotulado como ilustração, sem representar alíquota real de nenhum produto: um item vendido por R$ 100 em que R$ 20 correspondem a tributos embutidos ao longo da cadeia e R$ 80 ao custo e à margem de quem vende. Ou seja, mesmo quem nunca declarou imposto de renda paga tributo ao consumir. Isso levanta a discussão de justiça tributária: quem ganha pouco gasta quase tudo em consumo e sente mais o imposto embutido; quem ganha mais pode poupar e investir parte da renda. A turma debate: 'o sistema é justo? O que seria mais justo?'.",
        "Passo 3 — Nota fiscal: papel pequeno, efeito grande. Pedir nota fiscal obriga a venda a ser registrada e o tributo a ser recolhido; sem nota, o imposto embutido no preço pode ficar no bolso de quem vendeu, sem virar serviço público. A nota também é prova de compra para troca e garantia. Alguns estados e municípios têm programas que devolvem parte do imposto ou sorteiam prêmios para quem pede nota com CPF — se for citar o programa local, confira nome e regras na fonte oficial da secretaria da fazenda correspondente, sem prometer benefício. Cidadania fiscal é isso: pagar o que é devido, pedir a nota e cobrar o uso do dinheiro.",
        "Passo 4 — Orçamento público em miniatura. Cidade fictícia com orçamento anual de R$ 100 milhões. Distribuição fictícia para a aula: educação 25% (R$ 25 milhões), saúde 20% (R$ 20 milhões), obras e transporte 15% (R$ 15 milhões), assistência social 10% (R$ 10 milhões), administração e outros 30% (R$ 30 milhões). Soma: 100%. Mostre que orçamento é escolha com limite: aumentar uma área exige tirar de outra ou arrecadar mais. Na vida real, parte do orçamento municipal tem destinação mínima obrigatória por lei, como na educação e na saúde; o restante é decisão política que pode e deve ser acompanhada pela população, inclusive nas audiências públicas e no portal da transparência do município."
      ],
      atividade: "Conselho da cidade fictícia: cada grupo recebe o orçamento fictício de R$ 100 milhões e um problema para resolver (falta de vagas na creche, posto de saúde sem médico, rua sem asfalto — situações fictícias). Tarefa: propor uma redistribuição com porcentagens que somem 100%, calcular os valores em reais de cada área e defender a proposta em 2 minutos, dizendo explicitamente de onde o dinheiro sai. Conferência do professor: porcentagens somando 100 e valores coerentes (ex.: 30% de R$ 100 milhões = R$ 30 milhões). Feche com votação da proposta mais bem justificada — não da mais 'generosa'.",
      avaliacao: "Formativa: coerência matemática da redistribuição e qualidade da justificativa (reconhecer o limite e o custo da escolha). Bilhete de saída: 'Uma diferença entre imposto e taxa é...' e 'Pedir nota fiscal ajuda a cidade porque...'.",
      adaptacao: "Orçamento fictício representado em gráfico de barras ou de pizza desenhado no quadro, com as porcentagens já convertidas em valores para quem tem dificuldade; grupos com calculista designado. Debate com turnos de fala combinados e frases de apoio para argumentar. Para avançados: pesquisar no portal da transparência (material impresso pelo professor, se não houver internet) quanto o município real destina à educação.",
      fechamento: "Síntese: tributo financia o que ninguém compra sozinho — escola, saúde, rua, água. Entender tipos de tributo, pedir nota e acompanhar o orçamento transforma reclamação genérica em cobrança cidadã com endereço certo.",
      diario: "Educação financeira e cidadania fiscal: tipos de tributo, imposto embutido no preço, nota fiscal e orçamento público. Atividade em grupos redistribuindo orçamento fictício de cidade, com porcentagens e defesa argumentada.",
      referencias: [
        "Receita Federal do Brasil, materiais de educação fiscal",
        "ENEF — Estratégia Nacional de Educação Financeira",
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "Constituição Federal de 1988, sistema tributário e destinação mínima para educação e saúde"
      ]
    },
    {
      id: "fin-investimentos-risco",
      titulo: "Investimentos e risco: entender antes de colocar qualquer real",
      serie: "3ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Se um investimento 'rende muito e sem risco', o que a matemática e o bom senso dizem sobre essa frase?",
      objetivos: [
        "Diferenciar renda fixa e renda variável, liquidez, risco e retorno, sem recomendação de produto.",
        "Explicar diversificação com cálculo simples e o papel do FGC como proteção limitada.",
        "Comparar rendimento nominal com inflação para enxergar ganho ou perda real."
      ],
      bncc: "Competência Geral 2 (pensamento científico, crítico e criativo) e Competência Geral 6 (trabalho e projeto de vida); área de Matemática e suas Tecnologias (porcentagem, juros compostos). Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Matemática (porcentagem e juros compostos); Ciências Humanas (mercado e regulação); Projeto de Vida.",
      abertura: "Escreva no quadro a frase fictícia de anúncio: 'Rendimento garantido de 5% ao mês, sem risco, saque quando quiser'. Pergunte: 'Quantos problemas tem nessa frase?'. Guarde as respostas. A aula inteira é o desmonte dela — e o combinado é claro: aqui ninguém indica onde investir; aprendemos os conceitos para não ser enganado e para, no futuro, decidir com informação.",
      desenvolvimento: [
        "Passo 1 — Quatro conceitos que organizam tudo. Retorno: quanto o dinheiro rende. Risco: a chance de render menos que o esperado ou de perder parte do valor. Liquidez: a facilidade de transformar em dinheiro na mão sem perda grande (dinheiro para emergência precisa de liquidez alta). Prazo: por quanto tempo o dinheiro pode ficar parado. Regra geral, sem exceção conhecida: retorno maior vem acompanhado de risco maior, prazo maior ou liquidez menor — quem promete os três ao mesmo tempo está vendendo ilusão. Conferência da frase da abertura: 5% ao mês composto por 12 meses multiplica o valor por cerca de 1,80 (1,05^12 ≈ 1,7959), ou seja, quase dobra em um ano, 'sem risco': incompatível com qualquer investimento legítimo de baixo risco.",
        "Passo 2 — Renda fixa x renda variável. Na renda fixa, as regras de remuneração são conhecidas na contratação (uma taxa combinada ou atrelada a um índice); o valor tende a oscilar pouco, mas não é 'risco zero': existe risco de quem emitiu não pagar e risco de o rendimento perder para a inflação. Na renda variável, como ações, não há remuneração combinada: o valor sobe e desce com o mercado e com a empresa, podendo cair bastante em pouco tempo. Nenhuma das duas é 'a certa': a escolha depende de objetivo, prazo e tolerância a oscilação — e esta aula não recomenda produto nenhum.",
        "Passo 3 — Diversificação com conta. Exemplo fictício: R$ 1.000 divididos em duas aplicações de R$ 500. No período, uma cai 20% (500 × 0,80 = R$ 400) e a outra sobe 10% (500 × 1,10 = R$ 550). Total: R$ 950, perda de 5%. Se os R$ 1.000 estivessem todos na que caiu, o resultado seria R$ 800, perda de 20%. Diversificar não elimina perda nem garante ganho; reduz o estrago de um único tombo. É a versão matemática de 'não colocar todos os ovos na mesma cesta'.",
        "Passo 4 — FGC e ganho real. O Fundo Garantidor de Créditos (FGC) protege depósitos e certos investimentos em instituições financeiras até um limite por pessoa e por instituição, em caso de quebra da instituição — confira o limite vigente e as regras no site do FGC ao preparar a aula, e deixe claro que nem todo investimento tem essa cobertura e que ela não protege contra oscilação de mercado nem contra inflação. Ganho real, com conta fictícia: R$ 1.000 rendem 5% em um ano e viram R$ 1.050; se os preços subiram 8% no mesmo período, o poder de compra é de 1.050 ÷ 1,08 ≈ R$ 972,22 em dinheiro do início do ano. Rendeu no papel e perdeu na vida real. Antes de qualquer investimento, a ordem ensinada pela educação financeira é: sair de dívida cara, montar reserva de emergência com liquidez e só então pensar em prazo longo."
      ],
      atividade: "Tribunal das promessas: grupos recebem três anúncios fictícios criados pelo professor — um prometendo retorno alto garantido, um descrevendo renda fixa com regras claras e rendimento modesto fictício, um de renda variável mostrando só os meses de alta. Tarefas: (a) classificar cada um quanto a retorno prometido, risco e liquidez; (b) apontar o que o anúncio esconde; (c) calcular o ganho real fictício de uma aplicação que rendeu 6% num ano de inflação fictícia de 9% sobre R$ 1.000 (conferência: 1.000 × 1,06 = R$ 1.060; 1.060 ÷ 1,09 ≈ R$ 972,48 de poder de compra). Veredito final de cada grupo em uma frase: 'compraria, não compraria ou faltam informações — porque...'. Sem dinheiro real, sem cadastro em plataforma, sem indicação de produto.",
      avaliacao: "Formativa: classificação correta dos anúncios, identificação do que foi omitido e conta do ganho real. Critério central: o aluno desconfia de retorno alto sem risco e sabe dizer por quê, com número. Retome a frase da abertura e conte quantos problemas a turma agora enxerga.",
      adaptacao: "Cartões de conceito (risco, retorno, liquidez, prazo) com definição curta para consulta durante a atividade; calculadora permitida. Versão simplificada da conta de diversificação com R$ 100 divididos em duas partes de R$ 50. Para avançados: discutir por que reserva de emergência não combina com renda variável, usando os conceitos de liquidez e prazo.",
      fechamento: "Síntese: investimento é troca entre retorno, risco, liquidez e prazo — nunca os quatro a seu favor ao mesmo tempo. Diversificar reduz tombo, FGC protege dentro de limites e regras, e rendimento só é ganho de verdade quando vence a inflação. Entender isso já protege mais que qualquer 'dica quente'.",
      diario: "Educação financeira: investimentos e risco — renda fixa e variável, liquidez, diversificação com cálculo, FGC e ganho real frente à inflação. Atividade de análise crítica de anúncios fictícios, sem recomendação de produto.",
      referencias: [
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "FGC — Fundo Garantidor de Créditos, regras e limite de cobertura vigentes",
        "CVM — Comissão de Valores Mobiliários, materiais de educação do investidor",
        "ENEF — Estratégia Nacional de Educação Financeira"
      ]
    },
    {
      id: "fin-previdencia-futuro",
      titulo: "Previdência e futuro: quem paga a conta de uma vida longa?",
      serie: "3ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Se a gente viver até os 90 anos, de onde vem o dinheiro dos últimos 25 anos de vida?",
      objetivos: [
        "Explicar como funciona a previdência pública (INSS) em regime de repartição e o que é previdência complementar.",
        "Relacionar longevidade, tempo de contribuição e planejamento de longo prazo com cálculos simples.",
        "Reconhecer a diferença entre proteção previdenciária (aposentadoria, invalidez, pensão) e investimento."
      ],
      bncc: "Competência Geral 6 (trabalho e projeto de vida) e Competência Geral 10 (responsabilidade e cidadania); áreas de Ciências Humanas e Sociais Aplicadas e Matemática. Tema transversal Educação Financeira (ENEF).",
      transversalidade: "História e Sociologia (trabalho e proteção social); Matemática (juros compostos e projeções); Projeto de Vida.",
      abertura: "Pergunta direta: 'Até que idade vocês acham que vão viver? E até que idade acham que vão trabalhar?'. Anote as respostas e calcule com a turma a diferença: quem se aposenta aos 65 e vive até os 90 tem 25 anos de vida sem salário — 300 meses. A aula é sobre como uma sociedade e uma pessoa se preparam para esses 300 meses. Sem pessimismo: viver muito é conquista; financiar a vida longa é o desafio.",
      desenvolvimento: [
        "Passo 1 — INSS e repartição. A previdência pública brasileira, administrada pelo INSS, funciona em regime de repartição: as contribuições de quem trabalha hoje pagam os benefícios de quem está aposentado hoje. Não é uma poupança individual com o seu nome; é um pacto entre gerações, sustentado por lei. Além da aposentadoria, o sistema cobre riscos que nenhum jovem planeja: invalidez, doença, morte do provedor (pensão para dependentes), salário-maternidade. Contribuir — inclusive como autônomo ou MEI, nas regras próprias — é o que mantém a cobertura. Regras de idade e tempo de contribuição mudam com reformas; cite apenas a regra vigente conferida em fonte oficial (Previdência Social/INSS) no dia da aula, sem decorar número que pode mudar.",
        "Passo 2 — A conta da vida longa. Exemplo fictício e simplificado, sem correção de preços: gastar R$ 2.000 por mês durante 25 anos de aposentadoria soma 2.000 × 300 = R$ 600.000. Ninguém guarda isso de uma vez; o ponto é enxergar a ordem de grandeza e por que aposentadoria é projeto de décadas, não de última hora. Do outro lado, guardar um valor fictício de R$ 200 por mês durante 30 anos, sem nenhum rendimento, acumula 200 × 360 = R$ 72.000. Com rendimento fictício ilustrativo de 0,5% ao mês sobre os depósitos mensais, o montante seria de aproximadamente R$ 200.903 — a diferença mostra, de novo, o tempo trabalhando a favor de quem começa cedo. Deixe claro: é simulação com taxa fictícia, não promessa de rendimento de nenhum produto.",
        "Passo 3 — Previdência complementar, sem vender plano. Além do INSS, existem planos de previdência complementar (abertos, oferecidos por instituições financeiras, e fechados, ligados a empresas e categorias), regulados e fiscalizados por órgãos do governo. Neles, o dinheiro é acumulado em nome do participante ao longo dos anos para complementar a renda futura. Pontos de leitura crítica antes de qualquer plano, no futuro: taxas cobradas, regras de resgate, tributação e o fato de que rentabilidade passada não garante rentabilidade futura. A aula apresenta o conceito; não indica plano, instituição nem produto.",
        "Passo 4 — Longevidade e sociedade. As pessoas vivem mais e têm menos filhos que no passado, o que pressiona o regime de repartição: proporcionalmente menos trabalhadores contribuindo para mais aposentados recebendo. Daí os debates sobre idade mínima, tempo de contribuição e financiamento da seguridade. Para o aluno, a lição prática é dupla: entender o sistema para votar e opinar com informação, e cuidar da própria trajetória — formalidade no trabalho, contribuição em dia e reserva própria ao longo da vida, no tamanho que couber em cada fase."
      ],
      atividade: "Linha do tempo financeira: cada aluno desenha a própria linha dos 18 aos 90 anos (projeto fictício, sem expor renda de família) e marca: início do trabalho, fases de estudo, possível aposentadoria e os anos depois dela. Depois, em duplas, calculem dois cenários fictícios de guardar R$ 150 por mês, sem rendimento: dos 25 aos 65 anos (40 anos × 12 × 150 = R$ 72.000) e dos 45 aos 65 anos (20 anos × 12 × 150 = R$ 36.000). Discussão: o valor mensal é o mesmo; o que mudou foi o tempo. Feche perguntando o que, além de dinheiro, a pessoa precisa ter aos 70 anos (saúde, moradia, rede de apoio) e como isso também se constrói ao longo da vida.",
      avaliacao: "Formativa: linha do tempo completa e contas dos dois cenários corretas; explicação oral ou escrita da diferença entre repartição (INSS) e acumulação individual (complementar). Critério: entender previdência como proteção e pacto social, não só como 'poupança para velhice'.",
      adaptacao: "Linha do tempo com marcos já impressos para quem tem dificuldade de organização espacial; calculadora permitida e contas com valores redondos. Alunos que já trabalham podem relacionar (se quiserem) com a própria contribuição, sem revelar valores. Para avançados: simular o cenário com rendimento fictício e comparar, reforçando que simulação não é promessa.",
      fechamento: "Síntese: viver muito exige financiar muitos anos sem salário. O INSS organiza isso como pacto entre gerações e protege contra imprevistos; a previdência complementar e a reserva própria complementam. Tempo é o ingrediente que não se compra depois: começar cedo vale mais que começar grande.",
      diario: "Educação financeira: previdência e futuro — INSS em regime de repartição, previdência complementar, longevidade e planejamento de longo prazo com simulações fictícias. Atividade de linha do tempo financeira e comparação de cenários.",
      referencias: [
        "Previdência Social / INSS, materiais oficiais sobre benefícios e contribuição",
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "ENEF — Estratégia Nacional de Educação Financeira",
        "Susep e Previc, regulação da previdência complementar (conceitos gerais)"
      ]
    },
    {
      id: "fin-trabalho-empreendedorismo",
      titulo: "Trabalho e empreendedorismo: CLT, PJ, informal e o custo de um negócio",
      serie: "3ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Ganhar R$ 4.000 como PJ é melhor que ganhar R$ 3.000 de carteira assinada? Depende de quê?",
      objetivos: [
        "Comparar CLT, PJ e trabalho informal considerando direitos, custos e riscos — sem romantizar nenhum dos três.",
        "Calcular o custo completo de um pequeno negócio fictício e montar uma precificação simples.",
        "Entender o que é o MEI e por que formalizar pode proteger, sem transformar empreendedorismo em promessa de enriquecimento."
      ],
      bncc: "Competência Geral 6 (trabalho e projeto de vida) e Competência Geral 10 (responsabilidade e cidadania); áreas de Ciências Humanas e Sociais Aplicadas e Matemática. Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Sociologia e História (mundo do trabalho); Matemática (custos, margem e porcentagem); Projeto de Vida.",
      abertura: "Escreva as duas propostas fictícias no quadro: 'Emprego CLT: R$ 3.000 por mês' e 'Contrato PJ: R$ 4.000 por mês'. Votação rápida: qual é melhor? Depois avise: 'Até o fim da aula, vocês vão descobrir por que a resposta certa é: depende — e vão saber calcular o depende.' Sem romantizar: empreender não é sinônimo de liberdade nem de sucesso garantido; é uma forma de trabalhar com riscos próprios.",
      desenvolvimento: [
        "Passo 1 — O que vem junto com a CLT. No emprego com carteira assinada, além do salário existem direitos previstos em lei: férias remuneradas com adicional, 13º salário, FGTS depositado pelo empregador, contribuição previdenciária, seguro-desemprego em caso de demissão sem justa causa, licença em caso de doença, entre outros. Exemplo fictício e simplificado para comparar: salário de R$ 3.000 mais vale-alimentação fictício de R$ 600 já somam R$ 3.600 por mês, sem contar férias, 13º e FGTS ao longo do ano. O número do anúncio não é o pacote inteiro.",
        "Passo 2 — O que o PJ paga do próprio bolso. No contrato como pessoa jurídica, o valor recebido precisa cobrir o que na CLT vinha junto: impostos sobre o faturamento, contador, contribuição previdenciária própria, reserva para férias e meses sem contrato, plano de saúde se quiser, e o risco de o contrato acabar sem aviso nem seguro-desemprego. Exemplo fictício: receber R$ 4.000 e separar R$ 800 para impostos, contador e previdência deixa R$ 3.200 — menos que os R$ 3.600 do exemplo CLT, e ainda sem férias pagas nem 13º. Não significa que PJ seja sempre pior: com valor bem maior e reserva organizada, pode compensar. Significa que comparar só o número mensal é comparar errado. No trabalho informal, sem registro nem contribuição, o risco é maior: doença ou acidente podem zerar a renda sem nenhuma proteção — por isso contribuir para a previdência, mesmo por conta própria, é decisão de proteção, não burocracia.",
        "Passo 3 — Custo de um negócio e precificação simples. Negócio fictício: venda de marmitas. Custo por unidade: ingredientes R$ 12, embalagem R$ 2, entrega e taxas R$ 3 — custo direto de R$ 17 por marmita. Se o preço de venda for R$ 20, sobram R$ 3 por unidade antes de pagar gás, aluguel do ponto, impostos e o próprio trabalho de quem cozinha. Precificação com margem sobre o preço: para ter margem de 30% sobre o preço final, preço = custo ÷ (1 − 0,30) = 17 ÷ 0,70 ≈ R$ 24,29. Atenção à confusão clássica: acrescentar 25% sobre um custo de R$ 20 dá preço de R$ 25 e lucro de R$ 5, que é margem de 20% sobre o preço (5 ÷ 25), não de 25%. Quem precifica sem somar todos os custos trabalha muito e 'não vê o dinheiro' — problema de conta, não de esforço.",
        "Passo 4 — MEI e formalização sem ilusão. O Microempreendedor Individual (MEI) é uma forma simplificada de formalizar um pequeno negócio, com CNPJ, pagamento mensal unificado que inclui contribuição previdenciária e acesso a direitos como aposentadoria e auxílio em caso de doença, dentro das regras do programa. Existem limite de faturamento, lista de atividades permitidas e obrigações (como declaração anual); confira os valores e regras vigentes no Portal do Empreendedor ao preparar a aula, pois eles mudam. Formalizar protege e permite emitir nota e vender para empresas; não garante cliente, lucro nem sucesso. A maioria dos pequenos negócios fecha nos primeiros anos por falta de capital de giro e de precificação correta — saber disso antes é proteção, não pessimismo."
      ],
      atividade: "Em grupos, montem um negócio fictício simples (brigadeiro, conserto de celular, tranças, marmita — à escolha do grupo) com: lista de custos por unidade somada corretamente, preço de venda calculado com margem definida, e quantas unidades precisam vender por mês para cobrir um custo fixo fictício de R$ 600 (ex.: se sobram R$ 3 por unidade, são 200 unidades: 600 ÷ 3). Segunda parte: comparem, com os exemplos fictícios da aula, uma proposta CLT e uma PJ para a mesma função, listando o que cada uma inclui e o que falta. Apresentação de 2 minutos por grupo, com a conta visível no quadro ou no papel.",
      avaliacao: "Formativa: custos somados sem esquecer itens óbvios, preço coerente com a margem escolhida e ponto de equilíbrio calculado. Na comparação CLT x PJ, critério: listar direitos e custos dos dois lados, sem concluir que um é 'sempre melhor'.",
      adaptacao: "Planilha de custos com linhas já nomeadas (ingredientes/material, embalagem, entrega, taxas) para preencher; calculadora permitida. Alunos que já ajudam em negócio da família podem usar a experiência sem revelar valores reais. Para avançados: incluir o custo do próprio tempo (horas trabalhadas × valor da hora) na precificação e discutir o que muda.",
      fechamento: "Síntese: salário, faturamento e lucro são três coisas diferentes. CLT traz pacote de direitos, PJ exige pagar do bolso o que vinha junto, informal deixa a pessoa sem rede. Negócio saudável começa na conta de custos e no preço certo — o resto é trabalho, risco e tempo, sem promessa de enriquecimento rápido.",
      diario: "Educação financeira: trabalho e empreendedorismo — comparação CLT, PJ e informal com direitos e custos, precificação simples de negócio fictício e MEI. Atividade em grupos de custos, margem e ponto de equilíbrio.",
      referencias: [
        "Portal do Empreendedor (Governo Federal), regras vigentes do MEI",
        "Sebrae, materiais de precificação e gestão para pequenos negócios",
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "ENEF — Estratégia Nacional de Educação Financeira"
      ]
    },
    {
      id: "fin-enem-matematica-financeira",
      titulo: "Matemática financeira no ENEM e na vida: porcentagem, juros e gráficos",
      serie: "3ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "A questão do ENEM sobre desconto e juros é só prova — ou é a mesma conta que decide uma compra de verdade?",
      objetivos: [
        "Resolver questões estilo ENEM de porcentagem, descontos sucessivos, juros simples e leitura de tabelas e gráficos.",
        "Identificar as armadilhas clássicas: somar porcentagens, confundir base de cálculo e ler gráfico sem olhar a escala.",
        "Transferir as estratégias da prova para decisões reais de compra, salário e conta de consumo."
      ],
      bncc: "Competência Geral 2 (pensamento científico, crítico e criativo); área de Matemática e suas Tecnologias (porcentagem, juros, leitura de gráficos e tabelas). Tema transversal Educação Financeira (ENEF).",
      transversalidade: "Matemática (porcentagem, juros e estatística básica); Língua Portuguesa (interpretação de enunciado); Projeto de Vida.",
      abertura: "Escreva no quadro: 'Produto de R$ 200 com 20% de desconto e depois mais 10% de desconto no caixa. Desconto total de 30%?'. Votação rápida. A maioria soma 20 + 10. A conta certa vem no desenvolvimento — e é a mesma armadilha do anúncio de loja e da questão de prova. Combinado: hoje o ENEM é o pretexto; o assunto é não ser enganado por porcentagem em nenhum dos dois lugares.",
      desenvolvimento: [
        "Passo 1 — Questão estilo ENEM 1: descontos sucessivos (criada para esta aula). Enunciado: 'Uma loja anuncia um tênis de R$ 200 com 20% de desconto. No caixa, quem paga no Pix recebe mais 10% de desconto sobre o valor já reduzido. Qual é o preço final e o desconto total em porcentagem?' Resolução comentada: primeiro desconto, 200 × 0,80 = R$ 160. Segundo desconto sobre R$ 160, não sobre R$ 200: 160 × 0,90 = R$ 144. Desconto total: 200 − 144 = R$ 56, ou seja, 28% (56 ÷ 200) — não 30%. Gabarito comentado: preço final R$ 144; a armadilha é somar porcentagens de bases diferentes. Na vida real, é exatamente assim que '20% + 10%' no anúncio rende menos do que parece.",
        "Passo 2 — Questão estilo ENEM 2: juros simples (criada para esta aula). Enunciado: 'Uma pessoa aplica R$ 800 em um investimento fictício a juros simples de 1,5% ao mês. Quanto terá ao fim de 6 meses?' Resolução comentada: juros de um mês, 800 × 0,015 = R$ 12; em 6 meses, 12 × 6 = R$ 72; montante, 800 + 72 = R$ 872. Gabarito comentado: R$ 872. Armadilha: aplicar juros compostos quando o enunciado diz simples — ou o contrário. Na vida real, a mesma conta aparece invertida em empréstimo e parcelamento: saber se o juro é simples ou composto muda o total pago.",
        "Passo 3 — Questão estilo ENEM 3: tabela e variação percentual (criada para esta aula). Enunciado: 'A tabela mostra o consumo de água de uma residência fictícia: janeiro, 40 m³; fevereiro, 46 m³. Qual foi o aumento percentual de janeiro para fevereiro?' Resolução comentada: aumento de 6 m³ sobre a base de janeiro, 6 ÷ 40 = 0,15, ou seja, 15%. Gabarito comentado: 15%. Armadilhas: dividir pela base errada (6 ÷ 46 daria cerca de 13%) e confundir aumento absoluto (6 m³) com aumento percentual. Variação percentual sempre pergunta: 'em relação a quê?'. É a mesma pergunta que desmonta manchete de inflação, reajuste e 'vendas subiram 200%'.",
        "Passo 4 — Gráficos que enganam sem mentir. Mostre (desenhe no quadro) o mesmo crescimento representado de dois jeitos: eixo vertical começando do zero e eixo cortado, que faz uma alta pequena parecer explosão. Estratégia de prova e de vida: ler título, unidade, escala e período antes de concluir qualquer coisa; desconfiar de gráfico sem fonte; refazer a conta da variação percentual a partir dos números da tabela. Quem domina porcentagem, base de cálculo e leitura de gráfico resolve a questão do ENEM e a do anúncio com a mesma ferramenta."
      ],
      atividade: "Simulado curto em duplas, no papel, com três questões novas estilo ENEM criadas pelo professor nos mesmos moldes (desconto sucessivo, juros e variação percentual com tabela), cada uma com alternativas. Depois da resolução, troca de cadernos entre duplas para correção com gabarito comentado projetado ou lido pelo professor: cada dupla marca onde a outra caiu ou escapou da armadilha. Questão bônus de transferência: 'Um salário fictício de R$ 2.500 teve reajuste de 6%. Qual é o novo salário e quanto ele vale se os preços subiram 6% no mesmo período?' (Conferência: 2.500 × 1,06 = R$ 2.650; com inflação de 6%, o poder de compra fica igual ao de antes: 2.650 ÷ 1,06 = R$ 2.500.)",
      avaliacao: "Formativa: desempenho no simulado usado como diagnóstico, não como nota punitiva — mapear quais armadilhas pegaram a turma (somar porcentagens, base errada, escala de gráfico) e retomar só essas na aula seguinte. Bilhete de saída: 'A armadilha de porcentagem que eu não caio mais é...'.",
      adaptacao: "Enunciados lidos em voz alta e com os dados sublinhados para quem tem dificuldade de interpretação; calculadora permitida na parte de transferência, e sem calculadora em pelo menos uma questão do simulado para treinar conta de cabeça com números redondos, como pede a prova. Tempo estendido para quem precisa. Para avançados: criar uma questão estilo ENEM para outra dupla resolver, com gabarito comentado.",
      fechamento: "Síntese: porcentagem sempre tem uma base; desconto sobre desconto não soma; juro simples e composto são contas diferentes; gráfico se lê pela escala. É o conteúdo do ENEM e, ao mesmo tempo, o manual de defesa do consumidor que a turma leva para fora da escola.",
      diario: "Educação financeira: matemática financeira estilo ENEM — descontos sucessivos, juros simples, variação percentual e leitura crítica de gráficos, com questões criadas para a aula e gabarito comentado. Simulado curto em duplas com correção entre pares.",
      referencias: [
        "INEP, Matriz de Referência do ENEM — Matemática e suas Tecnologias",
        "Banco Central do Brasil, Caderno de Educação Financeira — Gestão de Finanças Pessoais",
        "ENEF — Estratégia Nacional de Educação Financeira",
        "IBGE, materiais de leitura de indicadores e gráficos"
      ]
    }
  ]
});
