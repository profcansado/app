window.PACK_CONTEUDO = window.PACK_CONTEUDO || {};
window.PACK_CONTEUDO.colecoes = window.PACK_CONTEUDO.colecoes || [];
window.PACK_CONTEUDO.colecoes.push({
  id: "pensamento-computacional",
  nome: "Pensamento Computacional",
  etiqueta: "BNCC Computação · Ensino Médio",
  descricao: "Doze planos de aula de pensamento computacional para o Ensino Médio, alinhados ao complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022) e aos seus três eixos — Pensamento Computacional, Mundo Digital e Cultura Digital. Progressão em três anos: na 1ª série, algoritmos, decomposição, padrões, abstração e dados; na 2ª, lógica, busca, ordenação, robótica de baixo custo e transferência para outras matérias; na 3ª, inteligência artificial, ética, segurança digital e projeto final no espírito do Bebras e da Olimpíada Brasileira de Informática (OBI). Tudo desplugado ou de baixíssimo custo, pensado para a escola pública real: papel, cartas, quadro e a própria turma — sem pressupor laboratório de informática nem kit de robótica.",
  planos: [
    {
      id: "pc-algoritmo-robo-humano",
      titulo: "Algoritmo é receita? Instruções precisas e o robô humano",
      serie: "1ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Se você mandar alguém 'fazer um sanduíche', quantas decisões essa pessoa tomou que você nem percebeu — e o que acontece quando quem executa não pode adivinhar nada?",
      objetivos: [
        "Definir algoritmo como sequência finita de instruções precisas, executável passo a passo, e distinguir instrução precisa de instrução vaga.",
        "Identificar os três blocos básicos de qualquer algoritmo: sequência, repetição (laço) e decisão (se/então).",
        "Testar, encontrar o erro (depurar) e corrigir um algoritmo executado por outra pessoa, sem culpar o executor."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixo Pensamento Computacional: compreender algoritmos como sequências de instruções e resolver problemas com precisão e depuração. Competências Gerais 2 (pensamento científico, crítico e criativo) e 4 (comunicação).",
      transversalidade: "Língua Portuguesa (instruções, verbos no imperativo, ambiguidade); Matemática (sequências e ordem); Arte (desenho a partir de instruções).",
      abertura: "Peça a um voluntário que dite, da carteira, como fazer um sanduíche de queijo, enquanto você executa no quadro de forma literal e exagerada com objetos imaginários: se disserem 'pegue o pão', pergunte 'qual mão? de onde?'; se disserem 'passe a manteiga', mime passar com a mão fechada. A turma ri — e percebe o ponto: humanos completam lacunas com bom senso; um computador, não. Algoritmo é a receita escrita para quem não pode adivinhar nada.",
      desenvolvimento: [
        "Passo 1 — Precisão sob teste. Em duplas, um aluno escreve instruções para o colega desenhar uma figura simples (ex.: um quadrado com um triângulo em cima, como uma casinha) sem mostrar a figura e sem usar gestos. O desenhista só pode executar o que está escrito, literalmente. Comparem os desenhos: quase nenhum sai igual ao original. Pergunta-guia: o erro foi de quem desenhou ou de quem escreveu? Conclusão: em computação, quem programa é responsável pela precisão; o executor só obedece.",
        "Passo 2 — Os três blocos. Reescreva com a turma um algoritmo curto no quadro usando os três blocos: sequência (passos em ordem), repetição ('repita 4 vezes: avance 1 passo e vire 90° à direita' — que desenha um quadrado) e decisão ('se houver parede à frente, vire à esquerda; senão, avance'). Mostre que programas enormes são combinações desses três blocos, repetidos e encaixados. Referência para o professor: Jeannette Wing, no artigo 'Computational Thinking' (Communications of the ACM, 2006), define pensamento computacional como formular problemas de modo que suas soluções possam ser executadas por um agente que processa informação — gente ou máquina.",
        "Passo 3 — Depurar é parte do trabalho. Entregue (ou escreva no quadro) um algoritmo com erro proposital para sair da sala até a cantina: passos fora de ordem ou uma repetição infinita ('repita para sempre: ande em círculo'). A turma executa mentalmente, aponta onde trava e propõe a correção mínima. Nomeie o processo: testar, localizar o erro, corrigir, testar de novo — depuração (debugging). Erro não é fracasso; é informação.",
        "Passo 4 — Algoritmo no cotidiano. Liste com a turma algoritmos que já usam sem chamar assim: receita, regra de jogo, roteiro de ônibus, instruções de montagem, o passo a passo para resolver uma equação. Pergunte o que todos têm em comum: entrada (ingredientes, dados), passos precisos em ordem e saída (o prato, o resultado). Quem enxerga essa estrutura começa a pensar computacionalmente."
      ],
      atividade: "Robô humano: em grupos de 4 ou 5, um aluno é o robô (vendado com um lenço ou de olhos fechados, sempre com um colega 'anjo da guarda' ao lado para garantir segurança e o direito de parar a qualquer momento; quem não quiser vendar os olhos pode ser o programador ou o anjo). O grupo escreve antes, no papel, o algoritmo para o robô atravessar um percurso simples e seguro da sala (ex.: sair da porta, contornar uma carteira, pegar um objeto sobre a mesa do professor) usando só comandos combinados: 'avance 1 passo', 'vire 90° à esquerda/direita', 'pare', 'pegue o objeto'. Na execução, o programador só lê o que está escrito — nada de improvisar. Se o robô bater (de leve, no percurso protegido) ou errar o caminho, o grupo volta, depura o algoritmo e tenta de novo. Vence a cooperação: todos os grupos que completarem o percurso após depurar comemoram; registre quantas depurações cada grupo precisou e normalize o número.",
      avaliacao: "Formativa: recolha o algoritmo escrito de cada grupo (versão inicial e versão depurada). Critério: instruções precisas e executáveis, uso consciente de repetição ou decisão e correção do erro identificada. Bilhete de saída individual: 'Escreva uma instrução vaga e reescreva-a de forma precisa.'",
      adaptacao: "Percurso sentado, sobre a carteira, com um objeto movido por comandos para quem tem mobilidade reduzida ou não quer se deslocar; comandos em cartões grandes com setas para quem tem dificuldade de leitura; papéis rotativos para todos participarem (programador, robô, anjo, registrador). Para alunos avançados: limitar o número de comandos e exigir o uso de uma repetição e de uma decisão no percurso.",
      fechamento: "Síntese construída com a turma: algoritmo é instrução precisa para um executor que não adivinha; sequência, repetição e decisão constroem qualquer programa; depurar faz parte do processo, não é sinal de incapacidade. Da próxima vez que uma instrução 'não funcionar', a pergunta certa é: onde está a imprecisão?",
      diario: "Pensamento computacional: conceito de algoritmo, precisão de instruções, sequência, repetição e decisão, com depuração. Atividade desplugada do robô humano guiado por algoritmo escrito. Bilhete de saída formativo.",
      referencias: [
        "Jeannette M. Wing, 'Computational Thinking', Communications of the ACM, 2006",
        "CS Unplugged (Tim Bell e colegas, Universidade de Canterbury, Nova Zelândia) — atividades desplugadas de ciência da computação",
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CSTA K-12 Computer Science Standards (Computer Science Teachers Association, EUA)"
      ]
    },
    {
      id: "pc-decomposicao-problema-grande",
      titulo: "Decomposição: quebrar o problema grande em pedaços",
      serie: "1ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Como se organiza uma festa para 300 pessoas, se constrói um prédio ou se faz um jogo inteiro — ninguém resolve 'tudo de uma vez', então por onde se começa?",
      objetivos: [
        "Aplicar a decomposição: dividir um problema grande em subproblemas menores, nomeáveis e atacáveis um a um.",
        "Identificar dependências entre as partes (o que precisa vir antes) e as 'fronteiras' entre elas (o que uma parte entrega para a outra).",
        "Reconhecer a decomposição em sistemas reais (um aplicativo, a escola, um evento) e usá-la para planejar em equipe."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixo Pensamento Computacional: decompor problemas complexos em partes menores e organizar soluções. Competências Gerais 2 (pensamento científico, crítico e criativo) e 9 (empatia e cooperação).",
      transversalidade: "Matemática (problemas em etapas); Projeto de Vida (planejamento); todas as áreas (projetos e trabalhos em grupo).",
      abertura: "Escreva no quadro um problema assustador de propósito: 'Organizar a festa junina da escola inteira'. Pergunte: 'Por onde vocês começam?' Deixe o silêncio e o riso acontecerem. Depois: 'E se eu pedir só a lista de comidas? E só quem cuida do som?' A tarefa impossível vira várias tarefas possíveis. Esse é o movimento central do pensamento computacional — e ele tem nome: decomposição.",
      desenvolvimento: [
        "Passo 1 — Decompor a festa. Com a turma, quebre a festa junina em subproblemas no quadro: comida, música, decoração, divulgação, dinheiro/caixa, limpeza, segurança. Para cada parte, pergunte: 'Isso ainda é grande demais? Dá para quebrar mais?' (Comida vira: cardápio, compras, preparo, venda.) Pare quando cada pedaço couber na responsabilidade de uma pessoa ou de um grupinho com prazo claro. Regra prática: se ninguém sabe por onde começar um pedaço, ele ainda está grande.",
        "Passo 2 — Dependências e fronteiras. Nem toda ordem funciona: não dá para vender comida antes de comprar os ingredientes; a divulgação precisa da data, que depende da direção. Desenhe setas entre os pedaços mostrando 'precisa vir antes'. Depois nomeie as fronteiras: o que a equipe de compras entrega para a equipe de preparo (ingredientes, em que quantidade, até quando). Em software é igual: cada parte do programa recebe algo, faz seu trabalho e entrega algo definido para a próxima.",
        "Passo 3 — Decomposição em sistemas que eles usam. Pegue um aplicativo conhecido (um mensageiro, um jogo, a rede social que usam) e decomponha no quadro: tela de entrada, lista de contatos, envio de mensagem, notificações, configurações. Nenhuma equipe escreve 'o aplicativo inteiro' de uma vez; cada parte é construída e testada separadamente. O mesmo vale para a escola: secretaria, cantina, biblioteca, limpeza — um sistema feito de partes que se comunicam.",
        "Passo 4 — Quando decompor mal atrapalha. Mostre um contraexemplo: dividir a festa em 'parte da Ana' e 'parte do Bruno' sem dizer o que cada parte contém gera duplicação e buraco (ninguém comprou o gelo). Boa decomposição corta o problema pelas juntas naturais — por função e responsabilidade — e deixa explícito o que cada parte entrega. Pergunta de controle para qualquer plano: 'Se essa parte falhar, o que mais quebra?'"
      ],
      atividade: "Missão em equipes — 'A biblioteca em ordem': cada grupo recebe o problema grande 'organizar a devolução e a arrumação de 200 livros devolvidos na biblioteca da escola em uma tarde, com 4 pessoas'. Em 25 minutos, o grupo entrega no papel (cartolina ou folha grande): (a) a decomposição em pelo menos 5 subproblemas; (b) as setas de dependência entre eles; (c) quem faz o quê e o que cada parte entrega para a seguinte; (d) o ponto mais provável de gargalo e um plano B. Troquem os cartazes entre grupos: o grupo vizinho tenta 'quebrar' o plano achando um buraco (uma dependência esquecida, uma parte sem dono). Cada buraco achado vale ponto para quem achou e meia correção para quem consertar na hora — competição amistosa a serviço do plano melhor.",
      avaliacao: "Formativa: observe os cartazes e as correções. Critério: subproblemas nomeáveis e do tamanho certo, dependências plausíveis, fronteiras explícitas (entregas definidas) e gargalo identificado. Quem só listou tarefas soltas, sem dependência, revisa com a pergunta: 'o que precisa estar pronto antes disso?'",
      adaptacao: "Problema alternativo mais concreto e menor (organizar a mochila para uma semana de provas; montar um lanche coletivo) como versão de entrada; cartões com subproblemas já nomeados para o grupo apenas ordenar e ligar com setas. Para avançados: estimar tempo de cada parte e calcular o caminho crítico (a cadeia mais longa de dependências) somando os tempos dela.",
      fechamento: "Síntese: problema grande não se resolve de frente; decompõe-se em pedaços com dono, ordem e entrega definida. É assim que se faz software, festa, prédio e trabalho de escola. Diante do próximo 'não sei nem por onde começar', a resposta é: quebre até cada pedaço ter um começo óbvio.",
      diario: "Pensamento computacional: decomposição de problemas, dependências e fronteiras entre partes, com exemplos de evento escolar e de aplicativo. Atividade em equipes de planejamento com revisão cruzada entre grupos.",
      referencias: [
        "Jeannette M. Wing, 'Computational Thinking', Communications of the ACM, 2006",
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CSTA K-12 Computer Science Standards (EUA) — prática de decomposição de problemas",
        "Sociedade Brasileira de Computação (SBC), materiais de divulgação do pensamento computacional na educação básica"
      ]
    },
    {
      id: "pc-padroes-abstracao",
      titulo: "Padrões e abstração: o que importa e o que é ruído",
      serie: "1ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Um mapa do metrô mente sobre as distâncias e mesmo assim é mais útil que a foto da cidade — o que ele jogou fora para ficar melhor?",
      objetivos: [
        "Reconhecer padrões (repetições e regularidades) e usá-los para prever e simplificar.",
        "Definir abstração como escolher o que importa para um objetivo e descartar o resto — sem perder o essencial.",
        "Aplicar abstração ao representar a mesma realidade de jeitos diferentes conforme o uso (mapa, esquema, modelo)."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixo Pensamento Computacional: reconhecimento de padrões e abstração na modelagem de problemas. Competências Gerais 2 (pensamento científico, crítico e criativo) e 1 (conhecimento).",
      transversalidade: "Matemática (sequências e regularidades); Geografia (mapas e escalas); Ciências da Natureza (modelos); Arte (síntese visual).",
      abertura: "Desenhe ou descreva dois jeitos de representar o caminho da escola até a praça: uma foto aérea cheia de detalhes e um esquema de linhas e pontos. Pergunte: 'Para não se perder, qual você prefere? O que o esquema jogou fora — a cor das casas, as árvores, as distâncias exatas — e por que jogar fora ajudou?' A ideia de hoje: pensar bem é, em grande parte, saber o que ignorar.",
      desenvolvimento: [
        "Passo 1 — Caça a padrões em números. Escreva a sequência 2, 6, 12, 20, ... e peça o próximo termo com justificativa. Caminho: as diferenças são 4, 6, 8 — crescem de 2 em 2; a próxima diferença é 10, logo o próximo termo é 30. Outro caminho: 1×2=2, 2×3=6, 3×4=12, 4×5=20, então 5×6=30. Dois padrões diferentes, mesma previsão — e conferir a previsão é o que separa padrão de palpite. Conecte: reconhecer padrão é comprimir informação; em vez de decorar a lista, guarda-se a regra.",
        "Passo 2 — Padrão no mundo real. Liste padrões que a turma já usa: o horário escolar que se repete toda semana, a conjugação regular dos verbos, a tabela periódica organizada por famílias, o refrão da música. Em computação, padrão reconhecido vira solução reutilizável: se dez problemas têm a mesma estrutura, resolve-se uma vez e reaplica-se — é a base de funções e bibliotecas de código, e também de 'macetes' bem entendidos em qualquer matéria.",
        "Passo 3 — Abstração: o modelo certo para cada pergunta. A mesma escola pode ser representada como: planta baixa (para achar a sala), organograma (para saber quem decide), lista de turmas e horários (para montar a grade), foto da fachada (para reconhecer a entrada). Nenhuma representação é 'a escola de verdade'; cada uma guarda o que importa para um uso e descarta o resto. Abstração ruim guarda o que não importa e joga fora o essencial — como um mapa lindo que não mostra onde descer.",
        "Passo 4 — Abstrair para programar (sem computador). Problema: 'controlar a entrada da biblioteca'. O que importa guardar de cada aluno? Nome ou matrícula e livro emprestado, provavelmente; cor da camiseta e altura, não. A turma decide os campos de uma ficha e defende cada escolha: cada campo a mais custa tempo de preencher; cada campo a menos pode fazer falta depois. É exatamente a decisão que quem projeta um banco de dados toma — abstração com consequência prática."
      ],
      atividade: "Jogo 'Detetive de padrões e o desenho essencial', em duas rodadas. Rodada 1 (padrões): o professor mostra cartões com sequências e figuras (números, letras, desenhos de palitos) e os grupos apostam no próximo elemento escrevendo a regra que usaram; ponto só vale com a regra explicada, não com o palpite certo. Rodada 2 (abstração): cada grupo sorteia um objeto ou lugar da escola (cantina, quadra, secretaria) e tem 5 minutos para representá-lo com no máximo 5 elementos desenhados ou escritos, de modo que outro grupo adivinhe o que é e diga para que aquela representação serviria. Depois, cada grupo lista o que jogou fora de propósito. Vence quem for adivinhado com menos elementos — abstração eficiente, não desenho bonito.",
      avaliacao: "Formativa: as regras escritas na rodada 1 e a lista do 'que jogamos fora' na rodada 2. Critério: regra que realmente gera a sequência (testável no próximo termo) e justificativa de abstração ligada a um objetivo ('guardamos X porque serve para Y').",
      adaptacao: "Sequências com apoio visual (palitos, desenhos) além de números; cartões de padrão com a diferença já indicada como pista para quem travar. Para avançados: criar uma sequência que admite duas regras diferentes com previsões diferentes e discutir como decidir entre elas (mais dados).",
      fechamento: "Síntese: padrão é regularidade que permite prever e reutilizar; abstração é escolher o que importa para um objetivo e descartar o ruído com consciência. Mapa bom, modelo bom e programa bom têm isso em comum: não mostram tudo — mostram o que serve.",
      diario: "Pensamento computacional: reconhecimento de padrões em sequências e no cotidiano; abstração e modelagem conforme o objetivo. Jogo em grupos de detetive de padrões e representação essencial com limite de elementos.",
      referencias: [
        "CS Unplugged (Tim Bell e colegas, Nova Zelândia) — atividades de padrões e representação",
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "Jeannette M. Wing, 'Computational Thinking', Communications of the ACM, 2006",
        "CSTA K-12 Computer Science Standards (EUA)"
      ]
    },
    {
      id: "pc-dados-graficos-verdade",
      titulo: "Dados e gráficos: contar a verdade com números",
      serie: "1ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Dois gráficos com os mesmos números podem contar histórias opostas — como saber qual está tentando te enganar?",
      objetivos: [
        "Coletar, organizar e resumir dados da turma usando contagem, média e mediana, entendendo o que cada resumo esconde.",
        "Ler gráficos criticamente: eixo truncado, escala, escolha do que mostrar e do que omitir.",
        "Representar os mesmos dados de dois jeitos — um honesto e um enganoso — e explicar a diferença."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixos Pensamento Computacional e Mundo Digital: dados, representação e leitura crítica da informação. Competências Gerais 2 (pensamento científico, crítico e criativo) e 7 (argumentação).",
      transversalidade: "Matemática (estatística, média e mediana, gráficos); Ciências Humanas (leitura de notícias e pesquisas); Língua Portuguesa (argumentação com dados).",
      abertura: "Mostre (desenhado no quadro) um gráfico de barras dramático: 'Uso do celular subiu muito!' com barras de alturas bem diferentes — e só depois revele que o eixo vertical começa em 90 minutos e vai até 100, ou seja, a diferença real é pequena. Pergunte: 'O gráfico mentiu? Os números estavam certos?' A aula de hoje é sobre a distância entre número certo e conclusão honesta.",
      desenvolvimento: [
        "Passo 1 — Média x mediana com conta conferível. Exemplo fictício: tempos de deslocamento até a escola de 5 alunos, em minutos: 2, 3, 3, 4, 8. Média: (2+3+3+4+8) ÷ 5 = 20 ÷ 5 = 4 minutos. Mediana: o valor do meio da lista ordenada, 3 minutos. Quem mora longe (8) puxa a média para cima; a mediana descreve melhor o aluno 'típico' aqui. Lição: todo resumo esconde alguma coisa; a pergunta certa é 'o que este número esconde e isso importa?'. É por isso que renda costuma ser divulgada também pela mediana, e não só pela média.",
        "Passo 2 — Coleta de dados da turma, com ética. Escolham uma pergunta segura e anônima (ex.: meio de transporte até a escola; tempo de sono na noite anterior em faixas; disciplina favorita). Nada de dado sensível, nada de nome ligado a resposta: dado bom também é dado coletado com respeito. Organizem em tabela de contagem no quadro, confiram se a soma das contagens bate com o número de respondentes — conferir o total é o primeiro teste de qualidade de qualquer pesquisa.",
        "Passo 3 — O gráfico honesto. Construam juntos o gráfico de barras dos dados da turma: eixo vertical começando do zero, escala regular, título que diz o que foi medido, fonte ('turma X, hoje, n = número de respondentes'). Cada elemento tem função: sem fonte e sem tamanho da amostra, o gráfico é só desenho. Pergunte o que o gráfico NÃO permite concluir (ex.: falar da escola inteira a partir de uma turma).",
        "Passo 4 — O truque do eixo truncado. Com os mesmos dados, desenhe a versão enganosa: eixo começando perto do menor valor, barras com alturas dramaticamente diferentes. Compare lado a lado: os números são os mesmos; a impressão, oposta. Outros truques para reconhecer: gráfico sem fonte, porcentagem sem dizer 'porcentagem de quê', média sem mediana quando há valores extremos, recorte de período escolhido a dedo. Quem conhece o truque, enxerga o truque."
      ],
      atividade: "Desafio 'Verdade ou truque?': em grupos, recebam os dados coletados da turma (ou um conjunto fictício fornecido pelo professor) e produzam dois cartazes: um gráfico honesto e um gráfico 'de propaganda' que exagere ou minimiza o resultado usando pelo menos dois truques estudados — com os números corretos nos dois. Os cartazes circulam: cada grupo analisa o gráfico enganoso do vizinho e escreve onde está o truque. Ponto para o truque bem feito e ponto para quem desmascarar. Feche deixando claro: a habilidade serve para se defender, não para enganar — e em trabalho escolar e ciência, gráfico enganoso é falta ética.",
      avaliacao: "Formativa: os dois cartazes e a análise do grupo vizinho. Critério: média e mediana calculadas corretamente quando pedidas; gráfico honesto com eixo do zero, título e fonte; truques nomeados com precisão (eixo truncado, omissão, escala). Bilhete de saída: 'Cite um truque de gráfico e como você o detecta em 10 segundos.'",
      adaptacao: "Papel quadriculado ou régua para quem tem dificuldade com escala; tabela de contagem já montada para preencher; perguntas de coleta com alternativas fechadas para facilitar a contagem. Para avançados: calcular a porcentagem de cada categoria e discutir quando porcentagem sem o total engana (ex.: '50% a mais' de 2 para 3).",
      fechamento: "Síntese: dado não fala sozinho — quem coleta, resume e desenha faz escolhas, e cada escolha pode esclarecer ou enganar. Média e mediana contam histórias diferentes; eixo que não começa do zero merece desconfiança; fonte e tamanho da amostra são parte do dado. Contar a verdade com números é uma decisão, não um acidente.",
      diario: "Pensamento computacional e mundo digital: coleta e resumo de dados (média e mediana), construção de gráfico honesto e leitura crítica de gráficos enganosos. Desafio em grupos 'Verdade ou truque?' com os dados da turma.",
      referencias: [
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CS Unplugged (Tim Bell e colegas, Nova Zelândia) — representação e interpretação de dados",
        "CSTA K-12 Computer Science Standards (EUA) — eixo de dados e análise",
        "IBGE, materiais de educação estatística para escolas (IBGE Educa)"
      ]
    },
    {
      id: "pc-logica-se-entao",
      titulo: "Lógica: se/então, verdadeiro/falso e tabelas",
      serie: "2ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "O porteiro da escola, o juiz de futebol e o seu celular decidem do mesmo jeito: com regras do tipo 'se isto, então aquilo' — dá para escrever a regra de modo que nunca haja dúvida?",
      objetivos: [
        "Usar proposições verdadeiras/falsas e os conectivos E, OU e NÃO, montando tabelas-verdade completas.",
        "Escrever regras de decisão (se/então/senão) sem ambiguidade e testá-las em todos os casos possíveis.",
        "Reconhecer a lógica booleana por trás de buscas, filtros, jogos e decisões automatizadas."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixo Pensamento Computacional: lógica, condições e tomada de decisão em algoritmos. Competências Gerais 2 (pensamento científico, crítico e criativo) e 7 (argumentação).",
      transversalidade: "Matemática (lógica e conjuntos); Filosofia (argumentação e validade); Língua Portuguesa (conectivos e precisão).",
      abertura: "Proponha a regra da portaria: 'Só entra quem estiver de uniforme E com a carteirinha.' Pergunte caso a caso: uniforme sem carteirinha? Carteirinha sem uniforme? Nem um nem outro? Os dois? A turma responde sem dificuldade — e acabou de executar uma tabela-verdade. Hoje vamos dar nome e forma a esse raciocínio que eles já fazem.",
      desenvolvimento: [
        "Passo 1 — Proposições e conectivos. Proposição é uma frase que pode ser verdadeira (V) ou falsa (F): 'Está chovendo', 'Hoje é sexta'. Com duas proposições, A e B, há 4 combinações possíveis (VV, VF, FV, FF). Monte no quadro as tabelas: A E B só é verdade quando os dois são verdade; A OU B é verdade quando pelo menos um é verdade (na lógica, o OU inclui o caso dos dois — diferente do 'ou um ou outro' do dia a dia, e vale discutir isso); NÃO A inverte o valor. Essas três operações, combinadas, expressam qualquer decisão de um computador.",
        "Passo 2 — Regra da escola sem ambiguidade. Desafio de precisão: 'Aluno pode sair mais cedo se tiver autorização da família OU estiver passando mal E a coordenação souber.' A frase é ambígua: o E liga com o quê? Reescreva com parênteses das duas maneiras e mostre que as decisões mudam conforme a leitura. Conclusão: linguagem natural tolera ambiguidade; regra que vai ser executada por máquina — ou por uma portaria cheia — precisa dela eliminada. Parênteses são ferramenta de justiça: todo mundo sabe a regra antes.",
        "Passo 3 — Se/então/senão e o teste de todos os casos. Escreva o algoritmo de decisão da cantina ou da biblioteca: 'SE o livro estiver atrasado, ENTÃO não empresta outro; SENÃO, empresta.' Depois complique com duas condições e teste as 4 combinações uma a uma, como quem confere a tabela. Esse teste exaustivo dos casos é o que programadores chamam de testar os caminhos do programa — e o caso esquecido é onde mora o bug (e a injustiça, quando a decisão é sobre pessoas).",
        "Passo 4 — Lógica escondida no cotidiano digital. Busca com filtros (preço menor que X E avaliação maior que Y), jogo que só avança 'se tiver a chave E derrotar o chefe', celular que desbloqueia 'se for o rosto OU a digital' — tudo é E, OU, NÃO com outro nome. Quem entende a tabela entende por que o filtro excluiu um resultado e como ajustar a busca, em vez de achar que 'o aplicativo não gosta de mim'."
      ],
      atividade: "Jogo das Portas Lógicas Humanas: a turma vira o circuito. Três alunos são as 'entradas' segurando cartões V/F que mudam a cada rodada; dois alunos são as portas (um E, um OU, com cartaz no peito) que anunciam sua saída conforme a tabela; um aluno é a 'saída final' (ex.: a porta da biblioteca abre ou não). O professor sorteia combinações e a turma confere se o circuito acertou — erro vira depuração coletiva, sem eliminação. Segunda rodada, em grupos: cada grupo escreve a regra de decisão de uma situação real da escola (empréstimo de bola no recreio, uso do laboratório, fila da merenda) usando E, OU, NÃO e parênteses, com a tabela-verdade completa de 4 linhas. Outro grupo tenta achar um caso em que a regra decide 'errado' ou fica ambígua.",
      avaliacao: "Formativa: a regra escrita com a tabela-verdade do grupo. Critério: tabela completa e correta (4 combinações), parênteses eliminando ambiguidade e decisão coerente com a intenção declarada. Bilhete de saída individual: completar uma linha faltante de uma tabela E/OU/NÃO.",
      adaptacao: "Cartões V/F grandes e coloridos (com símbolo além da cor, para daltonismo); tabela-verdade com as combinações já listadas para preencher só a saída. Para avançados: três proposições (8 combinações) e a pergunta 'quantas linhas teria a tabela com 10 condições?' (2^10 = 1.024 — crescimento que explica por que testar tudo nem sempre é possível).",
      fechamento: "Síntese: decidir com precisão é combinar verdadeiro/falso com E, OU e NÃO; a tabela-verdade obriga a pensar em todos os casos, inclusive os raros; parênteses e regras escritas protegem contra ambiguidade — na portaria, no jogo e no programa. Quem domina a tabela, domina a regra.",
      diario: "Pensamento computacional: lógica proposicional, conectivos E, OU e NÃO, tabelas-verdade e regras se/então/senão sem ambiguidade. Jogo das portas lógicas humanas e escrita de regra de decisão da escola com teste de todos os casos.",
      referencias: [
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CS Unplugged (Tim Bell e colegas, Nova Zelândia) — lógica e circuitos desplugados",
        "CSTA K-12 Computer Science Standards (EUA)",
        "Bebras Challenge (desafio internacional de pensamento computacional) — tarefas de lógica"
      ]
    },
    {
      id: "pc-busca-ordenacao-desplugadas",
      titulo: "Busca e ordenação desplugadas: por que o método importa",
      serie: "2ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Procurar um nome numa lista de 1 milhão de pessoas pode levar 1 milhão de olhadas — ou só 20. O que muda: a lista, a sorte ou o método?",
      objetivos: [
        "Comparar busca sequencial e busca binária contando comparações no pior caso, com números conferidos na prática.",
        "Executar métodos de ordenação com cartas (por seleção e por trocas vizinhas) e contar comparações e trocas.",
        "Explicar por que o método importa mais que a velocidade bruta quando o problema cresce."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixo Pensamento Computacional: algoritmos de busca e ordenação e noção de eficiência. Competências Gerais 2 (pensamento científico, crítico e criativo) e 1 (conhecimento).",
      transversalidade: "Matemática (potências de 2, estimativa e contagem); Língua Portuguesa (ordem alfabética e dicionário).",
      abertura: "Jogo relâmpago: 'Estou pensando num número de 1 a 100. Vocês perguntam, eu só respondo maior ou menor. Quantas perguntas para acertar com certeza?' A turma chuta em sequência e demora; alguém propõe começar pelo 50 e cortar o intervalo ao meio. Registre no quadro: chutando um a um, no pior caso são 100 perguntas; cortando ao meio, no máximo 7 (porque 2^7 = 128, que cobre os 100 números). Mesmo problema, método diferente, resultado drasticamente diferente — é a aula inteira numa frase.",
      desenvolvimento: [
        "Passo 1 — Busca sequencial x busca binária com cartas. Fileira de 15 cartas numeradas e ordenadas sobre a mesa. Busca sequencial: olhar uma a uma desde o início — no pior caso (o número é o último, ou nem está lá), 15 olhadas. Busca binária: olhar a carta do meio (a 8ª), descartar metade, repetir — no pior caso, 4 olhadas (15 → 7 → 3 → 1). Condição essencial, que a turma deve enunciar: a busca binária só funciona se a lista estiver ordenada. É por isso que dicionário, lista de chamada e agenda são ordenados: ordenar uma vez paga a busca rápida para sempre.",
        "Passo 2 — O crescimento muda tudo. Faça a conta com a turma: para 1.000 nomes ordenados, busca binária precisa de no máximo 10 comparações (2^10 = 1.024); para 1 milhão, no máximo 20 (2^20 = 1.048.576); para 1 bilhão, no máximo 30. Dobrar o tamanho da lista adiciona só 1 comparação. Compare com a sequencial, em que dobrar a lista dobra o pior caso. Nomeie a ideia sem formalismo pesado: eficiência é como o trabalho cresce quando o problema cresce — e é isso que separa um programa que aguenta o mundo real de um que trava.",
        "Passo 3 — Ordenar também tem método. Com 8 cartas embaralhadas, execute a ordenação por seleção: achar a menor carta e colocá-la na primeira posição, achar a menor das restantes, e assim por diante — no máximo 7 trocas de posição. Depois, a ordenação por trocas vizinhas (a ideia do bubble sort): comparar pares vizinhos e trocar quando estiverem fora de ordem, repetindo as passadas; no pior caso com 8 cartas, são 7+6+5+4+3+2+1 = 28 comparações. Conte em voz alta com a turma e registre os números: método bom não é o que 'parece rápido' com 8 cartas, é o que continua bom com 8 milhões.",
        "Passo 4 — Onde isso aparece de verdade. Busca de contato no celular, catálogo da biblioteca, resultados de busca na internet, fila de atendimento por prioridade: por trás há estruturas ordenadas e algoritmos de busca. E o custo de ordenar aparece no cotidiano: quem mantém a mochila e o caderno organizados 'paga' um pouco de ordem todo dia para achar tudo rápido na hora da prova. Ordenar é investir; buscar é colher."
      ],
      atividade: "Torneio de ordenação com cartas: em duplas, cada uma recebe 10 cartas numeradas embaralhadas (baralho comum ou cartas de papel). Rodada 1: ordenar do jeito que quiserem, com um colega contando comparações e trocas em voz alta e anotando. Rodada 2: ordenar usando obrigatoriamente o método da seleção. Rodada 3: busca — o professor anuncia um número e cada dupla busca na própria fileira já ordenada usando busca binária, contando as olhadas. Placar coletivo no quadro com os números de todas as duplas: o objetivo não é coroar a dupla mais rápida de mão, e sim comparar os métodos com dados da própria turma. Feche perguntando: 'Com 10 cartas a diferença é pequena; com 10 mil, qual método vocês escolheriam — e por quê?'",
      avaliacao: "Formativa: os registros de comparações/trocas e a resposta final da discussão. Critério: executar busca binária descartando metades corretamente, enunciar a condição 'lista ordenada' e justificar a escolha do método pelo crescimento, não pela velocidade com poucos elementos.",
      adaptacao: "Cartas grandes com números bem visíveis; fileira sobre a mesa em vez de segurar na mão; contador parceiro para quem se perde na contagem. Para avançados: estimar comparações da busca binária para a população da cidade ou do país usando potências de 2, e discutir o que acontece se a lista ordenada recebe um elemento novo toda hora.",
      fechamento: "Síntese: o método importa mais que a pressa. Busca binária transforma 1 milhão de olhadas em 20 porque corta o problema ao meio — mas exige ordem prévia. Ordenar bem e buscar bem são duas metades da mesma ideia: organizar a informação para não pagar caro depois.",
      diario: "Pensamento computacional: busca sequencial e binária, ordenação por seleção e por trocas vizinhas, contagem de comparações e noção de eficiência. Torneio desplugado de ordenação e busca com cartas e placar coletivo.",
      referencias: [
        "CS Unplugged (Tim Bell e colegas, Nova Zelândia) — busca binária e ordenação desplugadas",
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CSTA K-12 Computer Science Standards (EUA) — algoritmos e eficiência",
        "Olimpíada Brasileira de Informática (OBI), Sociedade Brasileira de Computação — problemas de lógica e algoritmos"
      ]
    },
    {
      id: "pc-robotica-baixo-custo",
      titulo: "Robótica de baixo custo: sensores, atuadores e protótipo de papelão",
      serie: "2ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Um robô não precisa ter braços de metal: se ele sente o mundo, decide e age, já é robô — então o que a sua geladeira, o semáforo e um aspirador robô têm em comum?",
      objetivos: [
        "Identificar em qualquer sistema robótico os três papéis: sensor (entrada), controlador (decisão) e atuador (saída).",
        "Projetar o comportamento de um sistema com regras se/então a partir de sensores imaginados, testando cenários.",
        "Construir e testar um protótipo de papelão que represente o sistema, sem depender de kit ou laboratório."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixos Pensamento Computacional e Mundo Digital: sistemas computacionais, entrada, processamento e saída. Competências Gerais 2 (pensamento científico, crítico e criativo) e 4 (comunicação).",
      transversalidade: "Física e Ciências da Natureza (sensores, energia e movimento); Matemática (lógica e medidas); Arte (construção e design de protótipo).",
      abertura: "Descreva três 'robôs' sem dizer o nome: um que sente a temperatura e liga/desliga um motor (geladeira); um que conta o tempo e acende luzes em ordem (semáforo); um que sente obstáculos e desvia enquanto limpa (aspirador robô). Pergunte o que os três têm em comum. Resposta que a aula vai formalizar: todos sentem algo do mundo, decidem com regras e agem sobre o mundo. Robótica é esse ciclo — o resto é material e orçamento.",
      desenvolvimento: [
        "Passo 1 — Sensor, controlador, atuador. Defina com exemplos do corpo humano: olhos e pele são sensores; o cérebro decide; músculos são atuadores. Nas máquinas: sensor de presença, de luz, de temperatura, botão e microfone são entradas; o programa com regras se/então é o controlador; motor, lâmpada, alto-falante e tela são saídas. Exercício rápido: para cada aparelho citado pela turma (celular, micro-ondas, catraca do ônibus), nomear um sensor, uma decisão e um atuador.",
        "Passo 2 — O ciclo sentir–decidir–agir. Desenhe o ciclo no quadro e mostre que ele se repete sem parar: o semáforo não decide uma vez só; a geladeira mede a temperatura continuamente. É a repetição (laço) da 1ª série trabalhando junto com a decisão (se/então) da aula de lógica. Um robô 'burro' com sensores bons e regras bem testadas funciona; um robô caro com regra mal pensada bate na parede — o cérebro do sistema é o algoritmo.",
        "Passo 3 — Projetar antes de construir. Cada grupo escolhe um problema pequeno e real da escola: porta que avisa quando fica aberta, lixeira que 'agradece' e conta quantas vezes foi usada, semáforo de ruído para a sala (verde/amarelo/vermelho conforme o barulho), regador que avisa quando a planta está com sede. Antes de qualquer material, o grupo escreve no papel: quais sensores (mesmo que imaginados), quais regras se/então e quais atuadores. Projetar no papel é o que engenheiros fazem — e é de graça.",
        "Passo 4 — Testar cenários e prever falhas. Para cada projeto, a turma propõe cenários: 'e se o sensor falhar?', 'e se duas pessoas passarem juntas?', 'e se acabar a energia?'. O grupo responde com a regra prevista ou ajusta o projeto. Sistema bom não é o que funciona no cenário perfeito; é o que se comporta de forma segura e previsível quando algo sai do roteiro. Essa pergunta — 'e se...?' — é a ferramenta central do projeto de sistemas."
      ],
      atividade: "Protótipo de papelão em grupos: com papelão, papel, tesoura, cola, barbante e o que houver na sala (sem prometer kit, sem comprar nada), cada grupo constrói a maquete do sistema projetado — a lixeira, o semáforo de ruído, a porta avisadora — com as partes móveis representadas (aba que abre, ponteiro que gira, cartão que sobe). Na apresentação, um aluno faz o papel do controlador executando as regras em voz alta ('sensor detectou mão: abro a tampa e conto +1'), outro simula os sensores com cartões de cenário sorteados pelo professor, incluindo um cenário de falha. A turma avalia: as regras cobrem os cenários? O protótipo comunica a ideia? Quem quiser e tiver acesso pode depois, fora da aula, explorar simuladores gratuitos — mas a aula não depende disso.",
      avaliacao: "Formativa: a folha de projeto (sensores, regras, atuadores) e a execução dos cenários. Critério: os três papéis identificados corretamente, regras se/então cobrindo os cenários testados e resposta pensada para pelo menos uma falha. Capricho do papelão não é critério; clareza do sistema, sim.",
      adaptacao: "Protótipo desenhado em folha grande com partes móveis de papel para quem tem dificuldade motora fina; papéis definidos no grupo (projetista, construtor, controlador, apresentador) para todos participarem. Para avançados: acrescentar contagem e memória ao sistema (ex.: a lixeira conta usos e avisa quando enche) e escrever o ciclo completo em pseudocódigo.",
      fechamento: "Síntese: robô é ciclo de sentir, decidir e agir; sensor, controlador e atuador são os três papéis; o algoritmo é o cérebro e pode ser projetado e testado no papel, com papelão, antes de qualquer eletrônica. Quem entende o ciclo entende da geladeira ao aspirador robô — e consegue projetar o seu.",
      diario: "Pensamento computacional e mundo digital: robótica como ciclo sensor–controlador–atuador, projeto com regras se/então e teste de cenários, incluindo falhas. Construção de protótipo de papelão de sistema para a escola, sem kit.",
      referencias: [
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CSTA K-12 Computer Science Standards (EUA) — sistemas computacionais",
        "CS Unplugged (Tim Bell e colegas, Nova Zelândia)",
        "Sociedade Brasileira de Computação (SBC) e Olimpíada Brasileira de Robótica (OBR) — referência nacional de robótica educacional"
      ]
    },
    {
      id: "pc-outras-materias",
      titulo: "Pensamento computacional nas outras matérias",
      serie: "2ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Um historiador, um biólogo e um poeta não programam — mas decompõem, procuram padrões e abstraem o tempo todo. Onde exatamente o pensamento computacional aparece fora da computação?",
      objetivos: [
        "Reconhecer decomposição, padrões, abstração e algoritmos em História, Biologia e Língua Portuguesa, com exemplos concretos de cada área.",
        "Aplicar uma chave de classificação (algoritmo de decisão) e uma análise de padrões em texto e em fontes históricas.",
        "Argumentar por que pensamento computacional é uma forma de pensar transferível, e não só 'mexer no computador'."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixo Pensamento Computacional articulado às demais áreas do conhecimento. Competências Gerais 1 (conhecimento), 2 (pensamento científico, crítico e criativo) e 3 (repertório cultural).",
      transversalidade: "História (fontes e interpretação); Biologia (classificação dos seres vivos); Língua Portuguesa (estrutura do texto e da língua).",
      abertura: "Escreva no quadro os quatro movimentos já estudados: decompor, reconhecer padrões, abstrair, escrever o algoritmo. Avise: 'Hoje não tem computador nem carta numerada. Tem fonte histórica, bicho para classificar e poema. Se os quatro movimentos aparecerem nos três, vocês ganham o argumento de que isso aqui não é matéria de informática — é jeito de pensar.'",
      desenvolvimento: [
        "Passo 1 — História: decompor a fonte. Diante de uma fonte (foto, carta, notícia de época — use uma do livro didático), o historiador decompõe: quem produziu, quando, para quem, com que interesse, o que ela mostra e o que ela esconde. Cada subpergunta é um pedaço do problema 'o que esta fonte me permite afirmar?'. E há padrão: comparar várias fontes do mesmo fato revela o que se repete (provavelmente fato) e o que varia (provavelmente interpretação). Decomposição e padrão, sem uma linha de código.",
        "Passo 2 — Biologia: classificar é executar um algoritmo. Chave dicotômica é literalmente um algoritmo de decisões: 'Tem coluna vertebral? Se sim, vá para o passo 2; se não, vá para o passo 5.' Monte com a turma uma chave curta para classificar animais conhecidos (ex.: tem penas? bota ovo? mama quando filhote?) e teste com um animal surpresa. A classificação dos seres vivos em grupos é também abstração: agrupar pelo que importa (estrutura, parentesco) e ignorar o resto (tamanho, cor) — o mesmo movimento do mapa do metrô.",
        "Passo 3 — Língua Portuguesa: padrão e algoritmo na língua. A conjugação verbal é padrão com exceções catalogadas; a estrutura de um texto argumentativo (tese, argumentos, conclusão) é um esquema reutilizável — abstração do que um bom texto guarda. E há algoritmo escondido: as regras de acentuação e de concordância são decisões se/então que a turma executa sem perceber. Exercício rápido: escrever como algoritmo a regra de uso de 'mas' x 'mais' ou de crase simplificada, com teste em frases.",
        "Passo 4 — O argumento da transferência. Jeannette Wing (2006) defendeu que pensamento computacional é uma habilidade fundamental para todos, como ler, escrever e fazer contas — não porque todos serão programadores, mas porque formular problemas de modo executável e testável serve em qualquer área. Peça à turma um exemplo da vida fora da escola: organizar um campeonato de bairro (decomposição e tabela), aprender uma música por partes (decomposição e padrão), montar uma estratégia de jogo (algoritmo e decisão). Quem nomeia o movimento, passa a usá-lo de propósito."
      ],
      atividade: "Circuito de estações detetives (3 estações, grupos rodando a cada 12 minutos, com ficha de registro): Estação História — decompor uma fonte curta do livro didático nas subperguntas do Passo 1 e escrever uma afirmação que a fonte sustenta e uma que ela não sustenta. Estação Biologia — usar a chave dicotômica construída em aula para classificar 4 animais em cartões e, se a chave falhar em algum, corrigi-la (depurar a chave). Estação Português — caçar padrões num poema ou letra de música curta (repetições, estrutura das estrofes, rimas) e escrever o 'algoritmo' de uma regra da língua com dois testes. Na ficha, cada estação termina com a mesma pergunta: 'Qual movimento do pensamento computacional você usou aqui?'",
      avaliacao: "Formativa: as fichas das três estações. Critério: movimento identificado corretamente em cada área com justificativa ligada à tarefa (não só o nome solto) e, na Biologia, chave corrigida quando falhar. Fechamento oral: cada grupo defende em uma frase por que pensamento computacional não é só informática.",
      adaptacao: "Fonte histórica e poema em letra grande e leitura compartilhada; animais em cartões com desenho e nome; ficha com os quatro movimentos listados para marcar e justificar. Para avançados: criar uma chave dicotômica própria para objetos da sala e testar se outro grupo classifica sem errar.",
      fechamento: "Síntese: decompor uma fonte, classificar com chave de decisão, enxergar o padrão de um poema e escrever a regra da língua como algoritmo são o mesmo pensamento em roupas diferentes. Pensamento computacional não mora no laboratório; mora em qualquer problema bem formulado — inclusive nos das outras matérias e nos da vida.",
      diario: "Pensamento computacional transversal: decomposição de fonte histórica, chave dicotômica de classificação em Biologia e padrões e regras em Língua Portuguesa. Circuito de estações detetives com ficha de registro dos movimentos utilizados.",
      referencias: [
        "Jeannette M. Wing, 'Computational Thinking', Communications of the ACM, 2006",
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CSTA K-12 Computer Science Standards (EUA)",
        "Sociedade Brasileira de Computação (SBC), divulgação do pensamento computacional na educação básica"
      ]
    },
    {
      id: "pc-ia-como-aprende-vies",
      titulo: "Como a IA 'aprende': dados, treino e viés com simulação desplugada",
      serie: "3ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Ninguém programou o celular para reconhecer o seu rosto regra por regra — então como ele 'aprendeu'? E o que acontece se ele aprendeu com exemplos tortos?",
      objetivos: [
        "Explicar aprendizado de máquina como ajuste a partir de exemplos (dados de treino), diferente de programar regras uma a uma.",
        "Simular um classificador e uma rede neural simples com a turma, executando as contas passo a passo.",
        "Identificar viés nos dados de treino e suas consequências, distinguindo erro do modelo de injustiça do dado."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixos Mundo Digital e Cultura Digital: inteligência artificial, dados e impactos sociais. Competências Gerais 2 (pensamento científico, crítico e criativo), 5 (cultura digital) e 7 (argumentação).",
      transversalidade: "Matemática (média, proporção e funções); Ciências Humanas (tecnologia e sociedade); Língua Portuguesa (leitura crítica de notícias sobre IA).",
      abertura: "Pergunte: 'Como você ensinaria uma criança a reconhecer um cachorro?' Ninguém entrega uma lista de regras ('se tiver quatro patas e latir...'); mostram-se muitos exemplos, corrige-se o erro, e ela generaliza. Com a IA é parecido — com uma diferença decisiva: ela só conhece os exemplos que recebeu. Se os exemplos forem tortos, o 'aprendizado' sai torto. Hoje a turma vai ser a máquina para ver isso por dentro.",
      desenvolvimento: [
        "Passo 1 — Regra programada x aprendizado por exemplos. No algoritmo clássico (1ª série), o humano escreve as regras. No aprendizado de máquina, o humano fornece exemplos com resposta (dados de treino rotulados) e o sistema ajusta números internos para acertar cada vez mais. Exemplo: classificar frutas por peso e tamanho — com exemplos rotulados de maçãs e laranjas, o sistema encontra uma fronteira que separa os grupos e classifica a fruta nova. Ele não 'entende' fruta; ele encontra padrão estatístico nos exemplos. Guardem essa frase: padrão nos exemplos, não compreensão do mundo.",
        "Passo 2 — A turma vira rede neural (conta conferível). Três alunos são neurônios de entrada segurando cartões 0 ou 1 (ex.: 'tem pelo?', 'late?', 'voa?'); um aluno é o neurônio de saída com a regra: some as entradas multiplicadas pelos pesos e, se o total for maior ou igual ao limiar, responda 'cachorro'. Pesos combinados: pelo = 1, late = 2, voa = −3; limiar = 2. Teste 1: animal com pelo e que late, não voa: 1×1 + 1×2 + 0×(−3) = 3, que é ≥ 2 → 'cachorro'. Teste 2: com pelo, não late, voa (um morcego): 1 + 0 − 3 = −2, menor que 2 → 'não é cachorro'. 'Treinar' a rede é ajustar pesos e limiar quando ela erra — é isso, em escala gigantesca, que os sistemas atuais fazem.",
        "Passo 3 — Viés: quando o exemplo torto ensina errado. Simulação: treine o classificador de frutas só com maçãs pequenas e laranjas grandes; diante de uma maçã grande, ele dirá 'laranja' — não por maldade, mas porque nos exemplos tamanho e tipo estavam confundidos. Transporte para o mundo real com cuidado e sem sensacionalismo: se um sistema de seleção é treinado com históricos de contratação de uma época discriminatória, ele pode aprender a reproduzir a discriminação com aparência de neutralidade matemática. A UNESCO, em suas recomendações sobre ética da IA e educação, insiste: dado de treino é escolha humana, e quem escolhe responde pelo resultado.",
        "Passo 4 — Teste honesto: dado novo, nunca visto. Modelo bom não é o que acerta os exemplos do treino (decorar é fácil); é o que acerta exemplos novos, separados para teste. Na simulação das frutas, guardem algumas cartas fora do treino e só revelem no fim. Conecte com a escola: prova com as mesmas questões do exercício mede memória; questão nova mede aprendizagem. Com máquina e com gente, a lógica do teste é a mesma."
      ],
      atividade: "Jogo 'Treine a máquina': em grupos, cada um recebe cartas de exemplos rotulados (ex.: desenhos ou descrições de animais, frutas ou objetos com 2 ou 3 características mensuráveis) e precisa escrever a regra que a 'máquina' do grupo aprendeu (fronteira ou pesos e limiar, como no Passo 2). O professor então apresenta cartas novas de teste — incluindo de propósito um caso que expõe viés do conjunto de treino (a maçã grande, o animal que voa e tem pelo). Grupos que errarem depuram: o problema foi a regra, os pesos ou os exemplos de treino? Cada grupo entrega um 'relatório da máquina': regra aprendida, acertos no teste e um risco de viés que identificou nos dados. Competição amistosa por relatório mais honesto, não só por mais acertos.",
      avaliacao: "Formativa: o relatório da máquina de cada grupo. Critério: explicar o aprendizado como ajuste a partir de exemplos, executar a conta da rede simples corretamente e apontar um viés concreto dos dados de treino com sua consequência. Bilhete de saída: 'A IA entende o que faz? Responda usando a frase padrão nos exemplos.'",
      adaptacao: "Cartas com desenho e características já listadas; pesos e limiar impressos em cartaz para consulta durante a simulação; papéis de neurônio com cartão grande 0/1. Para avançados: ajustar os pesos após um erro e mostrar a conta antes e depois, discutindo o que 'aprender' significou numericamente.",
      fechamento: "Síntese: IA aprende ajustando números a partir de exemplos; ela encontra padrão estatístico, não compreensão; dado de treino torto produz decisão torta com cara de matemática neutra; e teste honesto usa exemplos nunca vistos. Quem entende isso usa IA com os olhos abertos — nem medo mágico, nem confiança cega.",
      diario: "Mundo e cultura digital: aprendizado de máquina por exemplos, simulação desplugada de rede neural simples com pesos e limiar, viés nos dados de treino e teste com exemplos novos. Jogo 'Treine a máquina' com relatório por grupo.",
      referencias: [
        "UNESCO, Recomendação sobre a Ética da Inteligência Artificial (2021) e orientações sobre IA e educação",
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CSTA K-12 Computer Science Standards (EUA) — dados e impactos da computação",
        "Code.org e Hour of Code — atividades introdutórias de IA para escolas"
      ]
    },
    {
      id: "pc-etica-algoritmo-justo",
      titulo: "Ética e tecnologia: algoritmo justo existe?",
      serie: "3ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Se um algoritmo decide quem ganha a bolsa, quem é chamado para a entrevista ou quem aparece primeiro na busca — o que seria ele decidir 'com justiça'? E quem responde quando ele erra?",
      objetivos: [
        "Identificar decisões automatizadas que afetam pessoas e os dados que elas usam, incluindo variáveis substitutas (proxies) de características sensíveis.",
        "Argumentar sobre critérios de justiça em conflito (tratar todos igual x corrigir desigualdades de partida) sem resposta única decorada.",
        "Propor salvaguardas concretas: transparência, revisão humana, direito de contestar e auditoria."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixo Cultura Digital: ética, impactos sociais da computação e responsabilidade. Competências Gerais 7 (argumentação), 9 (empatia e cooperação) e 10 (responsabilidade e cidadania).",
      transversalidade: "Filosofia e Sociologia (justiça e desigualdade); História (direitos e instituições); Língua Portuguesa (debate e argumentação).",
      abertura: "Caso fictício para a turma julgar: a biblioteca da escola tem 10 exemplares de um livro disputado e 40 alunos querendo. Quatro algoritmos de distribuição: ordem de chegada na fila; sorteio; prioridade para quem tem melhor nota; prioridade para quem nunca pegou livro emprestado. Pergunte: 'Qual é o justo?' A turma vai discordar — e a discordância é a aula: 'justo' não é uma conta só, é uma escolha de valores que alguém precisa fazer e defender.",
      desenvolvimento: [
        "Passo 1 — Onde o algoritmo decide sobre gente. Liste com a turma: recomendação de vídeo e de notícia (decide o que você vê), filtro de currículo, análise de crédito, moderação de conteúdo, preço dinâmico. Em todos, há dados de entrada, uma regra ou modelo e uma decisão com consequência. Pergunta-chave para cada caso: 'Se a decisão for injusta comigo, eu fico sabendo? Posso contestar? Quem me atende?' Sistema sem resposta para isso já nasce com problema ético, mesmo que a matemática esteja certa.",
        "Passo 2 — O proxy: discriminar sem dizer o nome. Exemplo fictício: um sistema de seleção que não usa raça nem gênero, mas usa CEP, escola onde estudou e 'intervalos no histórico de trabalho' — variáveis que, numa sociedade desigual, funcionam como substitutas (proxies) daquilo que não se pode usar diretamente. Apagar a coluna sensível da planilha não apaga a desigualdade dos dados. Conecte com a aula anterior: viés pode entrar pelo dado de treino, pela escolha das variáveis e pelo critério de sucesso — três portas, todas humanas.",
        "Passo 3 — Justiças em conflito. Volte ao caso da biblioteca e nomeie os critérios: igualdade de tratamento (sorteio: todos com a mesma chance), mérito (melhor nota), necessidade/equidade (quem nunca teve acesso primeiro), eficiência (quem vai usar por menos tempo devolve logo). Cada critério é defensável e eles colidem: não existe algoritmo que satisfaça todos ao mesmo tempo. Logo, 'o algoritmo decidiu' nunca é explicação suficiente — alguém escolheu o critério, e essa escolha pode e deve ser debatida. A UNESCO, nas recomendações de ética da IA, coloca transparência, responsabilidade humana e não discriminação como princípios justamente por isso.",
        "Passo 4 — Salvaguardas que funcionam no mundo real. Quatro proteções concretas para qualquer sistema que decide sobre pessoas: transparência (a pessoa sabe que há um algoritmo e quais critérios gerais ele usa); revisão humana (alguém com poder de mudar a decisão); contestação (canal real para recorrer, com prazo e resposta); auditoria (alguém de fora confere resultados por grupo e publica o que achou). Exercício rápido: aplicar as quatro ao caso da biblioteca e a um sistema real que a turma conhece."
      ],
      atividade: "Tribunal do algoritmo: a turma se divide em acusação, defesa, júri e 'equipe do sistema' diante de um caso fictício completo fornecido pelo professor (ex.: aplicativo fictício que distribui vagas de um curso gratuito usando nota, frequência e distância da casa até o curso). A acusação aponta quem o sistema prejudica e por qual porta o viés entrou; a defesa explica o critério escolhido e seus méritos; a equipe do sistema propõe salvaguardas; o júri decide não só 'culpado ou inocente', mas escreve as condições para o sistema continuar funcionando. Regra do tribunal: argumento vale com exemplo e consequência, não com grito — e todos os casos são fictícios, sem expor ninguém da turma.",
      avaliacao: "Formativa: as condições escritas pelo júri e os argumentos registrados no quadro. Critério: identificar pelo menos um proxy ou porta de entrada de viés, nomear o critério de justiça em disputa e propor salvaguarda concreta (transparência, revisão, contestação ou auditoria). Bilhete de saída: 'Algoritmo justo existe? Responda em três linhas usando o caso da biblioteca.'",
      adaptacao: "Caso fictício impresso em letra grande e lido em conjunto; roteiro de argumentos com frases de apoio para quem tem dificuldade de falar em público, com a opção de entregar por escrito. Para avançados: pesquisar (na biblioteca ou em material trazido pelo professor) um caso real documentado de decisão automatizada contestada e compará-lo com o caso fictício.",
      fechamento: "Síntese: algoritmo não é neutro porque alguém escolheu dados, variáveis e critério de justiça; apagar a coluna sensível não basta quando há proxies; e justiça em sistema automatizado se constrói com transparência, revisão humana, contestação e auditoria. A pergunta certa nunca é só 'o algoritmo acertou?', mas 'quem escolheu o critério — e quem responde pelo erro?'",
      diario: "Cultura digital e ética: decisões automatizadas, variáveis substitutas (proxies), critérios de justiça em conflito e salvaguardas (transparência, revisão humana, contestação, auditoria). Tribunal do algoritmo com caso fictício e condições escritas pelo júri.",
      referencias: [
        "UNESCO, Recomendação sobre a Ética da Inteligência Artificial (2021)",
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CSTA K-12 Computer Science Standards (EUA) — impactos da computação",
        "Sociedade Brasileira de Computação (SBC), debates e materiais sobre ética e computação"
      ]
    },
    {
      id: "pc-seguranca-criptografia-senhas",
      titulo: "Segurança digital e senhas: criptografia desplugada",
      serie: "3ª série",
      duracao: "2 aulas de 50 min",
      pergunta: "Júlio César protegia mensagens de guerra trocando cada letra por outra três casas adiante — por que isso hoje se quebra em segundos, e o que protege de verdade as suas contas?",
      objetivos: [
        "Cifrar e decifrar mensagens com a Cifra de César e explicar chave, texto claro e texto cifrado.",
        "Explicar por que o espaço de chaves pequeno torna a cifra fraca e como a análise de frequência quebra cifras de substituição simples.",
        "Aplicar práticas reais de proteção: senha longa e única, frase-senha, verificação em duas etapas e desconfiança de golpe (phishing)."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixos Mundo Digital e Cultura Digital: segurança, privacidade e proteção de dados. Competências Gerais 5 (cultura digital) e 10 (responsabilidade e cidadania).",
      transversalidade: "Matemática (contagem e combinatória); História (criptografia em guerras e diplomacia); Língua Portuguesa (frequência de letras e leitura crítica de mensagens).",
      abertura: "Escreva no quadro HVFROD e avise: 'É uma palavra que vocês conhecem, cifrada como Júlio César fazia: cada letra trocada pela que está 3 casas adiante no alfabeto.' Deixe a turma decifrar voltando 3 casas: H→E, V→S, F→C, R→O, O→L, D→A — ESCOLA. Pergunte: 'Se um inimigo interceptasse, quanto tempo levaria para quebrar?' A aula é a resposta — e o que mudou em dois mil anos.",
      desenvolvimento: [
        "Passo 1 — Cifrar, decifrar e a chave. Formalize: texto claro é a mensagem original; texto cifrado é a versão embaralhada; a chave é o segredo que permite desfazer (na Cifra de César, o número de casas do deslocamento). Pratique com deslocamento 3 nos dois sentidos e confira em pares: um cifra uma palavra, o outro decifra. Ideia central: o método pode ser público; o que precisa ser secreto é a chave. É assim até hoje — os algoritmos de criptografia modernos são conhecidos, e a segurança mora na chave.",
        "Passo 2 — Por que César não protege mais nada. Com 26 letras, há só 25 deslocamentos possíveis (deslocar 0 ou 26 não muda nada): quem intercepta testa todos em segundos, até à mão. Espaço de chaves pequeno é convite. E há um ataque ainda mais elegante para cifras de substituição: a análise de frequência. Em português, a letra A é a mais frequente nos textos; se no texto cifrado a letra mais repetida for X, provavelmente X esconde o A — e a mensagem começa a se abrir sem testar chave nenhuma. Padrão, de novo: o que estudamos na 1ª série quebra a cifra.",
        "Passo 3 — Senha forte é espaço de chaves grande. Faça a conta com a turma: senha de 8 letras minúsculas tem 26^8 possibilidades, ou seja, 208.827.064.576 — cerca de 209 bilhões. Parece muito, mas computador testa bilhões de tentativas por segundo em ataques bem montados, e senha comum ('123456', data de nascimento, nome do time) nem precisa ser testada: está nas listas que os atacantes tentam primeiro. Defesa prática: senha longa e única por conta — frase-senha com várias palavras é longa e fácil de lembrar — e verificação em duas etapas, que exige algo além da senha. Nunca compartilhar código de verificação com ninguém: nenhum banco ou aplicativo legítimo pede esse código por mensagem.",
        "Passo 4 — Golpe não quebra a matemática, quebra a pessoa. Phishing é a mensagem falsa que imita banco, loja ou escola para a vítima entregar a senha ou o código por vontade própria. Sinais para conferir antes de clicar: remetente estranho, urgência exagerada ('sua conta será bloqueada hoje'), pedido de código ou senha, link com endereço esquisito. Regra de ouro: na dúvida, não clique — abra o aplicativo ou site oficial pelo caminho que você já conhece e confira por lá. A criptografia moderna é fortíssima; o elo fraco costuma ser a pressa."
      ],
      atividade: "Caça ao tesouro criptografado: em grupos, cada um recebe uma sequência de pistas cifradas com deslocamentos diferentes (a chave de cada pista é descoberta resolvendo um enigma curto ou vem escondida na pista anterior), que levam a pontos seguros da sala ou do pátio combinados com o professor, até o 'tesouro' final (um envelope com uma frase e, se houver, um prêmio simbólico para todos os grupos que completarem). Na última pista, o grupo encontra uma mensagem de 'phishing' fictícia impressa e precisa apontar por escrito três sinais de golpe antes de abrir o tesouro. Quem terminar ajuda a conferir as decifrações dos outros — cooperação, não eliminação.",
      avaliacao: "Formativa: as pistas decifradas e a lista de sinais de golpe. Critério: cifrar e decifrar corretamente com a chave dada, explicar por que 25 chaves são poucas e identificar sinais de phishing sem clicar em nada. Bilhete de saída: 'Escreva o que você vai mudar nas suas senhas — sem escrever nenhuma senha de verdade.'",
      adaptacao: "Roda de César de papel (dois círculos com o alfabeto) para girar em vez de contar casas de cabeça; pistas em letra grande e percurso sem escadas. Para avançados: quebrar uma cifra de substituição por análise de frequência num texto curto fornecido pelo professor, contando as letras e comparando com a frequência típica do português.",
      fechamento: "Síntese: criptografia embaralha com método público e chave secreta; chave com poucas possibilidades se quebra testando tudo ou lendo padrões de frequência; senha longa, única e com verificação em duas etapas protege a conta; e nenhum código de verificação se compartilha, por mais urgente que a mensagem pareça. Segurança digital é matemática mais atenção.",
      diario: "Mundo e cultura digital: Cifra de César, chave e espaço de chaves, análise de frequência, senhas fortes, verificação em duas etapas e phishing. Caça ao tesouro criptografado desplugada com identificação de golpe fictício.",
      referencias: [
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "CS Unplugged (Tim Bell e colegas, Nova Zelândia) — criptografia desplugada",
        "Cartilha de Segurança para Internet, CERT.br / NIC.br",
        "CSTA K-12 Computer Science Standards (EUA) — segurança e privacidade"
      ]
    },
    {
      id: "pc-projeto-final-bebras-obi",
      titulo: "Projeto final: desafio Bebras/OBI da turma e solução para um problema da escola",
      serie: "3ª série",
      duracao: "4 aulas de 50 min",
      pergunta: "Depois de três anos decompõe, abstrai, ordena, decide e depura — vocês conseguem juntar tudo para resolver um problema real da escola e defender a solução como quem compete no Bebras e na OBI?",
      objetivos: [
        "Resolver tarefas de pensamento computacional no estilo Bebras/OBI (lógica, padrões, algoritmos) com justificativa escrita, sem computador.",
        "Projetar em equipe uma solução computacional para um problema real da escola: decompor, abstrair, escrever o algoritmo ou as regras e prototipar no papel.",
        "Testar a solução com usuários reais da escola, depurar a partir do retorno e apresentar o projeto defendendo escolhas e limites."
      ],
      bncc: "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022), eixos Pensamento Computacional, Mundo Digital e Cultura Digital articulados em projeto. Competências Gerais 2 (pensamento científico, crítico e criativo), 4 (comunicação), 9 (empatia e cooperação) e 10 (responsabilidade e cidadania).",
      transversalidade: "Todas as áreas, conforme o problema escolhido; Língua Portuguesa (apresentação e defesa oral); Matemática (contagens, tempos e estimativas do projeto).",
      abertura: "Apresente o desafio final em duas frentes: primeiro, um mini-desafio no espírito do Bebras — o desafio internacional de pensamento computacional criado na Lituânia e hoje realizado em dezenas de países, com tarefas curtas de lógica e algoritmos que não exigem programar — e da Olimpíada Brasileira de Informática (OBI), organizada pela Sociedade Brasileira de Computação, que tem modalidade de iniciação só com lógica. Depois, o projeto: cada equipe escolhe um problema real da escola e entrega uma solução computacional testada. Não é trabalho para a gaveta: é para a escola usar ou, no mínimo, julgar.",
      desenvolvimento: [
        "Passo 1 — Mini-desafio Bebras/OBI da turma (aula 1). Rodada de tarefas curtas e originais, criadas pelo professor no estilo dessas competições (sem copiar questões oficiais): uma de lógica com tabela-verdade, uma de padrão em sequência, uma de busca ou ordenação com cartas, uma de algoritmo com depuração. Cada aluno ou dupla resolve no papel justificando o raciocínio — nas competições reais, e aqui também, o caminho vale tanto quanto a resposta. Correção coletiva discutindo estratégias diferentes para a mesma tarefa.",
        "Passo 2 — Escolher e decompor o problema (aula 2). Cada equipe escolhe um problema real e pequeno o bastante para caber no projeto: fila da merenda, empréstimo de livros ou de bolas, achados e perdidos, escala de limpeza da sala, divulgação de avisos, organização do armário de materiais. A equipe decompõe o problema, entrevista rapidamente quem vive o problema (merendeira, bibliotecária, colegas) e registra: quem é o usuário, qual é a dor, o que seria 'melhor' de forma observável. Problema bem formulado é metade da solução — Wing, 2006, de novo.",
        "Passo 3 — Projetar a solução no papel (aula 3). A equipe entrega o desenho da solução: quais dados entram, quais regras ou algoritmo decidem, o que sai — pode ser um sistema de fichas, um quadro de escala com regras claras, um protótipo de aplicativo desenhado em telas de papel, um semáforo de ruído de papelão. Exigências do projeto: usar explicitamente pelo menos três movimentos estudados (decomposição, padrão, abstração, algoritmo, lógica, dados) e prever pelo menos um caso de falha com resposta. Nada de prometer aplicativo de verdade: protótipo de papel bem testado vale mais que promessa de código.",
        "Passo 4 — Testar com usuário e depurar (aula 4, primeira metade). Outra equipe — ou usuários reais convidados por alguns minutos — usa o protótipo numa simulação: emprestar o livro, entrar na fila, consultar a escala. A equipe dona observa em silêncio, anota onde o usuário trava e depura: ajusta a regra, o formulário ou a instrução. Teste com usuário de verdade é o que separa projeto de escola de solução de verdade, e travar no teste é sucesso do teste, não fracasso da equipe."
      ],
      atividade: "Feira de soluções da turma (aula 4, segunda metade): cada equipe apresenta em até 5 minutos o problema, a decomposição, a solução prototipada, o que o teste com usuário revelou e o que foi depurado — terminando com os limites honestos da proposta ('funciona para até X alunos', 'depende de alguém atualizar o quadro toda manhã'). A turma e, se possível, um convidado da escola (coordenação, biblioteca, cantina) fazem perguntas e votam em categorias amistosas: solução mais útil, melhor depuração, melhor defesa. Se alguma solução for adotável, a turma registra a proposta por escrito para entregar à direção — pensamento computacional virando cidadania escolar.",
      avaliacao: "Formativa e por rubrica combinada antes com a turma: problema real e bem decomposto; uso explícito e correto dos movimentos do pensamento computacional; protótipo testável; depuração a partir de teste com usuário; apresentação clara com limites honestos. O mini-desafio Bebras/OBI entra como registro de raciocínio justificado, não como nota eliminatória. Autoavaliação individual de três linhas: 'o movimento que eu mais usei foi...; o que eu faria diferente é...'.",
      adaptacao: "Tarefas do mini-desafio com apoio visual e tempo estendido para quem precisar; papéis variados nas equipes (entrevistador, projetista, construtor do protótipo, testador, apresentador) para diferentes perfis participarem com protagonismo. Para avançados: estimar o custo de tempo da solução em uso real (quantas operações por dia, onde está o gargalo) e propor a versão 'com computador' apenas como desenho, explicando o que mudaria.",
      fechamento: "Síntese dos três anos: pensar computacionalmente é decompor o problema grande, reconhecer padrões, abstrair o essencial, escrever algoritmos e regras sem ambiguidade, cuidar dos dados e de quem eles afetam — e testar, depurar e defender a solução diante de gente de verdade. Quem sai da escola com isso não sai só sabendo computação: sai sabendo formular problema. E problema bem formulado, como vocês provaram no projeto, já está meio resolvido.",
      diario: "Projeto final de pensamento computacional: mini-desafio no estilo Bebras/OBI com justificativa escrita e projeto em equipes de solução computacional para problema real da escola, com decomposição, protótipo de papel, teste com usuário, depuração e feira de apresentação.",
      referencias: [
        "Bebras Challenge — desafio internacional de pensamento computacional (Universidade de Oxford e parceiros internacionais)",
        "Olimpíada Brasileira de Informática (OBI), Sociedade Brasileira de Computação (SBC)",
        "Complemento da BNCC de Computação (Parecer CNE/CEB nº 2/2022)",
        "Jeannette M. Wing, 'Computational Thinking', Communications of the ACM, 2006",
        "Scratch e MIT Media Lab (Mitchel Resnick) — referência de criação computacional para jovens, caso a turma queira continuar programando"
      ]
    }
  ]
});
