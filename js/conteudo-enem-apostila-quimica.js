// App Professor Cansado — ENEM: Apostila de Química
// Ciclo de aulas objetivas nos temas das provas anteriores; cada aula
// completa — o que falar, como explicar, exemplo resolvido e
// exercícios projetáveis, gabarito só na tela.
// Conteúdo original do app, sem reprodução de questões do Inep.
window.PACK_CONTEUDO = window.PACK_CONTEUDO || {};
window.PACK_CONTEUDO.enemApostila = window.PACK_CONTEUDO.enemApostila || { ciclos: {} };
window.PACK_CONTEUDO.enemApostila.ciclos.quimica = {
 "blocos": [
  {
   "titulo": "Matéria, átomos e tabela periódica",
   "aulas": [
    1,
    2,
    3,
    4,
    5,
    6
   ]
  },
  {
   "titulo": "Ligações, funções inorgânicas e estequiometria",
   "aulas": [
    7,
    8,
    9,
    10,
    11,
    12,
    13
   ]
  },
  {
   "titulo": "Gases, soluções, energia e velocidade",
   "aulas": [
    14,
    15,
    16,
    17,
    18,
    19,
    20
   ]
  },
  {
   "titulo": "Equilíbrio, pH e eletroquímica",
   "aulas": [
    21,
    22,
    23,
    24,
    25,
    26,
    27
   ]
  },
  {
   "titulo": "Radioatividade e química orgânica",
   "aulas": [
    28,
    29,
    30,
    31,
    32,
    33,
    34
   ]
  },
  {
   "titulo": "Orgânica aplicada, ambiente e revisão",
   "aulas": [
    35,
    36,
    37,
    38,
    39,
    40
   ]
  }
 ],
 "aulas": [
  {
   "n": 1,
   "tema": "Matéria e transformações físicas e químicas",
   "cai": "Cai em situações do cotidiano — cozinha, combustão, ferrugem, evaporação — pedindo para reconhecer se houve formação de substância nova ou apenas mudança de estado ou de forma.",
   "objetivo": "Distinguir fenômeno físico de químico e reconhecer evidências de reação: gás, cor, precipitado, luz e calor.",
   "fala": [
    "Pergunte sempre: no fim, a substância continua sendo a mesma? Se sim, é físico; se virou outra, é químico.",
    "Derreter, evaporar e dissolver mudam a aparência, não a identidade da substância.",
    "Bolha, mudança de cor e sólido novo são pistas, mas a decisão é pela substância formada."
   ],
   "explicacao": [
    {
     "titulo": "Fenômeno físico",
     "texto": "Não forma substância nova. Mudanças de estado (fusão, vaporização, condensação), dissolução de sal em água, corte e amassamento são físicos: as moléculas continuam as mesmas, só muda o arranjo ou a forma do material."
    },
    {
     "titulo": "Fenômeno químico",
     "texto": "Forma uma ou mais substâncias novas, com propriedades diferentes das iniciais. Queimar madeira, enferrujar ferro, azedar leite e cozinhar ovo são químicos: há rearranjo de átomos e novas ligações, em geral difícil de reverter."
    },
    {
     "titulo": "Evidências de reação",
     "texto": "Liberação de gás, formação de precipitado, mudança de cor, emissão de luz e variação de temperatura indicam reação, mas nenhuma pista sozinha prova: ferver água faz bolhas sem reação, e dissolver pode esquentar a solução."
    }
   ],
   "quadro": [
    "Físico: mesma substância, outra forma/estado",
    "Químico: substância nova formada",
    "Pistas: gás, cor, precipitado, luz, calor",
    "Bolha ao ferver ≠ reação química"
   ],
   "exemplo": {
    "enunciado": "Numa cozinha, gelo derrete no copo, água ferve na panela, açúcar carameliza na frigideira e uma maçã cortada escurece. Classifique cada caso.",
    "resolucao": "Gelo derretendo e água fervendo são fenômenos físicos: continua sendo H2O, só muda o estado. Açúcar caramelizando é químico: o aquecimento decompõe a sacarose e forma compostos novos, de cor e sabor diferentes. A maçã escurecendo também é químico: compostos da fruta reagem com o oxigênio do ar (oxidação)."
   },
   "pegadinhas": [
    "Dissolver sal ou açúcar em água é físico, embora o sólido desapareça de vista.",
    "Evaporação e ebulição fazem bolhas, mas não formam substância nova."
   ],
   "exercicios": [
    {
     "enunciado": "Ao preparar o café da manhã, uma pessoa observa: o gelo derrete no suco, o leite azeda fora da geladeira, o pão torra e fica escuro e o vapor condensa na tampa da panela. São fenômenos químicos apenas:",
     "alternativas": [
      "o gelo derretendo e o vapor condensando na tampa",
      "o leite azedando e o pão torrando e escurecendo",
      "o gelo derretendo e o leite azedando no copo",
      "o vapor condensando e o pão torrando na chapa",
      "todos os quatro fenômenos observados na cozinha"
     ],
     "correta": 1,
     "gabarito": "Leite azedo e pão torrado formam substâncias novas (ácido lático; compostos da torra), logo são químicos. Gelo derretendo e vapor condensando são só mudanças de estado da água. Marcar todos ignora que mudança de estado não cria substância nova."
    },
    {
     "enunciado": "Numa oficina, um mecânico amassa uma lata de alumínio, queima óleo usado num tambor, aplica ácido que corrói uma peça e vê um prego de ferro enferrujar no quintal. O fenômeno apenas físico, sem formação de substância nova, é:",
     "alternativas": [
      "a ferrugem se formando no prego de ferro exposto",
      "o ácido corroendo a peça metálica da oficina",
      "o óleo usado queimando dentro do tambor da oficina",
      "a lata de alumínio sendo amassada pelo mecânico",
      "nenhum deles, pois todos formam substância nova"
     ],
     "correta": 3,
     "gabarito": "Amassar a lata muda só a forma: continua alumínio. Queimar óleo forma CO2 e água; ácido corroendo metal forma sais e gás; ferrugem é óxido novo. Só a lata amassada não gera substância nova."
    },
    {
     "enunciado": "Uma vela acesa derrete a parafina perto do pavio, queima produzindo chama, libera gás carbônico e aquece o ambiente ao redor durante uma queda de energia em casa. Sobre esse conjunto de observações, é correto afirmar que:",
     "alternativas": [
      "a queima da parafina é química e o derretimento é físico",
      "o derretimento da parafina é químico e a queima é física",
      "ambos os processos são físicos, pois a vela só muda de forma",
      "ambos são químicos, pois há liberação de calor no ambiente",
      "a liberação de gás carbônico é apenas mudança de estado"
     ],
     "correta": 0,
     "gabarito": "Derreter é mudança de estado (físico); queimar consome parafina e oxigênio formando CO2 e água (químico). Calor liberado, sozinho, não define fenômeno químico, e gás carbônico é substância nova, não mudança de estado da parafina."
    }
   ],
   "fechamento": "Mesma substância, fenômeno físico; substância nova, fenômeno químico. Essa pergunta resolve a questão."
  },
  {
   "n": 2,
   "tema": "Estados físicos, mudanças de estado e gráficos de aquecimento",
   "cai": "Aparece com gráficos temperatura × tempo de aquecimento ou resfriamento, pedindo identificar patamares de fusão e ebulição e o estado físico em cada trecho, muitas vezes com substância pura versus mistura.",
   "objetivo": "Ler curvas de aquecimento, nomear as mudanças de estado e distinguir substância pura de mistura pelos patamares.",
   "fala": [
    "No patamar, a temperatura para porque a energia está quebrando a organização das partículas, não aquecendo.",
    "Substância pura tem patamar reto; mistura comum sobe inclinada durante a mudança de estado.",
    "Nomeie pelo sentido: sólido para líquido é fusão; o caminho de volta é solidificação."
   ],
   "explicacao": [
    {
     "titulo": "As mudanças de estado",
     "texto": "Fusão (sólido→líquido), vaporização (líquido→gás, por evaporação, ebulição ou calefação), liquefação ou condensação (gás→líquido), solidificação (líquido→sólido) e sublimação (sólido→gás, ou o inverso) são fenômenos físicos."
    },
    {
     "titulo": "Curva de aquecimento",
     "texto": "Aquecendo uma substância pura, a temperatura sobe, estaciona no ponto de fusão enquanto o sólido derrete, sobe de novo e estaciona no ponto de ebulição. Nos patamares coexistem dois estados e a energia vira separação de partículas."
    },
    {
     "titulo": "Mistura versus substância pura",
     "texto": "Misturas comuns não têm ponto de fusão nem de ebulição fixos: a temperatura varia durante a mudança de estado. Água do mar ferve acima de 100 °C e congela abaixo de 0 °C; já a água pura, a 1 atm, funde a 0 °C e ferve a 100 °C."
    }
   ],
   "quadro": [
    "Sólido → líquido: fusão | volta: solidificação",
    "Líquido → gás: vaporização | volta: condensação",
    "Sólido → gás: sublimação",
    "Patamar reto = substância pura mudando de estado"
   ],
   "exemplo": {
    "enunciado": "Um sólido puro é aquecido: a temperatura sobe até 80 °C, fica constante por alguns minutos, sobe até 220 °C, fica constante de novo e depois volta a subir. O que ocorre nos dois patamares?",
    "resolucao": "No primeiro patamar, a 80 °C, ocorre a fusão: sólido e líquido coexistem e a energia separa as partículas sem elevar a temperatura. No segundo, a 220 °C, ocorre a ebulição: líquido e vapor coexistem. Entre os patamares a substância é líquida aquecendo; depois do segundo, é vapor aquecendo."
   },
   "pegadinhas": [
    "Durante o patamar a substância continua recebendo calor, embora a temperatura não suba.",
    "Evaporação ocorre em qualquer temperatura na superfície; ebulição é em toda a massa, no ponto de ebulição."
   ],
   "exercicios": [
    {
     "enunciado": "Num laboratório escolar, uma amostra pura é aquecida e o gráfico temperatura × tempo mostra subida, patamar a 0 °C, nova subida, patamar a 100 °C e subida final. No trecho entre os dois patamares, a amostra se encontra:",
     "alternativas": [
      "totalmente sólida, apenas aquecendo com o tempo",
      "em mistura de sólido e líquido em equilíbrio térmico",
      "totalmente líquida, com a temperatura aumentando",
      "em mistura de líquido e vapor em equilíbrio térmico",
      "totalmente gasosa, com a temperatura aumentando"
     ],
     "correta": 2,
     "gabarito": "Os patamares são fusão (0 °C) e ebulição (100 °C). Entre eles a amostra já derreteu por completo e ainda não ferve: é líquido aquecendo. Mistura de estados só existe durante os patamares, não entre eles."
    },
    {
     "enunciado": "Em regiões de serra, a água ferve a menos de 100 °C e o cozimento de alimentos demora mais, exigindo panela de pressão para acelerar o preparo do feijão. Isso acontece porque, em maior altitude, a pressão atmosférica é:",
     "alternativas": [
      "maior, o que eleva o ponto de ebulição da água",
      "menor, o que reduz o ponto de ebulição da água",
      "igual, mas o ar rarefeito rouba calor da panela",
      "maior, o que reduz o ponto de ebulição da água",
      "menor, o que eleva o ponto de ebulição da água"
     ],
     "correta": 1,
     "gabarito": "Com menor pressão externa, as bolhas de vapor se formam a temperatura menor: a água ferve antes dos 100 °C e cozinha mais devagar. A panela de pressão faz o contrário: aumenta a pressão interna e eleva o ponto de ebulição."
    },
    {
     "enunciado": "Naftalina colocada no guarda-roupa diminui de tamanho com o tempo sem deixar líquido, e o gelo seco usado em festas produz névoa sem molhar o chão. Nos dois casos, a mudança de estado predominante é a:",
     "alternativas": [
      "fusão, seguida de evaporação lenta do líquido",
      "liquefação, com formação de gotículas no ar frio",
      "solidificação, com retorno ao estado sólido inicial",
      "vaporização, a partir do líquido formado no local",
      "sublimação, do sólido direto para o estado gasoso"
     ],
     "correta": 4,
     "gabarito": "Naftalina e gelo seco (CO2 sólido) passam do sólido direto ao gás: sublimação. Não há líquido intermediário, o que elimina fusão e vaporização; liquefação e solidificação são os caminhos inversos."
    }
   ],
   "fechamento": "Patamar é mudança de estado acontecendo; entre patamares, é só aquecimento do estado já formado."
  },
  {
   "n": 3,
   "tema": "Misturas e métodos de separação",
   "cai": "Cai com situações de tratamento de água, cozinha, mineração e reciclagem, pedindo o método adequado para separar componentes conforme estado físico, solubilidade, densidade ou tamanho de partícula.",
   "objetivo": "Escolher o método de separação certo a partir das propriedades dos componentes da mistura.",
   "fala": [
    "Antes do nome do método, olhe a mistura: é sólido com líquido, líquido com líquido, tem ímã, dissolve?",
    "Separar é explorar uma diferença: tamanho, densidade, solubilidade ou ponto de ebulição.",
    "Destilar separa pelo ponto de ebulição; filtrar separa pelo tamanho da partícula."
   ],
   "explicacao": [
    {
     "titulo": "Misturas homogêneas e heterogêneas",
     "texto": "Homogênea tem uma só fase visível (água com sal dissolvido, ar, liga metálica). Heterogênea mostra duas ou mais fases (água e óleo, areia e água, granito). O número de fases orienta o método: heterogênea se separa por meios mecânicos simples."
    },
    {
     "titulo": "Separar heterogêneas",
     "texto": "Filtração retém sólido insolúvel em líquido ou gás. Decantação usa a gravidade para separar fases de densidades diferentes, como água e óleo no funil de separação. Separação magnética retira material ferromagnético; peneiração e catação separam sólidos por tamanho ou aspecto."
    },
    {
     "titulo": "Separar homogêneas",
     "texto": "Evaporação e cristalização recuperam sólido dissolvido perdendo o solvente. Destilação simples separa líquido de sólido dissolvido ou líquidos com pontos de ebulição bem diferentes, condensando o vapor. Destilação fracionada separa líquidos miscíveis próximos, como no petróleo e no etanol."
    }
   ],
   "quadro": [
    "Filtração: sólido insolúvel + líquido",
    "Decantação: densidades diferentes, imiscíveis",
    "Destilação: diferença de ponto de ebulição",
    "Magnética: componente ferromagnético"
   ],
   "exemplo": {
    "enunciado": "Uma mistura contém areia, sal de cozinha e limalha de ferro, todos sólidos. Proponha uma sequência para recuperar os três componentes separados.",
    "resolucao": "Primeiro, separação magnética: o ímã retira a limalha de ferro. Depois, adiciona-se água: o sal dissolve e a areia não. Filtra-se: a areia fica no filtro e a água salgada passa. Por fim, evapora-se a água (ou destila-se, se quiser recuperar a água) e o sal cristaliza. Cada etapa explora uma diferença: magnetismo, solubilidade e volatilidade."
   },
   "pegadinhas": [
    "Água e óleo não se separam por filtração: são líquidos imiscíveis, pede decantação em funil.",
    "Destilação simples não separa bem líquidos com pontos de ebulição próximos; aí é fracionada."
   ],
   "exercicios": [
    {
     "enunciado": "Numa estação de tratamento, a água captada do rio passa por grades, recebe produtos que aglutinam partículas finas, repousa em tanques e depois atravessa camadas de areia antes da desinfecção final. A etapa das camadas de areia corresponde a:",
     "alternativas": [
      "destilação simples da água captada do rio",
      "filtração das partículas ainda suspensas nela",
      "evaporação controlada da água dos tanques",
      "separação magnética dos sais dissolvidos nela",
      "cristalização dos sais presentes na água bruta"
     ],
     "correta": 1,
     "gabarito": "A areia funciona como filtro: retém partículas sólidas suspensas e deixa a água passar. Sais dissolvidos não são retirados por filtração nem por ímã, e não há destilação nem evaporação no tratamento convencional."
    },
    {
     "enunciado": "Ao preparar um café coado, a água quente atravessa o pó e o papel, levando cor e sabor para a xícara, enquanto o pó usado fica retido no coador sobre a garrafa térmica. Nesse preparo, o método de separação predominante é a:",
     "alternativas": [
      "filtração, com o papel retendo o pó insolúvel",
      "decantação, com o pó afundando na água quente",
      "destilação, com o vapor condensando na garrafa",
      "evaporação, com a água saindo em forma de vapor",
      "separação magnética, atraindo partículas do pó"
     ],
     "correta": 0,
     "gabarito": "O papel de filtro retém o sólido insolúvel (pó) e deixa passar o líquido com substâncias dissolvidas: filtração, precedida de extração pela água quente. Não há condensação de vapor nem ação de ímã no coador."
    },
    {
     "enunciado": "Numa refinaria, o petróleo aquecido entra numa torre alta e seus componentes são recolhidos em alturas diferentes, dos gases no topo aos resíduos pesados no fundo da coluna. Esse processo industrial é a:",
     "alternativas": [
      "filtração a vácuo dos componentes do petróleo",
      "decantação fracionada em tanques de repouso",
      "separação magnética dos derivados mais leves",
      "cristalização fracionada dos hidrocarbonetos",
      "destilação fracionada por ponto de ebulição"
     ],
     "correta": 4,
     "gabarito": "A torre fraciona o petróleo pela diferença de ponto de ebulição: componentes leves sobem e condensam no topo; pesados ficam embaixo. Filtração e decantação não separam líquidos miscíveis dessa forma."
    }
   ],
   "fechamento": "Método certo nasce da diferença entre os componentes: tamanho, densidade, magnetismo, solubilidade ou ebulição."
  },
  {
   "n": 4,
   "tema": "Atomística: modelos atômicos e estrutura do átomo",
   "cai": "Aparece ligando experimento e modelo — raios catódicos, espalhamento de partículas alfa, espectros — e pedindo número atômico, massa, prótons, nêutrons e elétrons de átomos e íons.",
   "objetivo": "Relacionar cada modelo atômico à evidência que o gerou e calcular Z, A, prótons, nêutrons e elétrons.",
   "fala": [
    "Cada modelo nasceu de um experimento que o anterior não explicava. Guarde o par experimento-modelo.",
    "O número atômico é a identidade do elemento: mudou o Z, mudou o elemento.",
    "Num íon, prótons não mudam; quem entra ou sai é elétron."
   ],
   "explicacao": [
    {
     "titulo": "De Dalton a Thomson",
     "texto": "Dalton propôs o átomo maciço e indivisível, como uma bola de bilhar. Thomson, com os raios catódicos, descobriu o elétron e propôs o átomo como uma massa positiva com elétrons incrustados, o modelo do pudim de passas."
    },
    {
     "titulo": "Rutherford e Bohr",
     "texto": "Rutherford bombardeou lâmina de ouro com partículas alfa: quase todas atravessaram e poucas desviaram muito, revelando núcleo pequeno, denso e positivo, com grande espaço vazio. Bohr acrescentou órbitas com energia definida: elétron só muda de nível absorvendo ou emitindo energia em pacotes."
    },
    {
     "titulo": "Z, A e partículas",
     "texto": "Número atômico Z é o número de prótons e define o elemento. Número de massa A = prótons + nêutrons. Átomo neutro tem elétrons = prótons. Cátion perdeu elétrons; ânion ganhou. Isótopos têm mesmo Z e massas diferentes; isóbaros, mesmo A; isótonos, mesmo número de nêutrons."
    }
   ],
   "quadro": [
    "Z = prótons (identidade do elemento)",
    "A = Z + nêutrons",
    "Neutro: elétrons = prótons",
    "Cátion: perdeu e− | Ânion: ganhou e−"
   ],
   "exemplo": {
    "enunciado": "Um átomo tem Z = 26 e A = 56. Quantos prótons, nêutrons e elétrons ele tem? E o íon Fe2+ formado a partir dele?",
    "resolucao": "Prótons = Z = 26. Nêutrons = A − Z = 56 − 26 = 30. Neutro, elétrons = 26. O íon Fe2+ perdeu 2 elétrons: continua com 26 prótons e 30 nêutrons, mas fica com 24 elétrons. A carga 2+ é exatamente o saldo de prótons a mais que elétrons."
   },
   "pegadinhas": [
    "Isótopos são o mesmo elemento: mesmo Z, nêutrons diferentes. Quem muda de elemento é quem muda o Z.",
    "A massa do átomo está quase toda no núcleo; elétron tem massa desprezível nas contas escolares."
   ],
   "exercicios": [
    {
     "enunciado": "Num experimento clássico, partículas alfa foram lançadas contra uma lâmina finíssima de ouro: a maioria atravessou sem desvio, algumas desviaram e pouquíssimas voltaram. Esse resultado sustentou o modelo atômico de:",
     "alternativas": [
      "Dalton, com átomo maciço e indivisível como bola",
      "Thomson, com elétrons incrustados em massa positiva",
      "Bohr, com elétrons em órbitas de energia bem definida",
      "Rutherford, com núcleo pequeno, denso e positivo",
      "Demócrito, com átomos eternos e sem estrutura interna"
     ],
     "correta": 3,
     "gabarito": "A maioria atravessar indica grande espaço vazio; poucas voltarem indica núcleo pequeno e denso que repele as alfas positivas: é Rutherford. Dalton e Thomson previam átomo maciço, incompatível com a passagem quase livre das partículas."
    },
    {
     "enunciado": "Um íon de cálcio Ca2+ é importante para ossos e contração muscular. Sabendo que o cálcio tem número atômico 20 e que um de seus isótopos tem número de massa 40, o íon Ca2+ desse isótopo possui:",
     "alternativas": [
      "20 prótons, 20 nêutrons e 18 elétrons no total",
      "20 prótons, 20 nêutrons e 22 elétrons no total nas condições descritas no enunciado",
      "22 prótons, 18 nêutrons e 20 elétrons no total",
      "18 prótons, 22 nêutrons e 18 elétrons no total",
      "20 prótons, 40 nêutrons e 18 elétrons no total"
     ],
     "correta": 0,
     "gabarito": "Prótons = Z = 20. Nêutrons = 40 − 20 = 20. Ca2+ perdeu 2 elétrons: 20 − 2 = 18 elétrons. Ganhar elétrons daria ânion, e 40 é o número de massa, não o de nêutrons."
    },
    {
     "enunciado": "O carbono-12 e o carbono-14 são usados, respectivamente, como referência de massa atômica e na datação de materiais orgânicos antigos encontrados em escavações arqueológicas. Esses dois átomos são entre si:",
     "alternativas": [
      "isóbaros, pois têm o mesmo número de massa total",
      "isótonos, pois têm o mesmo número de nêutrons",
      "isótopos, pois têm o mesmo número de prótons",
      "isômeros, pois têm a mesma fórmula molecular",
      "alótropos, pois são formas do mesmo elemento"
     ],
     "correta": 2,
     "gabarito": "Ambos são carbono (Z = 6) com massas 12 e 14: mesmo número de prótons, nêutrons diferentes (6 e 8) — isótopos. Isóbaros teriam mesmo A; alótropos são substâncias simples diferentes do mesmo elemento, como grafite e diamante."
    }
   ],
   "fechamento": "Z manda na identidade, A soma prótons e nêutrons, e íon só mexe nos elétrons."
  },
  {
   "n": 5,
   "tema": "Distribuição eletrônica, camada de valência e íons",
   "cai": "Aparece pedindo configuração eletrônica, elétrons da última camada e previsão de carga do íon formado, ligando o átomo à sua posição na tabela periódica e às ligações que ele faz.",
   "objetivo": "Distribuir elétrons por camadas e subníveis, identificar a camada de valência e prever cátions e ânions comuns.",
   "fala": [
    "Quem manda na química do átomo é a última camada: é ela que participa das ligações.",
    "Metal tende a perder elétron e virar cátion; não metal tende a ganhar e virar ânion.",
    "Distribua, conte a última camada e você já sabe o grupo e a carga provável do íon."
   ],
   "explicacao": [
    {
     "titulo": "Camadas e subníveis",
     "texto": "Os elétrons se distribuem em camadas (K, L, M, N...) e subníveis s, p, d, f, preenchidos na ordem crescente de energia do diagrama de Linus Pauling: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p... Cada subnível comporta no máximo: s = 2, p = 6, d = 10, f = 14 elétrons."
    },
    {
     "titulo": "Camada de valência",
     "texto": "É a camada mais externa ocupada. Para elementos representativos, o número de elétrons de valência indica o grupo: 1 elétron, grupo 1; 2, grupo 2; de 3 a 8, grupos 13 a 18. Gases nobres têm camada completa (8, exceto o hélio com 2) e são pouco reativos."
    },
    {
     "titulo": "Formação de íons",
     "texto": "Átomos tendem a ficar com a camada de valência completa, como um gás nobre. Sódio (2,8,1) perde 1 elétron e vira Na+; cloro (2,8,7) ganha 1 e vira Cl−; cálcio (2,8,8,2) perde 2 e vira Ca2+; oxigênio (2,6) ganha 2 e vira O2−."
    }
   ],
   "quadro": [
    "Ordem: 1s 2s 2p 3s 3p 4s 3d 4p 5s...",
    "Valência = elétrons da última camada",
    "Metal perde e− → cátion",
    "Não metal ganha e− → ânion"
   ],
   "exemplo": {
    "enunciado": "Faça a distribuição eletrônica do magnésio (Z = 12) e do enxofre (Z = 16) e preveja o íon que cada um forma.",
    "resolucao": "Magnésio: 1s2 2s2 2p6 3s2, camadas 2, 8, 2. Com 2 elétrons de valência, perde os dois e forma Mg2+, ficando com a camada completa do neônio. Enxofre: 1s2 2s2 2p6 3s2 3p4, camadas 2, 8, 6. Com 6 de valência, ganha 2 elétrons e forma S2−, completando 8 na última camada."
   },
   "pegadinhas": [
    "Na distribuição do ferro e vizinhos, o 4s enche antes do 3d, mas ao formar íon os elétrons saem primeiro do 4s.",
    "Hélio é gás nobre com 2 elétrons: camada completa nem sempre é 8."
   ],
   "exercicios": [
    {
     "enunciado": "O alumínio é usado em latas, esquadrias e cabos elétricos e forma um íon muito comum em sais como o sulfato de alumínio, empregado no tratamento de água. Sabendo que seu número atômico é 13, a carga desse íon é:",
     "alternativas": [
      "3+, pois perde os 3 elétrons da última camada",
      "3−, pois ganha 3 elétrons na última camada durante todo o processo observado ali",
      "1+, pois perde apenas 1 elétron de valência",
      "2+, pois perde os 2 elétrons do subnível 3s",
      "0, pois o alumínio não forma íons em sais"
     ],
     "correta": 0,
     "gabarito": "Al (Z = 13): 2, 8, 3. Perdendo os 3 elétrons de valência, forma Al3+ com camada completa. Ganhar elétrons é comportamento típico de não metal; perder só os do 3s deixaria 1 elétron solto na camada M."
    },
    {
     "enunciado": "Um elemento desconhecido, analisado num laboratório de materiais, apresenta distribuição eletrônica terminando em 3s2 3p5 no estado fundamental e forma sais com metais alcalinos. Sobre esse elemento, conclui-se que ele:",
     "alternativas": [
      "é um metal alcalino com 1 elétron de valência",
      "é um gás nobre com a camada de valência cheia",
      "tem 5 elétrons de valência e forma ânion 3−",
      "tem 7 elétrons de valência e forma ânion 1−",
      "tem 7 elétrons de valência e forma cátion 1+"
     ],
     "correta": 3,
     "gabarito": "A última camada é a 3, com 2 + 5 = 7 elétrons de valência: é um halogênio, que ganha 1 elétron e forma ânion 1−, como o cloreto. Contar só o 3p5 daria 5 e ânion 3−, erro comum de esquecer o 3s2."
    },
    {
     "enunciado": "O potássio (Z = 19) é essencial para os nervos e aparece em fertilizantes. Sua distribuição eletrônica por camadas, no estado fundamental e neutro, é corretamente representada por:",
     "alternativas": [
      "2, 8, 9, com nove elétrons na camada M externa",
      "2, 8, 8, 1, com um elétron na camada N externa",
      "2, 8, 7, 2, com dois elétrons na camada N externa",
      "2, 10, 7, com sete elétrons na camada M externa",
      "1, 8, 8, 2, com dois elétrons na camada N externa"
     ],
     "correta": 1,
     "gabarito": "K: 1s2 2s2 2p6 3s2 3p6 4s1, ou seja, camadas 2, 8, 8, 1 — o 4s enche antes do 3d. Por isso ele é metal alcalino, grupo 1, e forma K+ perdendo esse único elétron de valência."
    }
   ],
   "fechamento": "Distribuição feita, última camada contada: grupo, reatividade e carga do íon saem daí."
  },
  {
   "n": 6,
   "tema": "Tabela periódica e propriedades periódicas",
   "cai": "Cai pedindo comparar raio atômico, eletronegatividade, energia de ionização e caráter metálico entre elementos vizinhos, quase sempre dentro de um contexto de material, nutriente ou poluente.",
   "objetivo": "Localizar grupos e períodos e prever tendências de raio, eletronegatividade, ionização e caráter metálico.",
   "fala": [
    "Na tabela, coluna é família com comportamento parecido; linha é número de camadas.",
    "Para a direita e para cima, o átomo puxa elétron com mais força: eletronegatividade cresce.",
    "Raio cresce para baixo e para a esquerda: mais camadas, átomo maior."
   ],
   "explicacao": [
    {
     "titulo": "Organização da tabela",
     "texto": "Os elementos estão em ordem crescente de número atômico. Períodos (linhas) indicam o número de camadas eletrônicas; grupos ou famílias (colunas) reúnem elementos com mesmo número de elétrons de valência e propriedades semelhantes: alcalinos (1), alcalinoterrosos (2), halogênios (17) e gases nobres (18)."
    },
    {
     "titulo": "Raio atômico e ionização",
     "texto": "O raio aumenta para baixo no grupo (mais camadas) e diminui para a direita no período (mais prótons puxando a mesma camada). A energia de ionização, necessária para arrancar um elétron, segue o caminho inverso: maior no topo e à direita, menor nos metais alcalinos."
    },
    {
     "titulo": "Eletronegatividade e caráter metálico",
     "texto": "Eletronegatividade é a tendência de atrair elétrons numa ligação: cresce para cima e para a direita, com o flúor no topo. Caráter metálico cresce para baixo e para a esquerda: metais perdem elétrons com facilidade, formam cátions e óxidos básicos."
    }
   ],
   "quadro": [
    "Período = nº de camadas | Grupo = valência",
    "Raio: cresce ↓ e ←",
    "Eletronegatividade: cresce ↑ e → (F é o maior)",
    "Metal: perde e− fácil, canto inferior esquerdo"
   ],
   "exemplo": {
    "enunciado": "Compare sódio (Z = 11), magnésio (Z = 12) e potássio (Z = 19) quanto ao raio atômico e à facilidade de perder elétron.",
    "resolucao": "Sódio e magnésio estão no mesmo período (3 camadas); o magnésio tem um próton a mais puxando a mesma camada, logo raio menor que o do sódio. O potássio tem 4 camadas, raio maior que os dois. Ordem de raio: K > Na > Mg. Quem perde elétron mais fácil é o potássio, metal alcalino de maior raio e menor energia de ionização dos três."
   },
   "pegadinhas": [
    "Gases nobres ficam fora da disputa de eletronegatividade nas questões escolares: o campeão é o flúor.",
    "Cátion é menor que o átomo neutro; ânion é maior. Comparar íon com átomo sem ajustar é erro clássico."
   ],
   "exercicios": [
    {
     "enunciado": "Em lâmpadas, baterias e ligas metálicas aparecem elementos como lítio, sódio e potássio, todos da mesma família da tabela periódica. Descendo nessa família, do lítio para o potássio, observa-se que o raio atômico:",
     "alternativas": [
      "diminui, pois o núcleo fica cada vez mais forte",
      "fica igual, pois todos têm 1 elétron de valência",
      "aumenta, pois diminui o número de prótons dele",
      "diminui, pois a massa atômica aumenta no grupo",
      "aumenta, pois surgem novas camadas eletrônicas"
     ],
     "correta": 4,
     "gabarito": "Descendo no grupo, cada elemento tem uma camada eletrônica a mais, e o raio cresce, mesmo com mais prótons. Ter o mesmo número de elétrons de valência explica a semelhança química, não tamanhos iguais."
    },
    {
     "enunciado": "Na molécula de fluoreto de hidrogênio, os elétrons da ligação ficam bem mais perto do flúor do que do hidrogênio, gerando polos bem marcados na molécula. Isso ocorre porque o flúor é o elemento de maior:",
     "alternativas": [
      "raio atômico entre todos os elementos da tabela",
      "caráter metálico entre os elementos representativos",
      "energia de ionização entre os metais alcalinos",
      "eletronegatividade entre os elementos da tabela",
      "massa atômica entre os elementos do seu período"
     ],
     "correta": 3,
     "gabarito": "Eletronegatividade é a atração pelos elétrons da ligação, e o flúor é o mais eletronegativo. Raio e caráter metálico crescem no sentido oposto da tabela; massa atômica não decide para onde os elétrons da ligação vão."
    },
    {
     "enunciado": "Um técnico precisa escolher, entre magnésio, cálcio e estrôncio — todos do grupo 2 — o metal que reage mais facilmente perdendo elétrons, para uma demonstração controlada de reatividade em laboratório. A escolha correta é o:",
     "alternativas": [
      "estrôncio, de maior raio e menor energia de ionização",
      "magnésio, de menor raio e maior energia de ionização",
      "cálcio, por estar no meio do grupo na tabela periódica",
      "magnésio, por ter a maior eletronegatividade do grupo",
      "estrôncio, por ter a maior eletronegatividade do grupo"
     ],
     "correta": 0,
     "gabarito": "Descendo no grupo 2, o raio aumenta e a energia de ionização cai: o estrôncio perde elétrons com mais facilidade que cálcio e magnésio. Eletronegatividade faz o caminho contrário e é menor no estrôncio, não maior."
    }
   ],
   "fechamento": "Setas da tabela: raio para baixo e esquerda; eletronegatividade e ionização para cima e direita."
  },
  {
   "n": 7,
   "tema": "Ligações químicas: iônica, covalente e metálica",
   "cai": "Aparece ligando tipo de ligação a propriedades observáveis: condução elétrica, ponto de fusão, solubilidade e dureza de sais, metais, plásticos e substâncias do cotidiano.",
   "objetivo": "Reconhecer ligação iônica, covalente e metálica e prever propriedades como condução, fusão e solubilidade.",
   "fala": [
    "Metal com não metal: transferência de elétron, ligação iônica, nasce um sal.",
    "Não metal com não metal: compartilhamento, ligação covalente, nasce uma molécula.",
    "Metal com metal: mar de elétrons livres — é isso que conduz corrente e calor."
   ],
   "explicacao": [
    {
     "titulo": "Ligação iônica",
     "texto": "Há transferência de elétrons do metal para o não metal, formando cátions e ânions que se atraem num retículo cristalino. Compostos iônicos têm altos pontos de fusão, são quebradiços e conduzem corrente quando fundidos ou dissolvidos em água, pois os íons ficam livres."
    },
    {
     "titulo": "Ligação covalente",
     "texto": "Átomos de não metais compartilham pares de elétrons, formando moléculas. Substâncias moleculares tendem a ter pontos de fusão e ebulição mais baixos e, em geral, não conduzem corrente. Grafite e diamante são redes covalentes gigantes, exceções de dureza e, no grafite, de condução."
    },
    {
     "titulo": "Ligação metálica",
     "texto": "Cátions metálicos mergulhados num mar de elétrons deslocalizados. Isso explica a condução elétrica e térmica dos metais, o brilho, a maleabilidade e a ductilidade: as camadas deslizam sem romper a ligação, diferente do cristal iônico, que quebra."
    }
   ],
   "quadro": [
    "Iônica: metal + não metal, transfere e−",
    "Covalente: não metal + não metal, compartilha",
    "Metálica: mar de elétrons livres",
    "Sal conduz fundido ou dissolvido, não sólido"
   ],
   "exemplo": {
    "enunciado": "O cloreto de sódio sólido não conduz corrente, mas dissolvido em água conduz bem. Um fio de cobre conduz sólido, e o açúcar dissolvido em água não conduz. Explique.",
    "resolucao": "No NaCl sólido os íons estão presos no retículo e não se movem; dissolvidos, ficam livres e transportam carga. No cobre, os elétrons do mar metálico já são móveis no sólido. O açúcar é molecular: dissolve como moléculas neutras, sem íons nem elétrons livres, por isso a solução não conduz."
   },
   "pegadinhas": [
    "Sal sólido não conduz: condução iônica exige íons móveis, fundido ou em solução.",
    "Nem toda substância covalente é mole: diamante é rede covalente e é o material natural mais duro."
   ],
   "exercicios": [
    {
     "enunciado": "Num teste de condutividade em aula, quatro amostras foram ligadas a um circuito com lâmpada: sal de cozinha sólido, água salgada, fio de alumínio e água com açúcar dissolvido. A lâmpada acendeu apenas com:",
     "alternativas": [
      "o sal sólido e o fio de alumínio metálico",
      "a água com açúcar e o sal de cozinha sólido",
      "a água salgada e o fio de alumínio metálico",
      "a água salgada e a água com açúcar dissolvido",
      "todas as amostras testadas no circuito montado"
     ],
     "correta": 2,
     "gabarito": "Água salgada tem íons livres e o alumínio tem elétrons livres: ambos conduzem. Sal sólido tem íons presos no cristal e açúcar dissolve como moléculas neutras, sem portadores de carga móveis."
    },
    {
     "enunciado": "O óxido de magnésio, usado em revestimentos refratários de fornos industriais, funde apenas acima de 2 800 °C e é formado por magnésio e oxigênio. Essa temperatura de fusão altíssima é explicada principalmente por:",
     "alternativas": [
      "ligações covalentes fracas entre moléculas vizinhas",
      "forças de dispersão entre átomos neutros do sólido",
      "pontes de hidrogênio entre as unidades do material",
      "mar de elétrons livres típico das ligas metálicas",
      "forte atração entre íons Mg2+ e O2− no retículo"
     ],
     "correta": 4,
     "gabarito": "MgO é iônico: íons com cargas 2+ e 2− se atraem fortemente no retículo, exigindo muita energia para fundir. Forças entre moléculas neutras são fracas e dariam fusão baixa, o oposto do observado."
    },
    {
     "enunciado": "Ao martelar uma chapa de cobre, ela se deforma sem rachar; ao martelar um cristal de sal de cozinha, ele se parte em pedaços menores com faces planas. Essa diferença de comportamento se deve ao fato de que, no cobre, a ligação é:",
     "alternativas": [
      "iônica, com íons que deslizam uns sobre os outros",
      "metálica, com elétrons livres mantendo a coesão",
      "covalente, com moléculas que deslizam entre si",
      "iônica, mas com cargas menores que as do sal",
      "covalente, em rede gigante como a do diamante"
     ],
     "correta": 1,
     "gabarito": "No metal, o mar de elétrons mantém a coesão enquanto as camadas de cátions deslizam: maleabilidade. No cristal iônico, deslocar camadas coloca íons de mesmo sinal frente a frente, e a repulsão racha o cristal."
    }
   ],
   "fechamento": "Transferiu, iônica; compartilhou, covalente; mar de elétrons, metálica. Propriedade é consequência da ligação."
  },
  {
   "n": 8,
   "tema": "Geometria molecular, polaridade e forças intermoleculares",
   "cai": "Cai explicando por que água dissolve sal e não dissolve óleo, pontos de ebulição de líquidos parecidos e comportamento de sabões e detergentes, quase sempre com moléculas simples como H2O, CO2, NH3 e CH4.",
   "objetivo": "Prever geometria e polaridade de moléculas simples e relacionar forças intermoleculares a ebulição e solubilidade.",
   "fala": [
    "Polaridade não é só ter ligação polar: a geometria pode cancelar os polos, como no CO2.",
    "Semelhante dissolve semelhante: polar com polar, apolar com apolar.",
    "Ponte de hidrogênio é a força intermolecular forte da água — explica ebulição alta e gelo flutuando."
   ],
   "explicacao": [
    {
     "titulo": "Geometria molecular",
     "texto": "Os pares de elétrons ao redor do átomo central se repelem e se afastam ao máximo. Dois pares: linear (CO2). Três: trigonal plana (BF3). Quatro: tetraédrica (CH4); com um par livre, piramidal (NH3); com dois pares livres, angular (H2O). Par livre ocupa espaço e empurra as ligações."
    },
    {
     "titulo": "Polaridade",
     "texto": "Ligação entre átomos de eletronegatividades diferentes é polar. A molécula é polar se os polos não se cancelam na geometria: H2O angular é polar; CO2 linear é apolar, apesar das ligações polares; CH4 tetraédrico simétrico é apolar. Moléculas polares se orientam em campo elétrico e dissolvem íons."
    },
    {
     "titulo": "Forças intermoleculares",
     "texto": "Entre moléculas atuam forças de dispersão (fracas, em todas), dipolo-dipolo (entre polares) e pontes de hidrogênio (H ligado a F, O ou N com par livre do vizinho), as mais fortes das três. Quanto mais forte a força, maior o ponto de ebulição e a viscosidade, comparando substâncias semelhantes."
    }
   ],
   "quadro": [
    "H2O: angular e polar | CO2: linear e apolar",
    "NH3: piramidal | CH4: tetraédrica",
    "Ponte de H: H com F, O ou N",
    "Semelhante dissolve semelhante"
   ],
   "exemplo": {
    "enunciado": "Por que a água ferve a 100 °C e o metano, de massa parecida, ferve a cerca de −161 °C? E por que óleo não se mistura com água?",
    "resolucao": "Entre moléculas de água há pontes de hidrogênio, forças intermoleculares fortes que exigem muita energia para separar as moléculas na ebulição. No metano, apolar, só há forças de dispersão fracas, e ele vira gás com facilidade. O óleo é apolar e a água é polar: as moléculas de água preferem interagir entre si e excluem o óleo, que forma fase separada."
   },
   "pegadinhas": [
    "CO2 tem ligações polares, mas a molécula é apolar: os vetores se cancelam na geometria linear.",
    "Ponte de hidrogênio é força entre moléculas, não a ligação covalente dentro da molécula de água."
   ],
   "exercicios": [
    {
     "enunciado": "O gás carbônico liberado na respiração é uma molécula linear O=C=O, enquanto a água é angular. Apesar de as ligações C=O serem polares, o CO2 se comporta como substância apolar porque:",
     "alternativas": [
      "o carbono e o oxigênio têm eletronegatividades iguais conforme os dados apresentados no texto",
      "as ligações do CO2 são iônicas e se neutralizam no gás",
      "a massa molar do CO2 é maior que a da molécula de água",
      "os polos das duas ligações se cancelam na geometria linear",
      "o oxigênio não possui pares de elétrons livres disponíveis"
     ],
     "correta": 3,
     "gabarito": "Na molécula linear e simétrica, os dipolos das duas ligações C=O apontam para lados opostos e se cancelam: molécula apolar. Na água angular, os dipolos se somam e a molécula é polar. Eletronegatividades de C e O são diferentes, por isso a ligação é polar."
    },
    {
     "enunciado": "Detergentes removem gordura de pratos porque suas moléculas têm uma extremidade que interage bem com a água e outra que interage bem com a gordura, formando micelas que são levadas na enxaguada. Isso funciona porque a extremidade que fica voltada para a gordura é:",
     "alternativas": [
      "apolar, semelhante à gordura que ela envolve",
      "polar, semelhante à água que ela repele bem",
      "iônica, atraindo os íons presentes na gordura",
      "metálica, conduzindo a gordura para fora do prato",
      "ácida, neutralizando a gordura presente no prato"
     ],
     "correta": 0,
     "gabarito": "Semelhante dissolve semelhante: a cauda apolar do detergente se mistura à gordura apolar, e a cabeça polar fica voltada para a água, formando micelas removíveis. Cabeça polar voltada à gordura não interagiria com ela."
    },
    {
     "enunciado": "Comparando três líquidos de massas molares próximas — água, amônia líquida e metano líquido — o ponto de ebulição muito maior da água é explicado principalmente pela presença, entre suas moléculas, de:",
     "alternativas": [
      "ligações iônicas entre íons H+ e OH− vizinhos",
      "forças de dispersão muito intensas entre moléculas",
      "pontes de hidrogênio fortes entre as moléculas",
      "ligações metálicas entre átomos de hidrogênio",
      "ligações covalentes duplas entre moléculas vizinhas"
     ],
     "correta": 2,
     "gabarito": "A água forma pontes de hidrogênio extensas (H ligado a O), as forças intermoleculares mais fortes do trio, exigindo mais energia para separar as moléculas. Não há íons nem ligações covalentes entre moléculas de água líquida."
    }
   ],
   "fechamento": "Geometria decide se os polos cancelam; força intermolecular decide ebulição e mistura."
  },
  {
   "n": 9,
   "tema": "Ácidos, bases e indicadores",
   "cai": "Cai em contextos de chuva ácida, antiácidos, produtos de limpeza, solo e aquário, pedindo reconhecer ácido e base pela fórmula, pelo comportamento em água e pela cor de indicadores.",
   "objetivo": "Reconhecer ácidos e bases de Arrhenius, nomear os mais comuns e interpretar indicadores e neutralização.",
   "fala": [
    "Ácido em água libera H+; base em água libera OH−. É a definição que resolve a maioria das questões.",
    "Ácido forte ioniza quase tudo; ácido fraco ioniza pouco — força não é concentração.",
    "Indicador só muda de cor: quem neutraliza é a reação entre H+ e OH− formando água."
   ],
   "explicacao": [
    {
     "titulo": "Definição de Arrhenius",
     "texto": "Ácido é substância que, em água, libera íons H+ (na prática H3O+): HCl, H2SO4, HNO3, CH3COOH. Base libera íons OH−: NaOH, Ca(OH)2, NH4OH. Ácidos têm sabor azedo e atacam metais liberando H2; bases são escorregadias ao tato e usadas em limpeza e antiácidos."
    },
    {
     "titulo": "Força e classificação",
     "texto": "Hidrácidos fortes: HCl, HBr, HI; moderado: HF; fracos: H2S, HCN. Oxiácidos: quanto mais oxigênios além dos hidrogênios ionizáveis, mais forte — HClO4 é muito forte, HClO é fraco. Bases de metais alcalinos e alcalinoterrosos são fortes; NH4OH é fraca. Solubilidade não é força: Ca(OH)2 é pouco solúvel, mas forte."
    },
    {
     "titulo": "Neutralização e indicadores",
     "texto": "Ácido + base → sal + água, com H+ + OH− → H2O no centro da reação. Indicadores mudam de cor conforme o meio: tornassol fica vermelho em ácido e azul em base; fenolftaleína é incolor em ácido e rosa em base; extrato de repolho roxo varia do vermelho ao verde-azulado."
    }
   ],
   "quadro": [
    "Ácido em água → H+ | Base em água → OH−",
    "Fortes: HCl, H2SO4, HNO3, NaOH, KOH",
    "Neutralização: H+ + OH− → H2O",
    "Fenolftaleína: incolor ácido, rosa base"
   ],
   "exemplo": {
    "enunciado": "Uma pessoa com azia toma um antiácido à base de hidróxido de magnésio, Mg(OH)2. Explique o que acontece no estômago e escreva a reação com o ácido clorídrico do suco gástrico.",
    "resolucao": "O excesso de HCl deixa o meio muito ácido. O Mg(OH)2 é uma base que neutraliza o ácido: Mg(OH)2 + 2 HCl → MgCl2 + 2 H2O. Os íons H+ do ácido e OH− da base formam água, e o pH do estômago sobe para uma faixa menos agressiva. O sal formado, cloreto de magnésio, é eliminado normalmente."
   },
   "pegadinhas": [
    "Ácido concentrado não é sinônimo de ácido forte: vinagre concentrado continua sendo ácido fraco.",
    "NH3 em água forma meio básico sem ter OH na fórmula: ela captura H+ da água e libera OH−."
   ],
   "exercicios": [
    {
     "enunciado": "Numa feira de ciências, alunos testaram vinagre, suco de limão, água sanitária diluída e solução de bicarbonato com extrato de repolho roxo. As amostras que deixaram o indicador avermelhado são aquelas de caráter:",
     "alternativas": [
      "básico, como a água sanitária diluída testada no sistema considerado nessa situação",
      "neutro, como a água pura usada de referência",
      "salino, como o bicarbonato dissolvido em água",
      "anfótero, reagindo como ácido e como base",
      "ácido, como o vinagre e o suco de limão testados"
     ],
     "correta": 4,
     "gabarito": "Repolho roxo fica avermelhado em meio ácido: vinagre (ácido acético) e limão (ácido cítrico). Água sanitária e bicarbonato são básicos e levam o indicador para azul-esverdeado; meio neutro fica roxo."
    },
    {
     "enunciado": "O ácido sulfúrico é um dos produtos químicos mais fabricados no mundo, usado em fertilizantes, baterias e indústria. Em água, ele se comporta como ácido forte porque:",
     "alternativas": [
      "é muito concentrado nas soluções comerciais comuns",
      "ioniza-se quase completamente, liberando íons H+",
      "tem sabor azedo intenso e ataca a pele humana",
      "dissolve qualquer metal com liberação de hidrogênio",
      "possui quatro átomos de oxigênio em sua fórmula"
     ],
     "correta": 1,
     "gabarito": "Força de ácido é grau de ionização em água: o H2SO4 libera H+ quase totalmente na primeira ionização. Concentração é quantidade por volume, outra coisa; e nem todo metal é atacado por ácidos."
    },
    {
     "enunciado": "Para corrigir a acidez do solo antes do plantio, agricultores espalham calcário, principalmente carbonato de cálcio, que reage lentamente com os ácidos presentes na terra úmida. O efeito esperado dessa prática, chamada calagem, é:",
     "alternativas": [
      "aumentar a acidez do solo para a planta absorver",
      "transformar o solo em meio fortemente básico de vez",
      "neutralizar parte dos ácidos, elevando o pH do solo",
      "dissolver os nutrientes e levá-los para o lençol",
      "formar ácido carbônico concentrado na superfície"
     ],
     "correta": 2,
     "gabarito": "O carbonato consome H+ do solo (formando CO2 e água no processo), neutralizando a acidez e elevando o pH para a faixa adequada ao plantio. A correção é gradual e moderada, não transforma o solo em base forte."
    }
   ],
   "fechamento": "Ácido libera H+, base libera OH−, e os dois se neutralizam formando água e sal."
  },
  {
   "n": 10,
   "tema": "Sais, óxidos e chuva ácida",
   "cai": "Aparece com fertilizantes, calcário, ferrugem, gases de escapamento e chuva ácida, pedindo classificar óxido ácido, básico ou neutro e reconhecer sais formados em neutralizações.",
   "objetivo": "Classificar sais e óxidos, prever reação com água e explicar a formação da chuva ácida.",
   "fala": [
    "Óxido de não metal tende a ser ácido; óxido de metal tende a ser básico.",
    "CO, NO e N2O são os neutros que a prova adora cobrar.",
    "Chuva ácida nasce de SO2, SO3 e óxidos de nitrogênio virando ácido na atmosfera."
   ],
   "explicacao": [
    {
     "titulo": "Sais",
     "texto": "Sal é composto iônico formado por cátion diferente de H+ e ânion diferente de OH−, típico produto de neutralização: NaCl, CaCO3, NH4NO3, K2SO4. Sais de ácidos e bases fortes geram solução neutra; sal de ácido fraco com base forte, como o carbonato de sódio, gera solução básica por hidrólise."
    },
    {
     "titulo": "Óxidos",
     "texto": "Óxidos ácidos (anidridos) são de não metais e reagem com água formando ácido ou com base formando sal e água: CO2, SO2, SO3, N2O5. Óxidos básicos são de metais e formam base com água ou sal com ácido: CaO, Na2O, MgO. Óxidos neutros não reagem assim: CO, NO, N2O. Óxidos anfóteros, como Al2O3 e ZnO, reagem com ácido e com base."
    },
    {
     "titulo": "Chuva ácida",
     "texto": "A queima de combustíveis com enxofre libera SO2, que oxida a SO3 e, com água, forma H2SO4. Motores em alta temperatura formam NO e NO2, que geram HNO3. A chuva resultante corrói construções de mármore e calcário, acidifica lagos e solos e danifica folhas."
    }
   ],
   "quadro": [
    "Óxido ácido: CO2, SO2, SO3, NO2",
    "Óxido básico: CaO, Na2O, MgO",
    "Óxido neutro: CO, NO, N2O",
    "SO3 + H2O → H2SO4 (chuva ácida)"
   ],
   "exemplo": {
    "enunciado": "A cal virgem, CaO, é usada na construção e na agricultura. O que acontece quando ela é misturada com água e depois com ácido clorídrico?",
    "resolucao": "CaO é óxido básico. Com água forma hidróxido de cálcio, a cal hidratada, liberando calor: CaO + H2O → Ca(OH)2. Com ácido, neutraliza formando sal e água: CaO + 2 HCl → CaCl2 + H2O. É esse caráter básico que permite usar cal para corrigir solo ácido e tratar efluentes."
   },
   "pegadinhas": [
    "CO2 é óxido ácido, mas CO é neutro: trocar um oxigênio muda a classificação cobrada.",
    "Peróxidos como H2O2 e Na2O2 têm oxigênio com NOx −1 e não seguem a classificação comum dos óxidos."
   ],
   "exercicios": [
    {
     "enunciado": "Estatuas e fachadas de mármore em grandes cidades sofrem desgaste acelerado, com perda de detalhes esculpidos ao longo das décadas de exposição à poluição do ar urbano. O principal responsável químico por esse desgaste é:",
     "alternativas": [
      "a chuva ácida, que reage com o carbonato do mármore",
      "a água pura da chuva, que dissolve o mármore aos poucos",
      "o gás oxigênio, que oxida diretamente o carbonato sólido",
      "a poeira da cidade, que risca a superfície das esculturas",
      "o vapor de água, que hidrata e incha o mármore exposto"
     ],
     "correta": 0,
     "gabarito": "Mármore é CaCO3, que reage com os ácidos da chuva ácida (sulfúrico e nítrico) formando sais solúveis e CO2, corroendo a pedra. Água pura dissolve carbonato muito lentamente, sem explicar o desgaste acelerado urbano."
    },
    {
     "enunciado": "Entre os gases liberados por veículos e indústrias estão CO, CO2, SO2 e NO. Considerando o comportamento frente à água e a formação de ácidos na atmosfera, o gás classificado como óxido neutro é o:",
     "alternativas": [
      "CO2, que forma ácido carbônico com a água da chuva diante das condições do experimento feito",
      "SO2, que origina ácido sulfuroso e depois sulfúrico",
      "CO, que não forma ácido nem base ao reagir com água",
      "NO2, que gera ácido nítrico na atmosfera poluída",
      "SO3, que forma ácido sulfúrico ao contato com água"
     ],
     "correta": 2,
     "gabarito": "CO, NO e N2O são os óxidos neutros clássicos: não formam ácido nem base com água. CO2, SO2, SO3 e NO2 são óxidos ácidos e participam da chuva ácida; o CO é perigoso por outro motivo, a ligação com a hemoglobina."
    },
    {
     "enunciado": "O bicarbonato de sódio, NaHCO3, é usado como antiácido, fermento e produto de limpeza suave. Em solução aquosa, ele apresenta caráter levemente básico porque o ânion bicarbonato:",
     "alternativas": [
      "libera íons H+ em grande quantidade para a solução",
      "é formado por sódio, metal de caráter fortemente ácido",
      "reage com a água consumindo H+ e liberando OH− nela",
      "dissocia-se gerando íons OH− diretamente de sua fórmula",
      "neutraliza bases fortes presentes na água da torneira"
     ],
     "correta": 3,
     "gabarito": "O HCO3− sofre hidrólise: captura H+ da água (formando H2CO3) e deixa OH− livre, tornando a solução básica. Ele não contém OH− na fórmula nem libera H+; é sal de ácido fraco com base forte."
    }
   ],
   "fechamento": "Óxido de não metal acidifica, óxido de metal basifica, e CO, NO e N2O ficam neutros."
  },
  {
   "n": 11,
   "tema": "Reações químicas e balanceamento",
   "cai": "Cai pedindo balancear equações de combustão, neutralização e fotossíntese/respiração, e reconhecer tipo de reação: síntese, decomposição, simples e dupla troca, sempre com conservação de massa ao fundo.",
   "objetivo": "Balancear equações por tentativa com conservação dos átomos e classificar os tipos de reação.",
   "fala": [
    "Balancear é contar átomos dos dois lados até empatar: nada se cria, nada se perde.",
    "Nunca mude o índice da fórmula para balancear; só o coeficiente na frente.",
    "Comece pelo elemento que aparece em menos substâncias e deixe H e O para o fim."
   ],
   "explicacao": [
    {
     "titulo": "Lei da conservação da massa",
     "texto": "Numa reação, a massa total dos reagentes iguala a dos produtos e cada elemento conserva seu número de átomos. Balancear é ajustar coeficientes estequiométricos, os números na frente das fórmulas, sem alterar índices, que mudariam a substância."
    },
    {
     "titulo": "Tipos de reação",
     "texto": "Síntese ou adição: duas substâncias formam uma (CaO + H2O → Ca(OH)2). Decomposição ou análise: uma forma várias (2 H2O2 → 2 H2O + O2). Simples troca: substância simples desloca elemento de composto (Zn + 2 HCl → ZnCl2 + H2). Dupla troca: dois compostos trocam parceiros (AgNO3 + NaCl → AgCl + NaNO3)."
    },
    {
     "titulo": "Combustão",
     "texto": "Combustível reage com O2 liberando energia. Combustão completa de hidrocarboneto forma CO2 e H2O; incompleta, com pouco oxigênio, forma CO ou fuligem (C), e o CO é tóxico por se ligar à hemoglobina. Balancear combustão pede ajustar C, depois H, depois O."
    }
   ],
   "quadro": [
    "Balanceia coeficiente, nunca o índice",
    "Síntese: A + B → AB | Análise: AB → A + B",
    "Simples troca: A + BC → AC + B",
    "Combustão completa: CO2 + H2O"
   ],
   "exemplo": {
    "enunciado": "Balanceie a combustão completa do metano, CH4 + O2 → CO2 + H2O, e a do etanol, C2H6O + O2 → CO2 + H2O.",
    "resolucao": "Metano: 1 C pede 1 CO2; 4 H pedem 2 H2O; oxigênios nos produtos: 2 + 2 = 4, logo 2 O2. Equação: CH4 + 2 O2 → CO2 + 2 H2O. Etanol: 2 C pedem 2 CO2; 6 H pedem 3 H2O; oxigênios nos produtos: 4 + 3 = 7; o etanol já traz 1, faltam 6, ou seja, 3 O2. Equação: C2H6O + 3 O2 → 2 CO2 + 3 H2O."
   },
   "pegadinhas": [
    "Coeficiente multiplica todos os átomos da fórmula: 2 H2O tem 4 H e 2 O, não 2 H e 2 O.",
    "Em combustão incompleta o produto carbonado é CO ou C, não CO2: leia o enunciado antes de balancear."
   ],
   "exercicios": [
    {
     "enunciado": "A fotossíntese pode ser resumida pela equação CO2 + H2O → C6H12O6 + O2, que representa a produção de glicose pelas plantas usando luz solar e água absorvida pelas raízes. Os coeficientes que balanceiam essa equação são, na ordem:",
     "alternativas": [
      "1, 1, 1, 1, pois a equação já está balanceada",
      "6, 6, 1, 6, conservando carbono, hidrogênio e oxigênio",
      "6, 12, 1, 6, conservando apenas o carbono da glicose",
      "1, 6, 1, 6, conservando apenas o hidrogênio total",
      "6, 6, 6, 6, igualando todos os coeficientes da equação"
     ],
     "correta": 1,
     "gabarito": "A glicose tem 6 C, logo 6 CO2; tem 12 H, logo 6 H2O. Oxigênios: reagentes 12 + 6 = 18; produtos 6 da glicose + 12 dos 6 O2 = 18. Equação: 6 CO2 + 6 H2O → C6H12O6 + 6 O2."
    },
    {
     "enunciado": "Ao misturar soluções de nitrato de prata e cloreto de sódio num tubo de ensaio, forma-se imediatamente um sólido branco que turva a mistura e depois se deposita no fundo do recipiente. A reação AgNO3 + NaCl → AgCl + NaNO3 é classificada como:",
     "alternativas": [
      "síntese, pois duas substâncias formam uma só",
      "decomposição, pois um composto se divide em dois",
      "simples troca, pois um metal desloca o outro",
      "dupla troca, com formação de precipitado de AgCl",
      "combustão, pois há liberação de energia luminosa"
     ],
     "correta": 3,
     "gabarito": "Dois compostos trocam parceiros: Ag+ fica com Cl− formando o precipitado AgCl, e Na+ fica com NO3− em solução. É dupla troca com precipitação, não síntese nem deslocamento por substância simples."
    },
    {
     "enunciado": "Num aquecedor a gás mal regulado, o metano pode queimar com pouco oxigênio formando monóxido de carbono, gás incolor e muito tóxico. A equação balanceada dessa combustão incompleta, CH4 + O2 → CO + H2O, tem coeficientes:",
     "alternativas": [
      "1, 1, 1, 1, com um oxigênio de cada lado dela",
      "1, 2, 1, 2, iguais aos da combustão completa",
      "2, 3, 2, 4, conservando todos os átomos envolvidos",
      "1, 3, 1, 2, com excesso de oxigênio nos reagentes",
      "2, 2, 2, 2, igualando todos os coeficientes dela"
     ],
     "correta": 2,
     "gabarito": "Tentando 1 CH4: produtos 1 CO + 2 H2O somam 3 oxigênios, número ímpar para o O2. Dobrando: 2 CH4 + 3 O2 → 2 CO + 4 H2O. Carbono 2 = 2, hidrogênio 8 = 8, oxigênio 6 = 2 + 4. A combustão completa usaria mais O2 e daria CO2."
    }
   ],
   "fechamento": "Átomos empatados dos dois lados, coeficientes certos: a equação está balanceada."
  },
  {
   "n": 12,
   "tema": "Mol, massa molar e número de Avogadro",
   "cai": "Aparece convertendo massa, quantidade de matéria e número de partículas em contextos de remédio, fertilizante, gás e receita industrial, quase sempre com massas atômicas fornecidas no enunciado.",
   "objetivo": "Converter entre massa, mol e número de partículas usando massa molar e constante de Avogadro.",
   "fala": [
    "Mol é unidade de contagem, como dúzia — só que a dúzia do químico tem 6,02 × 10^23 partículas.",
    "Massa molar é a massa de 1 mol, em gramas: some as massas atômicas da fórmula.",
    "Toda conta passa pelo mol: massa vira mol, mol vira partícula, e o caminho inverso também."
   ],
   "explicacao": [
    {
     "titulo": "O mol",
     "texto": "Um mol contém 6,02 × 10^23 entidades (átomos, moléculas, íons), a constante de Avogadro. É a ponte entre o mundo microscópico e a balança: contar partículas pesando. Quantidade de matéria n é medida em mol e se relaciona à massa por n = m/M."
    },
    {
     "titulo": "Massa molar",
     "texto": "É a massa de 1 mol da substância, em g/mol, numericamente igual à massa molecular em u. Calcula-se somando as massas atômicas multiplicadas pelos índices: H2O = 2×1 + 16 = 18 g/mol; CO2 = 12 + 2×16 = 44 g/mol; CaCO3 = 40 + 12 + 3×16 = 100 g/mol."
    },
    {
     "titulo": "Conversões",
     "texto": "Massa para mol: divide pela massa molar. Mol para partículas: multiplica por 6,02 × 10^23. Mol para massa: multiplica pela massa molar. Para gases nas CNTP, 1 mol ocupa 22,4 L, relação que volta na aula de gases."
    }
   ],
   "quadro": [
    "1 mol = 6,02 × 10^23 partículas",
    "n = m / M",
    "M = soma das massas atômicas da fórmula",
    "CNTP: 1 mol de gás = 22,4 L"
   ],
   "exemplo": {
    "enunciado": "Quantos mols e quantas moléculas há em 90 g de água? (H = 1, O = 16)",
    "resolucao": "Massa molar da água: 2×1 + 16 = 18 g/mol. Quantidade: n = 90/18 = 5 mol. Moléculas: 5 × 6,02 × 10^23 = 3,01 × 10^24 moléculas. Repare no caminho: gramas → mol → partículas, sempre passando pelo mol."
   },
   "pegadinhas": [
    "Massa molar de composto soma todos os átomos com os índices: H2SO4 = 2 + 32 + 64 = 98 g/mol.",
    "6,02 × 10^23 é número de partículas por mol, não massa: não confunda com massa molar."
   ],
   "exercicios": [
    {
     "enunciado": "Um comprimido antiácido contém 500 mg de carbonato de cálcio, CaCO3, cuja massa molar é 100 g/mol. A quantidade de matéria de CaCO3 presente em cada comprimido, em mol, corresponde a:",
     "alternativas": [
      "5 mol de carbonato de cálcio por comprimido",
      "0,5 mol de carbonato de cálcio por comprimido",
      "50 mol de carbonato de cálcio por comprimido",
      "0,005 mol de carbonato de cálcio por comprimido",
      "0,05 mol de carbonato de cálcio por comprimido"
     ],
     "correta": 3,
     "gabarito": "500 mg = 0,5 g. n = m/M = 0,5/100 = 0,005 mol. Esquecer de converter miligramas para gramas leva a 5 mol; dividir 500 por 100 sem converter dá o erro de 5 ou 0,5 mol conforme a casa decimal perdida."
    },
    {
     "enunciado": "A glicose, C6H12O6, é a principal fonte de energia das células e tem massa molar de 180 g/mol. Uma amostra com 3,01 × 10^23 moléculas de glicose, metade de um mol, tem massa igual a:",
     "alternativas": [
      "180 g, pois toda amostra de glicose tem 1 mol",
      "360 g, pois há duas vezes a massa de um mol nela",
      "90 g, pois corresponde a meio mol de glicose pura",
      "60 g, pois corresponde a um terço de mol dela",
      "45 g, pois corresponde a um quarto de mol dela"
     ],
     "correta": 2,
     "gabarito": "3,01 × 10^23 é metade de 6,02 × 10^23, ou seja, 0,5 mol. Massa: 0,5 × 180 = 90 g. Quem ignora o número de partículas e usa a massa molar cheia marca 180 g."
    },
    {
     "enunciado": "Num balão de festa cheio de gás hélio há aproximadamente 0,25 mol do gás, cuja massa molar é 4 g/mol. Considerando esse valor, a massa de hélio dentro do balão e o número de átomos são, respectivamente:",
     "alternativas": [
      "1 g e cerca de 1,5 × 10^23 átomos de hélio",
      "4 g e cerca de 6,0 × 10^23 átomos de hélio",
      "16 g e cerca de 2,4 × 10^24 átomos de hélio",
      "0,25 g e cerca de 1,5 × 10^22 átomos de hélio",
      "1 g e cerca de 6,0 × 10^23 átomos de hélio"
     ],
     "correta": 0,
     "gabarito": "Massa: 0,25 × 4 = 1 g. Átomos: 0,25 × 6,02 × 10^23 ≈ 1,5 × 10^23. Usar 1 mol inteiro daria 4 g e 6,02 × 10^23 átomos; inverter a multiplicação daria 16 g."
    }
   ],
   "fechamento": "Massa, mol e partículas se convertem em cadeia — e o mol é sempre a estação do meio."
  },
  {
   "n": 13,
   "tema": "Estequiometria: proporção, reagente limitante, pureza e rendimento",
   "cai": "É um dos temas mais cobrados: produção industrial, combustão, neutralização e fermentação pedindo massa ou volume de reagente e produto, com pureza, rendimento ou reagente em excesso no enunciado.",
   "objetivo": "Usar a proporção da equação balanceada para calcular massas e volumes, tratando limitante, pureza e rendimento.",
   "fala": [
    "A equação balanceada é a receita: os coeficientes dizem a proporção em mol.",
    "Pureza e rendimento entram no fim ou no começo? Pureza corrige o reagente; rendimento corrige o produto.",
    "Reagente limitante é o que acaba primeiro — é ele quem manda na quantidade de produto."
   ],
   "explicacao": [
    {
     "titulo": "Proporção estequiométrica",
     "texto": "Os coeficientes indicam a proporção em mol entre reagentes e produtos. Para calcular: balanceie, converta o dado para mol, aplique a proporção da equação e converta o resultado para a unidade pedida (massa, volume de gás nas CNTP ou número de partículas)."
    },
    {
     "titulo": "Reagente limitante e excesso",
     "texto": "Quando dois reagentes são dados, um acaba primeiro e limita a reação; o outro sobra. Compare a proporção disponível com a da equação: divida os mols de cada reagente pelo seu coeficiente; o menor quociente indica o limitante, e os cálculos partem dele."
    },
    {
     "titulo": "Pureza e rendimento",
     "texto": "Pureza é a fração útil da amostra: 80% de pureza em 100 g significa 80 g do reagente de verdade. Rendimento é a fração do produto teórico obtida de fato: rendimento de 75% entrega três quartos do calculado pela equação."
    }
   ],
   "quadro": [
    "Balancear → mol → proporção → unidade pedida",
    "Limitante: menor mol/coeficiente",
    "Pureza corrige a massa do reagente",
    "Rendimento corrige a massa do produto"
   ],
   "exemplo": {
    "enunciado": "Na produção de cal, CaCO3 → CaO + CO2. Quantos gramas de CaO se obtêm de 200 g de calcário com 80% de CaCO3, se o rendimento é de 75%? (CaCO3 = 100, CaO = 56 g/mol)",
    "resolucao": "Massa pura de CaCO3: 80% de 200 g = 160 g, ou seja, 1,6 mol. A proporção é 1:1, logo formam-se teoricamente 1,6 mol de CaO = 1,6 × 56 = 89,6 g. Com rendimento de 75%: 0,75 × 89,6 = 67,2 g de CaO. Pureza entrou antes da conta; rendimento, depois."
   },
   "pegadinhas": [
    "Proporção da equação é em mol, não em gramas: converter massa para mol antes de aplicar a proporção.",
    "Excesso não participa do cálculo do produto: quem manda é o reagente limitante."
   ],
   "exercicios": [
    {
     "enunciado": "Na queima completa do metano em fogões a gás, CH4 + 2 O2 → CO2 + 2 H2O, a massa molar do metano é 16 g/mol e a do gás carbônico é 44 g/mol. Queimando completamente 32 g de metano, a massa de CO2 produzida é de:",
     "alternativas": [
      "44 g de gás carbônico liberado na queima total ao longo de todo o procedimento descrito",
      "32 g de gás carbônico liberado na queima total",
      "76 g de gás carbônico liberado na queima total",
      "88 g de gás carbônico liberado na queima total",
      "22 g de gás carbônico liberado na queima total"
     ],
     "correta": 3,
     "gabarito": "32 g de CH4 = 2 mol. A proporção CH4:CO2 é 1:1, logo 2 mol de CO2 = 2 × 44 = 88 g. A massa do CO2 supera a do metano porque incorpora oxigênio do ar; 44 g seria o resultado para apenas 16 g de metano."
    },
    {
     "enunciado": "Numa síntese de amônia, N2 + 3 H2 → 2 NH3, misturam-se 28 g de N2 (massa molar 28 g/mol) com 12 g de H2 (massa molar 2 g/mol) em reator fechado. Ao final, a massa máxima de amônia formada e o reagente em excesso são:",
     "alternativas": [
      "34 g de NH3, com sobra de hidrogênio no reator",
      "40 g de NH3, sem sobra de nenhum dos reagentes",
      "68 g de NH3, com sobra de nitrogênio no reator",
      "34 g de NH3, com sobra de nitrogênio no reator",
      "17 g de NH3, com sobra de hidrogênio no reator"
     ],
     "correta": 0,
     "gabarito": "N2: 28/28 = 1 mol; H2: 12/2 = 6 mol. A receita pede 3 H2 para cada N2: 1 mol de N2 consome 3 mol de H2 e sobram 3 mol de H2. N2 é o limitante e forma 2 mol de NH3 = 2 × 17 = 34 g. Somar as massas (40 g) ignora o excesso."
    },
    {
     "enunciado": "Uma amostra de 250 g de minério de ferro contém 80% de Fe2O3. Na redução Fe2O3 + 3 CO → 2 Fe + 3 CO2, com rendimento de 90%, a massa de ferro obtida é: (Fe2O3 = 160 g/mol; Fe = 56 g/mol)",
     "alternativas": [
      "140 g de ferro metálico produzido no processo",
      "112 g de ferro metálico produzido no processo",
      "126 g de ferro metálico produzido no processo",
      "175 g de ferro metálico produzido no processo",
      "100,8 g de ferro metálico produzido no processo"
     ],
     "correta": 2,
     "gabarito": "Fe2O3 puro: 80% de 250 = 200 g = 1,25 mol. Proporção 1:2 gera 2,5 mol de Fe = 140 g teóricos. Rendimento de 90%: 0,9 × 140 = 126 g. Marcar 140 g esquece o rendimento; 112 g aplicaria a pureza duas vezes."
    }
   ],
   "fechamento": "Receita em mol, limitante no comando, pureza antes e rendimento depois: estequiometria fechada."
  },
  {
   "n": 14,
   "tema": "Gases: equação de Clapeyron e transformações gasosas",
   "cai": "Aparece com balões, pneus, mergulho, botijões e coleta de gás em reação, pedindo pressão, volume, temperatura ou quantidade de gás, com atenção à temperatura em kelvin.",
   "objetivo": "Aplicar PV = nRT e as leis de Boyle, Charles e Gay-Lussac, convertendo temperatura para kelvin.",
   "fala": [
    "Gás se descreve com quatro grandezas: pressão, volume, temperatura e quantidade. A equação amarra as quatro.",
    "Temperatura em conta de gás é sempre em kelvin: some 273 ao valor em Celsius.",
    "Apertou o volume sem mudar a temperatura, a pressão sobe na mesma proporção inversa."
   ],
   "explicacao": [
    {
     "titulo": "Equação de Clapeyron",
     "texto": "PV = nRT, com P em atm, V em litros, n em mol, T em kelvin e R = 0,082 atm·L/(mol·K). Nas CNTP (0 °C e 1 atm), 1 mol de qualquer gás ocupa 22,4 L. A equação serve para achar qualquer uma das grandezas conhecendo as outras três."
    },
    {
     "titulo": "Transformações gasosas",
     "texto": "Isotérmica (T constante, Boyle): P1V1 = P2V2. Isobárica (P constante, Charles): V1/T1 = V2/T2. Isocórica ou isovolumétrica (V constante, Gay-Lussac): P1/T1 = P2/T2. Com n constante, vale a equação geral P1V1/T1 = P2V2/T2."
    },
    {
     "titulo": "Mistura e pressão parcial",
     "texto": "Numa mistura gasosa, cada gás exerce pressão parcial proporcional à sua fração em mol (lei de Dalton): a pressão total é a soma das parciais. O ar, por exemplo, tem cerca de 78% de N2 e 21% de O2, e é a pressão parcial do oxigênio que importa na respiração e no mergulho."
    }
   ],
   "quadro": [
    "PV = nRT (T em kelvin, R = 0,082)",
    "CNTP: 1 mol = 22,4 L",
    "Boyle: PV constante | Charles: V/T constante",
    "Dalton: P total = soma das parciais"
   ],
   "exemplo": {
    "enunciado": "Um cilindro de 10 L contém gás a 2 atm e 27 °C. Quantos mols de gás há nele? Se o gás for aquecido a 127 °C no cilindro fechado, qual será a nova pressão?",
    "resolucao": "T = 27 + 273 = 300 K. n = PV/RT = (2 × 10)/(0,082 × 300) = 20/24,6 ≈ 0,81 mol. Aquecendo a volume constante: P1/T1 = P2/T2 → 2/300 = P2/400 → P2 ≈ 2,67 atm. A pressão sobe na proporção das temperaturas absolutas, não das em Celsius."
   },
   "pegadinhas": [
    "Usar Celsius direto na equação é o erro mais comum: converta para kelvin antes de qualquer conta.",
    "22,4 L/mol só vale nas CNTP (0 °C, 1 atm); fora delas, use PV = nRT."
   ],
   "exercicios": [
    {
     "enunciado": "Um mergulhador enche um balão flexível com 4 L de ar a 30 m de profundidade, onde a pressão é de cerca de 4 atm, e o balão sobe até a superfície, onde a pressão é de 1 atm, mantendo a temperatura praticamente constante. Na superfície, o volume do balão será de aproximadamente:",
     "alternativas": [
      "1 L, pois a pressão diminui durante a subida dele",
      "4 L, pois a temperatura se mantém constante nele",
      "8 L, pois o volume dobra ao chegar à superfície",
      "12 L, pois o volume triplica ao chegar à superfície",
      "16 L, pois o volume quadruplica na subida do balão"
     ],
     "correta": 4,
     "gabarito": "Transformação isotérmica: P1V1 = P2V2 → 4 × 4 = 1 × V2 → V2 = 16 L. Pressão cai a um quarto, volume quadruplica. É por isso que o ar nos pulmões se expande perigosamente na subida sem exalar."
    },
    {
     "enunciado": "Num laboratório, 0,5 mol de gás oxigênio é coletado num recipiente de 12,3 L a 27 °C, após uma reação de decomposição de peróxido de hidrogênio. Considerando R = 0,082 atm·L/(mol·K), a pressão do gás no recipiente é de:",
     "alternativas": [
      "0,5 atm, metade da pressão atmosférica local",
      "1 atm, igual à pressão atmosférica do laboratório",
      "2 atm, o dobro da pressão atmosférica local",
      "0,25 atm, um quarto da pressão atmosférica",
      "4 atm, quatro vezes a pressão atmosférica local"
     ],
     "correta": 1,
     "gabarito": "T = 300 K. P = nRT/V = (0,5 × 0,082 × 300)/12,3 = 12,3/12,3 = 1 atm. Usar 27 °C sem converter daria pressão cerca de onze vezes menor, erro clássico de temperatura em Celsius."
    },
    {
     "enunciado": "Um pneu de bicicleta é calibrado a 3 atm numa manhã fria de 7 °C e, após pedalar sob sol forte, o ar interno chega a 47 °C, com volume praticamente constante. A nova pressão interna do pneu será de aproximadamente:",
     "alternativas": [
      "3,0 atm, pois o volume do pneu não se alterou",
      "4,5 atm, pois a temperatura quase dobrou no pneu",
      "20 atm, proporcional às temperaturas em Celsius",
      "3,4 atm, proporcional às temperaturas em kelvin",
      "2,6 atm, pois o ar quente fica menos denso nele"
     ],
     "correta": 3,
     "gabarito": "Volume constante: P2 = P1 × T2/T1 = 3 × 320/280 ≈ 3,4 atm. Usar Celsius (47/7) daria cerca de 20 atm, absurdo que revela o erro: a proporção vale para temperaturas absolutas."
    }
   ],
   "fechamento": "Kelvin na temperatura, PV = nRT na mão e proporção inversa entre pressão e volume."
  },
  {
   "n": 15,
   "tema": "Soluções: concentração comum, título e densidade",
   "cai": "Cai com soro, produtos de limpeza, agrotóxicos, bebidas e tratamento de água, pedindo concentração em g/L, título em massa e porcentagem, com conversão de unidades no caminho.",
   "objetivo": "Calcular concentração comum, título e porcentagem em massa, distinguindo densidade de concentração.",
   "fala": [
    "Concentração comum é gramas de soluto por litro de solução — solução, não solvente.",
    "Título é fração: massa do soluto dividida pela massa total da solução.",
    "Densidade fala da solução inteira; concentração fala só do soluto. Não troque as duas."
   ],
   "explicacao": [
    {
     "titulo": "Concentração comum",
     "texto": "C = massa do soluto / volume da solução, em g/L. Dissolver 20 g de sal e completar até 500 mL de solução dá C = 20/0,5 = 40 g/L. O volume é o final da solução, não o de água adicionada, diferença que a prova explora."
    },
    {
     "titulo": "Título e porcentagem",
     "texto": "Título em massa τ = massa do soluto / massa da solução, número sem unidade entre 0 e 1. Multiplicado por 100, vira porcentagem em massa: soro fisiológico a 0,9% tem 0,9 g de NaCl em 100 g de solução. Título em volume aparece em bebidas alcoólicas: 40% em volume de etanol."
    },
    {
     "titulo": "Densidade da solução",
     "texto": "d = massa da solução / volume da solução, em g/mL ou g/L. Serve para converter volume de solução em massa total. Com título e densidade, acha-se a concentração: C = τ × d, com unidades coerentes."
    }
   ],
   "quadro": [
    "C = m soluto / V solução (g/L)",
    "τ = m soluto / m solução; % = τ × 100",
    "d = m solução / V solução",
    "C = τ × d"
   ],
   "exemplo": {
    "enunciado": "Um soro caseiro é preparado dissolvendo 3,5 g de sal e completando com água até 1 L de solução. Qual a concentração comum? Se outro frasco tem 500 mL de soro a 0,9% em massa e densidade 1 g/mL, quantos gramas de sal ele contém?",
    "resolucao": "Concentração: C = 3,5 g/1 L = 3,5 g/L. No frasco: massa da solução = 500 mL × 1 g/mL = 500 g. Sal = 0,9% de 500 g = 4,5 g. Repare: porcentagem em massa pede a massa da solução, obtida pela densidade quando só o volume é dado."
   },
   "pegadinhas": [
    "Volume da solução não é volume do solvente: completar até 1 L é diferente de adicionar 1 L de água.",
    "0,9% em massa não é 0,9 g/L: é 0,9 g em 100 g de solução, cerca de 9 g/L no soro."
   ],
   "exercicios": [
    {
     "enunciado": "Para desinfetar verduras, recomenda-se deixar as folhas de molho numa solução de hipoclorito preparada com 10 mL de água sanitária, que contém 25 g/L de cloro ativo, completando com água até 1 L de solução final. A concentração de cloro ativo na solução de molho é de:",
     "alternativas": [
      "0,25 g/L de cloro ativo na solução final de molho",
      "2,5 g/L de cloro ativo na solução final de molho",
      "25 g/L de cloro ativo na solução final de molho",
      "0,025 g/L de cloro ativo na solução final de molho",
      "1,0 g/L de cloro ativo na solução final de molho"
     ],
     "correta": 0,
     "gabarito": "Cloro ativo nos 10 mL: 25 g/L × 0,010 L = 0,25 g. Diluído em 1 L final: C = 0,25/1 = 0,25 g/L. Manter 25 g/L ignoraria a diluição; errar a conversão de mL para L gera os demais valores."
    },
    {
     "enunciado": "Uma solução de ácido sulfúrico de bateria tem título em massa de 40% e densidade de 1,3 g/mL. A concentração comum dessa solução, em gramas de ácido por litro de solução, corresponde a:",
     "alternativas": [
      "52 g/L de ácido sulfúrico na solução da bateria",
      "130 g/L de ácido sulfúrico na solução da bateria",
      "400 g/L de ácido sulfúrico na solução da bateria",
      "520 g/L de ácido sulfúrico na solução da bateria",
      "1 300 g/L de ácido sulfúrico na solução da bateria"
     ],
     "correta": 3,
     "gabarito": "Um litro de solução tem massa 1,3 g/mL × 1 000 mL = 1 300 g. Ácido: 40% de 1 300 = 520 g, logo C = 520 g/L. Usar só o título daria 400 g/L, esquecendo que a solução é mais densa que a água."
    },
    {
     "enunciado": "Ao dissolver 40 g de açúcar em 160 g de água para fazer uma calda, obtém-se uma solução homogênea sem perda de massa durante o preparo na panela. O título em massa e a porcentagem de açúcar nessa calda são, respectivamente:",
     "alternativas": [
      "0,25 e 25% de açúcar em massa na calda pronta",
      "0,20 e 20% de açúcar em massa na calda pronta",
      "0,80 e 80% de açúcar em massa na calda pronta",
      "0,40 e 40% de açúcar em massa na calda pronta",
      "1,25 e 125% de açúcar em massa na calda pronta"
     ],
     "correta": 1,
     "gabarito": "Massa da solução: 40 + 160 = 200 g. Título: 40/200 = 0,20, ou 20% em massa. Dividir pela massa da água (160 g) daria 25%, erro de usar solvente no lugar da solução; título maior que 1 é impossível."
    }
   ],
   "fechamento": "Soluto sobre solução, sempre: concentração, título e densidade se separam por esse denominador."
  },
  {
   "n": 16,
   "tema": "Molaridade, diluição e mistura de soluções",
   "cai": "Aparece em preparo de soluções de laboratório, diluição de produtos concentrados, soro e reagentes, pedindo concentração em mol/L e uso de C1V1 = C2V2.",
   "objetivo": "Calcular concentração molar, diluir soluções e misturar soluções do mesmo soluto conservando a quantidade de matéria.",
   "fala": [
    "Molaridade é mol por litro: a concentração que conversa direto com a estequiometria.",
    "Diluir não muda a quantidade de soluto: C1V1 = C2V2 porque os mols são os mesmos.",
    "Misturou soluções do mesmo soluto, some os mols e divida pelo volume total."
   ],
   "explicacao": [
    {
     "titulo": "Concentração molar",
     "texto": "M = n/V, em mol/L, em que n é a quantidade de matéria do soluto e V o volume da solução em litros. Relaciona-se à concentração comum por C = M × massa molar. Solução 0,5 mol/L de NaOH tem 0,5 mol, ou 20 g, de NaOH por litro."
    },
    {
     "titulo": "Diluição",
     "texto": "Adicionar solvente aumenta o volume e diminui a concentração, sem mudar os mols de soluto: C1V1 = C2V2 (vale para concentração comum ou molar). Para preparar 500 mL de solução 0,1 mol/L a partir de estoque 1 mol/L, pipetam-se 50 mL e completa-se com água."
    },
    {
     "titulo": "Mistura de soluções",
     "texto": "Misturando soluções do mesmo soluto sem reação, os mols se somam: Mfinal × Vfinal = M1V1 + M2V2. Se houver reação entre solutos diferentes, o problema vira estequiometria: calcule os mols de cada um, veja quem limita e o que sobra ou se forma."
    }
   ],
   "quadro": [
    "M = n / V (mol/L); C = M × massa molar",
    "Diluição: C1V1 = C2V2",
    "Mistura mesmo soluto: somam-se os mols",
    "Com reação: vira estequiometria"
   ],
   "exemplo": {
    "enunciado": "Quantos gramas de NaOH (massa molar 40 g/mol) são necessários para preparar 250 mL de solução 0,2 mol/L? E que volume de solução estoque 2 mol/L seria usado no lugar?",
    "resolucao": "Mols necessários: n = 0,2 × 0,25 = 0,05 mol. Massa: 0,05 × 40 = 2 g de NaOH. Usando estoque: C1V1 = C2V2 → 2 × V1 = 0,2 × 250 → V1 = 25 mL, completando com água até 250 mL. Os mols de NaOH são os mesmos nos dois preparos."
   },
   "pegadinhas": [
    "Volume em mL precisa virar litro antes de usar molaridade: 250 mL = 0,25 L.",
    "Diluir dez vezes o volume divide a concentração por dez; a quantidade de soluto não muda."
   ],
   "exercicios": [
    {
     "enunciado": "Um técnico precisa preparar 200 mL de solução de ácido clorídrico 0,5 mol/L para uma aula prática, a partir de uma solução estoque de HCl 2 mol/L guardada no almoxarifado do laboratório. O volume de estoque a pipetar é de:",
     "alternativas": [
      "100 mL de solução estoque de ácido clorídrico",
      "25 mL de solução estoque de ácido clorídrico",
      "200 mL de solução estoque de ácido clorídrico",
      "80 mL de solução estoque de ácido clorídrico",
      "50 mL de solução estoque de ácido clorídrico"
     ],
     "correta": 4,
     "gabarito": "C1V1 = C2V2 → 2 × V1 = 0,5 × 200 → V1 = 50 mL, completando até 200 mL com água. Inverter a razão daria 800 mL, impossível; usar metade do volume final daria solução 1 mol/L, o dobro do pedido."
    },
    {
     "enunciado": "Misturam-se 300 mL de solução de glicose 0,2 mol/L com 200 mL de solução de glicose 0,7 mol/L num mesmo frasco, sem reação química entre os componentes da mistura final obtida. A concentração molar da solução resultante é de:",
     "alternativas": [
      "0,45 mol/L de glicose na solução final obtida segundo as informações fornecidas no item",
      "0,90 mol/L de glicose na solução final obtida",
      "0,40 mol/L de glicose na solução final obtida",
      "0,50 mol/L de glicose na solução final obtida",
      "0,18 mol/L de glicose na solução final obtida"
     ],
     "correta": 2,
     "gabarito": "Mols: 0,2 × 0,3 = 0,06 e 0,7 × 0,2 = 0,14; total 0,20 mol em 0,5 L. M = 0,20/0,5 = 0,40 mol/L. A média simples das concentrações (0,45) erra porque os volumes são diferentes; somar concentrações (0,90) não faz sentido físico."
    },
    {
     "enunciado": "Uma solução contém 9,8 g de ácido sulfúrico, H2SO4 de massa molar 98 g/mol, dissolvidos e completados até 500 mL de solução final em balão volumétrico de laboratório. A concentração molar dessa solução é de:",
     "alternativas": [
      "0,1 mol/L de ácido sulfúrico na solução preparada",
      "0,2 mol/L de ácido sulfúrico na solução preparada",
      "0,4 mol/L de ácido sulfúrico na solução preparada",
      "1,0 mol/L de ácido sulfúrico na solução preparada",
      "2,0 mol/L de ácido sulfúrico na solução preparada"
     ],
     "correta": 1,
     "gabarito": "Mols: 9,8/98 = 0,1 mol. Volume: 0,5 L. M = 0,1/0,5 = 0,2 mol/L. Esquecer que o volume é meio litro daria 0,1 mol/L; inverter a divisão daria valores maiores que 1 mol/L."
    }
   ],
   "fechamento": "Mol por litro, mols conservados na diluição e somados na mistura: é o trio das soluções."
  },
  {
   "n": 17,
   "tema": "Propriedades coligativas e osmose",
   "cai": "Cai com anticongelante, sal no gelo, panela de pressão, conservação de alimentos, soro e dessalinização, pedindo efeito do soluto sobre fusão, ebulição, pressão de vapor e osmose.",
   "objetivo": "Explicar tonoscopia, ebulioscopia, crioscopia e osmose pelo número de partículas de soluto.",
   "fala": [
    "Soluto não volátil atrapalha a água de evaporar e de congelar: ebulição sobe, fusão desce.",
    "Efeito coligativo conta partículas: sal que se separa em dois íons conta em dobro.",
    "Osmose é a água atravessando a membrana para o lado mais concentrado."
   ],
   "explicacao": [
    {
     "titulo": "Pressão de vapor e ebulição",
     "texto": "Soluto não volátil diminui a pressão de vapor do solvente (tonoscopia) e eleva o ponto de ebulição (ebulioscopia): água do mar ferve acima de 100 °C. É por isso que adicionar sal à água do macarrão eleva levemente a temperatura de ebulição, efeito pequeno nas quantidades culinárias."
    },
    {
     "titulo": "Congelamento",
     "texto": "O mesmo soluto abaixa o ponto de congelamento (crioscopia): água salgada congela abaixo de 0 °C. Sal espalhado em estradas derrete o gelo, e anticongelantes como etilenoglicol protegem radiadores e são usados na conservação de órgãos e alimentos."
    },
    {
     "titulo": "Osmose",
     "texto": "Membrana semipermeável deixa passar solvente, mas não soluto: a água flui do meio menos concentrado para o mais concentrado, gerando pressão osmótica. Soro isotônico evita que hemácias inchem ou murchem; osmose reversa, sob pressão, dessaliniza água do mar e purifica água."
    }
   ],
   "quadro": [
    "Soluto não volátil: vapor ↓, ebulição ↑, fusão ↓",
    "Conta partículas: NaCl → 2 íons",
    "Osmose: água vai para o lado concentrado",
    "Osmose reversa: dessalinização sob pressão"
   ],
   "exemplo": {
    "enunciado": "Por que uma salada temperada com sal murcha depois de algum tempo, e por que o soro aplicado na veia precisa ter concentração parecida com a do sangue?",
    "resolucao": "O sal deixa o meio externo às células da folha mais concentrado; por osmose, a água sai das células para o exterior e a folha murcha. No sangue, se o soro fosse muito diluído, água entraria nas hemácias até rompê-las; se fosse concentrado demais, elas perderiam água e murchariam. O soro isotônico, cerca de 0,9% de NaCl, mantém o equilíbrio osmótico."
   },
   "pegadinhas": [
    "Efeito coligativo depende do número de partículas, não da identidade: 1 mol de NaCl vale cerca de 2 mols de partículas.",
    "Soluto volátil, como álcool na água, não segue a regra simples: ele também evapora."
   ],
   "exercicios": [
    {
     "enunciado": "Em países frios, espalha-se sal sobre ruas e calçadas cobertas de gelo para derretê-lo e evitar acidentes com pedestres e veículos durante o inverno rigoroso. O sal funciona nesse caso porque ele:",
     "alternativas": [
      "aquece o gelo ao reagir quimicamente com a água",
      "abaixa o ponto de congelamento da água do gelo",
      "eleva o ponto de fusão do gelo das calçadas frias",
      "diminui a pressão de vapor do ar sobre a rua gelada",
      "forma uma camada isolante sobre a superfície do gelo"
     ],
     "correta": 2,
     "gabarito": "Ao se dissolver na fina camada líquida sobre o gelo, o sal abaixa o ponto de congelamento (crioscopia), e o gelo derrete mesmo abaixo de 0 °C. Não há reação que libere calor nem elevação do ponto de fusão."
    },
    {
     "enunciado": "Comparando soluções aquosas de mesma concentração em mol/L de glicose, NaCl e CaCl2, preparadas para um experimento de crioscopia em laboratório escolar, aquela que congela na temperatura mais baixa é a solução de:",
     "alternativas": [
      "glicose, pois suas moléculas são as maiores das três",
      "NaCl, pois se separa em dois íons por fórmula dela",
      "todas iguais, pois a concentração em mol/L é a mesma",
      "glicose, pois não se ioniza e fica concentrada nela",
      "CaCl2, pois se separa em três íons por fórmula dela"
     ],
     "correta": 4,
     "gabarito": "Efeito coligativo conta partículas: glicose fica 1 partícula, NaCl gera 2 íons e CaCl2 gera 3 íons (Ca2+ + 2 Cl−). Mais partículas, maior abaixamento do congelamento: CaCl2 congela mais baixo."
    },
    {
     "enunciado": "Na dessalinização por osmose reversa, a água do mar é pressionada contra membranas especiais que deixam passar água quase pura para o outro lado, retendo os sais dissolvidos nela. Para isso funcionar, a pressão aplicada precisa ser:",
     "alternativas": [
      "igual à pressão atmosférica do local da usina",
      "maior que a pressão osmótica da água do mar",
      "menor que a pressão osmótica da água do mar",
      "nula, pois a osmose ocorre espontaneamente nela",
      "igual à pressão de vapor da água do mar bruta"
     ],
     "correta": 1,
     "gabarito": "Na osmose natural a água iria para o lado salgado. Para inverter o fluxo e extrair água pura, aplica-se pressão maior que a osmótica, forçando a água através da membrana e retendo os sais."
    }
   ],
   "fechamento": "Soluto segura o solvente: evapora menos, ferve mais alto, congela mais baixo e puxa água por osmose."
  },
  {
   "n": 18,
   "tema": "Termoquímica: entalpia, reações exo e endotérmicas",
   "cai": "Aparece com combustíveis, alimentos, fotossíntese, bolsas térmicas e gráficos de entalpia, pedindo identificar reação exotérmica ou endotérmica e calcular ΔH a partir de dados.",
   "objetivo": "Interpretar ΔH, distinguir processos exo e endotérmicos e ler gráficos de entalpia.",
   "fala": [
    "ΔH negativo: a reação libera calor para o ambiente. ΔH positivo: ela absorve.",
    "Combustão e respiração liberam energia; fotossíntese e fusão do gelo absorvem.",
    "No gráfico, produto mais baixo que reagente é exotérmica: sobrou energia para fora."
   ],
   "explicacao": [
    {
     "titulo": "Entalpia e ΔH",
     "texto": "A variação de entalpia ΔH = Hprodutos − Hreagentes mede o calor trocado a pressão constante. ΔH < 0: reação exotérmica, libera calor (combustões, neutralização, respiração). ΔH > 0: endotérmica, absorve calor (fotossíntese, decomposição do calcário, fusão e vaporização)."
    },
    {
     "titulo": "Gráficos de entalpia",
     "texto": "No eixo vertical fica a entalpia e no horizontal o caminho da reação. Se os produtos estão abaixo dos reagentes, a diferença desceu e saiu como calor: exotérmica. Se estão acima, a energia entrou do ambiente: endotérmica. A altura da barreira entre os níveis é a energia de ativação."
    },
    {
     "titulo": "ΔH e quantidade de matéria",
     "texto": "O ΔH da equação vale para as quantidades dos coeficientes. Dobrar a quantidade de reagente dobra o calor trocado. Calor de combustão é o ΔH da queima completa de 1 mol do combustível, usado para comparar gasolina, etanol, metano e hidrogênio por mol, por grama ou por litro."
    }
   ],
   "quadro": [
    "ΔH = H produtos − H reagentes",
    "ΔH < 0 exotérmica | ΔH > 0 endotérmica",
    "Calor escala com a quantidade reagida",
    "Combustão completa: ΔH bem negativo"
   ],
   "exemplo": {
    "enunciado": "A combustão do metano, CH4 + 2 O2 → CO2 + 2 H2O, tem ΔH = −890 kJ/mol de metano. Quanto calor é liberado ao queimar 32 g de metano? (CH4 = 16 g/mol)",
    "resolucao": "32 g de metano correspondem a 2 mol. Como cada mol libera 890 kJ, o total liberado é 2 × 890 = 1 780 kJ. O sinal negativo indica liberação: o sistema perde entalpia e o ambiente aquece. Se fosse meio mol, seriam 445 kJ liberados."
   },
   "pegadinhas": [
    "Endotérmica não significa que a reação não acontece: ela absorve calor do ambiente e pode esfriar a vizinhança, como a bolsa fria instantânea.",
    "Mudanças de estado também têm ΔH: vaporizar absorve, condensar libera a mesma quantidade."
   ],
   "exercicios": [
    {
     "enunciado": "Bolsas térmicas instantâneas de primeiros socorros funcionam misturando, ao apertar, água com um sal como nitrato de amônio, e a bolsa fica fria em segundos, sem precisar de congelador. O processo que ocorre dentro da bolsa é:",
     "alternativas": [
      "exotérmico, pois libera calor para a lesão tratada para o caso específico analisado na questão",
      "endotérmico, pois absorve calor do ambiente ao redor",
      "isotérmico, pois a temperatura não muda na mistura",
      "de combustão, pois o sal queima ao contato com água",
      "de neutralização, pois forma sal e água na mistura"
     ],
     "correta": 1,
     "gabarito": "A dissolução do nitrato de amônio absorve calor da vizinhança, resfriando a bolsa: processo endotérmico, ΔH > 0. Se fosse exotérmico, a bolsa esquentaria, como nas bolsas quentes de acetato de sódio."
    },
    {
     "enunciado": "Num gráfico de entalpia de uma reação, os reagentes estão num nível de 200 kJ e os produtos num nível de 50 kJ, com uma barreira intermediária mais alta entre eles ao longo do caminho da reação. Sobre essa reação, afirma-se corretamente que:",
     "alternativas": [
      "ΔH = +150 kJ e a reação é endotérmica no total",
      "ΔH = −250 kJ e a reação absorve calor do meio",
      "ΔH = +250 kJ e os produtos têm mais energia nela",
      "ΔH = 0, pois a barreira compensa a diferença dela",
      "ΔH = −150 kJ e a reação é exotérmica no total"
     ],
     "correta": 4,
     "gabarito": "ΔH = Hprodutos − Hreagentes = 50 − 200 = −150 kJ: produtos com menos entalpia, reação exotérmica. A barreira é a energia de ativação e não entra no cálculo do ΔH, que só compara início e fim."
    },
    {
     "enunciado": "O etanol queimado em motores libera cerca de 1 368 kJ por mol na combustão completa, segundo dados termoquímicos usuais de tabelas de energia de combustíveis renováveis. Queimando 2,5 mol de etanol completamente, o calor liberado será de aproximadamente:",
     "alternativas": [
      "547 kJ liberados para o ambiente do motor",
      "1 368 kJ liberados para o ambiente do motor",
      "3 420 kJ liberados para o ambiente do motor",
      "2 736 kJ liberados para o ambiente do motor",
      "6 840 kJ liberados para o ambiente do motor"
     ],
     "correta": 2,
     "gabarito": "O calor escala com a quantidade: 2,5 × 1 368 = 3 420 kJ liberados. Manter 1 368 kJ seria o valor para 1 mol; 2 736 kJ corresponderia a 2 mol, e 6 840 kJ a 5 mol de etanol."
    }
   ],
   "fechamento": "Sinal do ΔH conta a história: negativo libera, positivo absorve, e o valor escala com a quantidade."
  },
  {
   "n": 19,
   "tema": "Lei de Hess e energia de ligação",
   "cai": "Cai pedindo calcular ΔH de reação difícil de medir somando etapas, ou estimar ΔH por energias de ligação quebradas e formadas, com tabela de valores no enunciado.",
   "objetivo": "Calcular ΔH pela lei de Hess e por energias médias de ligação, manipulando equações corretamente.",
   "fala": [
    "A lei de Hess diz que o caminho não importa: somando as etapas, o ΔH total é o mesmo.",
    "Inverteu a equação, inverte o sinal do ΔH. Multiplicou a equação, multiplica o ΔH junto.",
    "Quebrar ligação gasta energia; formar ligação libera. ΔH é gasto menos ganho."
   ],
   "explicacao": [
    {
     "titulo": "Lei de Hess",
     "texto": "O ΔH de uma reação depende só dos estados inicial e final, não do caminho. Somando equações intermediárias que levam dos reagentes aos produtos desejados, somam-se também os ΔH. Ao inverter uma equação, troca-se o sinal; ao multiplicar por um fator, multiplica-se o ΔH pelo mesmo fator."
    },
    {
     "titulo": "Energia de ligação",
     "texto": "Energia de ligação é a necessária para quebrar 1 mol daquela ligação no estado gasoso. No cálculo: ΔH = soma das energias das ligações quebradas nos reagentes − soma das energias das ligações formadas nos produtos. Quebrar absorve, formar libera; se forma ligações mais fortes, a reação é exotérmica."
    },
    {
     "titulo": "Entalpia de formação",
     "texto": "ΔH de formação é o da síntese de 1 mol do composto a partir dos elementos nas formas estáveis. Com tabelas, ΔH da reação = soma dos ΔH de formação dos produtos − soma dos reagentes, cada um multiplicado pelo coeficiente. Elemento na forma estável tem ΔH de formação zero."
    }
   ],
   "quadro": [
    "Hess: somou equações, somou ΔH",
    "Inverteu: troca o sinal | Multiplicou: multiplica ΔH",
    "ΔH = ligações quebradas − ligações formadas",
    "ΔH = Σ formação produtos − Σ formação reagentes"
   ],
   "exemplo": {
    "enunciado": "Dados: C + O2 → CO2, ΔH = −394 kJ; CO + ½ O2 → CO2, ΔH = −283 kJ. Calcule o ΔH de C + ½ O2 → CO.",
    "resolucao": "Queremos formar CO a partir de C. Mantemos a primeira equação e invertemos a segunda: CO2 → CO + ½ O2, ΔH = +283 kJ. Somando: C + O2 + CO2 → CO2 + CO + ½ O2, que simplifica para C + ½ O2 → CO. ΔH = −394 + 283 = −111 kJ. O caminho indireto dispensa medir a reação direta, difícil de controlar."
   },
   "pegadinhas": [
    "Esquecer de inverter o sinal ao inverter a equação é o erro número um na lei de Hess.",
    "Energia de ligação: quebradas entram positivas, formadas negativas — inverter isso troca o sinal do ΔH."
   ],
   "exercicios": [
    {
     "enunciado": "Considere as etapas: H2 + ½ O2 → H2O(l), ΔH = −286 kJ, e H2O(l) → H2O(g), ΔH = +44 kJ, valores típicos de tabelas termoquímicas usadas em cálculos de energia. O ΔH da formação de água gasosa, H2 + ½ O2 → H2O(g), é de:",
     "alternativas": [
      "−330 kJ, somando os módulos das duas etapas dela",
      "−242 kJ, somando os ΔH das duas etapas em sequência",
      "−286 kJ, pois a vaporização não altera a entalpia dela",
      "+44 kJ, pois só a etapa de vaporização conta no total",
      "−242 kJ, subtraindo os módulos das duas etapas dela"
     ],
     "correta": 1,
     "gabarito": "Pela lei de Hess, somam-se as etapas em sequência: −286 + 44 = −242 kJ. Formar vapor libera menos calor porque parte da energia é gasta vaporizando a água. Somar módulos daria −330 kJ, ignorando o sinal positivo da vaporização."
    },
    {
     "enunciado": "Na reação H2 + Cl2 → 2 HCl, as energias médias de ligação são: H−H = 436 kJ/mol, Cl−Cl = 242 kJ/mol e H−Cl = 431 kJ/mol, valores fornecidos numa tabela de energias de ligação. O ΔH estimado dessa reação é de:",
     "alternativas": [
      "+247 kJ, pois formar ligações absorve energia dela",
      "−678 kJ, somando todas as energias de ligação dela",
      "−184 kJ, pois as ligações formadas são mais fortes",
      " +184 kJ, pois as ligações quebradas são mais fortes",
      "−247 kJ, pois o saldo entre quebrar e formar é esse"
     ],
     "correta": 2,
     "gabarito": "Quebradas: 436 + 242 = 678 kJ gastos. Formadas: 2 × 431 = 862 kJ liberados. ΔH = 678 − 862 = −184 kJ, exotérmica. Esquecer que são 2 HCl formados daria saldo errado; inverter a subtração trocaria o sinal."
    },
    {
     "enunciado": "Sabendo que a combustão completa do carbono, C + O2 → CO2, tem ΔH = −394 kJ/mol, um forno queima 60 g de carbono puro com oxigênio em excesso durante um processo industrial de aquecimento. Considerando a massa molar do carbono igual a 12 g/mol, o calor liberado é de:",
     "alternativas": [
      "394 kJ liberados no processo industrial do forno",
      "788 kJ liberados no processo industrial do forno",
      "1 182 kJ liberados no processo industrial do forno",
      "1 970 kJ liberados no processo industrial do forno",
      "4 728 kJ liberados no processo industrial do forno"
     ],
     "correta": 3,
     "gabarito": "60 g de carbono = 5 mol. Calor: 5 × 394 = 1 970 kJ liberados. Usar 1 mol daria 394 kJ; multiplicar pela massa em gramas sem converter daria valor absurdamente maior."
    }
   ],
   "fechamento": "Hess soma caminhos, ligação quebrada gasta e formada libera: dois jeitos de chegar ao mesmo ΔH."
  },
  {
   "n": 20,
   "tema": "Cinética química: velocidade, fatores e catalisadores",
   "cai": "Aparece com conservação de alimentos, panela de pressão, catalisador de carro, enzimas e superfície de contato, pedindo explicar por que a velocidade muda e interpretar gráficos de concentração × tempo.",
   "objetivo": "Definir velocidade média de reação e prever efeito de concentração, temperatura, superfície e catalisador.",
   "fala": [
    "Velocidade de reação é quanto reagente some ou produto aparece por unidade de tempo.",
    "Aquecer, concentrar e moer aumentam os choques eficazes: a reação acelera.",
    "Catalisador abre um caminho mais fácil, abaixa a energia de ativação e não é consumido."
   ],
   "explicacao": [
    {
     "titulo": "Velocidade média",
     "texto": "É a variação de concentração dividida pelo tempo: v = |Δ[ ]|/Δt, em mol/(L·s). Para reagente, a concentração diminui; para produto, aumenta. Ajustando pelos coeficientes, as velocidades de consumo e formação se relacionam pela proporção da equação."
    },
    {
     "titulo": "Teoria das colisões",
     "texto": "Reação exige choques entre partículas com energia suficiente (energia de ativação) e orientação adequada. Aumentar concentração, pressão de gás, temperatura ou superfície de contato aumenta a frequência ou a energia dos choques e acelera a reação. Geladeira desacelera a deterioração de alimentos pelo caminho inverso."
    },
    {
     "titulo": "Catalisador e enzimas",
     "texto": "Catalisador oferece caminho alternativo com menor energia de ativação, acelera sem ser consumido e sem alterar o ΔH nem o equilíbrio final. Enzimas são catalisadores biológicos específicos; conversores catalíticos de escapamento transformam CO e hidrocarbonetos em CO2 e água."
    }
   ],
   "quadro": [
    "v = |Δ concentração| / Δ tempo",
    "↑ concentração, temperatura, superfície → ↑ v",
    "Catalisador: ↓ energia de ativação, não se consome",
    "Catalisador não muda ΔH nem equilíbrio"
   ],
   "exemplo": {
    "enunciado": "Numa reação, a concentração de um reagente cai de 0,80 mol/L para 0,20 mol/L em 60 s. Qual a velocidade média de consumo? Se a equação consome 2 mol desse reagente para formar 1 mol de produto, qual a velocidade média de formação do produto?",
    "resolucao": "Consumo: Δ = 0,80 − 0,20 = 0,60 mol/L em 60 s, v = 0,60/60 = 0,010 mol/(L·s). Pela proporção 2:1, o produto se forma à metade dessa velocidade: 0,005 mol/(L·s). Dividir cada velocidade pelo coeficiente iguala os valores: é a velocidade única da reação."
   },
   "pegadinhas": [
    "Catalisador não aumenta o rendimento final nem desloca equilíbrio: só faz chegar lá mais rápido.",
    "Temperatura maior acelera quase toda reação, mesmo endotérmica ou exotérmica: efeito cinético, não de equilíbrio."
   ],
   "exercicios": [
    {
     "enunciado": "Um comprimido efervescente inteiro demora mais para dissolver num copo de água do que o mesmo comprimido triturado em pó, nas mesmas condições de temperatura e volume de água utilizados no teste. A trituração acelera o processo porque ela:",
     "alternativas": [
      "aumenta a superfície de contato com a água do copo",
      "diminui a energia de ativação da reação do comprimido",
      "aumenta a concentração dos reagentes dentro do copo",
      "eleva a temperatura da água durante a dissolução dele",
      "funciona como catalisador da reação de efervescência"
     ],
     "correta": 0,
     "gabarito": "Triturar expõe muito mais superfície do sólido à água, aumentando os choques eficazes por segundo. A energia de ativação é a mesma, a concentração total não muda e não há catalisador envolvido."
    },
    {
     "enunciado": "Alimentos estragam mais devagar na geladeira e cozinham mais rápido na panela de pressão, onde a água ferve acima de 100 °C por causa da pressão interna elevada durante o cozimento dos alimentos. Nos dois casos, o fator cinético envolvido é a:",
     "alternativas": [
      "concentração dos reagentes presentes nos alimentos",
      "superfície de contato entre alimento e água quente",
      "temperatura, que altera a energia dos choques nela",
      "presença de catalisador natural dentro da panela",
      "pressão, que comprime as moléculas do alimento nela"
     ],
     "correta": 2,
     "gabarito": "Temperatura menor reduz a energia e a frequência dos choques eficazes, desacelerando a deterioração; temperatura maior na pressão faz o contrário no cozimento. O efeito comum aos dois casos é térmico."
    },
    {
     "enunciado": "O conversor catalítico do escapamento transforma gases tóxicos como CO em CO2 usando metais como platina e paládio sobre uma cerâmica porosa, sem que esses metais sejam consumidos ao longo dos anos de uso do veículo. O papel desses metais é:",
     "alternativas": [
      "fornecer oxigênio extra para completar a combustão",
      "absorver os gases tóxicos e guardá-los na cerâmica",
      "elevar a temperatura dos gases de escapamento do carro",
      "diminuir a energia de ativação das reações de oxidação",
      "mudar o ΔH das reações que ocorrem no escapamento"
     ],
     "correta": 3,
     "gabarito": "Catalisador abaixa a energia de ativação, acelerando a oxidação do CO sem ser consumido e sem alterar o ΔH. Ele não fornece oxigênio, não armazena gases indefinidamente nem muda a termodinâmica da reação."
    }
   ],
   "fechamento": "Mais choques eficazes, reação mais rápida; catalisador facilita o caminho sem mudar o destino."
  },
  {
   "n": 21,
   "tema": "Equilíbrio químico e constante Kc",
   "cai": "Aparece com síntese de amônia, equilíbrios gasosos e gráficos concentração × tempo, pedindo montar a expressão de Kc, interpretar seu valor e reconhecer o estado de equilíbrio dinâmico.",
   "objetivo": "Escrever a expressão de Kc, calcular seu valor e interpretar equilíbrio como velocidades iguais, não concentrações iguais.",
   "fala": [
    "Equilíbrio não é parada: é ida e volta na mesma velocidade, com concentrações constantes.",
    "Kc é produtos sobre reagentes, cada um elevado ao seu coeficiente.",
    "Sólido puro e líquido puro ficam fora da expressão de Kc."
   ],
   "explicacao": [
    {
     "titulo": "Equilíbrio dinâmico",
     "texto": "Em sistema fechado, reação reversível atinge equilíbrio quando a velocidade direta iguala a inversa. As concentrações param de variar, mas as reações continuam nos dois sentidos. No gráfico concentração × tempo, as curvas ficam horizontais a partir do equilíbrio."
    },
    {
     "titulo": "Constante de equilíbrio",
     "texto": "Para aA + bB ⇌ cC + dD, Kc = [C]^c [D]^d / ([A]^a [B]^b), com concentrações em mol/L no equilíbrio. Kc grande indica equilíbrio deslocado para os produtos; Kc pequeno, para os reagentes. Kc só muda com a temperatura."
    },
    {
     "titulo": "Quem entra na expressão",
     "texto": "Entram gases e solutos em solução. Sólidos puros e líquidos puros, como CaCO3(s) e H2O(l) como solvente, têm concentração constante e ficam fora. Para gases, usa-se também Kp com pressões parciais, seguindo a mesma lógica."
    }
   ],
   "quadro": [
    "Equilíbrio: v direta = v inversa",
    "Kc = [produtos]^coef / [reagentes]^coef",
    "Sólido e líquido puros fora do Kc",
    "Kc só muda com a temperatura"
   ],
   "exemplo": {
    "enunciado": "No equilíbrio N2 + 3 H2 ⇌ 2 NH3, as concentrações são [N2] = 1 mol/L, [H2] = 1 mol/L e [NH3] = 2 mol/L. Calcule Kc.",
    "resolucao": "Kc = [NH3]^2 / ([N2] × [H2]^3) = 2^2 / (1 × 1^3) = 4. Os expoentes são os coeficientes da equação balanceada: 2 para a amônia e 3 para o hidrogênio. Kc maior que 1 indica favorecimento dos produtos nessas condições, sem dizer nada sobre a velocidade para chegar lá."
   },
   "pegadinhas": [
    "Concentrações constantes no equilíbrio não significa concentrações iguais entre reagentes e produtos.",
    "Catalisador acelera ida e volta igualmente: não altera Kc nem a posição do equilíbrio."
   ],
   "exercicios": [
    {
     "enunciado": "A decomposição do carbonato de cálcio em fornos de cal segue CaCO3(s) ⇌ CaO(s) + CO2(g), reação importante na produção de cimento e cal para construção civil. A expressão correta da constante de equilíbrio Kc dessa reação é:",
     "alternativas": [
      "Kc = [CaO][CO2] / [CaCO3], com todos os participantes dentro do contexto apresentado no enunciado",
      "Kc = [CO2], pois os sólidos puros ficam fora da expressão",
      "Kc = [CaCO3] / ([CaO][CO2]), invertendo a fração toda",
      "Kc = [CaO] / [CaCO3], sem o gás carbônico na expressão",
      "Kc = 1 / [CO2], pois o gás é produto da decomposição"
     ],
     "correta": 1,
     "gabarito": "Sólidos puros têm concentração constante e não entram: sobra Kc = [CO2]. Incluir CaCO3 e CaO é o erro clássico; inverter a fração corresponderia à reação contrária."
    },
    {
     "enunciado": "Num recipiente fechado, o equilíbrio H2 + I2 ⇌ 2 HI atinge concentrações de equilíbrio [H2] = 1 mol/L, [I2] = 1 mol/L e [HI] = 4 mol/L, após tempo suficiente de reação entre os gases. O valor de Kc desse equilíbrio é:",
     "alternativas": [
      "4, dividindo a concentração de HI pela dos reagentes",
      "2, tirando a raiz quadrada da razão entre produtos",
      "8, multiplicando as concentrações de equilíbrio dele",
      "16, elevando a concentração de HI ao quadrado dela",
      "0,25, invertendo a razão entre produtos e reagentes"
     ],
     "correta": 3,
     "gabarito": "Kc = [HI]^2/([H2][I2]) = 4^2/(1×1) = 16. Esquecer o expoente 2 do HI daria 4; inverter a fração daria 1/16 ≈ 0,0625, e não 0,25."
    },
    {
     "enunciado": "Um gráfico de concentração × tempo de uma reação reversível mostra as curvas dos reagentes descendo e as dos produtos subindo até ficarem horizontais, em valores diferentes entre si, a partir de certo instante do experimento. Nesse trecho horizontal, pode-se afirmar que:",
     "alternativas": [
      "as velocidades direta e inversa se igualaram nele",
      "a reação parou completamente dentro do recipiente",
      "as concentrações de todos se tornaram iguais nele",
      "só a reação direta continua ocorrendo no sistema",
      "os reagentes foram totalmente consumidos no processo"
     ],
     "correta": 0,
     "gabarito": "Curvas horizontais indicam concentrações constantes: equilíbrio dinâmico, com ida e volta na mesma velocidade. A reação não para, e as concentrações de equilíbrio não precisam ser iguais entre si."
    }
   ],
   "fechamento": "Equilíbrio é empate de velocidades, e Kc resume para que lado o empate pende."
  },
  {
   "n": 22,
   "tema": "Deslocamento de equilíbrio: princípio de Le Chatelier",
   "cai": "Cai com produção industrial de amônia e ácido sulfúrico, refrigerante perdendo gás, hemoglobina e oxigênio, pedindo prever o deslocamento ao mudar concentração, pressão ou temperatura.",
   "objetivo": "Prever deslocamentos de equilíbrio por concentração, pressão e temperatura usando Le Chatelier.",
   "fala": [
    "O equilíbrio foge da perturbação: apertou, ele vai para o lado de menos mols de gás.",
    "Adicionou reagente, ele consome parte disso formando produto.",
    "Calor é reagente ou produto? Na exotérmica, aquecer desloca para os reagentes."
   ],
   "explicacao": [
    {
     "titulo": "Princípio de Le Chatelier",
     "texto": "Se um equilíbrio sofre perturbação, o sistema se desloca no sentido que tende a anulá-la parcialmente. Adicionar reagente desloca para os produtos; adicionar produto, para os reagentes; retirar uma espécie desloca no sentido de repô-la."
    },
    {
     "titulo": "Pressão e volume",
     "texto": "Aumentar a pressão (comprimir) desloca para o lado com menor número de mols gasosos; diminuir a pressão, para o lado com mais mols de gás. Se os dois lados têm o mesmo número de mols gasosos, pressão não desloca. Sólidos e líquidos não contam nessa comparação."
    },
    {
     "titulo": "Temperatura",
     "texto": "Aquecer favorece o sentido endotérmico; resfriar, o exotérmico. Temperatura é o único fator que altera o valor de Kc. Na síntese da amônia, exotérmica, usa-se temperatura moderada de compromisso: baixa favorece o rendimento, mas deixa a reação lenta demais, e o catalisador resolve a velocidade."
    }
   ],
   "quadro": [
    "Adicionou reagente → forma produto",
    "↑ pressão → lado com menos mols de gás",
    "↑ temperatura → sentido endotérmico",
    "Só temperatura muda o Kc"
   ],
   "exemplo": {
    "enunciado": "Na síntese industrial da amônia, N2 + 3 H2 ⇌ 2 NH3, ΔH < 0, explique o efeito de aumentar a pressão, retirar amônia continuamente e elevar muito a temperatura.",
    "resolucao": "Reagentes têm 4 mols de gás e produtos, 2: aumentar a pressão desloca para a amônia. Retirar NH3 continuamente obriga o sistema a repô-la, deslocando para os produtos e aumentando o rendimento. Elevar muito a temperatura favorece o sentido endotérmico, que é o inverso, decompondo amônia: por isso a indústria usa temperatura moderada com catalisador."
   },
   "pegadinhas": [
    "Catalisador não desloca equilíbrio: ele só encurta o tempo para atingi-lo.",
    "Gás inerte a volume constante aumenta a pressão total, mas não desloca o equilíbrio."
   ],
   "exercicios": [
    {
     "enunciado": "Ao abrir uma garrafa de refrigerante gelada, ouve-se o gás escapando e formam-se bolhas no líquido, que vai perdendo o gás com o tempo se ficar aberta sobre a mesa da cozinha. O equilíbrio CO2(g) ⇌ CO2(aq) se desloca, ao abrir a garrafa, porque:",
     "alternativas": [
      "a temperatura do refrigerante aumenta de repente",
      "o açúcar do refrigerante reage com o gás carbônico",
      "a pressão sobre o líquido diminui e o gás escapa dele",
      "a luz do ambiente decompõe o gás carbônico dissolvido",
      "o vidro da garrafa absorve parte do gás do líquido"
     ],
     "correta": 2,
     "gabarito": "Na garrafa fechada há alta pressão de CO2 mantendo gás dissolvido. Ao abrir, a pressão cai, o CO2 escapa e o equilíbrio se desloca para liberar mais gás da solução, formando as bolhas."
    },
    {
     "enunciado": "No equilíbrio gasoso 2 NO2 ⇌ N2O4, o NO2 é marrom e o N2O4 é incolor, e a reação direta é exotérmica. Ao resfriar um tubo fechado com essa mistura, observa-se que a cor marrom:",
     "alternativas": [
      "intensifica, pois o frio favorece a formação de NO2",
      "não muda, pois temperatura não afeta esse equilíbrio",
      "intensifica, pois a pressão interna do tubo aumenta",
      "some de vez, pois todo o gás se liquefaz no tubo frio",
      "enfraquece, pois o frio favorece a formação de N2O4"
     ],
     "correta": 4,
     "gabarito": "Resfriar favorece o sentido exotérmico, o direto, formando N2O4 incolor: a cor marrom do NO2 enfraquece. Aquecer faria o contrário, intensificando o marrom ao decompor N2O4."
    },
    {
     "enunciado": "A hemoglobina transporta oxigênio pelo equilíbrio Hb + O2 ⇌ HbO2 nos pulmões e nos tecidos do corpo humano durante a respiração e o exercício físico intenso. Nos tecidos, onde o oxigênio é consumido pelas células, o equilíbrio se desloca:",
     "alternativas": [
      "para a esquerda, liberando O2 para as células locais",
      "para a direita, prendendo mais O2 na hemoglobina dele",
      "não se desloca, pois o sangue mantém tudo constante",
      "para a direita, formando mais HbO2 dentro dos tecidos",
      "para a esquerda, formando mais HbO2 dentro dos tecidos"
     ],
     "correta": 0,
     "gabarito": "Consumir O2 nos tecidos perturba o equilíbrio, que responde liberando mais O2 do HbO2: deslocamento para a esquerda. Nos pulmões, com O2 abundante, o deslocamento é para a direita, carregando a hemoglobina."
    }
   ],
   "fechamento": "Perturbou, o equilíbrio responde no sentido contrário: concentração, pressão e temperatura têm regra própria."
  },
  {
   "n": 23,
   "tema": "pH, pOH e força de ácidos e bases em solução",
   "cai": "É tema certo: chuva ácida, aquário, piscina, solo, estômago e produtos de limpeza pedem calcular pH a partir da concentração ou interpretar a escala e suas variações de dez em dez.",
   "objetivo": "Calcular pH e pOH de soluções de ácidos e bases fortes e interpretar a escala logarítmica.",
   "fala": [
    "pH é escala logarítmica: cada unidade a menos significa dez vezes mais H+.",
    "Ácido forte: o H+ da solução é a própria concentração do ácido, ajustada pelo número de H.",
    "pH mais pOH dá 14 a 25 °C: achou um, o outro sai de graça."
   ],
   "explicacao": [
    {
     "titulo": "Escala de pH",
     "texto": "pH = −log[H+]. A 25 °C, solução neutra tem [H+] = 10^−7 mol/L e pH 7; ácida, pH menor que 7; básica, maior que 7. Diminuir o pH de 5 para 3 multiplica [H+] por 100. pOH = −log[OH−] e pH + pOH = 14 a 25 °C."
    },
    {
     "titulo": "Ácidos e bases fortes",
     "texto": "Ácido forte ioniza totalmente: HCl 0,01 mol/L gera [H+] = 0,01 = 10^−2 mol/L, pH 2. H2SO4 libera 2 H+ por fórmula na conta escolar. Base forte: NaOH 0,001 mol/L gera [OH−] = 10^−3, pOH 3 e pH 11. Ca(OH)2 libera 2 OH− por fórmula."
    },
    {
     "titulo": "Ácidos fracos e Ka",
     "texto": "Ácido fraco ioniza pouco: a [H+] é bem menor que a concentração do ácido e depende da constante de ionização Ka. Quanto maior o Ka, mais forte o ácido. Vinagre tem pH em torno de 3 mesmo com concentração apreciável de ácido acético, porque só uma fração pequena ioniza."
    }
   ],
   "quadro": [
    "pH = −log[H+] | pOH = −log[OH−]",
    "pH + pOH = 14 (25 °C)",
    "1 unidade de pH = 10× em [H+]",
    "Forte: [H+] = concentração × nº de H"
   ],
   "exemplo": {
    "enunciado": "Calcule o pH de uma solução de HCl 0,001 mol/L e o pH de uma solução de NaOH 0,01 mol/L, a 25 °C.",
    "resolucao": "HCl é forte e monoprótico: [H+] = 0,001 = 10^−3 mol/L, pH = 3. NaOH é base forte: [OH−] = 0,01 = 10^−2 mol/L, pOH = 2. Como pH + pOH = 14, pH = 12. Repare na simetria: concentrações de mesma ordem geram pH igualmente afastados do 7."
   },
   "pegadinhas": [
    "Diluir ácido forte dez vezes sobe o pH em 1 unidade, mas nunca passa de 7 só diluindo com água.",
    "pH 2 é cem vezes mais ácido que pH 4, não o dobro: a escala é logarítmica."
   ],
   "exercicios": [
    {
     "enunciado": "A água de uma piscina tratada inadequadamente apresentou [H+] = 10^−5 mol/L numa medição feita com equipamento de análise de água em laboratório de controle de qualidade. O pH dessa água e seu caráter são:",
     "alternativas": [
      "pH 5, caráter básico para a água da piscina",
      "pH 9, caráter básico para a água da piscina",
      "pH 7, caráter neutro para a água da piscina",
      "pH 9, caráter ácido para a água da piscina",
      "pH 5, caráter ácido para a água da piscina"
     ],
     "correta": 4,
     "gabarito": "pH = −log(10^−5) = 5, abaixo de 7: meio ácido. pH 9 seria o pOH correspondente, não o pH; caráter básico exige pH maior que 7."
    },
    {
     "enunciado": "Um produto de limpeza contém NaOH em concentração de 0,1 mol/L e é vendido com aviso de corrosivo no rótulo, exigindo uso de luvas durante a limpeza pesada de fornos e grelhas engorduradas. O pH desse produto, a 25 °C, é:",
     "alternativas": [
      "pH 13, fortemente básico e corrosivo no uso",
      "pH 1, fortemente ácido e corrosivo no uso dele",
      "pH 7, neutro apesar do aviso no rótulo dele",
      "pH 11, moderadamente básico para limpeza leve",
      "pH 3, moderadamente ácido para limpeza leve"
     ],
     "correta": 0,
     "gabarito": "[OH−] = 0,1 = 10^−1 mol/L, pOH = 1 e pH = 14 − 1 = 13: fortemente básico, coerente com o aviso de corrosivo. pH 1 seria de ácido forte na mesma concentração."
    },
    {
     "enunciado": "A chuva considerada ácida tem pH abaixo de 5,6, e em regiões muito poluídas já se registraram chuvas com pH 4,0, enquanto a chuva limpa fica em torno de pH 5,6 pelo CO2 natural do ar. Comparando pH 4,0 com pH 6,0, a concentração de H+ na chuva de pH 4,0 é:",
     "alternativas": [
      "duas vezes maior que na chuva de pH 6,0 medida",
      "dez vezes maior que na chuva de pH 6,0 medida",
      "vinte vezes maior que na chuva de pH 6,0 medida",
      "cem vezes maior que na chuva de pH 6,0 medida",
      "mil vezes maior que na chuva de pH 6,0 medida"
     ],
     "correta": 3,
     "gabarito": "Cada unidade de pH vale fator 10 em [H+]. De 6,0 para 4,0 são duas unidades: 10 × 10 = 100 vezes mais H+. A escala logarítmica faz diferenças pequenas de pH representarem mudanças grandes de acidez."
    }
   ],
   "fechamento": "pH conta zeros da concentração de H+: achou a potência de dez, achou o pH."
  },
  {
   "n": 24,
   "tema": "Hidrólise de sais, soluções-tampão e titulação",
   "cai": "Aparece com bicarbonato, cloreto de amônio, sangue como tampão, controle de qualidade e titulação ácido-base com indicador, pedindo caráter da solução salina e cálculo de neutralização.",
   "objetivo": "Prever caráter ácido, básico ou neutro de sais, explicar tampões e calcular titulações simples.",
   "fala": [
    "Sal de ácido fraco com base forte deixa a solução básica: o ânion rouba H+ da água.",
    "Tampão é o par ácido fraco com seu sal: ele segura o pH quando entra ácido ou base.",
    "Na titulação, no ponto certo os mols de H+ igualam os mols de OH−."
   ],
   "explicacao": [
    {
     "titulo": "Hidrólise salina",
     "texto": "Íon de ácido fraco ou de base fraca reage com a água. Acetato e carbonato (de ácidos fracos) geram OH−: solução básica. Amônio e íons de metais como Fe3+ (de bases fracas) geram H+: solução ácida. Sal de ácido forte com base forte, como NaCl, não hidrolisa: solução neutra."
    },
    {
     "titulo": "Solução-tampão",
     "texto": "Mistura de ácido fraco com seu sal (ou base fraca com seu sal) mantém o pH quase constante ao adicionar pequenas quantidades de ácido ou base. O sangue é tamponado pelo par H2CO3/HCO3− em pH próximo de 7,4; tampões também controlam fermentações, cosméticos e meios de cultura."
    },
    {
     "titulo": "Titulação",
     "texto": "Adiciona-se solução de concentração conhecida até neutralizar a amostra, com indicador marcando o ponto final. No ponto de equivalência, mols de H+ = mols de OH− (ajustando pelos números de H e OH das fórmulas). Com volume e concentração do titulante, calcula-se a concentração desconhecida."
    }
   ],
   "quadro": [
    "Sal de ácido fraco → solução básica",
    "Sal de base fraca → solução ácida",
    "Tampão: ácido fraco + seu sal",
    "Titulação: mol H+ = mol OH− no ponto final"
   ],
   "exemplo": {
    "enunciado": "Numa titulação, 25 mL de solução de HCl de concentração desconhecida foram neutralizados por 20 mL de NaOH 0,1 mol/L. Qual a concentração do ácido?",
    "resolucao": "Mols de NaOH: 0,1 × 0,020 = 0,002 mol. Na neutralização HCl + NaOH → NaCl + H2O, a proporção é 1:1, logo há 0,002 mol de HCl em 25 mL. Concentração: 0,002/0,025 = 0,08 mol/L. O indicador apenas avisa o ponto final; a conta é de mols."
   },
   "pegadinhas": [
    "NaCl em água é neutro, mas NH4Cl é ácido e Na2CO3 é básico: o caráter vem dos íons fracos.",
    "Tampão segura variações pequenas de pH; despejar ácido forte em excesso esgota o tampão."
   ],
   "exercicios": [
    {
     "enunciado": "O cloreto de amônio, NH4Cl, é usado como fertilizante e em alguns processos industriais, e sua solução aquosa avermelha o papel de tornassol azul durante testes de laboratório escolar. Isso ocorre porque o íon amônio:",
     "alternativas": [
      "libera OH− ao reagir com a água da solução dele",
      "é cátion de base forte e não sofre hidrólise nela",
      "reage com a água liberando H+ e acidificando-a",
      "neutraliza o tornassol e muda sua cor original dele",
      "forma amônia gasosa que escapa da solução testada"
     ],
     "correta": 2,
     "gabarito": "NH4+ é cátion de base fraca (NH4OH) e hidrolisa: NH4+ + H2O ⇌ NH4OH + H+, deixando a solução ácida. O Cl−, de ácido forte, não hidrolisa. Sal de base fraca com ácido forte gera meio ácido."
    },
    {
     "enunciado": "O pH do sangue humano se mantém próximo de 7,4 mesmo com a produção contínua de ácidos pelo metabolismo e a entrada de CO2 vindo dos tecidos durante o exercício físico. Essa estabilidade se deve principalmente à presença, no sangue, de:",
     "alternativas": [
      "ácido clorídrico diluído circulando nos vasos dele",
      "solução-tampão de ácido carbônico e bicarbonato nele",
      "proteínas que funcionam como bases fortes no plasma",
      "água pura, que neutraliza qualquer ácido produzido nele",
      "sais neutros que impedem qualquer variação de pH nele"
     ],
     "correta": 1,
     "gabarito": "O par H2CO3/HCO3− forma um tampão que consome H+ ou OH− adicionados em pequenas quantidades, segurando o pH. Água pura e sais neutros não têm essa capacidade de resistir a variações."
    },
    {
     "enunciado": "Para determinar a acidez de um vinagre, um aluno titulou 10 mL da amostra com solução de NaOH 0,1 mol/L, gastando 12 mL até a viragem do indicador usado no experimento de laboratório. Considerando reação 1:1 entre ácido acético e NaOH, a concentração do ácido no vinagre é:",
     "alternativas": [
      "0,10 mol/L de ácido acético no vinagre analisado",
      "0,083 mol/L de ácido acético no vinagre analisado",
      "1,2 mol/L de ácido acético no vinagre analisado",
      "0,012 mol/L de ácido acético no vinagre analisado",
      "0,12 mol/L de ácido acético no vinagre analisado"
     ],
     "correta": 4,
     "gabarito": "Mols de NaOH: 0,1 × 0,012 = 0,0012 mol, iguais aos mols de ácido em 10 mL. Concentração: 0,0012/0,010 = 0,12 mol/L. Inverter volumes daria 0,083; esquecer de converter mL gera valores dez vezes maiores ou menores."
    }
   ],
   "fechamento": "Íon fraco hidrolisa e decide o pH do sal; tampão segura e titulação mede."
  },
  {
   "n": 25,
   "tema": "Oxirredução e número de oxidação (NOx)",
   "cai": "Aparece em ferrugem, combustão, respiração, fotossíntese, baterias e desinfecção, pedindo identificar quem oxida, quem reduz e calcular NOx em compostos comuns.",
   "objetivo": "Calcular NOx pelas regras básicas e identificar agente oxidante, agente redutor, oxidação e redução.",
   "fala": [
    "Oxidação é perder elétron e o NOx sobe; redução é ganhar elétron e o NOx desce.",
    "Quem oxida é o agente redutor: ele entrega elétron para o outro reduzir.",
    "NOx se calcula com regras fixas e a soma no composto neutro tem que dar zero."
   ],
   "explicacao": [
    {
     "titulo": "Regras de NOx",
     "texto": "Substância simples: NOx zero. Oxigênio em compostos: −2 (exceto peróxidos, −1). Hidrogênio ligado a não metal: +1; ligado a metal, −1. Metais alcalinos +1, alcalinoterrosos +2, alumínio +3, zinco +2, prata +1. A soma dos NOx num composto neutro é zero; num íon, iguala a carga."
    },
    {
     "titulo": "Oxidação e redução",
     "texto": "Oxidação: perda de elétrons, NOx aumenta. Redução: ganho de elétrons, NOx diminui. As duas ocorrem juntas: elétrons perdidos por um são ganhos pelo outro. Na ferrugem, o ferro oxida e o oxigênio reduz; na combustão do metano, o carbono oxida de −4 para +4."
    },
    {
     "titulo": "Agentes oxidante e redutor",
     "texto": "Agente oxidante provoca oxidação no outro e ele mesmo reduz (ganha elétrons): O2, cloro, permanganato, água oxigenada em muitos casos. Agente redutor provoca redução e ele mesmo oxida: metais ativos, carbono, hidrogênio, vitamina C como antioxidante."
    }
   ],
   "quadro": [
    "Oxida: perde e−, NOx sobe",
    "Reduz: ganha e−, NOx desce",
    "Soma dos NOx = carga da espécie",
    "Oxidante reduz; redutor oxida"
   ],
   "exemplo": {
    "enunciado": "Calcule o NOx do enxofre no H2SO4 e do manganês no KMnO4. Na reação Zn + Cu2+ → Zn2+ + Cu, quem oxida e quem reduz?",
    "resolucao": "H2SO4: 2×(+1) + S + 4×(−2) = 0 → S = +6. KMnO4: (+1) + Mn + 4×(−2) = 0 → Mn = +7, NOx alto típico de oxidante forte. Na reação, Zn vai de 0 para +2: oxida, é o agente redutor. Cu2+ vai de +2 para 0: reduz, é o agente oxidante."
   },
   "pegadinhas": [
    "Agente oxidante é quem reduz: o nome indica o efeito no outro, não o que acontece com ele.",
    "NOx de oxigênio em peróxido como H2O2 é −1, exceção que a prova cobra."
   ],
   "exercicios": [
    {
     "enunciado": "Na reação de um prego de ferro mergulhado em solução azul de sulfato de cobre, o prego fica coberto por uma camada avermelhada de cobre metálico e a solução perde a cor azul aos poucos durante o experimento. Nesse processo, o ferro metálico:",
     "alternativas": [
      "oxida, perdendo elétrons para os íons Cu2+ da solução",
      "reduz, ganhando elétrons dos íons Cu2+ da solução nas circunstâncias descritas pelo problema",
      "oxida, ganhando elétrons dos íons Cu2+ da solução",
      "reduz, perdendo elétrons para os íons Cu2+ da solução",
      "não sofre oxirredução, apenas muda de cor no processo"
     ],
     "correta": 0,
     "gabarito": "Fe vai de NOx 0 para Fe2+ em solução: perde elétrons, oxida, e é o agente redutor. Cu2+ ganha esses elétrons e vira cobre metálico avermelhado sobre o prego: redução."
    },
    {
     "enunciado": "O dicromato de potássio, K2Cr2O7, é um oxidante forte usado em análises químicas e já foi empregado em testes de bafômetro, mudando de cor ao reagir com o etanol do ar expirado pelo motorista abordado. O NOx do cromo nesse composto é:",
     "alternativas": [
      "+3, igual ao do íon Cr3+ formado após a reação dele",
      "+4, calculado somando os NOx de potássio e oxigênio",
      "+7, igual ao do manganês no permanganato de potássio",
      "+6, calculado pela soma dos NOx igual a zero no sal",
      "+2, igual ao NOx comum dos metais de transição dele"
     ],
     "correta": 3,
     "gabarito": "2×(+1) + 2×Cr + 7×(−2) = 0 → 2Cr = 12 → Cr = +6. Ao oxidar o etanol, o Cr6+ reduz a Cr3+ verde, e é essa mudança de cor que o teste detectava."
    },
    {
     "enunciado": "Na fotossíntese, 6 CO2 + 6 H2O → C6H12O6 + 6 O2, as plantas produzem glicose e liberam oxigênio usando energia luminosa captada pelas folhas verdes durante o dia. Do ponto de vista da oxirredução, nesse processo o carbono do CO2:",
     "alternativas": [
      "oxida, pois seu NOx aumenta ao formar a glicose",
      "não muda de NOx, pois só muda de molécula no processo",
      "reduz, pois seu NOx diminui ao formar a glicose",
      "oxida, pois perde elétrons para a água da reação",
      "reduz, pois perde elétrons para o oxigênio liberado"
     ],
     "correta": 2,
     "gabarito": "No CO2 o carbono tem NOx +4; na glicose, o NOx médio do carbono é 0: diminuiu, logo reduziu, ganhando elétrons vindos da água, que oxida liberando O2. É o inverso da respiração e da combustão."
    }
   ],
   "fechamento": "NOx subiu, oxidou; NOx desceu, reduziu — e os elétrons perdidos são os ganhos."
  },
  {
   "n": 26,
   "tema": "Pilhas e baterias: eletroquímica espontânea",
   "cai": "Cai com pilha de Daniell, baterias de celular e carro, corrosão e proteção catódica, pedindo ânodo, cátodo, sentido dos elétrons e cálculo de ddp a partir de potenciais.",
   "objetivo": "Montar o raciocínio de uma pilha: ânodo oxida, cátodo reduz, elétrons fluem e ddp é diferença de potenciais.",
   "fala": [
    "Na pilha, o ânodo é onde oxida e de onde os elétrons saem pelo fio.",
    "Elétron anda pelo fio externo; íon anda pela ponte salina e pela solução.",
    "ddp da pilha é potencial de redução do cátodo menos o do ânodo."
   ],
   "explicacao": [
    {
     "titulo": "Pilha de Daniell",
     "texto": "Zinco mergulhado em Zn2+ ligado, por fio e ponte salina, a cobre em Cu2+. O zinco oxida (Zn → Zn2+ + 2 e−) no ânodo, polo negativo, e sua placa corrói. Os elétrons vão pelo fio ao cobre, onde Cu2+ reduz (Cu2+ + 2 e− → Cu) no cátodo, polo positivo, e a placa ganha massa."
    },
    {
     "titulo": "Potenciais e ddp",
     "texto": "Cada semirreação tem potencial-padrão de redução tabelado. Quem tem maior potencial reduz (cátodo); quem tem menor, oxida (ânodo). ddp = Ered(cátodo) − Ered(ânodo). ddp positiva indica processo espontâneo como pilha; quanto maior, maior a tendência de ocorrer."
    },
    {
     "titulo": "Corrosão e proteção",
     "texto": "Ferrugem é uma pilha local: ferro oxida na presença de água e oxigênio. Proteção: pintura, galvanização com zinco (que oxida no lugar do ferro, proteção sacrificial), metais de sacrifício em navios e tubulações, e ligas como aço inoxidável."
    }
   ],
   "quadro": [
    "Ânodo: oxidação, polo − da pilha",
    "Cátodo: redução, polo + da pilha",
    "e− pelo fio: ânodo → cátodo",
    "ddp = Ered cátodo − Ered ânodo"
   ],
   "exemplo": {
    "enunciado": "Dados os potenciais de redução: Cu2+/Cu = +0,34 V e Zn2+/Zn = −0,76 V. Monte a pilha, indique ânodo, cátodo e calcule a ddp.",
    "resolucao": "Maior potencial reduz: cobre é o cátodo (Cu2+ + 2 e− → Cu). Menor potencial oxida: zinco é o ânodo (Zn → Zn2+ + 2 e−). ddp = 0,34 − (−0,76) = 1,10 V. Elétrons fluem do zinco para o cobre pelo fio externo; a placa de zinco perde massa e a de cobre ganha."
   },
   "pegadinhas": [
    "Na pilha o ânodo é negativo; na eletrólise, o ânodo é positivo. O que não muda: ânodo sempre oxida.",
    "Ponte salina não conduz elétrons: ela conduz íons e fecha o circuito mantendo a neutralidade."
   ],
   "exercicios": [
    {
     "enunciado": "Numa pilha montada com eletrodos de zinco e cobre, ligada a uma lâmpada pequena durante uma aula experimental, observa-se que a placa de zinco vai afinando e a de cobre vai engrossando com o uso contínuo da pilha. Isso ocorre porque, nessa pilha:",
     "alternativas": [
      "o cobre oxida e deposita zinco sobre a outra placa",
      "o zinco reduz e deposita cobre sobre a outra placa",
      "ambos os metais oxidam ao mesmo tempo na pilha dela",
      "o zinco oxida no ânodo e o Cu2+ reduz no cátodo dela",
      "os elétrons atravessam a ponte salina entre os copos"
     ],
     "correta": 3,
     "gabarito": "Zinco oxida no ânodo, virando Zn2+ em solução, e a placa afina. Cu2+ reduz no cátodo, depositando cobre metálico, e a placa engrossa. Elétrons vão pelo fio; pela ponte salina vão íons."
    },
    {
     "enunciado": "Considere os potenciais-padrão de redução: Ag+/Ag = +0,80 V e Cu2+/Cu = +0,34 V, tabelados para semicélulas em condições-padrão de laboratório de eletroquímica. Numa pilha montada com prata e cobre, a ddp e o ânodo serão, respectivamente:",
     "alternativas": [
      "1,14 V, com a prata funcionando como ânodo da pilha",
      "0,46 V, com o cobre funcionando como ânodo da pilha",
      "0,46 V, com a prata funcionando como ânodo da pilha",
      "1,14 V, com o cobre funcionando como ânodo da pilha",
      "0,80 V, com a prata funcionando como cátodo da pilha"
     ],
     "correta": 1,
     "gabarito": "Maior potencial reduz: prata é o cátodo. Cobre, de menor potencial, oxida no ânodo. ddp = 0,80 − 0,34 = 0,46 V. Somar os potenciais daria 1,14 V, erro de quem não usa a diferença entre cátodo e ânodo."
    },
    {
     "enunciado": "Cascos de navios e tubulações enterradas costumam receber blocos de zinco ou magnésio presos à estrutura de aço, que vão sendo consumidos ao longo dos anos e precisam ser trocados periodicamente pela equipe de manutenção. Esses blocos protegem o aço porque eles:",
     "alternativas": [
      "formam uma camada impermeável sobre todo o casco dele",
      "oxidam preferencialmente, funcionando como ânodo de sacrifício",
      "reduzem o ferro da ferrugem de volta a ferro metálico",
      "impedem o contato do aço com a água do mar ao redor",
      "aumentam a dureza superficial do aço da estrutura naval"
     ],
     "correta": 1,
     "gabarito": "Zinco e magnésio têm menor potencial de redução que o ferro e oxidam no lugar dele: são ânodos de sacrifício. O aço vira cátodo e não corrói enquanto houver metal de sacrifício para consumir."
    }
   ],
   "fechamento": "Ânodo oxida e manda elétron pelo fio; cátodo recebe e reduz. ddp é a diferença dos potenciais."
  },
  {
   "n": 27,
   "tema": "Eletrólise e leis de Faraday",
   "cai": "Aparece com produção de alumínio e cloro-soda, galvanoplastia, recarga de bateria e eletrólise da água, pedindo produtos nos eletrodos e massa depositada pela carga elétrica.",
   "objetivo": "Prever produtos da eletrólise ígnea e aquosa e calcular massa depositada com as leis de Faraday.",
   "fala": [
    "Eletrólise é o contrário da pilha: energia elétrica forçando reação não espontânea.",
    "No cátodo, quem ganha elétron e reduz é o cátion; no ânodo, o ânion oxida.",
    "Carga manda na massa: mais coulombs, mais mol de elétrons, mais produto."
   ],
   "explicacao": [
    {
     "titulo": "Eletrólise ígnea e aquosa",
     "texto": "Na ígnea, o sal fundido fornece os íons: NaCl fundido gera sódio metálico no cátodo e Cl2 no ânodo. Na aquosa, a água compete: cátions de metais muito ativos (Na+, K+, Ca2+) não descarregam, e forma-se H2; ânions oxigenados como SO4^2− não descarregam, e forma-se O2."
    },
    {
     "titulo": "Eletrodos",
     "texto": "Cátodo é o polo negativo ligado ao gerador: atrai cátions, que reduzem ganhando elétrons. Ânodo é o polo positivo: atrai ânions, que oxidam perdendo elétrons. Ânodo oxida e cátodo reduz, como na pilha; o que muda é o sinal dos polos."
    },
    {
     "titulo": "Leis de Faraday",
     "texto": "A massa depositada é proporcional à carga Q = i × t. Um mol de elétrons carrega cerca de 96 500 C (constante de Faraday). Cálculo: ache os mols de elétrons pela carga, use a proporção da semirreação e converta para massa do produto."
    }
   ],
   "quadro": [
    "Cátodo (−): cátion reduz | Ânodo (+): ânion oxida",
    "Aquosa: Na+, K+ não descarregam, sai H2",
    "Q = i × t; 1 mol e− ≈ 96 500 C",
    "Massa depositada ∝ carga"
   ],
   "exemplo": {
    "enunciado": "Numa galvanoplastia, deposita-se cobre por Cu2+ + 2 e− → Cu com corrente de 2 A durante 965 s. Que massa de cobre é depositada? (Cu = 63,5 g/mol; F = 96 500 C/mol)",
    "resolucao": "Carga: Q = 2 × 965 = 1 930 C. Mols de elétrons: 1 930/96 500 = 0,02 mol. Cada Cu2+ consome 2 elétrons, logo depositam-se 0,01 mol de Cu. Massa: 0,01 × 63,5 = 0,635 g. Dobrar o tempo ou a corrente dobraria a massa depositada."
   },
   "pegadinhas": [
    "Eletrólise aquosa de NaCl não produz sódio metálico: produz H2, Cl2 e NaOH em solução.",
    "Na recarga da bateria do carro, a eletrólise inverte a reação da pilha: é processo forçado pelo alternador."
   ],
   "exercicios": [
    {
     "enunciado": "A indústria cloro-soda eletrolisa solução aquosa concentrada de cloreto de sódio, produzindo gases importantes e uma base muito usada na fabricação de sabão, papel e alumina em plantas industriais brasileiras. Os produtos dessa eletrólise são:",
     "alternativas": [
      "sódio metálico no cátodo e cloro gasoso no ânodo dela",
      "hidrogênio no cátodo, cloro no ânodo e NaOH em solução",
      "oxigênio no cátodo, hidrogênio no ânodo e NaCl sólido",
      "sódio metálico no cátodo e oxigênio gasoso no ânodo dela",
      "hidrogênio no ânodo, cloro no cátodo e HCl em solução"
     ],
     "correta": 1,
     "gabarito": "Na eletrólise aquosa do NaCl, a água reduz no cátodo formando H2 e deixando OH−, que com Na+ forma NaOH; no ânodo, Cl− oxida a Cl2. Sódio metálico só aparece na eletrólise ígnea, sem água."
    },
    {
     "enunciado": "Na eletrólise da água acidulada em aparelho de Hofmann, coletam-se gases nos dois eletrodos durante a passagem de corrente elétrica contínua pela solução diluída de ácido sulfúrico. Os volumes coletados guardam entre si a proporção de:",
     "alternativas": [
      "1 volume de H2 para 2 volumes de O2 coletados nela",
      "volumes iguais de H2 e O2 nos dois eletrodos dela",
      "2 volumes de H2 para 1 volume de O2 coletados nela",
      "3 volumes de H2 para 1 volume de O2 coletados nela",
      "1 volume de H2 para 1 volume de vapor de água nela"
     ],
     "correta": 2,
     "gabarito": "A reação global é 2 H2O → 2 H2 + O2: formam-se 2 mol de H2 para cada 1 mol de O2, e volumes de gases nas mesmas condições seguem a proporção em mol. O H2 aparece no cátodo e o O2 no ânodo."
    },
    {
     "enunciado": "Um banho de prata deposita metal por Ag+ + e− → Ag. Passando uma carga de 9 650 C pela cuba eletrolítica durante o processo de prateação de talheres em oficina especializada, a massa de prata depositada é: (Ag = 108 g/mol; F = 96 500 C/mol)",
     "alternativas": [
      "108 g de prata depositada sobre os talheres banhados",
      "54 g de prata depositada sobre os talheres banhados",
      "5,4 g de prata depositada sobre os talheres banhados",
      "21,6 g de prata depositada sobre os talheres banhados",
      "10,8 g de prata depositada sobre os talheres banhados"
     ],
     "correta": 4,
     "gabarito": "Mols de elétrons: 9 650/96 500 = 0,1 mol. Como cada Ag+ consome 1 elétron, depositam-se 0,1 mol de Ag = 0,1 × 108 = 10,8 g. Usar 1 mol inteiro daria 108 g, dez vezes mais que o correto."
    }
   ],
   "fechamento": "Corrente forçando reação: cátion reduz no cátodo, ânion oxida no ânodo, e Faraday conta a massa."
  },
  {
   "n": 28,
   "tema": "Radioatividade: emissões, meia-vida e aplicações",
   "cai": "Aparece com datação por carbono-14, medicina nuclear, usinas, acidentes e decaimento, pedindo identificar emissões alfa, beta e gama e calcular fração restante após meias-vidas.",
   "objetivo": "Distinguir emissões radioativas, escrever decaimentos e calcular quantidade restante por meia-vida.",
   "fala": [
    "Alfa é núcleo de hélio: pesada e pouco penetrante. Gama é radiação: leve e muito penetrante.",
    "Meia-vida é o tempo para cair pela metade — depois de outra meia-vida, cai a um quarto.",
    "Decaimento muda o elemento: o núcleo se transforma, não é reação química comum."
   ],
   "explicacao": [
    {
     "titulo": "Emissões radioativas",
     "texto": "Alfa (α): núcleo de hélio, 2 prótons e 2 nêutrons; ao emitir, o núcleo perde 4 de massa e 2 de número atômico. Beta (β): elétron emitido quando um nêutron vira próton; massa não muda e Z aumenta 1. Gama (γ): radiação eletromagnética de alta energia, sem massa nem carga, muito penetrante."
    },
    {
     "titulo": "Meia-vida",
     "texto": "Tempo necessário para metade dos núcleos radioativos decair. Após n meias-vidas, resta a fração (1/2)^n da quantidade inicial. A meia-vida é característica de cada isótopo e não muda com temperatura, pressão ou estado químico: carbono-14, cerca de 5 730 anos; iodo-131, cerca de 8 dias."
    },
    {
     "titulo": "Aplicações e riscos",
     "texto": "Datação arqueológica com C-14, exames e tratamentos com radioisótopos, esterilização de materiais, geração de energia em usinas nucleares por fissão do U-235. Radiação ionizante em excesso danifica células e DNA; proteção combina distância, blindagem e menor tempo de exposição."
    }
   ],
   "quadro": [
    "α: A −4, Z −2 | β: A igual, Z +1 | γ: só energia",
    "Resta (1/2)^n após n meias-vidas",
    "C-14: datação, meia-vida ≈ 5 730 anos",
    "Fissão: núcleo pesado se parte liberando energia"
   ],
   "exemplo": {
    "enunciado": "Uma amostra de iodo-131, usado em exames de tireoide, tem meia-vida de 8 dias. Se a atividade inicial corresponde a 80 mg do isótopo, quanto resta após 24 dias?",
    "resolucao": "24 dias são 3 meias-vidas (24/8 = 3). A cada uma, a quantidade cai pela metade: 80 → 40 → 20 → 10 mg. Restam 10 mg, ou seja, (1/2)^3 = 1/8 da quantidade inicial. É essa queda rápida que torna o iodo-131 útil em medicina e exige uso logo após a produção."
   },
   "pegadinhas": [
    "Meia-vida não é o tempo para acabar: após duas meias-vidas resta um quarto, não zero.",
    "Emissão beta não é elétron da eletrosfera: nasce da transformação de nêutron em próton no núcleo."
   ],
   "exercicios": [
    {
     "enunciado": "Um fóssil de madeira encontrado numa escavação contém carbono-14 em quantidade correspondente a 1/8 da encontrada em madeira viva atual, segundo análise de laboratório de datação radiométrica. Sabendo que a meia-vida do C-14 é de cerca de 5 730 anos, a idade aproximada do fóssil é:",
     "alternativas": [
      "5 730 anos, correspondentes a uma meia-vida completa",
      "11 460 anos, correspondentes a duas meias-vidas completas",
      "45 840 anos, correspondentes a oito meias-vidas completas",
      "2 865 anos, correspondentes a meia meia-vida completa",
      "17 190 anos, correspondentes a três meias-vidas completas"
     ],
     "correta": 4,
     "gabarito": "Restar 1/8 significa (1/2)^3: três meias-vidas decorridas. Idade: 3 × 5 730 = 17 190 anos. Multiplicar 5 730 por 8 trataria a fração como número de meias-vidas, erro comum."
    },
    {
     "enunciado": "O urânio-238 decai emitindo uma partícula alfa e se transforma em outro elemento, no início de uma longa série radioativa natural encontrada em rochas antigas da crosta terrestre. O núcleo formado nessa emissão alfa tem:",
     "alternativas": [
      "massa 234 e número atômico 90, o tório-234 formado",
      "massa 238 e número atômico 93, o neptúnio formado",
      "massa 234 e número atômico 92, ainda urânio formado",
      "massa 242 e número atômico 94, o plutônio formado",
      "massa 238 e número atômico 90, o tório-238 formado"
     ],
     "correta": 0,
     "gabarito": "Emissão alfa retira 4 de massa e 2 de Z: 238 − 4 = 234 e 92 − 2 = 90, formando tório-234. Manter Z = 92 seria continuar urânio, o que só ocorre em emissão gama."
    },
    {
     "enunciado": "Em exames de medicina nuclear, escolhem-se radioisótopos de meia-vida curta, como o tecnécio-99m, de cerca de 6 horas, injetado em pequenas quantidades no paciente antes da captação das imagens diagnósticas. A meia-vida curta é vantajosa porque ela:",
     "alternativas": [
      "aumenta a dose de radiação recebida pelo paciente",
      "elimina a necessidade de blindagem no hospital todo",
      "faz o isótopo durar meses dentro do corpo do paciente",
      "reduz a exposição do paciente após o exame realizado",
      "impede que o isótopo emita radiação durante o exame"
     ],
     "correta": 3,
     "gabarito": "Com meia-vida de horas, o isótopo emite o suficiente para formar a imagem e depois decai rapidamente, diminuindo a dose total no paciente. Meia-vida longa manteria a irradiação por muito tempo sem benefício diagnóstico."
    }
   ],
   "fechamento": "Alfa e beta mudam o núcleo, gama só carrega energia, e a meia-vida corta a amostra pela metade a cada ciclo."
  },
  {
   "n": 29,
   "tema": "Química orgânica e hidrocarbonetos",
   "cai": "Aparece com combustíveis, petróleo, gás natural, plásticos e nomenclatura básica, pedindo reconhecer alcanos, alcenos, alcinos e aromáticos e relacionar estrutura a propriedades.",
   "objetivo": "Reconhecer as famílias de hidrocarbonetos, nomear cadeias simples e relacionar tamanho da cadeia a ebulição e uso como combustível.",
   "fala": [
    "Carbono faz quatro ligações e forma cadeias: é a espinha dorsal da orgânica.",
    "Só ligação simples, alcano; uma dupla, alceno; uma tripla, alcino; anel benzênico, aromático.",
    "Cadeia maior, ebulição maior: é assim que a refinaria separa o petróleo."
   ],
   "explicacao": [
    {
     "titulo": "O carbono e as cadeias",
     "texto": "Carbono é tetravalente e forma cadeias abertas ou fechadas, ramificadas ou não, com ligações simples, duplas e triplas. Hidrogênio faz 1 ligação, oxigênio 2, nitrogênio 3. A fórmula estrutural mostra as ligações; a molecular, só os totais de átomos."
    },
    {
     "titulo": "Famílias de hidrocarbonetos",
     "texto": "Alcanos: só ligações simples, CnH2n+2 (metano, etano, propano, butano). Alcenos: uma dupla, CnH2n (eteno, propeno). Alcinos: uma tripla, CnH2n−2 (etino). Aromáticos: anel benzênico (benzeno, tolueno). Cicloalcanos: anel saturado. O prefixo indica carbonos: met 1, et 2, prop 3, but 4, pent 5, hex 6."
    },
    {
     "titulo": "Petróleo e combustíveis",
     "texto": "Destilação fracionada separa o petróleo por faixa de ebulição: gases, gasolina, querosene, diesel, lubrificantes e asfalto. Cadeias maiores fervem mais alto e são mais viscosas. Craqueamento quebra moléculas grandes em menores, aumentando a produção de gasolina."
    }
   ],
   "quadro": [
    "Alcano CnH2n+2 | Alceno CnH2n | Alcino CnH2n−2",
    "met 1, et 2, prop 3, but 4, pent 5, hex 6",
    "Cadeia maior → maior ponto de ebulição",
    "Aromático: anel benzênico"
   ],
   "exemplo": {
    "enunciado": "Classifique e nomeie: CH4, C2H4, C2H2 e C6H6. Qual deles é o principal componente do gás natural e qual é matéria-prima de plásticos como o polietileno?",
    "resolucao": "CH4 é o metano, alcano de 1 carbono e principal componente do gás natural. C2H4 é o eteno, alceno cuja polimerização gera polietileno. C2H2 é o etino, alcino usado em maçaricos. C6H6 é o benzeno, aromático. As fórmulas seguem CnH2n+2, CnH2n, CnH2n−2 e o anel aromático, respectivamente."
   },
   "pegadinhas": [
    "Benzeno não é alceno comum: o anel aromático tem comportamento próprio, mais estável que duplas isoladas.",
    "Butano do botijão e isobutano são isômeros: mesma fórmula C4H10, estruturas e propriedades diferentes."
   ],
   "exercicios": [
    {
     "enunciado": "O gás de cozinha envasado em botijões é formado principalmente por propano e butano liquefeitos sob pressão, enquanto o gás natural encanado é formado principalmente por metano em estado gasoso nas tubulações urbanas. Propano, butano e metano pertencem à família dos:",
     "alternativas": [
      "alcenos, pois possuem uma ligação dupla na cadeia",
      "alcinos, pois possuem uma ligação tripla na cadeia",
      "aromáticos, pois possuem anel benzênico na estrutura",
      "cicloalcanos, pois possuem cadeia fechada saturada",
      "alcanos, pois possuem apenas ligações simples nela"
     ],
     "correta": 4,
     "gabarito": "Metano, propano e butano são hidrocarbonetos saturados de cadeia aberta, só com ligações simples: alcanos, de fórmula CnH2n+2. Não há dupla, tripla, anel benzênico nem cadeia fechada neles."
    },
    {
     "enunciado": "Um hidrocarboneto de fórmula molecular C5H10, usado como matéria-prima em sínteses orgânicas industriais, pode ser um alceno de cadeia aberta ou um composto de cadeia fechada saturada. A fórmula C5H10 indica, em relação ao alcano correspondente, que a molécula possui:",
     "alternativas": [
      "dois hidrogênios a mais que o alcano de 5 carbonos",
      "dois hidrogênios a menos, por uma dupla ou um anel",
      "quatro hidrogênios a menos, por uma ligação tripla",
      "o mesmo número de hidrogênios do alcano de 5 carbonos",
      "seis hidrogênios a menos, por um anel benzênico nela"
     ],
     "correta": 1,
     "gabarito": "Alcano de 5 carbonos é C5H12. C5H10 tem 2 H a menos: uma insaturação, que pode ser uma ligação dupla (alceno) ou um anel (cicloalcano). Tripla tiraria 4 H e anel benzênico, 8 H em relação ao alcano."
    },
    {
     "enunciado": "Na destilação fracionada do petróleo, os componentes são recolhidos em diferentes alturas da torre conforme sua volatilidade, dos gases leves aos resíduos pesados usados em asfalto e lubrificantes industriais. No topo da torre, recolhem-se os componentes de:",
     "alternativas": [
      "maior cadeia carbônica e maior ponto de ebulição",
      "maior viscosidade e maior densidade entre todos eles",
      "cadeia aromática e maior ponto de fusão entre todos",
      "maior massa molar e menor volatilidade entre todos",
      "menor cadeia carbônica e menor ponto de ebulição"
     ],
     "correta": 4,
     "gabarito": "Componentes leves, de cadeia menor, fervem mais baixo, sobem como vapor e condensam no topo. Os pesados, de cadeia longa e ebulição alta, ficam nas partes baixas da torre e no resíduo."
    }
   ],
   "fechamento": "Família se lê pela ligação: simples, dupla, tripla ou anel aromático — e o prefixo conta os carbonos."
  },
  {
   "n": 30,
   "tema": "Funções orgânicas oxigenadas",
   "cai": "É o coração da orgânica no ENEM: álcool, fenol, éter, aldeído, cetona, ácido carboxílico e éster aparecem em alimentos, remédios, perfumes e combustíveis, pedindo reconhecer o grupo funcional.",
   "objetivo": "Identificar grupos funcionais oxigenados pela estrutura e relacionar cada função a exemplos e propriedades.",
   "fala": [
    "Função orgânica é o grupo que manda no comportamento da molécula: ache o grupo, achou a função.",
    "OH ligado a carbono saturado é álcool; OH no anel benzênico é fenol. Não confunda.",
    "Ácido carboxílico tem COOH; éster tem COO entre carbonos; aldeído termina em CHO."
   ],
   "explicacao": [
    {
     "titulo": "Álcool, fenol e éter",
     "texto": "Álcool: OH ligado a carbono saturado (etanol, metanol, glicerol). Fenol: OH ligado diretamente ao anel benzênico, caráter ácido fraco. Éter: oxigênio entre dois carbonos, R−O−R (éter etílico, usado como solvente). Álcoois fazem pontes de hidrogênio e fervem mais alto que éteres de massa parecida."
    },
    {
     "titulo": "Aldeído e cetona",
     "texto": "Ambos têm carbonila C=O. No aldeído, a carbonila está na ponta da cadeia, ligada a hidrogênio: formaldeído (formol), acetaldeído. Na cetona, está entre dois carbonos: propanona (acetona), solvente de esmaltes. Aldeídos oxidam com facilidade a ácidos; cetonas resistem mais."
    },
    {
     "titulo": "Ácido carboxílico e éster",
     "texto": "Ácido carboxílico tem grupo COOH: ácido acético do vinagre, ácido cítrico das frutas. Éster tem COO ligando cadeia ao oxigênio: acetato de etila e os ésteres de frutas que dão aroma a balas e perfumes. Gorduras e óleos são ésteres de glicerol com ácidos graxos."
    }
   ],
   "quadro": [
    "Álcool R−OH | Fenol OH no anel | Éter R−O−R",
    "Aldeído −CHO na ponta | Cetona C=O no meio",
    "Ácido carboxílico −COOH | Éster −COO−",
    "OH e COOH fazem ponte de hidrogênio"
   ],
   "exemplo": {
    "enunciado": "Identifique a função de cada substância: CH3CH2OH, CH3COOH, CH3COCH3, CH3CHO e CH3COOCH2CH3.",
    "resolucao": "CH3CH2OH é etanol, álcool. CH3COOH é ácido acético, ácido carboxílico. CH3COCH3 é propanona, cetona, com C=O entre carbonos. CH3CHO é etanal, aldeído, com CHO na ponta. CH3COOCH2CH3 é acetato de etila, éster. O grupo funcional decide a classificação, não o tamanho da cadeia."
   },
   "pegadinhas": [
    "Fenol não é álcool aromático qualquer: OH direto no anel muda acidez e reatividade.",
    "Éter e álcool de mesma fórmula são isômeros de função: C2H6O pode ser etanol ou éter dimetílico."
   ],
   "exercicios": [
    {
     "enunciado": "O vinagre contém ácido acético, o esmalte é removido com acetona e o aroma de banana de balas vem de um éster chamado acetato de isoamila, usado como aromatizante na indústria de alimentos. As funções orgânicas dessas três substâncias são, respectivamente:",
     "alternativas": [
      "ácido carboxílico, cetona e éster, nessa ordem citada",
      "álcool, aldeído e éter, nessa ordem citada no texto considerando apenas o fenômeno observado ali",
      "ácido carboxílico, aldeído e éter, nessa ordem citada",
      "fenol, cetona e ácido carboxílico, nessa ordem citada",
      "éster, cetona e ácido carboxílico, nessa ordem citada"
     ],
     "correta": 0,
     "gabarito": "Ácido acético tem COOH: ácido carboxílico. Acetona é propanona, C=O entre carbonos: cetona. Acetato de isoamila tem COO entre cadeias: éster, função típica de aromas frutais."
    },
    {
     "enunciado": "O etanol e o éter dimetílico têm a mesma fórmula molecular C2H6O, mas o etanol ferve a 78 °C e se mistura totalmente com água, enquanto o éter ferve abaixo de 0 °C e é gás nas condições ambientes comuns. Essa diferença ocorre porque o etanol:",
     "alternativas": [
      "tem massa molar maior que a do éter dimetílico citado",
      "possui grupo OH, formando pontes de hidrogênio fortes",
      "possui ligação dupla entre carbono e oxigênio na cadeia",
      "é um ácido carboxílico fraco em solução aquosa diluída",
      "forma íons ao se dissolver em água nas condições comuns"
     ],
     "correta": 1,
     "gabarito": "Mesma fórmula e mesma massa molar: a diferença é o grupo OH do álcool, que faz pontes de hidrogênio entre moléculas e com a água, elevando a ebulição e a solubilidade. O éter não tem OH e só interage fracamente."
    },
    {
     "enunciado": "O formol usado na conservação de peças anatômicas é solução aquosa de formaldeído, e o cheiro característico de amêndoas em alguns produtos vem do benzaldeído, empregado como aromatizante. Formaldeído e benzaldeído pertencem à função:",
     "alternativas": [
      "cetona, pois têm carbonila entre dois carbonos neles",
      "álcool, pois têm grupo OH ligado a carbono saturado",
      "ácido carboxílico, pois têm grupo COOH na estrutura",
      "éter, pois têm oxigênio entre dois carbonos da cadeia",
      "aldeído, pois têm grupo CHO na extremidade da cadeia"
     ],
     "correta": 4,
     "gabarito": "Ambos têm o grupo −CHO na ponta: são aldeídos. Cetona teria C=O entre carbonos; ácido carboxílico teria COOH; álcool e éter não têm carbonila."
    }
   ],
   "fechamento": "Ache o grupo funcional e a função se revela: OH, CHO, C=O, COOH ou COO."
  },
  {
   "n": 31,
   "tema": "Funções nitrogenadas, haletos e reconhecimento em moléculas reais",
   "cai": "Aparece com cafeína, nicotina, aminoácidos, medicamentos, corantes e agrotóxicos, pedindo identificar amina, amida, nitrila, haleto e grupos mistos numa mesma estrutura.",
   "objetivo": "Reconhecer amina, amida, nitrila e haleto orgânico e identificar vários grupos numa molécula complexa.",
   "fala": [
    "Nitrogênio ligado a carbono sem carbonila vizinha é amina: caráter básico.",
    "Amida é nitrogênio colado numa carbonila: é a ligação das proteínas.",
    "Molécula grande se lê por partes: circule cada grupo funcional separadamente."
   ],
   "explicacao": [
    {
     "titulo": "Amina e amida",
     "texto": "Amina: nitrogênio ligado a carbonos ou hidrogênios, como a metilamina e a anilina; caráter básico, reage com ácidos formando sais. Amida: nitrogênio ligado ao carbono da carbonila, como a ureia e a ligação peptídica das proteínas. Amidas são bem menos básicas que aminas."
    },
    {
     "titulo": "Nitrila, haleto e nitrocomposto",
     "texto": "Nitrila tem grupo C≡N na ponta da cadeia. Haleto orgânico tem halogênio (F, Cl, Br, I) ligado a carbono: clorofórmio, PVC como polímero clorado, gases refrigerantes. Nitrocomposto tem grupo NO2 ligado a carbono, como o TNT. Cada grupo muda reatividade, polaridade e toxicidade."
    },
    {
     "titulo": "Moléculas polifuncionais",
     "texto": "Substâncias reais misturam funções: aminoácido tem amina e ácido carboxílico; cafeína tem amidas e aminas em anéis; aspirina tem ácido carboxílico e éster; paracetamol tem fenol e amida. A questão pede listar grupos: identifique um de cada vez, sem se assustar com o tamanho da estrutura."
    }
   ],
   "quadro": [
    "Amina: N ligado a C, básica",
    "Amida: N ligado a C=O",
    "Haleto: halogênio ligado a carbono",
    "Aminoácido: amina + ácido carboxílico"
   ],
   "exemplo": {
    "enunciado": "A glicina, aminoácido mais simples, tem fórmula H2N−CH2−COOH. A ureia, usada como fertilizante, é O=C(NH2)2. Identifique as funções presentes em cada uma.",
    "resolucao": "A glicina tem grupo amina (−NH2) e grupo ácido carboxílico (−COOH): é um aminoácido, molécula polifuncional. A ureia tem carbonila ligada a dois nitrogênios: é uma diamida. Repare que nitrogênio ao lado de C=O indica amida, enquanto nitrogênio ligado só a carbono e hidrogênio indica amina."
   },
   "pegadinhas": [
    "Amida não é amina com oxigênio qualquer: o N precisa estar ligado ao carbono da carbonila.",
    "Fenol e álcool podem coexistir com outras funções: conte cada grupo separadamente."
   ],
   "exercicios": [
    {
     "enunciado": "A anilina é matéria-prima de corantes e tem um grupo −NH2 ligado diretamente ao anel benzênico, enquanto a acetamida, usada em sínteses, tem o nitrogênio ligado ao carbono de uma carbonila. As funções da anilina e da acetamida são, respectivamente:",
     "alternativas": [
      "amida e amina, nessa ordem citada no enunciado dela",
      "amina e amida, nessa ordem citada no enunciado dela",
      "nitrila e amina, nessa ordem citada no enunciado dela",
      "amina e nitrila, nessa ordem citada no enunciado dela",
      "fenol e amida, nessa ordem citada no enunciado dela"
     ],
     "correta": 1,
     "gabarito": "Anilina tem −NH2 sem carbonila vizinha: amina aromática. Acetamida tem N ligado a C=O: amida. Fenol exigiria OH no anel, e nitrila exigiria C≡N, ausentes nas duas estruturas."
    },
    {
     "enunciado": "O PVC, plástico de tubos e esquadrias, é formado por unidades repetidas que contêm cloro ligado à cadeia carbônica, e o clorofórmio já foi usado como anestésico em cirurgias antigas. PVC e clorofórmio são classificados, quanto à função orgânica, como:",
     "alternativas": [
      "aminas, pois contêm nitrogênio ligado a carbono neles",
      "fenóis, pois contêm OH ligado a anel benzênico neles",
      "ésteres, pois contêm grupo COO entre carbonos neles",
      "haletos orgânicos, pois contêm halogênio ligado a carbono",
      "ácidos carboxílicos, pois contêm grupo COOH neles"
     ],
     "correta": 3,
     "gabarito": "Cloro ligado a carbono define haleto orgânico, tanto na unidade do PVC quanto no clorofórmio, CHCl3. Não há nitrogênio, OH fenólico, COO nem COOH nessas estruturas."
    },
    {
     "enunciado": "A aspirina, ácido acetilsalicílico, alivia dor e febre e sua estrutura contém um anel benzênico com dois grupos vizinhos: um −COOH e um grupo −OCOCH3 ligado ao anel aromático da molécula do medicamento. As funções presentes na aspirina são:",
     "alternativas": [
      "ácido carboxílico e éster, presentes na mesma molécula",
      "álcool e cetona, presentes na mesma molécula do remédio",
      "fenol e aldeído, presentes na mesma molécula do remédio",
      "amina e amida, presentes na mesma molécula do remédio",
      "éter e ácido carboxílico, presentes na mesma molécula"
     ],
     "correta": 0,
     "gabarito": "O grupo −COOH é ácido carboxílico e o grupo −OCOCH3 é éster: a aspirina é polifuncional. Não há OH livre de fenol ou álcool, nem nitrogênio de amina ou amida na estrutura."
    }
   ],
   "fechamento": "Nitrogênio sem carbonila é amina, com carbonila é amida, e molécula real se lê grupo por grupo."
  },
  {
   "n": 32,
   "tema": "Isomeria plana: cadeia, posição, função e tautomeria",
   "cai": "Cai pedindo contar isômeros de fórmula dada, distinguir isômeros de cadeia, posição e função, e reconhecer tautomeria em casos como ceto-enol, com estruturas desenhadas ou descritas.",
   "objetivo": "Reconhecer e contar isômeros planos, classificando o tipo de isomeria entre estruturas de mesma fórmula molecular.",
   "fala": [
    "Isômeros têm a mesma fórmula molecular e estruturas diferentes: propriedades diferentes.",
    "Mesma função, cadeia diferente: isomeria de cadeia. Grupo em outro carbono: de posição.",
    "Função diferente com mesma fórmula, como álcool e éter: isomeria de função."
   ],
   "explicacao": [
    {
     "titulo": "O que é isomeria",
     "texto": "Isômeros são compostos com mesma fórmula molecular e arranjos diferentes de átomos, logo propriedades físicas e químicas distintas. A isomeria plana aparece escrevendo as estruturas no papel; a espacial, que vem na próxima aula, depende da orientação no espaço."
    },
    {
     "titulo": "Cadeia, posição e função",
     "texto": "De cadeia: mesmo grupo funcional, esqueleto diferente (butano e isobutano). De posição: mesmo esqueleto e função, grupo ou insaturação em carbono diferente (1-propanol e 2-propanol; 1-buteno e 2-buteno). De função: grupos funcionais diferentes (etanol e éter dimetílico; propanal e propanona)."
    },
    {
     "titulo": "Tautomeria e metameria",
     "texto": "Tautomeria é equilíbrio entre isômeros que se interconvertem, clássico ceto-enol: a forma cetona e a forma enol coexistem, com predomínio da cetona. Metameria é isomeria de posição do heteroátomo em éteres, aminas e ésteres, como éter etil-metílico e éter propílico de mesma fórmula."
    }
   ],
   "quadro": [
    "Mesma fórmula molecular, estrutura diferente",
    "Cadeia: esqueleto | Posição: lugar do grupo",
    "Função: grupo funcional diferente",
    "Tautomeria: isômeros em equilíbrio, ceto-enol"
   ],
   "exemplo": {
    "enunciado": "Escreva os isômeros de fórmula C3H8O e classifique a relação entre eles.",
    "resolucao": "Há três: 1-propanol (CH3CH2CH2OH), 2-propanol (CH3CHOHCH3) e éter etil-metílico (CH3OCH2CH3). Entre os dois propanóis há isomeria de posição do OH. Entre qualquer propanol e o éter há isomeria de função, álcool versus éter. Todos têm C3H8O, mas fervem a temperaturas bem diferentes."
   },
   "pegadinhas": [
    "Mesma fórmula estrutural desenhada virada ou espelhada no papel não é isômero novo: é a mesma molécula.",
    "Contar isômeros exige testar cadeia reta e ramificada antes de mudar a posição do grupo."
   ],
   "exercicios": [
    {
     "enunciado": "O butano usado no gás de cozinha e o isobutano usado como propelente em aerossóis têm ambos fórmula molecular C4H10, mas estruturas e pontos de ebulição diferentes entre si nas condições ambientes. A relação entre butano e isobutano é de isomeria de:",
     "alternativas": [
      "função, pois pertencem a funções orgânicas distintas",
      "posição, pois o grupo funcional muda de carbono neles",
      "cadeia, pois o esqueleto carbônico é diferente neles",
      "tautomeria, pois se interconvertem em equilíbrio neles",
      "compensação, pois o heteroátomo muda de lugar neles"
     ],
     "correta": 2,
     "gabarito": "Ambos são alcanos, sem grupo funcional: o butano tem cadeia reta e o isobutano, cadeia ramificada. Mesmo tipo de composto, esqueletos diferentes: isomeria de cadeia."
    },
    {
     "enunciado": "O propanal, de cheiro forte, e a propanona, a acetona removedora de esmalte, têm a mesma fórmula molecular C3H6O, mas comportamentos químicos bem diferentes em reações de oxidação comuns de laboratório. A isomeria entre propanal e propanona é de:",
     "alternativas": [
      "cadeia, pois os esqueletos carbônicos são diferentes",
      "posição, pois a carbonila muda de lugar na cadeia deles",
      "tautomeria, pois estão em equilíbrio ceto-enol entre si",
      "metameria, pois o heteroátomo muda de posição neles",
      "função, pois um é aldeído e o outro é cetona neles"
     ],
     "correta": 4,
     "gabarito": "Propanal é aldeído (CHO na ponta) e propanona é cetona (C=O no meio): funções diferentes com a mesma fórmula, isomeria de função. Não é só posição, porque a classe do composto muda."
    },
    {
     "enunciado": "Considerando apenas isômeros planos de cadeia aberta, o número de compostos diferentes com fórmula molecular C4H10, hidrocarboneto saturado presente em frações leves do petróleo e do gás natural processado, é igual a:",
     "alternativas": [
      "1 composto apenas, o butano de cadeia reta comum",
      "2 compostos, butano e isobutano de cadeia ramificada",
      "3 compostos, incluindo um cicloalcano de quatro carbonos",
      "4 compostos, incluindo dois alcenos de cadeia aberta",
      "5 compostos, incluindo um alcino de cadeia ramificada"
     ],
     "correta": 1,
     "gabarito": "C4H10 é alcano: só há butano (cadeia reta) e isobutano (ramificado). Cicloalcano seria C4H8, alceno C4H8 e alcino C4H6: fórmulas diferentes, fora da contagem pedida."
    }
   ],
   "fechamento": "Mesma fórmula, estrutura diferente: cadeia, posição ou função dizem onde está a diferença."
  },
  {
   "n": 33,
   "tema": "Isomeria espacial: geométrica (cis-trans) e óptica",
   "cai": "Aparece com gorduras cis e trans, fármacos quirais como talidomida e limoneno, e atividade óptica, pedindo reconhecer carbono assimétrico e condição para isomeria geométrica.",
   "objetivo": "Reconhecer isomeria cis-trans em duplas e carbono quiral, relacionando estrutura espacial a propriedades e atividade biológica.",
   "fala": [
    "Dupla ligação não gira: grupos do mesmo lado é cis, lados opostos é trans.",
    "Carbono com quatro grupos diferentes é quiral: a molécula e o espelho não se sobrepõem.",
    "Enantiômeros têm as mesmas propriedades comuns, mas agem diferente no corpo e na luz polarizada."
   ],
   "explicacao": [
    {
     "titulo": "Isomeria geométrica",
     "texto": "Exige ligação dupla (ou anel) com dois grupos diferentes em cada carbono da dupla, impedindo rotação. Cis: grupos de referência do mesmo lado; trans: lados opostos. Gorduras trans industriais, de hidrogenação parcial de óleos, associam-se a risco cardiovascular, diferente das cis naturais."
    },
    {
     "titulo": "Carbono assimétrico e quiralidade",
     "texto": "Carbono ligado a quatro grupos diferentes é assimétrico ou quiral. A molécula não se sobrepõe à sua imagem no espelho, formando um par de enantiômeros. Aminoácidos naturais são em geral da série L, e enzimas distinguem enantiômeros como mão direita e esquerda."
    },
    {
     "titulo": "Atividade óptica",
     "texto": "Enantiômeros desviam o plano da luz polarizada em sentidos opostos: dextrogiro (+) e levogiro (−). Mistura racêmica, com quantidades iguais dos dois, é opticamente inativa. Fármacos quirais podem ter um enantiômero terapêutico e outro inativo ou prejudicial, caso histórico da talidomida."
    }
   ],
   "quadro": [
    "Cis: mesmo lado | Trans: lados opostos da dupla",
    "Carbono quiral: 4 grupos diferentes",
    "Enantiômeros: espelhos não sobreponíveis",
    "Racêmico: mistura igual, inativo na luz"
   ],
   "exemplo": {
    "enunciado": "O 2-buteno, CH3−CH=CH−CH3, tem isômeros cis e trans, mas o 1-buteno, CH2=CH−CH2−CH3, não. Explique. O ácido lático, CH3−CHOH−COOH, tem enantiômeros?",
    "resolucao": "No 2-buteno, cada carbono da dupla tem grupos diferentes (CH3 e H), e a dupla impede rotação: cis tem os CH3 do mesmo lado, trans em lados opostos. No 1-buteno, um carbono da dupla tem dois hidrogênios iguais, e trocar lados não gera molécula nova. No ácido lático, o carbono central liga CH3, OH, H e COOH, quatro grupos diferentes: é quiral e tem um par de enantiômeros."
   },
   "pegadinhas": [
    "Carbono com dois grupos iguais não é quiral, mesmo estando no meio da cadeia.",
    "Cis-trans exige grupos diferentes nos dois carbonos da dupla; CH2= na ponta elimina a isomeria geométrica."
   ],
   "exercicios": [
    {
     "enunciado": "Rótulos de alimentos destacam a ausência de gordura trans, formada na hidrogenação parcial de óleos vegetais para fabricar margarinas sólidas e produtos de confeitaria industrial. A gordura trans difere da gordura cis natural porque, em torno da ligação dupla, os grupos da cadeia estão:",
     "alternativas": [
      "do mesmo lado, como ocorre nos óleos vegetais naturais",
      "ligados por ligação tripla em vez de ligação dupla nela",
      "em lados opostos, deixando a cadeia mais esticada nela",
      "separados por um anel benzênico no meio da cadeia dela",
      "ligados a um carbono assimétrico no meio da cadeia dela"
     ],
     "correta": 2,
     "gabarito": "Na configuração trans, os grupos em torno da dupla ficam em lados opostos e a cadeia fica mais reta, empacotando melhor e solidificando mais fácil. Na cis natural, ficam do mesmo lado e a cadeia dobra."
    },
    {
     "enunciado": "O limoneno de um enantiômero tem cheiro de laranja e o outro, de limão, embora tenham a mesma fórmula e as mesmas propriedades físicas comuns medidas em laboratório de análise de fragrâncias naturais. Essa diferença de cheiro ocorre porque os enantiômeros:",
     "alternativas": [
      "interagem de modo diferente com receptores quirais do olfato",
      "têm massas molares diferentes entre si na estrutura deles",
      "pertencem a funções orgânicas diferentes entre si neles",
      "têm números diferentes de carbonos assimétricos neles",
      "são isômeros de cadeia com esqueletos diferentes neles"
     ],
     "correta": 0,
     "gabarito": "Enantiômeros têm mesma fórmula, massa e função, mas são imagens especulares não sobreponíveis. Receptores do olfato, feitos de proteínas quirais, distinguem as duas formas e geram percepções diferentes."
    },
    {
     "enunciado": "Um composto orgânico tem um carbono ligado aos grupos −H, −OH, −CH3 e −CH2CH3, todos diferentes entre si, no centro de sua estrutura molecular desenhada no quadro durante a aula de isomeria espacial. Sobre esse composto, é correto afirmar que ele:",
     "alternativas": [
      "não apresenta isomeria espacial de nenhum tipo conhecido",
      "apresenta isomeria geométrica cis-trans nesse carbono dele",
      "é opticamente inativo em qualquer amostra pura dele obtida",
      "possui carbono quiral e pode existir como par de enantiômeros",
      "possui carbono quiral, mas sem imagem especular distinta"
     ],
     "correta": 3,
     "gabarito": "Quatro grupos diferentes num carbono definem centro quiral: a molécula e sua imagem no espelho são enantiômeros não sobreponíveis, com atividade óptica oposta. Cis-trans é isomeria de dupla ligação ou anel, não desse carbono saturado."
    }
   ],
   "fechamento": "Dupla travada gera cis e trans; carbono com quatro grupos diferentes gera enantiômeros."
  },
  {
   "n": 34,
   "tema": "Reações orgânicas: combustão, adição, substituição e eliminação",
   "cai": "Cai com queima de combustíveis, hidrogenação de óleos, halogenação, produção de plásticos e desidratação de álcoois, pedindo tipo de reação e produto formado a partir do reagente.",
   "objetivo": "Reconhecer combustão, adição, substituição e eliminação e prever produtos em casos clássicos.",
   "fala": [
    "Dupla ligação é ponto de ataque: adição quebra a dupla e pendura grupos novos.",
    "Alcano e aromático reagem por substituição: um hidrogênio sai e outro grupo entra.",
    "Eliminação é o caminho inverso da adição: sai uma molécula pequena e nasce a dupla."
   ],
   "explicacao": [
    {
     "titulo": "Combustão orgânica",
     "texto": "Com oxigênio suficiente, composto orgânico com C, H e O queima formando CO2 e H2O e liberando energia. Com oxigênio insuficiente, forma CO ou fuligem. É a reação de motores, fogões e respiração celular, e base dos cálculos de emissão de CO2 por combustível."
    },
    {
     "titulo": "Adição",
     "texto": "Moléculas com dupla ou tripla adicionam reagentes rompendo a insaturação: hidrogenação de alcenos e óleos (H2 com catalisador), halogenação com Br2 (descolore água de bromo, teste de insaturação), hidratação de alceno formando álcool e polimerização por adição de eteno a polietileno."
    },
    {
     "titulo": "Substituição e eliminação",
     "texto": "Substituição troca um átomo ou grupo por outro: halogenação de alcanos sob luz, nitração e sulfonação do benzeno, hidrólise de éster. Eliminação retira molécula pequena e forma insaturação: desidratação intramolecular do etanol gera eteno; desidratação intermolecular de álcoois gera éter."
    }
   ],
   "quadro": [
    "Combustão completa: CO2 + H2O",
    "Adição: quebra dupla, pendura grupos",
    "Substituição: troca H por outro grupo",
    "Eliminação: sai molécula pequena, nasce dupla"
   ],
   "exemplo": {
    "enunciado": "Classifique: (a) eteno + H2 → etano com catalisador; (b) metano + Cl2 sob luz → clorometano + HCl; (c) etanol aquecido com ácido → eteno + água.",
    "resolucao": "(a) Adição: o H2 se soma à dupla do eteno, gerando etano saturado — é a hidrogenação. (b) Substituição: um H do metano é trocado por Cl, formando HCl como subproduto. (c) Eliminação: o etanol perde água e forma a dupla do eteno, desidratação intramolecular. Cada tipo se reconhece pelo destino da insaturação e dos grupos."
   },
   "pegadinhas": [
    "Benzeno prefere substituição a adição: manter o anel aromático é energeticamente vantajoso.",
    "Água de bromo descolorida indica insaturação: adição de Br2 à dupla ou tripla ligação."
   ],
   "exercicios": [
    {
     "enunciado": "Óleos vegetais líquidos são transformados em margarina sólida por reação com hidrogênio gasoso na presença de catalisador metálico, em processo industrial controlado de temperatura e pressão dentro de reatores fechados. Essa transformação é uma reação de:",
     "alternativas": [
      "substituição, trocando hidrogênios por grupos novos",
      "eliminação, retirando água das cadeias do óleo vegetal",
      "combustão, queimando parcialmente o óleo com hidrogênio",
      "hidrólise, quebrando ésteres do óleo com água quente",
      "adição, hidrogenando as duplas ligações do óleo vegetal"
     ],
     "correta": 4,
     "gabarito": "O H2 se adiciona às duplas ligações dos ácidos graxos insaturados, saturando as cadeias e elevando o ponto de fusão: hidrogenação, reação de adição. Hidrólise quebraria os ésteres e não solidificaria o óleo desse jeito."
    },
    {
     "enunciado": "Ao borbulhar um gás desconhecido em água de bromo, de cor castanha, a solução descolora rapidamente durante um teste de identificação feito em laboratório de química orgânica escolar. Esse resultado indica que o gás provavelmente é um:",
     "alternativas": [
      "alcano saturado, como o metano do gás natural comum",
      "alceno insaturado, como o eteno de origem petroquímica",
      "gás carbônico, produto comum de combustões completas",
      "gás oxigênio, liberado na decomposição de peróxidos",
      "alcano ramificado, como o isobutano de aerossóis comuns"
     ],
     "correta": 1,
     "gabarito": "Br2 se adiciona à dupla ligação do alceno, formando dibrometo incolor e descolorindo a solução: teste clássico de insaturação. Alcanos, CO2 e O2 não reagem assim com água de bromo nas condições do teste."
    },
    {
     "enunciado": "O etanol pode ser desidratado em condições diferentes: a quente com ácido concentrado gera eteno gasoso, matéria-prima de plásticos; em condição mais branda, duas moléculas de etanol geram éter etílico e água. A formação de eteno a partir do etanol é reação de:",
     "alternativas": [
      "adição de água à dupla ligação do etanol aquecido",
      "substituição do OH por hidrogênio no etanol aquecido",
      "eliminação de água com formação de dupla ligação nele",
      "oxidação do etanol a ácido acético no meio aquecido",
      "polimerização do etanol em cadeia longa de carbonos"
     ],
     "correta": 2,
     "gabarito": "Retirar H2O de uma única molécula de etanol criando a dupla C=C do eteno é eliminação, desidratação intramolecular. A formação de éter entre duas moléculas é o caminho intermolecular, em condição mais branda."
    }
   ],
   "fechamento": "Dupla recebe adição, saturado e aromático substituem, e eliminação cria a dupla de volta."
  },
  {
   "n": 35,
   "tema": "Oxidação de álcoois, esterificação e saponificação",
   "cai": "Aparece com vinagre a partir do vinho, bafômetro, aromas de ésteres, fabricação de sabão e biodiesel, pedindo produto de oxidação, reação de esterificação e hidrólise básica de gorduras.",
   "objetivo": "Prever produtos da oxidação de álcoois, montar esterificação e explicar saponificação e ação do sabão.",
   "fala": [
    "Álcool primário oxida a aldeído e depois a ácido: é o vinho virando vinagre.",
    "Álcool mais ácido carboxílico, com ácido catalisando, vira éster e água.",
    "Sabão nasce de gordura com base forte: saponificação gera sal de ácido graxo e glicerol."
   ],
   "explicacao": [
    {
     "titulo": "Oxidação de álcoois",
     "texto": "Álcool primário oxida a aldeído e, com oxidante em excesso, a ácido carboxílico: etanol → etanal → ácido acético. Álcool secundário oxida a cetona. Álcool terciário resiste à oxidação branda. O bafômetro clássico usa dicromato que muda de cor ao oxidar o etanol do ar expirado."
    },
    {
     "titulo": "Esterificação e hidrólise",
     "texto": "Ácido carboxílico + álcool ⇌ éster + água, com catalisador ácido e equilíbrio: retirar água ou usar excesso de um reagente aumenta o rendimento. A hidrólise ácida faz o caminho inverso. Ésteres de cadeia curta têm aroma frutal e são usados em balas, perfumes e solventes."
    },
    {
     "titulo": "Saponificação e sabão",
     "texto": "Gordura ou óleo (éster de glicerol) + base forte a quente → sabão (sal de ácido graxo) + glicerol. A molécula do sabão tem cabeça polar e cauda apolar: forma micelas que envolvem a gordura e permitem enxaguar com água. Biodiesel é produzido por transesterificação de óleos com metanol ou etanol."
    }
   ],
   "quadro": [
    "Álcool 1º → aldeído → ácido carboxílico",
    "Álcool 2º → cetona",
    "Ácido + álcool ⇌ éster + água",
    "Gordura + base → sabão + glicerol"
   ],
   "exemplo": {
    "enunciado": "Escreva a esterificação entre ácido acético e etanol e a saponificação simplificada de uma gordura com NaOH, indicando os produtos.",
    "resolucao": "Esterificação: CH3COOH + CH3CH2OH ⇌ CH3COOCH2CH3 + H2O, formando acetato de etila, éster de aroma frutal, em equilíbrio catalisado por ácido. Saponificação: gordura (triéster de glicerol) + 3 NaOH → 3 sais de ácidos graxos (sabão) + glicerol. Na primeira, forma-se éster; na segunda, o éster é quebrado pela base."
   },
   "pegadinhas": [
    "Esterificação é equilíbrio: sem retirar água, a reação não vai até o fim.",
    "Sabão em água dura, rica em Ca2+ e Mg2+, forma precipitados e perde eficiência; detergentes sintéticos resistem melhor."
   ],
   "exercicios": [
    {
     "enunciado": "Vinho deixado aberto azeda com o tempo porque bactérias acéticas oxidam o etanol em presença de oxigênio do ar, transformando a bebida em vinagre usado como tempero e conservante de alimentos em conservas caseiras. O produto final dessa oxidação é o:",
     "alternativas": [
      "ácido acético, formado pela oxidação completa do etanol",
      "etanal apenas, sem oxidação posterior no vinho aberto",
      "éter etílico, formado pela desidratação do etanol dele",
      "metanol, formado pela quebra da cadeia do etanol dele",
      "gás carbônico, formado pela combustão completa do etanol"
     ],
     "correta": 0,
     "gabarito": "Etanol, álcool primário, oxida a etanal e depois a ácido acético, o ácido do vinagre. A oxidação para no aldeído só com controle brando; no vinho aberto, segue até o ácido."
    },
    {
     "enunciado": "Para produzir um aromatizante de abacaxi, reage-se ácido butanoico com etanol em presença de catalisador ácido e aquecimento, removendo a água formada durante o processo industrial de síntese do aroma. O produto orgânico principal dessa reação é um:",
     "alternativas": [
      "éter, formado pela união de duas moléculas de álcool",
      "aldeído, formado pela oxidação do etanol da mistura",
      "éster, o butanoato de etila, de aroma frutal intenso",
      "sabão, formado pela reação do ácido com base forte nela",
      "alceno, formado pela desidratação do etanol aquecido"
     ],
     "correta": 2,
     "gabarito": "Ácido carboxílico + álcool, com catalisador ácido, é esterificação: forma-se o éster butanoato de etila e água, cuja remoção desloca o equilíbrio. Sabão exigiria base forte e gordura, não esse par de reagentes."
    },
    {
     "enunciado": "Na fabricação artesanal de sabão, óleo de cozinha usado é misturado com soda cáustica dissolvida em água e mexido até engrossar, gerando uma massa que depois é cortada em barras para uso em limpeza doméstica. Quimicamente, nesse processo ocorre:",
     "alternativas": [
      "esterificação do óleo com a soda, formando éster novo",
      "hidrogenação das duplas do óleo pela soda cáustica nela",
      "oxidação do óleo a ácido graxo livre pela soda usada",
      "polimerização do óleo em plástico biodegradável caseiro",
      "saponificação, formando sais de ácidos graxos e glicerol"
     ],
     "correta": 4,
     "gabarito": "Óleo é triéster de glicerol; com NaOH a quente, hidrolisa formando sais de ácidos graxos, o sabão, e glicerol: saponificação. Não há hidrogenação nem polimerização nesse preparo."
    }
   ],
   "fechamento": "Álcool primário vira ácido, ácido com álcool vira éster, gordura com base vira sabão."
  },
  {
   "n": 36,
   "tema": "Polímeros: plásticos, borrachas e fibras",
   "cai": "Aparece com reciclagem de plásticos, PET, PVC, polietileno, borracha, nylon e biodegradáveis, pedindo monômero, tipo de polimerização e impacto ambiental do descarte.",
   "objetivo": "Reconhecer polímeros de adição e condensação, seus monômeros e consequências ambientais do uso e descarte.",
   "fala": [
    "Polímero é cadeia gigante feita de unidades repetidas: o monômero é a peça que se repete.",
    "Adição abre a dupla do monômero; condensação junta monômeros soltando molécula pequena.",
    "Plástico comum não some na natureza: reciclar e reduzir são parte da química do tema."
   ],
   "explicacao": [
    {
     "titulo": "Polimerização por adição",
     "texto": "Monômeros com dupla ligação se unem sem perda de átomos: eteno → polietileno (sacolas, embalagens), propeno → polipropileno, cloreto de vinila → PVC, estireno → poliestireno (isopor expandido). A unidade repetida tem a mesma composição do monômero."
    },
    {
     "titulo": "Polimerização por condensação",
     "texto": "Monômeros se unem liberando molécula pequena, em geral água: PET de garrafas é poliéster de ácido tereftálico com etilenoglicol; nylon é poliamida; proteínas e celulose são polímeros naturais de condensação de aminoácidos e glicose, respectivamente."
    },
    {
     "titulo": "Borracha e ambiente",
     "texto": "Borracha natural é polímero do isopreno; vulcanização com enxofre cria pontes entre cadeias e dá elasticidade e resistência aos pneus. Plásticos comuns persistem séculos no ambiente e geram microplásticos; reciclagem mecânica, reutilização e polímeros biodegradáveis reduzem o impacto."
    }
   ],
   "quadro": [
    "Adição: abre dupla, sem perda de átomos",
    "Condensação: libera H2O ou molécula pequena",
    "PET: poliéster | Nylon: poliamida",
    "Vulcanização: pontes de enxofre na borracha"
   ],
   "exemplo": {
    "enunciado": "Identifique monômero e tipo de polimerização do polietileno e do PET, e explique por que o PET pode ser hidrolisado com mais facilidade que o polietileno.",
    "resolucao": "Polietileno vem do eteno por adição: a dupla se abre e as unidades se ligam sem perda de átomos, formando cadeia só de C−C e C−H, muito resistente. PET vem de ácido tereftálico e etilenoglicol por condensação, com ligações éster na cadeia. Essas ligações éster podem ser quebradas por hidrólise, o que não ocorre nas ligações C−C do polietileno."
   },
   "pegadinhas": [
    "PET é poliéster de condensação, não polímero de adição como o polietileno.",
    "Biodegradável não significa desaparecer rápido em qualquer ambiente: depende de condições e do material."
   ],
   "exercicios": [
    {
     "enunciado": "Sacolas e filmes de embalagem são feitos de polietileno, obtido industrialmente a partir do eteno sob pressão e com catalisadores específicos em reatores petroquímicos de grande escala. A polimerização do eteno é classificada como:",
     "alternativas": [
      "condensação, com liberação de água a cada unidade ligada",
      "adição, com abertura da dupla ligação do monômero usado",
      "substituição, com troca de hidrogênios por cloro na cadeia",
      "eliminação, com saída de hidrogênio gasoso do monômero",
      "hidrólise, com quebra de ligações éster da cadeia final"
     ],
     "correta": 1,
     "gabarito": "Eteno polimeriza por adição: a dupla C=C se abre e os monômeros se ligam sem perder átomos. Condensação liberaria molécula pequena, como na formação do PET e do nylon."
    },
    {
     "enunciado": "Garrafas de refrigerante são feitas de PET, polímero que contém ligações éster repetidas ao longo da cadeia e é produzido a partir de ácido tereftálico e etilenoglicol em plantas industriais de resinas. O PET é classificado como polímero de:",
     "alternativas": [
      "adição, como o polietileno das sacolas plásticas comuns no cenário descrito para essa análise feita",
      "adição, como o PVC dos tubos de construção civil usados",
      "condensação, do tipo poliamida, como o nylon têxtil usado",
      "condensação, do tipo poliéster, com liberação de água nele",
      "adição, como a borracha natural dos pneus vulcanizados"
     ],
     "correta": 3,
     "gabarito": "PET é poliéster de condensação: ácido dicarboxílico e diol se unem liberando água e formando ligações éster. Nylon também é condensação, mas é poliamida; polietileno, PVC e borracha são de adição."
    },
    {
     "enunciado": "Pneus de veículos usam borracha vulcanizada, processo descoberto no século XIX em que a borracha natural é aquecida com enxofre, melhorando muito sua resistência mecânica e sua elasticidade em uso prolongado nas estradas. A vulcanização melhora a borracha porque:",
     "alternativas": [
      "cria pontes de enxofre entre as cadeias do polímero dela",
      "quebra as cadeias longas em moléculas menores e móveis",
      "adiciona cloro às duplas ligações da borracha natural dela",
      "transforma a borracha em poliéster biodegradável no uso",
      "remove todas as duplas ligações da cadeia do polímero dela"
     ],
     "correta": 0,
     "gabarito": "O enxofre forma ligações cruzadas entre cadeias vizinhas, como uma rede elástica que volta à forma e resiste ao desgaste. Sem vulcanização, a borracha natural amolece no calor e endurece no frio."
    }
   ],
   "fechamento": "Monômero que se repete, adição ou condensação: assim se lê qualquer plástico da prova."
  },
  {
   "n": 37,
   "tema": "Biomoléculas: carboidratos, lipídios e proteínas",
   "cai": "Aparece com alimentação, energia dos alimentos, óleos e gorduras, enzimas e estrutura de proteínas, pedindo reconhecer monômeros, ligações e função de cada biomolécula.",
   "objetivo": "Relacionar carboidratos, lipídios e proteínas a monômeros, ligações características e funções biológicas.",
   "fala": [
    "Carboidrato é energia rápida; lipídio é reserva concentrada; proteína é estrutura e enzima.",
    "Proteína é cadeia de aminoácidos ligados por ligação peptídica, uma amida.",
    "Gordura saturada empacota e solidifica; óleo insaturado dobra a cadeia e fica líquido."
   ],
   "explicacao": [
    {
     "titulo": "Carboidratos",
     "texto": "Formados por C, H e O, em geral na proporção de água. Monossacarídeos: glicose, frutose. Dissacarídeos: sacarose (glicose + frutose), lactose. Polissacarídeos: amido e glicogênio como reserva energética, celulose como estrutura vegetal. Digestão hidrolisa as ligações até glicose."
    },
    {
     "titulo": "Lipídios",
     "texto": "Gorduras e óleos são triésteres de glicerol com ácidos graxos. Ácidos graxos saturados, sem duplas, empacotam bem e tendem a sólidos; insaturados cis dobram a cadeia e tendem a líquidos. Lipídios rendem cerca do dobro de energia por grama que carboidratos e formam membranas celulares como fosfolipídios."
    },
    {
     "titulo": "Proteínas e enzimas",
     "texto": "Cadeias de aminoácidos unidos por ligação peptídica. A sequência define a estrutura e a função: enzimas catalisam reações com especificidade, anticorpos defendem, colágeno e queratina estruturam. Calor e pH extremos desnaturam proteínas, perdendo a forma e a função sem quebrar as ligações peptídicas."
    }
   ],
   "quadro": [
    "Amido/celulose: polímeros de glicose",
    "Gordura: triéster de glicerol e ácidos graxos",
    "Proteína: aminoácidos em ligação peptídica",
    "Desnaturar: perde forma, não quebra a cadeia"
   ],
   "exemplo": {
    "enunciado": "Por que cozinhar um ovo endurece a clara, e por que o amido da batata precisa ser digerido antes de virar energia para as células?",
    "resolucao": "A clara é rica em albumina: o calor desnatura a proteína, desfazendo sua estrutura enrolada e formando rede que aprisiona água, endurecendo a clara. O amido é polímero de glicose grande demais para ser absorvido: enzimas digestivas hidrolisam suas ligações, liberando glicose, que é absorvida e oxidada nas células produzindo energia."
   },
   "pegadinhas": [
    "Celulose e amido são ambos polímeros de glicose, mas a ligação entre unidades muda digestibilidade e função.",
    "Desnaturação não é hidrólise: a proteína perde a forma, mas a cadeia de aminoácidos continua inteira."
   ],
   "exercicios": [
    {
     "enunciado": "Rótulos de alimentos informam carboidratos, proteínas e gorduras totais, e nutricionistas relacionam cada grupo a funções no organismo humano durante o crescimento, a atividade física e a manutenção dos tecidos corporais. A principal função energética de reserva concentrada cabe aos:",
     "alternativas": [
      "carboidratos simples, como a glicose do sangue circulante",
      "lipídios, que rendem mais energia por grama armazenada",
      "aminoácidos livres, usados direto como combustível celular",
      "sais minerais, que liberam energia ao se dissolverem nele",
      "vitaminas, que são queimadas como fonte principal dele"
     ],
     "correta": 1,
     "gabarito": "Lipídios armazenam cerca de 9 kcal/g, mais que o dobro de carboidratos e proteínas, cerca de 4 kcal/g: são a reserva energética concentrada. Vitaminas e sais minerais não são combustíveis."
    },
    {
     "enunciado": "Manteiga é sólida à temperatura ambiente e azeite de oliva é líquido, embora ambos sejam formados principalmente por triésteres de glicerol com ácidos graxos de cadeias longas presentes nos alimentos do dia a dia. Essa diferença se deve principalmente ao fato de que, na manteiga, predominam ácidos graxos:",
     "alternativas": [
      "insaturados cis, que dobram as cadeias e afastam moléculas",
      "de cadeia muito curta, que evaporam com facilidade nela",
      "saturados, que empacotam bem e solidificam com facilidade",
      "com grupos amina, que formam pontes fortes entre cadeias",
      "com anéis benzênicos, que enrijecem toda a estrutura dela"
     ],
     "correta": 2,
     "gabarito": "Ácidos graxos saturados têm cadeias retas que se empacotam e solidificam; insaturados cis dobram a cadeia, dificultam o empacotamento e mantêm o óleo líquido. É a mesma lógica cis-trans da aula de isomeria espacial."
    },
    {
     "enunciado": "Enzimas digestivas como a amilase da saliva começam a quebrar o amido ainda na boca, e sua ação diminui muito quando o alimento chega ao estômago, de meio fortemente ácido durante a digestão dos alimentos ingeridos. A perda de ação da amilase no estômago ocorre porque o pH ácido:",
     "alternativas": [
      "dissolve a enzima em aminoácidos livres no estômago dele",
      "transforma a enzima em carboidrato dentro do estômago dele",
      "consome todo o amido antes de a enzima agir sobre ele",
      "desnatura a enzima, alterando sua estrutura e sua função",
      "neutraliza a enzima formando sal e água no estômago dele"
     ],
     "correta": 3,
     "gabarito": "Enzimas têm pH ótimo de atuação; fora dele, a proteína desnatura, perde a forma do sítio ativo e deixa de catalisar. A cadeia de aminoácidos não é hidrolisada pelo ácido nesse processo."
    }
   ],
   "fechamento": "Carboidrato abastece, lipídio reserva, proteína constrói e catalisa: monômero e ligação identificam cada um."
  },
  {
   "n": 38,
   "tema": "Água: tratamento, dureza, solubilidade e qualidade",
   "cai": "Aparece com estação de tratamento, cloração, fluoretação, água dura, eutrofização e parâmetros de qualidade, pedindo etapas do tratamento e interpretação de indicadores como DBO e oxigênio dissolvido.",
   "objetivo": "Ordenar as etapas do tratamento de água e interpretar dureza, desinfecção e sinais de poluição hídrica.",
   "fala": [
    "Tratar água é tirar sujeira em etapas: coagular, decantar, filtrar e só então desinfetar.",
    "Cloro desinfeta, flúor protege o dente: cada produto tem sua função no tratamento.",
    "Água dura é água com cálcio e magnésio: faz menos espuma e deixa incrustação."
   ],
   "explicacao": [
    {
     "titulo": "Etapas do tratamento",
     "texto": "Captação e gradeamento retiram sólidos grosseiros. Coagulação com sulfato de alumínio e floculação aglutinam partículas finas em flocos. Decantação separa os flocos por gravidade, filtração em areia e carvão retém o restante, desinfecção com cloro elimina microrganismos e fluoretação ajusta o flúor para prevenção de cáries."
    },
    {
     "titulo": "Dureza da água",
     "texto": "Água dura contém Ca2+ e Mg2+ dissolvidos, vindos de rochas calcárias. Reduz a espuma do sabão formando precipitados, deixa incrustações em tubulações e caldeiras e pode ser abrandada por troca iônica ou precipitação. Dureza não é sinônimo de água imprópria para beber."
    },
    {
     "titulo": "Qualidade e poluição",
     "texto": "Esgoto e fertilizantes levam matéria orgânica e nutrientes: microrganismos consomem oxigênio dissolvido ao decompor, elevando a DBO e podendo matar peixes. Excesso de nitrogênio e fósforo causa eutrofização, com proliferação de algas e queda do oxigênio. Oxigênio dissolvido alto e DBO baixa indicam água de melhor qualidade."
    }
   ],
   "quadro": [
    "Coagular → flocular → decantar → filtrar → clorar",
    "Cloro: desinfecção | Flúor: prevenção de cáries",
    "Água dura: Ca2+ e Mg2+ dissolvidos",
    "DBO alta e O2 baixo: poluição orgânica"
   ],
   "exemplo": {
    "enunciado": "Numa estação de tratamento, adiciona-se sulfato de alumínio à água bruta e, após agitação lenta, formam-se flocos que afundam no decantador. Explique o papel dessa etapa e por que a cloração vem depois da filtração.",
    "resolucao": "O sulfato de alumínio coagula partículas finas e matéria coloidal que não decantariam sozinhas, formando flocos maiores que afundam por gravidade e são retidos na filtração. A cloração vem no fim porque a sujeira e a matéria orgânica consumiriam o cloro e protegeriam microrganismos; com a água já clarificada, o cloro desinfeta com eficiência e sobra residual na rede."
   },
   "pegadinhas": [
    "Filtrar não desinfeta: água cristalina pode conter microrganismos; quem desinfeta é o cloro ou processo equivalente.",
    "Eutrofização é excesso de nutrientes, não de veneno: algas proliferam e o oxigênio cai na decomposição."
   ],
   "exercicios": [
    {
     "enunciado": "Num rio que recebe esgoto doméstico sem tratamento, análises mostram queda do oxigênio dissolvido e aumento da demanda bioquímica de oxigênio ao longo do trecho urbano monitorado por técnicos ambientais da prefeitura. Esse quadro indica principalmente:",
     "alternativas": [
      "água de excelente qualidade para a vida aquática local",
      "excesso de cloro residual vindo do tratamento de água",
      "presença de matéria orgânica em decomposição no rio",
      "aumento da fotossíntese das algas durante a noite toda",
      "dureza elevada causada por cálcio e magnésio dissolvidos"
     ],
     "correta": 2,
     "gabarito": "Microrganismos decompondo a matéria orgânica do esgoto consomem oxigênio dissolvido: DBO sobe e O2 cai, prejudicando peixes e outros organismos. É o sinal clássico de poluição orgânica em rios urbanos."
    },
    {
     "enunciado": "Moradores de uma região de solo calcário relatam que o sabão faz pouca espuma, surgem manchas brancas em panelas e o chuveiro acumula crostas nos furos de saída de água quente ao longo dos meses de uso contínuo. A explicação química mais provável é que a água da região é:",
     "alternativas": [
      "dura, com íons cálcio e magnésio dissolvidos nela",
      "ácida, com excesso de íons H+ vindos do solo calcário",
      "clorada em excesso pela estação de tratamento local",
      "rica em oxigênio dissolvido vindo das rochas da região",
      "destilada naturalmente pelo contato com o calcário dela"
     ],
     "correta": 0,
     "gabarito": "Ca2+ e Mg2+ da água dura precipitam com sabão, reduzindo espuma, e formam incrustações de carbonato ao aquecer. Solo calcário basifica a água, não acidifica; cloro não causa crosta mineral."
    },
    {
     "enunciado": "A fluoretação da água de abastecimento público é adotada em muitas cidades brasileiras como medida de saúde coletiva voltada principalmente para crianças em idade escolar e populações sem acesso regular a dentista. O objetivo principal dessa medida é:",
     "alternativas": [
      "desinfetar a água, eliminando bactérias e vírus dela",
      "clarear a água, removendo cor e turbidez do abastecimento",
      "amolecer a água dura, retirando cálcio e magnésio dela",
      "prevenir cáries dentárias pelo fortalecimento do esmalte",
      "neutralizar a acidez natural da água captada nos rios"
     ],
     "correta": 3,
     "gabarito": "Flúor em concentração controlada fortalece o esmalte dentário e reduz cáries: é medida de saúde bucal. Desinfecção é papel do cloro; clareamento e abrandamento são outras etapas e processos."
    }
   ],
   "fechamento": "Clarificar, filtrar e desinfetar nessa ordem; DBO e oxigênio contam a saúde do rio."
  },
  {
   "n": 39,
   "tema": "Atmosfera: efeito estufa, camada de ozônio e poluentes",
   "cai": "Aparece com mudanças climáticas, gases de escapamento, CFCs, chuva ácida e qualidade do ar, pedindo distinguir efeito estufa de destruição do ozônio e identificar fontes e consequências de poluentes.",
   "objetivo": "Distinguir efeito estufa, destruição da camada de ozônio e poluição do ar, com gases, fontes e efeitos de cada problema.",
   "fala": [
    "Efeito estufa é calor preso por gases como CO2 e metano; ozônio é escudo contra ultravioleta.",
    "CFC destrói ozônio; CO2 aquece o planeta. Trocar os dois é o erro que a prova espera.",
    "Poluente primário sai da fonte; secundário se forma no ar, como o ozônio troposférico."
   ],
   "explicacao": [
    {
     "titulo": "Efeito estufa",
     "texto": "Gases como CO2, CH4, N2O e vapor de água absorvem radiação infravermelha emitida pela Terra e a reemitem, mantendo o planeta aquecido. Queima de combustíveis fósseis, desmatamento e agropecuária aumentam esses gases e intensificam o aquecimento global, com elevação do nível do mar e eventos extremos."
    },
    {
     "titulo": "Camada de ozônio",
     "texto": "O ozônio estratosférico absorve radiação ultravioleta solar. CFCs, usados em refrigeração e aerossóis antigos, liberam cloro que destrói ozônio cataliticamente, formando o buraco sobre a Antártida. Protocolos internacionais reduziram os CFCs e a camada vem se recuperando lentamente."
    },
    {
     "titulo": "Poluentes do ar",
     "texto": "Primários: CO de combustão incompleta, SO2 e NOx de queima, material particulado. Secundários: ozônio troposférico e ácidos formados por reações na atmosfera, ligados a smog fotoquímico e chuva ácida. Catalisadores veiculares, filtros e combustíveis mais limpos reduzem emissões."
    }
   ],
   "quadro": [
    "Estufa: CO2, CH4 prendem infravermelho",
    "Ozônio: escudo UV; CFC destrói",
    "CO: combustão incompleta, tóxico",
    "SO2 e NOx: chuva ácida e smog"
   ],
   "exemplo": {
    "enunciado": "Um aluno afirmou que o buraco na camada de ozônio é a causa principal do aquecimento global, pois deixa entrar mais calor do Sol. Corrija a afirmação separando os dois fenômenos.",
    "resolucao": "São problemas diferentes. O buraco de ozônio, causado por CFCs, aumenta a radiação ultravioleta que chega à superfície, com riscos à pele e aos ecossistemas. O aquecimento global vem do reforço do efeito estufa por CO2, metano e outros gases que retêm infravermelho. Há interações entre os temas, mas a causa principal do aquecimento não é o buraco de ozônio."
   },
   "pegadinhas": [
    "Ozônio na estratosfera protege; ozônio junto ao solo é poluente que irrita vias respiratórias.",
    "Vapor de água é gás de efeito estufa natural, mas o aumento humano vem sobretudo de CO2 e metano."
   ],
   "exercicios": [
    {
     "enunciado": "A queima de combustíveis fósseis em veículos, indústrias e termelétricas é apontada como principal fonte humana do gás que mais contribui para o reforço do efeito estufa e o aquecimento global observado nas últimas décadas de medições climáticas. Esse gás é o:",
     "alternativas": [
      "oxigênio, liberado em excesso pela combustão completa",
      "nitrogênio, principal componente do ar atmosférico seco",
      "gás carbônico, formado na combustão completa dos fósseis",
      "ozônio, formado no escapamento dos veículos em circulação",
      "vapor de água, único produto da queima de hidrocarbonetos"
     ],
     "correta": 2,
     "gabarito": "Combustão completa de combustíveis fósseis libera CO2, principal gás de efeito estufa de origem humana pelo volume emitido. Oxigênio é consumido, nitrogênio é inerte nesse papel e ozônio troposférico é poluente secundário local."
    },
    {
     "enunciado": "Antigos aparelhos de ar-condicionado e geladeiras usavam CFCs como fluidos refrigerantes, hoje substituídos por substâncias menos agressivas em equipamentos novos vendidos no comércio brasileiro e mundial. Os CFCs foram restringidos internacionalmente porque eles:",
     "alternativas": [
      "aumentam diretamente o efeito estufa como gás principal",
      "destroem o ozônio estratosférico ao liberar cloro ativo",
      "formam chuva ácida ao reagir com a água das nuvens altas",
      "consomem o oxigênio do ar em ambientes fechados de uso",
      "produzem monóxido de carbono ao vazar dos aparelhos"
     ],
     "correta": 1,
     "gabarito": "Na estratosfera, a radiação ultravioleta quebra os CFCs e libera cloro, que destrói ozônio em ciclo catalítico. Por isso o Protocolo de Montreal restringiu esses compostos, e a camada de ozônio se recupera aos poucos."
    },
    {
     "enunciado": "Em garagens fechadas e ambientes com aquecedor a gás mal ventilado, há risco de intoxicação silenciosa por um gás incolor e inodoro formado na combustão incompleta de combustíveis carbonados usados no aquecimento de água e de ambientes domésticos. Esse gás é o:",
     "alternativas": [
      "gás carbônico, formado na combustão completa do gás",
      "oxigênio, consumido durante o funcionamento do aquecedor",
      "metano, principal componente do gás natural encanado",
      "monóxido de carbono, que se liga à hemoglobina do sangue",
      "dióxido de enxofre, formado a partir do enxofre do gás"
     ],
     "correta": 3,
     "gabarito": "Combustão incompleta gera CO, que se liga fortemente à hemoglobina e impede o transporte de oxigênio, sem cor nem cheiro de alerta. CO2 é produto da combustão completa e bem menos tóxico nessas condições."
    }
   ],
   "fechamento": "Estufa retém calor, ozônio barra ultravioleta, e cada poluente tem fonte e efeito próprios."
  },
  {
   "n": 40,
   "tema": "Revisão integrada: química no cotidiano e estratégia de prova",
   "cai": "Fecha o ciclo ligando os temas: a prova mistura contexto de energia, ambiente, saúde e materiais numa mesma questão, cobrando leitura cuidadosa, unidade certa e eliminação de alternativas absurdas.",
   "objetivo": "Integrar os temas do ciclo e treinar a leitura de enunciado, a conferência de unidades e a eliminação de distratores.",
   "fala": [
    "Na prova, primeiro entenda o que é pedido e em que unidade; a conta vem depois.",
    "Alternativa absurda em ordem de grandeza se elimina sem calcular nada.",
    "Confira o resultado: faz sentido físico e químico, ou saiu dez vezes maior que o esperado?"
   ],
   "explicacao": [
    {
     "titulo": "Ler antes de calcular",
     "texto": "Sublinhe dados, pedido e unidades. Identifique o tema por trás do contexto: concentração, pH, estequiometria, equilíbrio ou função orgânica. Muitas questões se resolvem reconhecendo o conceito, sem conta longa; outras pedem conversão de mL para L, mg para g ou Celsius para kelvin antes da fórmula."
    },
    {
     "titulo": "Eliminar distratores",
     "texto": "Distratores nascem de erros reais: inverter fração, esquecer coeficiente, usar Celsius em gás, confundir título com concentração, trocar cis por trans. Teste cada alternativa contra a definição e contra a ordem de grandeza: pH de base forte não é 1, massa de produto não nasce do nada, volume de gás não encolhe ao subir."
    },
    {
     "titulo": "Conferir o resultado",
     "texto": "Releia a pergunta: pediu massa ou mol, concentração ou quantidade, reagente ou produto? Verifique sinal de ΔH, carga do íon, expoente no Kc e posição do grupo funcional. Uma conferência de dez segundos no fim salva a questão que a conta certa quase entregou errada."
    }
   ],
   "quadro": [
    "Dados, pedido e unidade sublinhados",
    "Tema identificado antes da fórmula",
    "Distrator nasce de erro real: teste cada um",
    "Resultado conferido em grandeza e unidade"
   ],
   "exemplo": {
    "enunciado": "Um rótulo informa solução de NaOH 0,01 mol/L para limpeza. Um aluno afirmou que o pH é 2 e que 100 mL contêm 0,01 mol de NaOH. Corrija os dois erros.",
    "resolucao": "NaOH é base forte: [OH−] = 0,01 mol/L, pOH = 2 e pH = 12, não 2 — o aluno tratou base como ácido. Quantidade em 100 mL: n = 0,01 × 0,1 = 0,001 mol, não 0,01 mol — ele esqueceu de multiplicar pelo volume em litros. Os dois erros são de leitura e unidade, não de fórmula desconhecida."
   },
   "pegadinhas": [
    "Resposta com unidade diferente da pedida costuma ser distrator de quem parou a conta no meio.",
    "Contexto longo não significa conta longa: às vezes o texto inteiro só esconde uma definição simples."
   ],
   "exercicios": [
    {
     "enunciado": "Um aquário marinho precisa manter pH próximo de 8,2 para a saúde dos corais, e o aquarista mede [H+] = 10^−8 mol/L numa amostra da água do tanque principal durante a manutenção semanal do sistema de filtragem. Sobre essa água, é correto afirmar que ela está:",
     "alternativas": [
      "ácida, com pH 8, abaixo do neutro na escala usual",
      "básica, com pH 8, acima do neutro na escala usual",
      "neutra, com pH 8, igual ao da água pura de referência",
      "ácida, com pH 6, abaixo do neutro na escala usual",
      "básica, com pH 6, acima do neutro na escala usual"
     ],
     "correta": 1,
     "gabarito": "pH = −log(10^−8) = 8, acima de 7: meio básico, próximo do alvo do aquário marinho. Confundir pH com pOH daria 6, e chamar pH 8 de ácido inverte a escala."
    },
    {
     "enunciado": "Na queima completa de 16 g de metano, CH4 de massa molar 16 g/mol, em fogão residencial com oxigênio suficiente do ar da cozinha, a massa de gás carbônico formada, de massa molar 44 g/mol, corresponde a:",
     "alternativas": [
      "16 g de CO2, igual à massa de metano queimado nele",
      "28 g de CO2, igual à massa molar do monóxido formado",
      "88 g de CO2, dobrando a proporção da equação balanceada",
      "60 g de CO2, somando as massas molares envolvidas nela",
      "44 g de CO2, pela proporção de 1 mol para 1 mol nela"
     ],
     "correta": 4,
     "gabarito": "16 g de CH4 = 1 mol. CH4 + 2 O2 → CO2 + 2 H2O tem proporção 1:1 entre metano e CO2: forma-se 1 mol de CO2 = 44 g. A massa maior que a do combustível vem do oxigênio incorporado."
    },
    {
     "enunciado": "Um produto de limpeza traz no rótulo a presença de hipoclorito de sódio, NaClO, e hidróxido de sódio, NaOH, em sua composição declarada pelo fabricante para uso doméstico com luvas e ventilação adequada do ambiente. Quanto às funções inorgânicas, esses dois componentes são, respectivamente:",
     "alternativas": [
      "ácido e sal, nessa ordem citada no rótulo do produto",
      "base e ácido, nessa ordem citada no rótulo do produto",
      "óxido e base, nessa ordem citada no rótulo do produto",
      "sal e óxido, nessa ordem citada no rótulo do produto",
      "sal e base, nessa ordem citada no rótulo do produto"
     ],
     "correta": 4,
     "gabarito": "NaClO é sal, formado por Na+ e ClO−, sem H+ nem OH− como íons definidores. NaOH é base forte, liberando OH− em água. Óxido teria oxigênio ligado a um único outro elemento, o que não ocorre em nenhum dos dois."
    }
   ],
   "fechamento": "Conceito reconhecido, unidade conferida e distrator eliminado: é assim que o ciclo inteiro vira ponto na prova."
  }
 ]
};
