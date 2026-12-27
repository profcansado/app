// Planejamento anual — conteúdos por período, BNCC e aulas ligadas.
// Primeira leva honesta: Matemática e Língua Portuguesa do
// Fundamental II (6º ao 9º ano), ano montado de verdade a partir
// dos volumes do acervo (BNCC das aulas). Outras matérias e etapas
// entram em levas — sem prometer o que ainda não há.
// Conteúdo = nó: título + BNCC + temas do banco de questões +
// palavras que ligam às aulas prontas do volume.
// Sequência granular: 16 conteúdos por ano (4 por bimestre), na
// ordem em que o ano letivo anda — número e leitura primeiro,
// geometria e produção no meio, medida, dado e mostra no fim.
window.PACK_PLANEJAMENTO = (function () {
  "use strict";
  function C(titulo, bncc, temas, aulas, busca) {
    return {
      id: titulo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      titulo,
      bncc: bncc ? bncc.split(",") : [],
      temas: temas ? temas.split("|") : [],
      aulas: aulas ? aulas.split("|") : [],
      busca: busca || titulo
    };
  }
  function P(materia, ano, blocos) {
    return { etapa: "fii", materia, ano, blocos: blocos.map(conteudos => ({ conteudos })) };
  }

  const planos = [
    P("Matemática", "6º ano", [
      [C("Números naturais", "EF06MA01,EF06MA03", "", "números naturais: ler|expressões numéricas"),
       C("Potenciação e raiz quadrada", "EF06MA03", "", "potenciação|raiz quadrada"),
       C("Múltiplos e divisores", "EF06MA05,EF06MA06", "", "múltiplos e divisores|números primos|fatores primos|mmc|mdc"),
       C("Frações: parte do todo", "EF06MA07,EF06MA09", "Frações", "frações: parte do todo")],
      [C("Frações equivalentes e comparação", "EF06MA07,EF06MA08", "Comparação de frações|Frações", "reta numérica"),
       C("Adição e subtração de frações", "EF06MA10", "Frações", "adição e subtração de frações"),
       C("Números decimais", "EF06MA08,EF06MA11,EF06MA12", "", "números decimais|estimar e arredondar"),
       C("Porcentagem", "EF06MA13", "Porcentagem (desconto)", "porcentagem:|porcentagem em problemas")],
      [C("Igualdade, valor desconhecido e partilha", "EF06MA14,EF06MA15,EF06MA04", "", "igualdade|valor desconhecido|partilha|algoritmo e fluxograma"),
       C("Ângulos", "EF06MA25,EF06MA26,EF06MA27", "", "ângulos e polígonos|meia-volta"),
       C("Polígonos, triângulos e quadriláteros", "EF06MA18,EF06MA19,EF06MA20,EF06MA22", "", "triângulos|quadriláteros|retas paralelas"),
       C("Plano cartesiano, ampliação e simetria", "EF06MA16,EF06MA21", "", "plano cartesiano|ampliação e redução|simetria")],
      [C("Medidas do dia a dia", "EF06MA24", "", "medidas:|converter unidades|tempo decorrido"),
       C("Área, volume e plantas baixas", "EF06MA24,EF06MA28,EF06MA29", "", "área do triângulo|volume com blocos|plantas baixas|prismas e pirâmides"),
       C("Tabelas e gráficos", "EF06MA31,EF06MA32", "", "tabelas e gráficos|gráficos de colunas|dados da mídia"),
       C("Probabilidade e pesquisa", "EF06MA30,EF06MA33", "Probabilidade", "probabilidade|pesquisa da turma")]
    ]),
    P("Matemática", "7º ano", [
      [C("Números inteiros", "EF07MA03,EF07MA04", "Números inteiros", "números inteiros"),
       C("Múltiplos, divisores, MMC e MDC", "EF07MA01", "", "múltiplos e divisores|números primos|mmc e mdc"),
       C("Potências e raízes", "EF07MA04", "", "potências e raízes"),
       C("Porcentagem", "EF07MA02", "Porcentagem", "porcentagem")],
      [C("Frações equivalentes e racionais na reta", "EF07MA08,EF07MA09,EF07MA10", "", "frações equivalentes|fração como operador|racionais na reta|dízimas"),
       C("Operações com frações e decimais", "EF07MA11,EF07MA12", "", "adição e subtração de racionais|multiplicação e divisão de frações|decimais: multiplicar"),
       C("Proporcionalidade, razão e proporção", "EF07MA17,EF07MA09", "Proporcionalidade inversa", "proporcionalidade|razão e proporção"),
       C("Expressões algébricas e equações do 1º grau", "EF07MA13,EF07MA18", "", "expressões algébricas|equações do 1º grau|equações com frações")],
      [C("Sequências, padrões e fluxogramas", "EF07MA14,EF07MA15,EF07MA16,EF07MA07", "", "sequências|fluxograma: o passo|um problema, vários caminhos"),
       C("Ângulos e retas paralelas", "EF07MA23", "", "ângulos que se completam|retas paralelas"),
       C("Triângulos", "EF07MA24,EF07MA25,EF07MA26", "", "triângulos: construir|rigidez do triângulo|algoritmo do triângulo"),
       C("Polígonos, circunferência e simetria", "EF07MA27,EF07MA28,EF07MA22,EF07MA21", "", "polígonos regulares|algoritmo do polígono|circunferência|número π|simetria|transformações no plano")],
      [C("Área de figuras planas", "EF07MA31,EF07MA32", "", "área de triângulos|área por decomposição"),
       C("Medidas e volume", "EF07MA29,EF07MA30", "", "medir de verdade|volume do bloco"),
       C("Probabilidade", "EF07MA34", "", "probabilidade"),
       C("Estatística e pesquisa", "EF07MA35,EF07MA36", "", "estatística|censo ou amostra")]
    ]),
    P("Matemática", "8º ano", [
      [C("Números racionais e dízimas", "EF08MA05", "", "números racionais|racionais na reta"),
       C("Potenciação e radiciação", "EF08MA01,EF08MA02", "", "potenciação|radiciação|raízes aproximadas"),
       C("Porcentagem e juro simples", "EF08MA04", "", "porcentagem|juro simples"),
       C("Expressões algébricas e polinômios", "EF08MA06", "Expressões algébricas", "expressões algébricas|monômios|polinômios")],
      [C("Produtos notáveis e fatoração", "EF08MA06", "", "produtos notáveis|fatoração"),
       C("Equações e sistemas", "EF08MA07,EF08MA08", "", "equações e sistemas"),
       C("Equação do 2º grau e inequação", "EF08MA09", "", "equação do 2º grau|inequação"),
       C("Sequências, funções e proporcionalidade", "EF08MA10,EF08MA11,EF08MA12,EF08MA13", "", "sequências|grandezas proporcionais|funções: quando|revisão: o torneio")],
      [C("Triângulos e quadriláteros", "EF08MA14", "", "triângulos congruentes|quadriláteros: as propriedades|ângulos: a soma"),
       C("Transformações geométricas", "EF08MA18", "", "transformações geométricas|composição de transformações"),
       C("Mediatriz, bissetriz e polígonos", "EF08MA15,EF08MA16,EF08MA17", "", "mediatriz e bissetriz|polígonos regulares"),
       C("Pitágoras, área e círculo", "EF08MA19", "Teorema de Pitágoras", "pitágoras|área de quadriláteros|círculo")],
      [C("Volume e capacidade", "EF08MA20,EF08MA21", "", "volume do bloco|capacidade|volume de prismas"),
       C("Probabilidade e contagem", "EF08MA03,EF08MA22", "", "probabilidade"),
       C("Estatística: gráficos e tendência central", "EF08MA23,EF08MA25", "Média aritmética", "gráficos|média, moda|amplitude"),
       C("Pesquisa amostral", "EF08MA24,EF08MA26,EF08MA27", "", "variável contínua|pesquisa amostral")]
    ]),
    P("Matemática", "9º ano", [
      [C("Números reais e irracionais", "EF09MA01,EF09MA02", "", "números reais|problemas com números reais"),
       C("Potências, radicais e notação científica", "EF09MA03,EF09MA04", "", "potências com expoentes|radicais|racionalização|notação científica"),
       C("Matemática financeira", "EF09MA05", "Porcentagem", "matemática financeira"),
       C("Razão, proporção e escalas", "EF09MA07,EF09MA08", "Escala", "razão entre grandezas|proporcionalidade|escalas")],
      [C("Função afim e plano cartesiano", "EF09MA06,EF09MA16", "", "função afim|gráfico da função afim|geometria analítica básica"),
       C("Função quadrática", "EF09MA06", "Variáveis e dependência", "funções quadráticas|função quadrática: as raízes"),
       C("Produtos notáveis e fatoração", "EF09MA09", "", "produtos notáveis|fatoração: desfazer"),
       C("Equações do 2º grau", "EF09MA09", "", "equações do 2º grau incompletas|equações do 2º grau completas")],
      [C("Problemas e sistemas com equações do 2º grau", "EF09MA09", "", "problemas com equações|sistemas com equação"),
       C("Semelhança e Tales", "EF09MA10,EF09MA12,EF09MA14", "", "semelhança|teorema de tales|retas paralelas cortadas"),
       C("Triângulo retângulo e Pitágoras", "EF09MA13,EF09MA14", "", "relações métricas|pitágoras aplicado"),
       C("Circunferência e polígonos", "EF09MA11,EF09MA15", "", "circunferência|arcos e setores|polígonos regulares")],
      [C("Vistas, volumes e medidas", "EF09MA17,EF09MA18,EF09MA19", "", "vistas ortogonais|volume de prismas|volume do cilindro|esfera|medidas muito grandes"),
       C("Probabilidade e gráficos da mídia", "EF09MA20,EF09MA21", "", "estatística e probabilidade"),
       C("Tendência central e tabelas", "EF09MA22,EF09MA23", "", "tabela de dupla|média, mediana"),
       C("Pesquisa amostral", "EF09MA23", "", "pesquisa amostral")]
    ]),
    P("Língua Portuguesa", "6º ano", [
      [C("Conto e fábula", "EF67LP28,EF69LP47,EF69LP44", "", "o conto:|fábula"),
       C("Produzir conto e ler nas entrelinhas", "EF67LP30,EF69LP51", "", "produção de texto narrativo|ler nas entrelinhas|gramática aplicada"),
       C("Poema e tirinha", "EF69LP48,EF69LP05", "", "poema: ler|tirinha"),
       C("Ortografia e acentuação", "EF67LP32,EF06LP11", "", "ortografia e acentuação")],
      [C("Notícia e divulgação científica", "EF69LP03,EF69LP42", "", "notícia: ler|notícia: escrever|divulgação científica"),
       C("Crônica e relato de memórias", "EF67LP28,EF69LP47", "", "crônica: o cotidiano|crônica: escrever|relato de memórias"),
       C("Figuras de linguagem", "EF67LP38,EF69LP48", "", "figuras de linguagem"),
       C("Palavras da mesma família", "EF67LP34", "", "palavras da mesma família")],
      [C("Pontuação e coesão", "EF67LP33,EF67LP36,EF06LP12", "Pontuação (vírgula)", "pontuação|coesão"),
       C("Verbo, oração e período", "EF06LP05,EF06LP08,EF06LP09", "", "modos e os tempos do verbo|oração e período|período simples"),
       C("Anúncio e charge", "EF69LP02,EF69LP04,EF69LP05", "", "anúncio publicitário|charge"),
       C("Variação linguística", "EF69LP55,EF69LP56", "", "variação linguística")],
      [C("Escrever para alguém", "EF69LP07,EF69LP51", "", "bilhete|carta pessoal|convite|e-mail de solicitação|relato pessoal|texto instrucional"),
       C("Entrevista, debate e apresentação oral", "EF67LP14,EF69LP15,EF69LP38", "", "entrevista|debate|apresentação oral"),
       C("Produzir e publicar", "EF67LP30,EF69LP51", "", "poema autoral|cartaz|jornal da turma|resenha|história em quadrinhos"),
       C("Sarau e dramatização", "EF69LP53,EF67LP29", "", "sarau|dramatização")]
    ]),
    P("Língua Portuguesa", "7º ano", [
      [C("Crônica e conto de suspense", "EF67LP28,EF69LP47,EF67LP27", "Crônica", "crônica|conto de suspense"),
       C("Notícia e reportagem", "EF67LP10,EF69LP03,EF07LP01,EF07LP02", "", "notícia|reportagem: ler"),
       C("Poesia", "EF67LP31,EF69LP48,EF67LP38", "", "poesia"),
       C("Argumentação e artigo de opinião", "EF67LP05,EF69LP18", "Artigo de opinião", "argumentação inicial|artigo de opinião")],
      [C("Charge, anúncio e meme", "EF69LP05,EF69LP04,EF69LP01", "", "charge|anúncio publicitário|meme"),
       C("Divulgação científica e infográfico", "EF69LP42,EF69LP33", "", "divulgação científica: o texto|infográfico"),
       C("Entrevista e verbete", "EF69LP11,EF69LP30", "", "entrevista|verbete: a palavra"),
       C("Coesão e coerência", "EF67LP36,EF67LP25", "", "coesão e coerência")],
      [C("Verbos e classes de palavras", "EF07LP04,EF07LP08,EF07LP11", "", "verbos|adjetivos e advérbios|conjunções"),
       C("Oração, pontuação e ortografia", "EF07LP07,EF67LP33,EF67LP32", "", "oração por dentro|pontuação|ortografia e formação"),
       C("Variação linguística", "EF69LP55,EF69LP56", "", "variação linguística"),
       C("Sentido figurado e tirinha", "EF69LP47,EF67LP08", "Sentido figurado", "tirinha e hq")],
      [C("Escrever para publicar", "EF69LP07,EF69LP51", "", "carta do leitor|relato de experiência|reportagem: apurar|texto instrucional|carta de solicitação|anúncio de campanha"),
       C("Produzir e apresentar", "EF69LP51,EF69LP12", "", "podcast|resenha crítica|mostra de produção|seminário"),
       C("Oralidade: debate, júri e causos", "EF69LP15,EF69LP24,EF69LP53", "", "debate regrado|júri simulado|contação de causos|roteiro teatral"),
       C("Explicar ciência e definir", "EF69LP35,EF69LP36", "", "divulgação científica: explicar|verbete de enciclopédia")]
    ]),
    P("Língua Portuguesa", "8º ano", [
      [C("Artigo de opinião e editorial", "EF89LP03,EF08LP03,EF89LP04", "", "artigo de opinião|editorial|debate e argumentação"),
       C("Leitura crítica de mídia", "EF89LP01,EF89LP02,EF69LP01", "", "leitura crítica de mídia|meme e gif"),
       C("Notícia, reportagem e publicidade", "EF08LP01,EF08LP02,EF69LP02", "", "notícia e reportagem|notícia: escrever|texto publicitário"),
       C("Estratégias de leitura e texto da lei", "EF69LP34", "", "estratégias de leitura|lei e estatuto")],
      [C("Conto e poema", "EF69LP47,EF69LP48,EF89LP33", "", "conto: ler|poema: ler"),
       C("Intertextualidade e resenha", "EF89LP32,EF69LP45", "", "intertextualidade|resenha crítica: ler|resenha: escrever"),
       C("Charge e ironia", "EF69LP05,EF69LP03", "Charge e linguagem visual|Ironia", "charge"),
       C("Divulgação científica", "EF69LP29,EF69LP42", "", "divulgação científica: ler")],
      [C("Orações e vozes verbais", "EF08LP11,EF08LP08,EF08LP06", "", "orações subordinadas|vozes verbais"),
       C("Coesão e pontuação", "EF08LP13,EF08LP16,EF69LP17", "Coesão e referenciação", "coesão|pontuação e modalização"),
       C("Concordância, regência e palavras", "EF08LP04,EF08LP05", "", "concordância e regência|formação de palavras"),
       C("Variação e preconceito linguístico", "EF69LP55,EF69LP56", "", "variação linguística")],
      [C("Escrever para mobilizar", "EF69LP22,EF69LP13", "", "carta aberta|abaixo-assinado|campanha publicitária"),
       C("Produzir e publicar", "EF69LP51,EF69LP07", "", "conto: escrever|crônica: escrever|poema: escrever|mostra de textos|revisão e reescrita|relato pessoal"),
       C("Oralidade e mídia", "EF69LP10,EF69LP12", "", "podcast|seminário|roteiro de vídeo|entrevista|júri simulado"),
       C("Sarau e explicar ciência", "EF69LP53,EF69LP35", "", "sarau|divulgação científica: explicar")]
    ]),
    P("Língua Portuguesa", "9º ano", [
      [C("Dissertação argumentativa", "EF09LP03,EF89LP14", "", "redação: a dissertação"),
       C("Jornalismo e fake news", "EF09LP01,EF09LP02,EF89LP01", "Posicionamento em textos jornalísticos", "textos jornalísticos"),
       C("Literatura brasileira", "EF89LP33,EF69LP44,EF69LP49", "", "literatura brasileira"),
       C("Interpretação, revisão e lei", "EF69LP30,EF69LP08", "", "interpretação avançada|revisão e reescrita|texto legal")],
      [C("Conto, crônica e poema", "EF89LP33,EF69LP48,EF69LP47", "", "conto: ler|crônica: ler|poema: ler"),
       C("Divulgação científica e infográfico", "EF69LP29,EF69LP33", "", "divulgação científica|infográfico"),
       C("Charge e propaganda", "EF69LP05,EF69LP04", "Propaganda e persuasão", "charge|propaganda"),
       C("Resenha, manifesto e ensaio", "EF89LP04,EF89LP14,EF69LP30", "", "resenha crítica: ler|manifesto: ler|ensaio")],
      [C("Período composto e coesão", "EF09LP08,EF09LP09,EF89LP29", "", "período composto|coesão"),
       C("Regência, concordância e pontuação", "EF09LP07,EF09LP10,EF09LP04", "Ortografia", "regência e concordância|colocação pronominal|pontuação"),
       C("Variação linguística", "EF69LP55,EF69LP56", "", "variação linguística"),
       C("Carta argumentativa e solicitação", "EF09LP03,EF69LP22", "", "carta argumentativa|carta de solicitação|petição online")],
      [C("Argumentar em público", "EF69LP15,EF69LP21,EF69LP24", "", "debate regrado|manifesto: escrever|júri simulado"),
       C("Produzir e apresentar", "EF69LP51,EF69LP07", "", "conto de suspense|crônica argumentativa|podcast de opinião|mostra final|resenha crítica: escrever"),
       C("Projeto, campanha e pesquisa", "EF89LP20,EF69LP09,EF89LP21", "", "apresentação de projeto|texto de campanha|enquete"),
       C("Dissertação com dados e leitura expressiva", "EF09LP03,EF89LP24,EF69LP53", "", "dissertação argumentativa com dados|leitura expressiva|entrevista|seminário")]
    ])
  ];

  return { planos };
})();
