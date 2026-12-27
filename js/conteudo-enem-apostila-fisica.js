// App Professor Cansado — ENEM: Apostila de Física
// (Igor, 2026-12-27: apostila de cursinho na aba ENEM, separada por
// matéria, ciclo de aulas objetivas nos temas das provas anteriores;
// cada aula completa — o que falar, como explicar, exemplo resolvido
// e exercícios projetáveis, gabarito só na tela.)
// Conteúdo original do app, sem reprodução de questões do Inep.
window.PACK_CONTEUDO = window.PACK_CONTEUDO || {};
window.PACK_CONTEUDO.enemApostila = window.PACK_CONTEUDO.enemApostila || { ciclos: {} };
window.PACK_CONTEUDO.enemApostila.ciclos.fisica = {
 "blocos": [
  {
   "titulo": "Mecânica e energia",
   "aulas": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11
   ]
  },
  {
   "titulo": "Fluidos e termologia",
   "aulas": [
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19
   ]
  },
  {
   "titulo": "Ondas e óptica",
   "aulas": [
    20,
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
   "titulo": "Eletricidade e magnetismo",
   "aulas": [
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36
   ]
  },
  {
   "titulo": "Física moderna e revisão",
   "aulas": [
    37,
    38,
    39,
    40
   ]
  }
 ],
 "aulas": [
  {
   "cai": "Aparece em situações de trânsito, viagens, esporte e transporte público, quase sempre pedindo interpretação de tabela ou gráfico antes da conta. É tema de entrada: quem lê bem o enunciado resolve rápido.",
   "exemplo": {
    "enunciado": "Um caminhão de entregas percorre 300 km entre duas cidades. Ele sai às 8h, faz uma parada de 1 h para almoço e chega às 13h. Qual foi sua velocidade média na viagem inteira e sua velocidade média apenas enquanto estava em movimento?",
    "resolucao": "Tempo total: das 8h às 13h são 5 h, incluindo a parada. Velocidade média da viagem: vm = 300 km / 5 h = 60 km/h. Descontando a parada, o tempo em movimento foi de 4 h: vm = 300 km / 4 h = 75 km/h. As duas respostas estão certas para perguntas diferentes; o ENEM costuma pedir a da viagem inteira."
   },
   "exercicios": [
    {
     "alternativas": [
      "400 m",
      "600 m",
      "800 m",
      "1 000 m",
      "1 200 m"
     ],
     "correta": 2,
     "enunciado": "O gráfico velocidade × tempo de um ônibus urbano mostra velocidade constante de 20 m/s durante 30 s e, em seguida, velocidade constante de 10 m/s durante 20 s, sempre no mesmo sentido. Qual foi o deslocamento total do ônibus nesses 50 s?",
     "gabarito": "A área sob o gráfico v × t é o deslocamento: 20 × 30 = 600 m no primeiro trecho e 10 × 20 = 200 m no segundo, total 800 m. Quem marca 600 m esquece o segundo trecho; 1 000 m viria de usar 20 m/s nos 50 s inteiros."
    },
    {
     "alternativas": [
      "50 km/h",
      "40 km/h",
      "60 km/h",
      "48 km/h",
      "45 km/h"
     ],
     "correta": 3,
     "enunciado": "Um motorista faz uma viagem de ida de 120 km com velocidade média de 60 km/h e retorna pelo mesmo caminho, também 120 km, com velocidade média de 40 km/h. A velocidade média de todo o percurso, ida e volta, foi de:",
     "gabarito": "Tempo de ida: 120/60 = 2 h. Tempo de volta: 120/40 = 3 h. Distância total 240 km em 5 h: vm = 240/5 = 48 km/h. A alternativa de 50 km/h é a média aritmética de 60 e 40, que não vale porque os tempos são diferentes."
    },
    {
     "alternativas": [
      "10 m/s",
      "8 m/s",
      "12 m/s",
      "15 m/s",
      "7,5 m/s"
     ],
     "correta": 0,
     "enunciado": "Num gráfico posição × tempo de um ciclista em linha reta, ele passa pela posição 20 m no instante 2 s e pela posição 80 m no instante 8 s, movendo-se com velocidade constante. A velocidade do ciclista é:",
     "gabarito": "A velocidade é a inclinação: Δs/Δt = (80 − 20)/(8 − 2) = 60/6 = 10 m/s. Dividir 80 por 8 daria 10 m/s por coincidência aqui, mas o correto é usar as variações; 15 m/s viria de 60/4 e 7,5 m/s de 60/8, tempos errados."
    }
   ],
   "explicacao": [
    {
     "texto": "A velocidade média é vm = Δs/Δt, em que Δs é o deslocamento (posição final menos inicial) e Δt é o tempo total gasto, incluindo paradas. Para converter unidades: de km/h para m/s divide-se por 3,6; de m/s para km/h multiplica-se por 3,6. Assim, 72 km/h correspondem a 20 m/s.",
     "titulo": "Velocidade média"
    },
    {
     "texto": "Num gráfico s × t, a inclinação da reta (Δs/Δt) é a velocidade. Reta inclinada para cima: movimento no sentido positivo. Reta horizontal: corpo parado. Reta inclinada para baixo: voltando. Quanto mais inclinada, maior a velocidade em módulo.",
     "titulo": "Gráfico posição × tempo"
    },
    {
     "texto": "Num gráfico v × t, a área sob a curva é numericamente igual ao deslocamento. Retângulo: base × altura. Triângulo: base × altura dividido por 2. Se o gráfico tem trechos diferentes, some as áreas de cada trecho com atenção ao sinal: velocidade negativa gera deslocamento negativo.",
     "titulo": "Gráfico velocidade × tempo"
    }
   ],
   "fala": [
    "Velocidade média não é a velocidade de cada instante: é o balanço da viagem inteira, distância total dividida pelo tempo total.",
    "Em gráfico, antes de calcular, olhe os eixos. A inclinação e a área contam a história do movimento.",
    "Se teve parada, ela entra no tempo total. É aí que muita gente erra."
   ],
   "fechamento": "Velocidade média é balanço da viagem inteira e, em gráfico, inclinação e área fazem a conta por você.",
   "n": 1,
   "objetivo": "Calcular velocidade média e extrair distância, tempo e velocidade de gráficos de posição × tempo e velocidade × tempo.",
   "pegadinhas": [
    "Fazer a média aritmética das velocidades de ida e volta: a velocidade média total é distância total sobre tempo total, e os tempos de cada trecho são diferentes.",
    "Esquecer de incluir paradas no tempo total ou misturar km/h com metros e segundos sem converter."
   ],
   "quadro": [
    "vm = Δs / Δt  (tempo total, com paradas)",
    "km/h → m/s: ÷ 3,6   |   m/s → km/h: × 3,6",
    "Gráfico s × t: inclinação = velocidade",
    "Gráfico v × t: área sob a curva = deslocamento"
   ],
   "tema": "Velocidade média e leitura de gráficos"
  },
  {
   "cai": "Aparece em frenagens, arrancadas, elevadores e veículos em rodovia, pedindo distância de parada ou tempo de reação. Costuma vir disfarçado em texto sobre segurança no trânsito.",
   "exemplo": {
    "enunciado": "Um carro trafega a 90 km/h (25 m/s) quando o motorista pisa no freio, produzindo uma desaceleração constante de 5 m/s² até parar. Quanto tempo dura a frenagem e qual a distância percorrida até parar?",
    "resolucao": "Tempo: v = v0 + a·t → 0 = 25 − 5·t → t = 5 s. Distância, por Torricelli: v² = v0² + 2·a·Δs → 0 = 625 − 10·Δs → Δs = 62,5 m. Conferindo pela velocidade média na frenagem: (25 + 0)/2 = 12,5 m/s durante 5 s, o que dá 62,5 m. Confere."
   },
   "exercicios": [
    {
     "alternativas": [
      "54 m",
      "18 m",
      "36 m",
      "108 m",
      "72 m"
     ],
     "correta": 0,
     "enunciado": "Um trem de metrô parte do repouso com aceleração constante de 3 m/s². A distância percorrida nos primeiros 6 s de movimento é:",
     "gabarito": "Com v0 = 0: Δs = a·t²/2 = 3 × 36/2 = 54 m. A alternativa de 108 m esquece o dividido por 2; 18 m é a velocidade final (v = 3 × 6), não a distância."
    },
    {
     "alternativas": [
      "12 m/s",
      "14 m/s",
      "16 m/s",
      "20 m/s",
      "24 m/s"
     ],
     "correta": 1,
     "enunciado": "Um ciclista já se move a 10 m/s e passa a acelerar uniformemente a 2 m/s² ao longo de um trecho de 24 m. Ao final desse trecho, sua velocidade é:",
     "gabarito": "Sem o tempo, Torricelli: v² = 10² + 2 × 2 × 24 = 100 + 96 = 196, logo v = 14 m/s. Somar 10 + 2 × 2 daria 14 por acaso numérico errado de raciocínio; 24 m/s confunde distância com velocidade."
    },
    {
     "alternativas": [
      "15 m",
      "20 m",
      "45 m",
      "30 m",
      "13,5 m"
     ],
     "correta": 3,
     "enunciado": "Uma esteira transportadora move caixas com velocidade constante de 1,5 m/s. Uma caixa que entra na esteira na posição inicial zero estará, após 20 s, na posição:",
     "gabarito": "Movimento uniforme: s = s0 + v·t = 0 + 1,5 × 20 = 30 m. As demais vêm de somar ou dividir velocidade e tempo em vez de multiplicar."
    }
   ],
   "explicacao": [
    {
     "texto": "Velocidade constante e aceleração nula. A posição varia linearmente com o tempo: s = s0 + v·t. É o modelo de um carro em velocidade de cruzeiro numa rodovia reta, sem acelerar nem frear.",
     "titulo": "Movimento uniforme (MU)"
    },
    {
     "texto": "Aceleração constante. A velocidade varia linearmente: v = v0 + a·t. A posição segue s = s0 + v0·t + a·t²/2. Se a aceleração tem o mesmo sinal da velocidade, o corpo acelera; se tem sinal contrário, ele freia.",
     "titulo": "Movimento uniformemente variado (MUV)"
    },
    {
     "texto": "Quando o tempo não aparece no problema, use v² = v0² + 2·a·Δs. Ela liga velocidades, aceleração e distância percorrida. É a equação típica de distância de frenagem: dobrar a velocidade inicial quadruplica a distância necessária para parar, mantida a desaceleração.",
     "titulo": "Equação de Torricelli"
    }
   ],
   "fala": [
    "No movimento uniforme, a velocidade não muda: distâncias iguais em tempos iguais.",
    "No uniformemente variado, quem é constante é a aceleração: a velocidade muda do mesmo tanto a cada segundo.",
    "Antes de escolher a fórmula, pergunte: o problema me deu o tempo? Se não deu, Torricelli resolve."
   ],
   "fechamento": "MU é velocidade constante, MUV é aceleração constante, e Torricelli entra quando o tempo não é dado nem pedido.",
   "n": 2,
   "objetivo": "Distinguir movimento uniforme de uniformemente variado e aplicar as equações horárias e a equação de Torricelli.",
   "pegadinhas": [
    "Usar a velocidade inicial como se fosse constante durante a frenagem, o que dobra a distância calculada.",
    "Esquecer o sinal negativo da aceleração ao frear ou confundir distância percorrida com posição final quando s0 não é zero."
   ],
   "quadro": [
    "MU: v constante → s = s0 + v·t",
    "MUV: a constante → v = v0 + a·t",
    "MUV: s = s0 + v0·t + a·t²/2",
    "Sem tempo: v² = v0² + 2·a·Δs  (Torricelli)"
   ],
   "tema": "Movimento uniforme e uniformemente variado"
  },
  {
   "cai": "Aparece em contextos de esporte, construção, segurança e fenômenos do cotidiano, geralmente com g = 10 m/s². O ENEM gosta de comparar tempos de queda e alturas atingidas.",
   "exemplo": {
    "enunciado": "Uma ferramenta escapa da mão de um operário no topo de um prédio em construção, a 45 m do solo. Desprezando a resistência do ar e usando g = 10 m/s², quanto tempo ela leva para atingir o solo e com que velocidade chega?",
    "resolucao": "De h = g·t²/2: 45 = 10·t²/2 = 5·t², logo t² = 9 e t = 3 s. A velocidade ao chegar é v = g·t = 10 × 3 = 30 m/s, ou seja, 108 km/h. É por isso que capacete e redes de proteção são obrigatórios em obra."
   },
   "exercicios": [
    {
     "alternativas": [
      "15 m",
      "30 m",
      "45 m",
      "60 m",
      "90 m"
     ],
     "correta": 2,
     "enunciado": "Um jogador de vôlei lança a bola verticalmente para cima com velocidade inicial de 30 m/s, num saque treinado em quadra coberta. Desprezando o ar e usando g = 10 m/s², a altura máxima atingida pela bola em relação ao ponto de lançamento é:",
     "gabarito": "H = v0²/(2g) = 900/20 = 45 m. O tempo de subida é 30/10 = 3 s. Quem marca 90 m esquece o 2 do denominador; 30 m confunde velocidade com altura."
    },
    {
     "alternativas": [
      "10 m",
      "40 m",
      "5 m",
      "20 m",
      "30 m"
     ],
     "correta": 3,
     "enunciado": "Uma pedra é solta do repouso do alto de uma ponte. Desprezando o ar e usando g = 10 m/s², a distância que ela percorre nos primeiros 2 s de queda é:",
     "gabarito": "h = g·t²/2 = 10 × 4/2 = 20 m. A alternativa de 40 m esquece o dividido por 2; 10 m seria a distância do primeiro segundo apenas."
    },
    {
     "alternativas": [
      "10 m",
      "30 m",
      "40 m",
      "15 m",
      "20 m"
     ],
     "correta": 4,
     "enunciado": "Uma bola é lançada verticalmente para cima e retorna ao ponto de lançamento após 4 s, sem resistência do ar, com g = 10 m/s². A altura máxima atingida por ela foi de:",
     "gabarito": "Subida e descida levam o mesmo tempo: 2 s para subir. A velocidade inicial é v0 = g·t = 10 × 2 = 20 m/s e a altura máxima é H = v0²/(2g) = 400/20 = 20 m. Usar os 4 s inteiros como tempo de subida levaria a 80 m, nem oferecido; 40 m viria de dobrar o resultado correto."
    }
   ],
   "explicacao": [
    {
     "texto": "Partindo do repouso e desprezando o ar, a velocidade após um tempo t é v = g·t e a distância caída é h = g·t²/2. Com g = 10 m/s²: em 1 s cai 5 m e chega a 10 m/s; em 2 s cai 20 m e chega a 20 m/s; em 3 s cai 45 m e chega a 30 m/s.",
     "titulo": "Queda livre"
    },
    {
     "texto": "O corpo sobe desacelerando a g até parar no ponto mais alto. O tempo de subida é t = v0/g e a altura máxima é H = v0²/(2g). Depois ele cai como queda livre daquela altura, retornando ao ponto de lançamento com velocidade igual em módulo à inicial, se não houver ar.",
     "titulo": "Lançamento vertical para cima"
    },
    {
     "texto": "Sem resistência do ar, todos os corpos caem com a mesma aceleração g, independentemente da massa. Com ar, objetos leves e de grande área, como uma folha de papel ou um paraquedas, caem mais devagar. O ENEM costuma explicitar quando o ar deve ser desprezado.",
     "titulo": "O papel da massa e do ar"
    }
   ],
   "fala": [
    "Queda livre é só um MUV com aceleração igual a g, apontando para baixo. Nada de fórmula nova.",
    "Na subida, a gravidade freia; no ponto mais alto, a velocidade é zero, mas a aceleração continua sendo g.",
    "Sem resistência do ar, subir e descer levam o mesmo tempo, e o corpo volta com a mesma velocidade com que saiu."
   ],
   "fechamento": "Queda e lançamento vertical são MUV com a = g: metade do tempo sobe, metade desce, e a massa não entra na conta sem ar.",
   "n": 3,
   "objetivo": "Resolver quedas e lançamentos verticais usando as equações do MUV com aceleração igual à gravidade.",
   "pegadinhas": [
    "Achar que no ponto mais alto a aceleração é zero: a velocidade é zero naquele instante, mas a gravidade continua agindo.",
    "Pensar que objetos mais pesados caem mais rápido no vácuo, ou usar h = g·t² esquecendo o dividido por 2."
   ],
   "quadro": [
    "Queda livre (v0 = 0): v = g·t   |   h = g·t²/2",
    "Subida: t = v0/g   |   altura máxima H = v0²/(2g)",
    "No ponto mais alto: v = 0, mas a = g",
    "Use g = 10 m/s² quando o problema indicar"
   ],
   "tema": "Queda livre e lançamento vertical"
  },
  {
   "cai": "Aparece em chutes, arremessos, jatos de água e trajetórias de projéteis, pedindo alcance, altura máxima ou tempo de voo. Também cai na decomposição de forças e deslocamentos.",
   "exemplo": {
    "enunciado": "Um canhão de água usado no combate a incêndio lança um jato com velocidade inicial de 50 m/s, inclinado de modo que sen θ = 0,6 e cos θ = 0,8. Desprezando o ar, com g = 10 m/s² e chegada no mesmo nível da saída, qual o tempo de voo, a altura máxima e o alcance do jato?",
    "resolucao": "Componentes: vx = 50 × 0,8 = 40 m/s e vy = 50 × 0,6 = 30 m/s. Tempo de voo: T = 2 × 30/10 = 6 s. Altura máxima: H = 30²/(2 × 10) = 900/20 = 45 m. Alcance: A = 40 × 6 = 240 m."
   },
   "exercicios": [
    {
     "alternativas": [
      "1 m/s",
      "5 m/s",
      "7 m/s",
      "12 m/s",
      "3,5 m/s"
     ],
     "correta": 1,
     "enunciado": "Um barco tenta atravessar um rio. Em relação à água, ele se move perpendicularmente à margem com velocidade de 3 m/s, enquanto a correnteza o arrasta paralelamente à margem com velocidade de 4 m/s. O módulo da velocidade do barco em relação à margem é:",
     "gabarito": "As velocidades são perpendiculares, então a resultante vem de Pitágoras: R² = 3² + 4² = 25, R = 5 m/s. Somar 3 + 4 = 7 m/s só valeria se tivessem a mesma direção e sentido."
    },
    {
     "alternativas": [
      "20 m",
      "45 m",
      "90 m",
      "60 m",
      "180 m"
     ],
     "correta": 3,
     "enunciado": "De uma plataforma a 45 m de altura, um pacote de ajuda é lançado horizontalmente com velocidade de 20 m/s em direção a uma área de resgate. Desprezando o ar e usando g = 10 m/s², a distância horizontal percorrida pelo pacote até atingir o solo é:",
     "gabarito": "O tempo de queda vem da vertical: 45 = 10·t²/2, logo t = 3 s. Na horizontal a velocidade é constante: alcance = 20 × 3 = 60 m. Usar 45 m confunde altura com alcance."
    },
    {
     "alternativas": [
      "30 m",
      "45 m",
      "75 m",
      "90 m",
      "60 m"
     ],
     "correta": 4,
     "enunciado": "Uma bola é chutada com velocidade inicial de 25 m/s, com sen θ = 0,6 e cos θ = 0,8 em relação à horizontal, saindo e chegando ao solo no mesmo nível. Desprezando o ar e usando g = 10 m/s², o alcance do chute é:",
     "gabarito": "vx = 25 × 0,8 = 20 m/s e vy = 25 × 0,6 = 15 m/s. Tempo de voo: T = 2 × 15/10 = 3 s. Alcance: A = 20 × 3 = 60 m. Trocar seno por cosseno daria outro valor, e usar só o tempo de subida daria metade do alcance."
    }
   ],
   "explicacao": [
    {
     "texto": "Vetores na mesma direção somam-se ou subtraem-se pelos módulos, conforme o sentido. Vetores perpendiculares compõem uma resultante dada por Pitágoras: R² = a² + b². Para decompor um vetor que faz ângulo θ com a horizontal: componente horizontal = módulo × cos θ e componente vertical = módulo × sen θ.",
     "titulo": "Soma e decomposição de vetores"
    },
    {
     "texto": "Desprezando o ar, a componente horizontal da velocidade, vx = v0·cos θ, permanece constante (MU). A componente vertical, vy = v0·sen θ, varia com aceleração g (MUV). A trajetória resultante é uma parábola.",
     "titulo": "Lançamento oblíquo: dois movimentos"
    },
    {
     "texto": "O tempo de subida é vy/g; se o lançamento e a chegada estão no mesmo nível, o tempo total de voo é o dobro: T = 2·vy/g. A altura máxima é H = vy²/(2g). O alcance é A = vx·T. Para uma mesma velocidade inicial, o alcance máximo, no mesmo nível, ocorre com ângulo de 45°.",
     "titulo": "Tempo de voo, altura e alcance"
    }
   ],
   "fala": [
    "Vetor tem tamanho, direção e sentido. Somar vetores não é somar números: é montar a seta resultante.",
    "No lançamento oblíquo, são dois movimentos ao mesmo tempo: na horizontal, velocidade constante; na vertical, queda livre com empurrão inicial.",
    "Quem liga os dois movimentos é o tempo: o tempo de voo calculado na vertical vale para o alcance na horizontal."
   ],
   "fechamento": "Separe horizontal de vertical, calcule o tempo na vertical e use esse tempo no alcance: é assim que todo lançamento se resolve.",
   "n": 4,
   "objetivo": "Somar e decompor vetores e resolver o lançamento oblíquo separando os movimentos horizontal e vertical.",
   "pegadinhas": [
    "Trocar seno e cosseno na decomposição: a componente encostada no ângulo usa cosseno; a oposta usa seno.",
    "Usar a velocidade inicial inteira no cálculo do alcance ou da altura, em vez de usar só a componente de cada direção."
   ],
   "quadro": [
    "Perpendiculares: R² = a² + b²",
    "vx = v0·cos θ (constante)  |  vy = v0·sen θ (varia com g)",
    "Tempo de voo (mesmo nível): T = 2·vy/g",
    "Altura máxima: H = vy²/(2g)   |   Alcance: A = vx·T"
   ],
   "tema": "Vetores e lançamento oblíquo"
  },
  {
   "cai": "É a base da mecânica no ENEM: aparece em empurrões, elevadores, cintos de segurança e qualquer situação em que uma força muda o movimento. Sem diagrama de forças, a conta nasce errada.",
   "exemplo": {
    "enunciado": "Um carrinho de supermercado com compras tem massa total de 30 kg. Uma pessoa o empurra horizontalmente e, descontados os atritos, a força resultante sobre o carrinho é de 60 N. Qual é a aceleração do carrinho?",
    "resolucao": "Pela segunda lei: FR = m·a → 60 = 30·a → a = 2 m/s², no sentido do empurrão. Se o carrinho partisse do repouso, após 3 s estaria a 6 m/s, velocidade de corrida, o que mostra que na prática o atrito e a resistência reduzem bastante esse valor."
   },
   "exercicios": [
    {
     "alternativas": [
      "2 m/s² para a direita",
      "8 m/s² para a direita",
      "6 m/s² para a esquerda",
      "4 m/s² para a direita",
      "4 m/s² para a esquerda"
     ],
     "correta": 3,
     "enunciado": "Um bloco de massa 5 kg está sobre uma mesa horizontal. Duas pessoas o empurram em sentidos opostos: uma aplica 30 N para a direita e a outra, 10 N para a esquerda. Desprezando o atrito, a aceleração do bloco é:",
     "gabarito": "A resultante é 30 − 10 = 20 N para a direita. Logo a = FR/m = 20/5 = 4 m/s² para a direita. Somar as forças daria 8 m/s², ignorando os sentidos opostos."
    },
    {
     "alternativas": [
      "pela inércia dos passageiros, que tendem a manter sua velocidade",
      "pela força de atrito do piso sobre os pés",
      "pela ação e reação entre o ônibus e o asfalto",
      "pelo aumento do peso dos passageiros durante a frenagem",
      "pela força centrípeta exercida pelo ônibus"
     ],
     "correta": 0,
     "enunciado": "Quando um ônibus em movimento freia bruscamente, os passageiros em pé tendem a se inclinar para a frente. Esse fenômeno é explicado principalmente:",
     "gabarito": "É a primeira lei: o corpo do passageiro tende a manter a velocidade que tinha, enquanto o ônibus diminui a sua. O atrito nos pés até ajuda a segurar a pessoa, mas não é a causa da inclinação; o peso não muda na frenagem."
    },
    {
     "alternativas": [
      "formam um par ação e reação, pois se anulam",
      "a normal é a reação ao peso do livro",
      "o peso desaparece enquanto o livro está apoiado",
      "se a mesa fosse retirada, a normal continuaria existindo",
      "não formam par ação e reação, pois atuam no mesmo corpo"
     ],
     "correta": 4,
     "enunciado": "Um livro está em repouso sobre uma mesa horizontal. Sobre o livro atuam o peso, para baixo, e a força normal da mesa, para cima, de mesmo módulo. Sobre esse par de forças, é correto afirmar que:",
     "gabarito": "Ação e reação atuam sempre em corpos diferentes. Peso e normal atuam ambos no livro, logo não são o par da terceira lei, embora se equilibrem. A reação ao peso é a atração que o livro exerce sobre a Terra; a reação à normal é a força que o livro exerce sobre a mesa."
    }
   ],
   "explicacao": [
    {
     "texto": "Se a força resultante sobre um corpo é nula, ele mantém sua velocidade: parado continua parado, em movimento continua em linha reta com velocidade constante. É a inércia que joga o passageiro para a frente quando o ônibus freia: o corpo tende a manter a velocidade que tinha.",
     "titulo": "Primeira lei: inércia"
    },
    {
     "texto": "A força resultante é igual ao produto da massa pela aceleração: FR = m·a, com a aceleração na mesma direção e sentido da resultante. A unidade de força é o newton: 1 N = 1 kg·m/s². O peso de um corpo é a força gravitacional sobre ele: P = m·g.",
     "titulo": "Segunda lei: F = m·a"
    },
    {
     "texto": "A toda ação corresponde uma reação de mesmo módulo, mesma direção e sentido contrário, aplicada em outro corpo. Por isso ação e reação nunca se anulam no mesmo diagrama: elas atuam em corpos diferentes. Peso e normal, por exemplo, atuam no mesmo corpo e não formam par ação-reação.",
     "titulo": "Terceira lei e diagrama de forças"
    }
   ],
   "fala": [
    "Força não mantém movimento: força muda movimento. Sem força resultante, o corpo segue como está.",
    "A segunda lei é uma conta só: força resultante igual a massa vezes aceleração.",
    "Antes de qualquer número, desenhe as setas: peso para baixo, normal perpendicular à superfície, tração ao longo da corda e atrito contra o deslizamento."
   ],
   "fechamento": "Desenhe as forças, some vetorialmente para achar a resultante e só então use FR = m·a.",
   "n": 5,
   "objetivo": "Aplicar as três leis de Newton e montar o diagrama de forças de um corpo antes de calcular a aceleração.",
   "pegadinhas": [
    "Achar que é preciso força para manter um corpo em movimento com velocidade constante: força resultante só é necessária para mudar a velocidade.",
    "Dizer que peso e normal são ação e reação: os dois atuam no mesmo corpo, então não formam o par da terceira lei."
   ],
   "quadro": [
    "1ª lei: FR = 0 → velocidade constante (inércia)",
    "2ª lei: FR = m·a   |   Peso: P = m·g",
    "3ª lei: ação e reação em corpos diferentes",
    "Diagrama: peso ↓, normal ⊥ superfície, tração na corda, atrito contra o deslize"
   ],
   "tema": "Leis de Newton e diagrama de forças"
  },
  {
   "cai": "Aparece em frenagem, rampas, esteiras, pneus e objetos empurrados, muitas vezes pedindo se o corpo desliza ou não. É um dos temas em que o ENEM mais cobra a leitura das condições do problema.",
   "exemplo": {
    "enunciado": "Uma caixa de 10 kg está sobre um piso horizontal. Os coeficientes de atrito entre a caixa e o piso são μe = 0,4 e μc = 0,3. Uma pessoa empurra a caixa horizontalmente com força de 50 N. Usando g = 10 m/s², a caixa desliza? Se deslizar, qual sua aceleração?",
    "resolucao": "A normal é N = m·g = 100 N. O atrito estático máximo é 0,4 × 100 = 40 N. Como a força aplicada, 50 N, supera 40 N, a caixa desliza. Deslizando, o atrito cinético vale 0,3 × 100 = 30 N, contrário ao movimento. A resultante é 50 − 30 = 20 N e a aceleração é a = 20/10 = 2 m/s²."
   },
   "exercicios": [
    {
     "alternativas": [
      "6 m/s²",
      "2 m/s²",
      "4 m/s²",
      "5 m/s²",
      "1 m/s²"
     ],
     "correta": 2,
     "enunciado": "Um bloco de 5 kg desliza sobre uma superfície horizontal com coeficiente de atrito cinético μc = 0,2, empurrado por uma força horizontal de 30 N. Com g = 10 m/s², a aceleração do bloco é:",
     "gabarito": "N = 5 × 10 = 50 N e o atrito cinético é 0,2 × 50 = 10 N. A resultante é 30 − 10 = 20 N, logo a = 20/5 = 4 m/s². Ignorar o atrito daria 6 m/s²."
    },
    {
     "alternativas": [
      "10 m/s²",
      "8,7 m/s²",
      "2,5 m/s²",
      "5 m/s²",
      "0 m/s²"
     ],
     "correta": 3,
     "enunciado": "Uma criança desce um escorregador inclinado de 30° em relação à horizontal, praticamente sem atrito. Com g = 10 m/s² e sen 30° = 0,5, a aceleração da criança ao longo do escorregador é:",
     "gabarito": "Sem atrito, a = g·sen θ = 10 × 0,5 = 5 m/s². Usar g inteiro, 10 m/s², seria queda livre vertical; 8,7 m/s² viria de usar o cosseno em vez do seno."
    },
    {
     "alternativas": [
      "100 N",
      "80 N",
      "200 N",
      "0 N",
      "40 N"
     ],
     "correta": 1,
     "enunciado": "Um armário de 20 kg está sobre um piso horizontal com coeficiente de atrito estático μe = 0,5. Uma pessoa empurra o armário horizontalmente com força de 80 N e ele não se move. Com g = 10 m/s², o módulo da força de atrito sobre o armário é:",
     "gabarito": "O atrito estático máximo seria μe·N = 0,5 × 200 = 100 N. Como a força aplicada é 80 N, menor que o máximo, o armário não desliza e o atrito se ajusta para equilibrá-la: 80 N. Marcar 100 N é usar o valor máximo como se fosse sempre o valor do atrito."
    }
   ],
   "explicacao": [
    {
     "texto": "Enquanto não há deslizamento, o atrito estático iguala a força aplicada, até o valor máximo fate,máx = μe·N. Se a força aplicada passar desse limite, o corpo desliza e passa a atuar o atrito cinético, fatc = μc·N, em geral menor que o máximo estático. N é o módulo da força normal.",
     "titulo": "Atrito estático e cinético"
    },
    {
     "texto": "Numa superfície horizontal sem outras forças verticais, N = P = m·g. Se alguém empurra o corpo também para baixo, a normal aumenta; se puxa para cima com componente vertical, a normal diminui. No plano inclinado, a normal é menor que o peso.",
     "titulo": "A normal nem sempre é o peso"
    },
    {
     "texto": "Num plano inclinado de ângulo θ, o peso se decompõe em componente ao longo do plano, P·sen θ, que tende a fazer o corpo descer, e componente perpendicular, P·cos θ, equilibrada pela normal: N = P·cos θ. Sem atrito, a aceleração de descida é a = g·sen θ. Com atrito, subtraia a força de atrito da componente ao longo do plano antes de aplicar FR = m·a.",
     "titulo": "Plano inclinado"
    }
   ],
   "fala": [
    "Atrito não tem valor fixo: o estático se ajusta à força aplicada, até um limite. Passou do limite, desliza.",
    "A fórmula do atrito depende da normal. Mudou a normal, mudou o atrito máximo.",
    "No plano inclinado, quem desce a rampa é a componente do peso ao longo dela. Decomponha o peso e o problema anda."
   ],
   "fechamento": "Primeiro compare a força aplicada com o atrito estático máximo; só depois decida se o corpo desliza e qual atrito usar.",
   "n": 6,
   "objetivo": "Calcular forças de atrito estático e cinético e decompor o peso no plano inclinado.",
   "pegadinhas": [
    "Usar sempre fat = μ·N, mesmo quando o corpo está parado e a força aplicada é menor que o atrito máximo: nesse caso o atrito iguala a força aplicada.",
    "Supor que a normal é sempre igual ao peso, o que falha no plano inclinado e quando há força com componente vertical."
   ],
   "quadro": [
    "Atrito estático: ajusta-se até fate,máx = μe·N",
    "Atrito cinético: fatc = μc·N (contra o deslizamento)",
    "Plano inclinado: N = P·cos θ  |  descida: P·sen θ",
    "Sem atrito na rampa: a = g·sen θ"
   ],
   "tema": "Atrito e plano inclinado"
  },
  {
   "cai": "Aparece em curvas de estrada, rotatórias, brinquedos de parque, centrífugas e órbitas. O ENEM cobra principalmente a relação entre velocidade, raio e a força necessária para manter a curva.",
   "exemplo": {
    "enunciado": "Um carro de massa 1 000 kg faz uma curva plana de raio 50 m com velocidade constante de 20 m/s (72 km/h). Qual é a aceleração centrípeta do carro e qual força resultante, fornecida pelo atrito dos pneus, é necessária para mantê-lo na curva?",
    "resolucao": "Aceleração centrípeta: ac = v²/R = 400/50 = 8 m/s², apontando para o centro da curva. Força resultante necessária: Fc = m·ac = 1 000 × 8 = 8 000 N. Se o atrito disponível for menor que isso, por exemplo em pista molhada, o carro não consegue fazer a curva e sai pela tangente."
   },
   "exercicios": [
    {
     "alternativas": [
      "3 m/s²",
      "48 m/s²",
      "36 m/s²",
      "144 m/s²",
      "9 m/s²"
     ],
     "correta": 2,
     "enunciado": "Um ponto na borda de um carrossel descreve uma circunferência de raio 4 m com velocidade constante de 12 m/s. A aceleração centrípeta desse ponto é:",
     "gabarito": "ac = v²/R = 144/4 = 36 m/s². Dividir 12 por 4 daria 3 m/s², esquecendo o quadrado da velocidade; 144 m/s² esquece de dividir pelo raio."
    },
    {
     "alternativas": [
      "4 N",
      "20 N",
      "100 N",
      "40 N",
      "200 N"
     ],
     "correta": 3,
     "enunciado": "Uma pedra de massa 2 kg, amarrada a uma corda, gira em círculo horizontal de raio 5 m com velocidade constante de 10 m/s. Desprezando o peso diante da tração, a força que a corda exerce sobre a pedra é de:",
     "gabarito": "A tração faz o papel de força centrípeta: Fc = m·v²/R = 2 × 100/5 = 40 N. Esquecer o quadrado da velocidade daria 4 N; esquecer a massa daria 20 N."
    },
    {
     "alternativas": [
      "40 Hz",
      "0,4 Hz",
      "2,5 Hz",
      "0,025 Hz",
      "25 Hz"
     ],
     "correta": 3,
     "enunciado": "Uma roda-gigante completa uma volta a cada 40 s, com movimento uniforme. A frequência desse movimento é:",
     "gabarito": "Frequência é o inverso do período: f = 1/T = 1/40 = 0,025 Hz, ou seja, uma volta a cada 40 s. Confundir frequência com período levaria a 40 Hz."
    }
   ],
   "explicacao": [
    {
     "texto": "No movimento circular uniforme, o módulo da velocidade é constante: v = 2πR/T, em que R é o raio e T é o período, o tempo de uma volta completa. A frequência f é o número de voltas por segundo: f = 1/T, medida em hertz (Hz). Também vale v = 2πR·f.",
     "titulo": "Velocidade, período e frequência"
    },
    {
     "texto": "A aceleração centrípeta aponta para o centro da trajetória e vale ac = v²/R. A força resultante centrípeta é Fc = m·v²/R. Como depende do quadrado da velocidade, pequenas aumentos de velocidade exigem muito mais força para manter a mesma curva.",
     "titulo": "Aceleração e força centrípeta"
    },
    {
     "texto": "Dependendo da situação, a resultante centrípeta pode ser o atrito dos pneus numa curva plana, a tração de uma corda, a força gravitacional num satélite ou a normal num loop. O erro clássico é desenhar a centrípeta como uma força a mais no diagrama: ela é a resultante das forças reais na direção do centro.",
     "titulo": "Quem faz o papel de centrípeta"
    }
   ],
   "fala": [
    "Numa curva, mesmo com o velocímetro parado no mesmo número, há aceleração: a direção da velocidade está mudando.",
    "Força centrípeta não é uma força nova: é o papel que alguma força real faz, apontando para o centro da curva.",
    "Dobrou a velocidade na mesma curva, a força necessária quadruplica. É por isso que curva rápida é perigosa."
   ],
   "fechamento": "Em curva, pergunte qual força real aponta para o centro e iguale essa força a m·v²/R.",
   "n": 7,
   "objetivo": "Relacionar velocidade, período, frequência e aceleração centrípeta, identificando qual força faz o papel de centrípeta.",
   "pegadinhas": [
    "Desenhar a força centrípeta como uma força adicional além do atrito, da tração ou do peso, contando a mesma força duas vezes.",
    "Achar que, se a velocidade escalar é constante, não há aceleração: no movimento circular a direção muda, logo há aceleração centrípeta."
   ],
   "quadro": [
    "v = 2πR/T = 2πR·f   |   f = 1/T",
    "Aceleração centrípeta: ac = v²/R (para o centro)",
    "Força centrípeta: Fc = m·v²/R",
    "Centrípeta é papel de uma força real, não força extra"
   ],
   "tema": "Movimento circular e força centrípeta"
  },
  {
   "cai": "Aparece em motores, elevadores, guindastes, conta de energia e desempenho de máquinas. O ENEM gosta de relacionar potência com tempo e com consumo de energia.",
   "exemplo": {
    "enunciado": "Um guindaste de obra levanta uma carga de 200 kg até uma altura de 15 m, com velocidade constante, levando 30 s nessa elevação. Com g = 10 m/s², qual o trabalho realizado contra o peso e qual a potência média desenvolvida?",
    "resolucao": "Trabalho: W = m·g·h = 200 × 10 × 15 = 30 000 J. Potência média: P = W/Δt = 30 000/30 = 1 000 W, ou seja, 1 kW. Se o mesmo levantamento fosse feito em 15 s, o trabalho seria o mesmo, mas a potência dobraria para 2 kW."
   },
   "exercicios": [
    {
     "alternativas": [
      "58 J",
      "6,25 J",
      "400 J",
      "800 J",
      "0 J"
     ],
     "correta": 2,
     "enunciado": "Uma pessoa empurra um carrinho de feira com força horizontal constante de 50 N, deslocando-o por 8 m em linha reta, na direção da força. O trabalho realizado por essa força é:",
     "gabarito": "Com força paralela ao deslocamento, cos θ = 1: W = F·d = 50 × 8 = 400 J. Somar 50 + 8 não tem significado físico aqui."
    },
    {
     "alternativas": [
      "nulo, pois a força de sustentação é perpendicular ao deslocamento",
      "igual ao peso da caixa multiplicado pela distância",
      "negativo, pois a caixa está pesada",
      "igual à energia cinética da caixa",
      "máximo, pois ele faz muito esforço"
     ],
     "correta": 0,
     "enunciado": "Um carregador atravessa um galpão em linha reta e horizontal, segurando uma caixa a altura constante, sem acelerá-la. Desprezando atritos, o trabalho realizado pela força que ele exerce para sustentar a caixa, durante esse deslocamento horizontal, é:",
     "gabarito": "A força de sustentação é vertical e o deslocamento é horizontal: θ = 90° e cos 90° = 0, logo o trabalho é nulo. O esforço muscular existe, mas o trabalho mecânico sobre a caixa, nessa idealização, é zero."
    },
    {
     "alternativas": [
      "62,5 J",
      "508 J",
      "4 000 J",
      "40 000 J",
      "4 J"
     ],
     "correta": 2,
     "enunciado": "Um motor de portão elétrico desenvolve potência média de 500 W e leva 8 s para abrir o portão. A energia mecânica fornecida pelo motor nessa abertura é de:",
     "gabarito": "Energia é potência vezes tempo: W = P·Δt = 500 × 8 = 4 000 J. Dividir 500 por 8 inverteria a relação entre potência, energia e tempo."
    }
   ],
   "explicacao": [
    {
     "texto": "O trabalho de uma força constante é W = F·d·cos θ, em que d é o deslocamento e θ é o ângulo entre a força e o deslocamento. Se a força ajuda o movimento, o trabalho é positivo; se atrapalha, como o atrito, é negativo; se é perpendicular ao deslocamento, como a normal num deslocamento horizontal, o trabalho é nulo. A unidade é o joule (J).",
     "titulo": "Trabalho de uma força"
    },
    {
     "texto": "Ao levantar um corpo de massa m até uma altura h, o trabalho realizado contra o peso é W = m·g·h, independentemente do caminho. Na descida, o trabalho do peso é positivo e vale m·g·h. É essa conta que dimensiona guindastes e elevadores.",
     "titulo": "Trabalho do peso"
    },
    {
     "texto": "A potência média é P = W/Δt, medida em watts (W = J/s). Para uma força que mantém um corpo em movimento com velocidade v, também vale P = F·v. Um quilowatt-hora (kWh) é unidade de energia: é a energia de uma potência de 1 kW funcionando por 1 h.",
     "titulo": "Potência"
    }
   ],
   "fala": [
    "Trabalho, em Física, não é esforço: é força com deslocamento na direção dela. Empurrar parede não realiza trabalho sobre a parede.",
    "Potência é a rapidez com que o trabalho é feito: mesmo trabalho em menos tempo exige máquina mais potente.",
    "Na conta de luz, o que se paga é energia, potência multiplicada pelo tempo de uso."
   ],
   "fechamento": "Trabalho é força vezes deslocamento na direção dela; potência é esse trabalho dividido pelo tempo.",
   "n": 8,
   "objetivo": "Calcular o trabalho de uma força e a potência média e instantânea em situações do cotidiano.",
   "pegadinhas": [
    "Achar que segurar um peso parado cansa e portanto realiza trabalho: sem deslocamento, o trabalho mecânico sobre o objeto é nulo.",
    "Confundir potência com energia, por exemplo tratar kWh como unidade de potência."
   ],
   "quadro": [
    "Trabalho: W = F·d·cos θ  (joule)",
    "Levantar massa m até h: W = m·g·h",
    "Potência média: P = W/Δt  (watt = J/s)",
    "Em movimento: P = F·v   |   Energia = P·Δt (kWh)"
   ],
   "tema": "Trabalho e potência"
  },
  {
   "cai": "Aparece em rampas, montanhas-russas, hidrelétricas, freios e quedas, quase sempre comparando altura e velocidade. É um dos atalhos mais úteis do ENEM: dispensa saber o tempo do movimento.",
   "exemplo": {
    "enunciado": "Um skatista parte do repouso do topo de uma rampa de 5 m de altura e desce até a base, onde a altura é tomada como zero. Desprezando atritos e usando g = 10 m/s², qual é a velocidade dele ao chegar à base?",
    "resolucao": "No topo, só há energia potencial: Ep = m·g·h. Na base, só há cinética: Ec = m·v²/2. Igualando e cancelando a massa: g·h = v²/2, ou seja, v² = 2 × 10 × 5 = 100, logo v = 10 m/s (36 km/h). A massa do skatista não influencia o resultado sem atrito."
   },
   "exercicios": [
    {
     "alternativas": [
      "20 J",
      "200 J",
      "100 J",
      "10 J",
      "50 J"
     ],
     "correta": 2,
     "enunciado": "Uma bola de boliche de massa 2 kg rola com velocidade de 10 m/s em direção aos pinos. A energia cinética da bola é:",
     "gabarito": "Ec = m·v²/2 = 2 × 100/2 = 100 J. Multiplicar massa por velocidade daria 20, que é quantidade de movimento, não energia; esquecer o dividido por 2 daria 200 J."
    },
    {
     "alternativas": [
      "10 m/s",
      "14 m/s",
      "40 m/s",
      "20 m/s",
      "200 m/s"
     ],
     "correta": 3,
     "enunciado": "Uma pedra é solta do repouso de uma altura de 20 m. Desprezando o ar e usando g = 10 m/s², a velocidade da pedra ao atingir o solo é:",
     "gabarito": "Por conservação de energia: m·g·h = m·v²/2, logo v² = 2 × 10 × 20 = 400 e v = 20 m/s. Usar v = g·h ou esquecer a raiz quadrada leva às demais alternativas."
    },
    {
     "alternativas": [
      "energia potencial gravitacional do carro",
      "energia potencial elástica da suspensão",
      "energia cinética do ar ao redor",
      "massa adicional do carro",
      "energia térmica nos freios, pneus e asfalto"
     ],
     "correta": 4,
     "enunciado": "Um carro freia até parar numa rua plana. Durante a frenagem, a energia cinética que o carro tinha se transforma principalmente em:",
     "gabarito": "Na rua plana a altura não muda, então não há ganho de energia potencial. O atrito nos freios e pneus dissipa a energia cinética principalmente como calor. A energia total se conserva, mas a energia mecânica do carro diminui até zero."
    }
   ],
   "explicacao": [
    {
     "texto": "A energia cinética de um corpo de massa m com velocidade v é Ec = m·v²/2. A energia potencial gravitacional a uma altura h de um nível de referência é Ep = m·g·h. A energia mecânica é a soma das duas: Em = Ec + Ep. Note que a cinética depende do quadrado da velocidade: dobrar a velocidade quadruplica a energia cinética.",
     "titulo": "Energia cinética e potencial gravitacional"
    },
    {
     "texto": "Se só o peso (e forças que não realizam trabalho) atuarem, a energia mecânica se conserva: Ec inicial + Ep inicial = Ec final + Ep final. É assim que se calcula a velocidade no fim de uma rampa ou de uma queda conhecendo apenas a altura, sem precisar do tempo nem da aceleração.",
     "titulo": "Conservação da energia mecânica"
    },
    {
     "texto": "Com atrito ou resistência do ar, a energia mecânica diminui: a diferença vira energia térmica, sonora e deformação. É o que acontece na frenagem de um carro, em que a energia cinética aquece discos e pastilhas. Nesses casos, a energia mecânica final é menor que a inicial, e a diferença é o trabalho do atrito em módulo.",
     "titulo": "Quando há atrito"
    }
   ],
   "fala": [
    "Energia mecânica é a soma do que o corpo tem pelo movimento com o que ele tem pela altura.",
    "Sem atrito, ela não some nem aparece: só troca de forma. O que perde de altura, ganha de velocidade.",
    "Com atrito, parte da energia mecânica vira calor. A energia total se conserva, a mecânica, não."
   ],
   "fechamento": "Altura vira velocidade e velocidade vira altura: sem atrito, a energia mecânica total fica a mesma.",
   "n": 9,
   "objetivo": "Calcular energia cinética e potencial e usar a conservação da energia mecânica quando não há atrito relevante.",
   "pegadinhas": [
    "Esquecer o dividido por 2 da energia cinética ou usar a velocidade sem elevar ao quadrado.",
    "Aplicar a conservação da energia mecânica mesmo quando o problema menciona atrito importante, freio ou resistência do ar."
   ],
   "quadro": [
    "Ec = m·v²/2   |   Ep = m·g·h   |   Em = Ec + Ep",
    "Sem atrito: Ec1 + Ep1 = Ec2 + Ep2",
    "Queda de altura h (do repouso): v = √(2·g·h)",
    "Com atrito: Em diminui e vira calor"
   ],
   "tema": "Energia mecânica e sua conservação"
  },
  {
   "cai": "Aparece em batidas de carro, airbags, chutes, rebotes e segurança no trânsito. O ENEM cobra muito a ideia de que aumentar o tempo da colisão diminui a força do impacto.",
   "exemplo": {
    "enunciado": "Uma bola de massa 0,5 kg vem em direção a um jogador com velocidade de 20 m/s. Ele a rebate de volta, na mesma direção, também a 20 m/s. O contato dura 0,1 s. Qual é o módulo do impulso aplicado à bola e da força média durante o contato?",
    "resolucao": "A quantidade de movimento inicial é 0,5 × 20 = 10 kg·m/s num sentido; a final é 10 kg·m/s no sentido contrário. A variação tem módulo ΔQ = 10 − (−10) = 20 kg·m/s, que é o impulso. A força média é F = I/Δt = 20/0,1 = 200 N. Repare: rebater exige o dobro do impulso de apenas parar a bola."
   },
   "exercicios": [
    {
     "alternativas": [
      "500 N·s",
      "20 N·s",
      "100,2 N·s",
      "5 N·s",
      "2 000 N·s"
     ],
     "correta": 1,
     "enunciado": "Um jogador chuta uma bola aplicando sobre ela uma força média de 100 N durante 0,2 s. O módulo do impulso aplicado à bola nesse chute é:",
     "gabarito": "Impulso é força vezes tempo: I = 100 × 0,2 = 20 N·s. Dividir força por tempo daria 500, que não é impulso."
    },
    {
     "alternativas": [
      "6 m/s",
      "3 m/s",
      "1 m/s",
      "4 m/s",
      "2 m/s"
     ],
     "correta": 4,
     "enunciado": "Um carrinho de massa 2 kg move-se a 6 m/s sobre um trilho horizontal e colide com outro carrinho de massa 4 kg, inicialmente em repouso. Após a colisão, os dois carrinhos grudam e passam a se mover juntos. Desprezando atritos, a velocidade do conjunto após a colisão é:",
     "gabarito": "Quantidade de movimento antes: 2 × 6 + 4 × 0 = 12 kg·m/s. Depois, a massa total é 6 kg: 6·v = 12, logo v = 2 m/s. Manter 6 m/s ignoraria a massa do segundo carrinho."
    },
    {
     "alternativas": [
      "aumenta o tempo de desaceleração, diminuindo a força média sobre os ocupantes",
      "reduz a quantidade de movimento inicial do carro",
      "impede qualquer variação da quantidade de movimento",
      "transforma a energia cinética em energia potencial",
      "aumenta a massa do carro durante a batida"
     ],
     "correta": 0,
     "enunciado": "Em testes de segurança, carros com área de deformação programada na dianteira protegem melhor os ocupantes numa batida frontal. Do ponto de vista da Física, essa estrutura protege porque:",
     "gabarito": "A variação de quantidade de movimento até parar é a mesma, mas a deformação da dianteira estica o tempo da desaceleração. Como Fmédia = ΔQ/Δt, maior Δt significa menor força média sobre o carro e sobre quem está dentro. A energia cinética vira deformação e calor, não energia potencial."
    }
   ],
   "explicacao": [
    {
     "texto": "A quantidade de movimento de um corpo é Q = m·v, grandeza vetorial com a direção e o sentido da velocidade, medida em kg·m/s. O impulso de uma força constante durante um intervalo Δt é I = F·Δt. O teorema do impulso diz que o impulso da força resultante é igual à variação da quantidade de movimento: I = ΔQ.",
     "titulo": "Quantidade de movimento e impulso"
    },
    {
     "texto": "Como I = Fmédia·Δt = ΔQ, para uma mesma variação de quantidade de movimento, quanto maior o tempo de contato, menor a força média. Cinto de segurança, airbag, capacete com espuma e para-choque deformável funcionam aumentando Δt.",
     "titulo": "Força média numa colisão"
    },
    {
     "texto": "Num sistema isolado, sem impulso de forças externas relevantes durante a colisão, a quantidade de movimento total se conserva: Q antes = Q depois, somando vetorialmente. Na colisão perfeitamente inelástica, os corpos grudam e saem com a mesma velocidade. A energia cinética, em geral, não se conserva nas colisões reais: parte vira calor, som e deformação.",
     "titulo": "Conservação nas colisões"
    }
   ],
   "fala": [
    "Quantidade de movimento junta massa e velocidade: é o quanto é difícil parar um corpo.",
    "Impulso é força aplicada durante um tempo. Para parar o mesmo corpo, ou força grande por pouco tempo, ou força menor por mais tempo.",
    "É por isso que airbag e área de deformação salvam vidas: eles esticam o tempo da batida e derrubam a força."
   ],
   "fechamento": "Impulso é força vezes tempo igual à variação de m·v: esticar o tempo da batida é derrubar a força do impacto.",
   "n": 10,
   "objetivo": "Calcular impulso e quantidade de movimento e aplicar a conservação da quantidade de movimento em colisões.",
   "pegadinhas": [
    "Somar quantidades de movimento como números, sem considerar o sentido: corpos em sentidos opostos têm Q com sinais contrários.",
    "Supor que a energia cinética se conserva em qualquer colisão: em batidas reais ela diminui; quem se conserva, no sistema isolado, é a quantidade de movimento."
   ],
   "quadro": [
    "Quantidade de movimento: Q = m·v",
    "Impulso: I = F·Δt = ΔQ",
    "Mesmo ΔQ: maior Δt → menor força média",
    "Colisão (sistema isolado): Q antes = Q depois"
   ],
   "tema": "Impulso, quantidade de movimento e colisões"
  },
  {
   "cai": "Aparece em contextos de satélites, estações espaciais, Lua e planetas, geralmente pedindo comparação de período, velocidade orbital ou gravidade a uma certa distância. A chave costuma ser proporcionalidade, não conta pesada com constantes.",
   "exemplo": {
    "enunciado": "Um planeta fictício orbita o Sol a uma distância média 4 vezes maior que a distância média da Terra ao Sol. Sabendo que o ano terrestre dura 1 ano, quanto dura o ano desse planeta?",
    "resolucao": "Pela 3ª lei de Kepler, (T/Terra)² = (r/rTerra)³ = 4³ = 64. Logo, T/Terra = √64 = 8. O ano do planeta dura 8 anos terrestres."
   },
   "exercicios": [
    {
     "alternativas": [
      "600 N",
      "300 N",
      "150 N",
      "75 N",
      "0 N, pois em órbita não há gravidade"
     ],
     "correta": 2,
     "enunciado": "Uma astronauta de massa 60 kg está numa estação espacial cuja distância ao centro da Terra é o dobro do raio terrestre. Adote g = 10 m/s² na superfície. O peso da astronauta nessa estação, isto é, a força gravitacional sobre ela, vale aproximadamente:",
     "gabarito": "Com r = 2R, g cai para g/4 = 2,5 m/s². Peso = m·g = 60 · 2,5 = 150 N. As alternativas de 600 N e 300 N ignoram o quadrado da distância, e 0 N repete o mito de que não há gravidade em órbita: ela flutua porque cai junto com a estação."
    },
    {
     "alternativas": [
      "16 h",
      "32 h",
      "64 h",
      "128 h",
      "512 h"
     ],
     "correta": 2,
     "enunciado": "Um satélite de observação completa uma volta ao redor da Terra em 8 h, em órbita circular de raio r. Outro satélite, em órbita circular de raio 4r, completará uma volta em:",
     "gabarito": "Por Kepler, (T/8)² = 4³ = 64, logo T/8 = 8 e T = 64 h. Quem multiplica o período direto por 4 chega a 32 h, esquecendo que a relação é T² ∝ r³."
    },
    {
     "alternativas": [
      "A velocidade depende da massa de cada satélite.",
      "A tem menor velocidade orbital e maior período que B.",
      "Os dois têm a mesma velocidade, pois orbitam o mesmo planeta.",
      "B tem maior velocidade, pois percorre uma trajetória mais longa.",
      "A tem maior velocidade orbital e menor período que B."
     ],
     "correta": 4,
     "enunciado": "Dois satélites artificiais descrevem órbitas circulares ao redor da Terra: o satélite A está mais perto da superfície e o satélite B, bem mais afastado. Comparando os dois, é correto afirmar que:",
     "gabarito": "Como v = √(G·M/r), o satélite mais próximo (A) é mais rápido; com volta menor e velocidade maior, seu período é bem menor. A massa do satélite não entra na velocidade orbital, e trajetória mais longa não significa maior velocidade."
    }
   ],
   "explicacao": [
    {
     "texto": "A força gravitacional entre dois corpos é F = G·M·m/r², em que r é a distância entre os centros, não a altura acima do solo. Por isso, se a distância ao centro dobra, a força cai para um quarto; se quadruplica, cai para um dezesseis avos. O mesmo vale para a aceleração da gravidade no local: g é proporcional a 1/r². Astronautas flutuam na estação espacial porque estação e astronautas caem juntos ao redor da Terra, e não porque a gravidade acabou.",
     "titulo": "Gravidade diminui com o quadrado da distância"
    },
    {
     "texto": "Numa órbita circular, a gravidade aponta para o centro e mantém o satélite girando. Igualando gravidade e força centrípeta, obtém-se v = √(G·M/r): quanto maior o raio da órbita, menor a velocidade orbital. Um satélite baixo precisa andar mais rápido que um satélite alto. A massa do satélite não entra nessa velocidade, o que explica objetos diferentes orbitando lado a lado com a mesma velocidade.",
     "titulo": "Órbita circular: gravidade faz papel de força centrípeta"
    },
    {
     "texto": "Para corpos orbitando o mesmo astro central, T² é proporcional a r³, ou seja, (T₁/T₂)² = (r₁/r₂)³. Se o raio fica 4 vezes maior, T² fica 64 vezes maior e o período fica 8 vezes maior. É assim que se compara, por exemplo, o ano de um planeta distante com o ano da Terra sem conhecer massa nenhuma. Satélite geoestacionário é o caso especial em que o período é de 24 h, igual ao da rotação da Terra, e ele fica sempre sobre o mesmo ponto do equador.",
     "titulo": "Terceira lei de Kepler: período e distância"
    }
   ],
   "fala": [
    "Satélite não está sem gravidade: ele está caindo o tempo todo, só que anda de lado rápido o bastante para nunca acertar o chão.",
    "Quanto mais longe do centro da Terra, mais fraca a gravidade, mais devagar o satélite anda e mais tempo ele leva para dar a volta.",
    "Se a questão falar em distância, pense primeiro em razão: dobrou, triplicou, quadruplicou o raio da órbita?"
   ],
   "fechamento": "Em gravitação, distância ao centro manda em tudo: gravidade cai com o quadrado, velocidade cai com a raiz e período cresce com a potência três meios.",
   "n": 11,
   "objetivo": "Comparar período, velocidade orbital e peso de corpos em órbitas diferentes usando as leis de Kepler e a gravitação de Newton.",
   "pegadinhas": [
    "Usar a altura acima do solo no lugar da distância ao centro: se a altitude é igual ao raio da Terra, r = 2R, e não R.",
    "Achar que satélite mais distante anda mais rápido porque percorre uma volta maior: ele anda mais devagar e ainda tem volta maior, por isso o período cresce tanto."
   ],
   "quadro": [
    "F = G·M·m/r²  →  r é distância ao centro",
    "g ∝ 1/r²: r dobra → g vira g/4",
    "v orbital = √(G·M/r): órbita maior, velocidade menor",
    "(T₁/T₂)² = (r₁/r₂)³  (3ª lei de Kepler)",
    "Flutuar em órbita = cair junto com a nave"
   ],
   "tema": "Gravitação e satélites"
  },
  {
   "cai": "Aparece em mergulho, caixa-d'água, seringa, prensa hidráulica e pressão atmosférica, quase sempre pedindo pressão a uma profundidade ou comparação de áreas. A conta é curta; o erro costuma ser unidade e esquecer a pressão do ar.",
   "exemplo": {
    "enunciado": "Uma piscina tem 3 m de profundidade. Adote densidade da água 1 g/cm³, g = 10 m/s² e pressão atmosférica 1,0·10⁵ Pa. Qual é a pressão total no fundo da piscina?",
    "resolucao": "Pressão da água: p = d·g·h = 1000 · 10 · 3 = 3,0·10⁴ Pa. Somando a atmosférica: 1,0·10⁵ + 0,3·10⁵ = 1,3·10⁵ Pa, ou seja, 1,3 atm."
   },
   "exercicios": [
    {
     "alternativas": [
      "200 Pa",
      "2 000 Pa",
      "18 000 Pa",
      "20 000 Pa",
      "200 000 Pa"
     ],
     "correta": 3,
     "enunciado": "Uma pessoa de peso 600 N está em pé, apoiada sobre os dois pés, cuja área total de contato com o chão é 0,03 m². A pressão média que ela exerce sobre o chão é de:",
     "gabarito": "p = F/A = 600/0,03 = 20 000 Pa. As demais alternativas erram a divisão por potências de dez, erro típico ao lidar com área pequena em m²."
    },
    {
     "alternativas": [
      "3 atm",
      "2 atm",
      "1 atm",
      "20 atm",
      "21 atm"
     ],
     "correta": 0,
     "enunciado": "Um mergulhador desce a 20 m de profundidade num lago. Adote densidade da água 1 g/cm³, g = 10 m/s² e pressão atmosférica de 1 atm. A pressão total sobre o mergulhador é de aproximadamente:",
     "gabarito": "Cada 10 m de água somam 1 atm, logo 20 m somam 2 atm de pressão da água. Com a atmosférica, o total é 3 atm. Quem responde 2 atm esqueceu o ar; quem responde 20 ou 21 atm confundiu profundidade com pressão."
    },
    {
     "alternativas": [
      "10 N",
      "100 N",
      "500 N",
      "1 000 N",
      "10 000 N"
     ],
     "correta": 3,
     "enunciado": "Numa prensa hidráulica, o pistão menor tem área de 10 cm² e o maior, de 100 cm². Aplicando uma força de 100 N no pistão menor, a força obtida no pistão maior é de:",
     "gabarito": "Pelo princípio de Pascal, F₂ = F₁ · (A₂/A₁) = 100 · (100/10) = 1 000 N. A força cresce na razão das áreas; 10 N seria inverter a razão, e 100 N seria ignorar a diferença de áreas."
    }
   ],
   "explicacao": [
    {
     "texto": "Pressão p = F/A, medida em pascal (Pa = N/m²). A mesma força produz pressão maior quando aplicada numa área menor, como na ponta de uma faca ou de um prego. A pressão atmosférica ao nível do mar vale cerca de 1,0·10⁵ Pa, ou 1 atm, e age sobre tudo, inclusive sobre a superfície de líquidos abertos.",
     "titulo": "Pressão é força dividida pela área"
    },
    {
     "texto": "A pressão exercida só pela coluna de líquido é p = d·g·h, com d a densidade do líquido e h a profundidade. Ela não depende do formato do recipiente nem da quantidade total de água, só da altura da coluna. Num recipiente aberto, a pressão total num ponto é a atmosférica mais d·g·h. Com água (d = 1 g/cm³ = 1000 kg/m³) e g = 10 m/s², cada 10 m de profundidade acrescentam 1000 · 10 · 10 = 1,0·10⁵ Pa, ou seja, 1 atm.",
     "titulo": "Pressão num líquido cresce com a profundidade"
    },
    {
     "texto": "Num líquido confinado, um aumento de pressão se transmite integralmente a todos os pontos. Na prensa hidráulica, F₁/A₁ = F₂/A₂: o pistão de área maior recebe força maior, na mesma proporção das áreas. É o princípio do freio e do elevador hidráulico de oficina: força pequena num pistão estreito levanta um carro no pistão largo, em troca de um deslocamento maior do pistão estreito.",
     "titulo": "Princípio de Pascal e prensa hidráulica"
    }
   ],
   "fala": [
    "Pressão é força espalhada por área: o mesmo peso fura a neve com salto fino e não fura com raquete de neve.",
    "Dentro da água, cada 10 metros de profundidade somam mais ou menos uma atmosfera de pressão.",
    "Antes de calcular, confira a unidade da área: centímetro quadrado sem converter é a armadilha clássica."
   ],
   "fechamento": "Pressão resume-se a três ideias: força sobre área, coluna de líquido d·g·h e transmissão integral na prensa hidráulica.",
   "n": 12,
   "objetivo": "Calcular pressão em sólidos e líquidos e aplicar o princípio de Pascal em sistemas hidráulicos.",
   "pegadinhas": [
    "Esquecer de somar a pressão atmosférica quando a questão pede a pressão total num líquido aberto.",
    "Achar que recipiente mais largo ou com mais água gera mais pressão no fundo: só a profundidade importa."
   ],
   "quadro": [
    "p = F/A  (Pa = N/m²)",
    "Pressão do líquido: p = d·g·h",
    "Pressão total = p_atm + d·g·h",
    "Água: +10 m de profundidade → +1 atm",
    "Prensa: F₁/A₁ = F₂/A₂"
   ],
   "tema": "Pressão e hidrostática"
  },
  {
   "cai": "Aparece em navio, submarino, balão, gelo e objetos que afundam ou flutuam, pedindo empuxo, peso aparente ou fração submersa. A comparação decisiva é entre densidade do corpo e densidade do fluido.",
   "exemplo": {
    "enunciado": "Um bloco de volume 2 L é totalmente mergulhado em água e seguro nessa posição. Adote densidade da água 1 g/cm³ e g = 10 m/s². Qual é o empuxo sobre o bloco? Se o peso do bloco é 30 N, qual é seu peso aparente?",
    "resolucao": "V = 2 L = 0,002 m³. E = 1000 · 0,002 · 10 = 20 N. Peso aparente = P − E = 30 − 20 = 10 N. Solto, o bloco afundaria, pois o peso supera o empuxo máximo."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,2 g/cm³",
      "8 g/cm³",
      "1,0 g/cm³",
      "1,25 g/cm³",
      "0,8 g/cm³"
     ],
     "correta": 4,
     "enunciado": "Um bloco de madeira flutua em água com 80% do seu volume submerso. Adote densidade da água 1 g/cm³. A densidade da madeira é de:",
     "gabarito": "Na flutuação, fração submersa = d_corpo/d_água, logo d_corpo = 0,80 · 1 = 0,8 g/cm³. O valor 0,2 g/cm³ usa a fração fora da água, e 1,25 g/cm³ inverte a razão."
    },
    {
     "alternativas": [
      "0,5 N",
      "5 N",
      "50 N",
      "500 N",
      "5 000 N"
     ],
     "correta": 1,
     "enunciado": "Uma pedra de volume 500 cm³ é totalmente mergulhada em água, presa a um dinamômetro. Adote densidade da água 1 g/cm³ e g = 10 m/s². O empuxo sobre a pedra vale:",
     "gabarito": "A água deslocada tem massa 500 cm³ · 1 g/cm³ = 500 g = 0,5 kg, cujo peso é 0,5 · 10 = 5 N. Esse é o empuxo. As outras alternativas erram a conversão de cm³ e gramas para o SI."
    },
    {
     "alternativas": [
      "90%",
      "50%",
      "10%",
      "100%, pois gelo afunda em água salgada",
      "Não dá para saber sem conhecer a massa do iceberg"
     ],
     "correta": 0,
     "enunciado": "Um iceberg de densidade 0,9 g/cm³ flutua no mar, cuja água tem densidade aproximadamente 1 g/cm³. A fração do volume do iceberg que fica submersa é de cerca de:",
     "gabarito": "Fração submersa = d_gelo/d_água = 0,9/1 = 90%. Só 10% aparece acima da superfície. A massa não é necessária, pois ela se cancela na igualdade entre empuxo e peso."
    }
   ],
   "explicacao": [
    {
     "texto": "Todo corpo mergulhado num fluido recebe uma força vertical para cima, o empuxo, igual ao peso do fluido deslocado: E = d_fluido · V_submerso · g. Só conta o volume que está dentro do fluido. O empuxo não depende do material nem do peso do corpo, apenas da densidade do fluido e do volume submerso.",
     "titulo": "Princípio de Arquimedes"
    },
    {
     "texto": "Se o empuxo máximo (corpo totalmente submerso) é menor que o peso, o corpo afunda. Se é maior, ele sobe até flutuar parcialmente, com empuxo igual ao peso. Comparando densidades: corpo com densidade média menor que a do fluido flutua; maior, afunda; igual, fica em equilíbrio em qualquer profundidade, como um submarino ajustando os tanques de lastro. O peso aparente dentro do líquido é peso menos empuxo.",
     "titulo": "Flutua, afunda ou equilibra"
    },
    {
     "texto": "Na flutuação em equilíbrio, E = P, ou seja, d_fluido · V_sub · g = d_corpo · V_total · g. Cancelando g, a fração submersa é V_sub/V_total = d_corpo/d_fluido. Um bloco de densidade 0,8 g/cm³ flutua na água (1 g/cm³) com 80% do volume submerso. É por isso que a maior parte de um iceberg fica escondida sob a água.",
     "titulo": "Fração submersa de quem flutua"
    }
   ],
   "fala": [
    "Empuxo é o peso da água que o objeto empurrou para o lado: deslocou muita água, recebe empurrão grande.",
    "Navio de aço flutua porque, contando o ar de dentro, a densidade média dele é menor que a da água.",
    "Quando flutua em equilíbrio, empuxo é igual ao peso; é dessa igualdade que sai a fração submersa."
   ],
   "fechamento": "Empuxo é peso do fluido deslocado: compare densidades para saber se flutua e use E = P para achar quanto fica submerso.",
   "n": 13,
   "objetivo": "Calcular o empuxo e decidir se um corpo flutua, afunda ou fica em equilíbrio, incluindo a fração do volume submerso.",
   "pegadinhas": [
    "Usar o volume total do corpo no empuxo quando ele flutua parcialmente: só entra o volume submerso.",
    "Achar que corpo pesado sempre afunda e leve sempre flutua: o que decide é a densidade média, como mostra o navio de aço."
   ],
   "quadro": [
    "Empuxo: E = d_fluido · V_submerso · g",
    "Flutua em equilíbrio: E = P",
    "Fração submersa = d_corpo/d_fluido",
    "Peso aparente = P − E",
    "d_corpo < d_fluido → flutua; maior → afunda"
   ],
   "tema": "Empuxo e flutuação"
  },
  {
   "cai": "Aparece em trilhos, pontes, termômetros e previsões do tempo em outras escalas, pedindo conversão entre Celsius, Fahrenheit e Kelvin ou variação de comprimento. Atenção à diferença entre temperatura e variação de temperatura.",
   "exemplo": {
    "enunciado": "Um trilho de aço de 10 m de comprimento é instalado a 20 °C e, num dia de sol forte, chega a 70 °C. O coeficiente de dilatação linear do aço é α = 12·10⁻⁶ °C⁻¹. Quanto o trilho aumenta de comprimento?",
    "resolucao": "ΔT = 70 − 20 = 50 °C. ΔL = L₀ · α · ΔT = 10 · 12·10⁻⁶ · 50 = 6 000·10⁻⁶ m = 0,006 m = 6 mm. É por isso que existem folgas entre os trilhos."
   },
   "exercicios": [
    {
     "alternativas": [
      "72 °F e 233 K",
      "104 °F e 313 K",
      "104 °F e 233 K",
      "72 °F e 313 K",
      "40 °F e 40 K"
     ],
     "correta": 1,
     "enunciado": "Num dia de calor intenso, um termômetro marca 40 °C. Essa temperatura, nas escalas Fahrenheit e Kelvin, corresponde respectivamente a:",
     "gabarito": "T_F = 1,8 · 40 + 32 = 72 + 32 = 104 °F. T_K = 40 + 273 = 313 K. O erro comum é esquecer o +32 no Fahrenheit ou subtrair 273 no Kelvin."
    },
    {
     "alternativas": [
      "0,4 mm",
      "2 mm",
      "4 mm",
      "40 mm",
      "4 cm"
     ],
     "correta": 2,
     "enunciado": "Uma barra metálica de 2 m, com coeficiente de dilatação linear α = 20·10⁻⁶ °C⁻¹, é aquecida de 100 °C. O aumento do seu comprimento é de:",
     "gabarito": "ΔL = 2 · 20·10⁻⁶ · 100 = 4 000·10⁻⁶ m = 0,004 m = 4 mm. As demais alternativas erram a potência de dez na conversão para milímetros."
    },
    {
     "alternativas": [
      "um dos metais derrete parcialmente com o calor.",
      "o ar quente empurra a lâmina para um dos lados.",
      "o metal de cima sempre dilata mais por receber o calor primeiro.",
      "a eletricidade que passa pela lâmina a entorta.",
      "os dois metais têm coeficientes de dilatação diferentes, e um cresce mais que o outro."
     ],
     "correta": 4,
     "enunciado": "Uma lâmina bimetálica, formada por dois metais diferentes colados, é usada em termostatos antigos: ao aquecer, ela se curva e desliga o circuito. A curvatura acontece porque:",
     "gabarito": "Cada metal dilata segundo seu próprio α. Como estão colados, o que dilata mais força o conjunto a curvar para o lado do que dilata menos. Não há fusão nem empurrão do ar envolvidos no princípio do termostato."
    }
   ],
   "explicacao": [
    {
     "texto": "A escala Celsius marca 0 °C no gelo fundente e 100 °C na água fervendo, ao nível do mar. A Fahrenheit marca 32 °F e 212 °F nesses mesmos pontos. A conversão é T_F = 1,8 · T_C + 32. A escala Kelvin é a escala absoluta: T_K = T_C + 273, com zero no zero absoluto, a menor temperatura possível. Nas fórmulas de gases e de máquinas térmicas, a temperatura deve estar em kelvin.",
     "titulo": "Escalas de temperatura"
    },
    {
     "texto": "Ao aquecer, uma barra aumenta de comprimento segundo ΔL = L₀ · α · ΔT, em que α é o coeficiente de dilatação linear do material. O aumento é proporcional ao comprimento inicial e à variação de temperatura: barra duas vezes maior dilata o dobro, nas mesmas condições. Juntas de dilatação em pontes, trilhos e calçadas existem para dar espaço a esse crescimento sem rachar a estrutura.",
     "titulo": "Dilatação linear"
    },
    {
     "texto": "Para uma placa, ΔA = A₀ · β · ΔT, com β ≈ 2α. Para um sólido ou líquido, ΔV = V₀ · γ · ΔT, com γ ≈ 3α nos sólidos. Líquidos dilatam, em geral, mais que sólidos, e é isso que faz o líquido subir no tubo fino do termômetro. Um detalhe famoso: a água tem comportamento anômalo entre 0 °C e 4 °C, contraindo ao aquecer nesse intervalo, o que ajuda lagos a não congelarem por inteiro.",
     "titulo": "Dilatação superficial e volumétrica"
    }
   ],
   "fala": [
    "Zero grau Celsius não é ausência de calor: é só o ponto em que a água congela; o zero de verdade é o zero absoluto, 0 K.",
    "Para converter variação de temperatura, esqueça o 32: variação de 10 °C é variação de 18 °F e de 10 K.",
    "Trilho de trem tem folga entre um pedaço e outro porque o aço cresce no calor do meio-dia."
   ],
   "fechamento": "Temperatura se converte com atenção ao 32 e aos 273; dilatação é sempre comprimento inicial vezes coeficiente vezes variação de temperatura.",
   "n": 14,
   "objetivo": "Converter temperaturas entre as escalas Celsius, Fahrenheit e Kelvin e calcular dilatações linear, superficial e volumétrica.",
   "pegadinhas": [
    "Somar 32 ao converter uma variação de temperatura para Fahrenheit: o 32 só entra na conversão do valor da temperatura.",
    "Usar a temperatura final no lugar da variação ΔT na fórmula da dilatação."
   ],
   "quadro": [
    "T_F = 1,8 · T_C + 32",
    "T_K = T_C + 273",
    "ΔL = L₀ · α · ΔT",
    "β ≈ 2α (área)   γ ≈ 3α (volume)",
    "Variação: ΔT em °C = ΔT em K; em °F, × 1,8"
   ],
   "tema": "Temperatura, escalas e dilatação térmica"
  },
  {
   "cai": "Aparece em aquecimento de água, derretimento de gelo, suor que refresca e misturas em garrafa térmica, pedindo quantidade de calor ou temperatura de equilíbrio. O gráfico temperatura × calor é presença frequente.",
   "exemplo": {
    "enunciado": "Para preparar um chá, aquecem-se 500 g de água de 20 °C até 70 °C. Adote c_água = 1 cal/(g·°C). Quanto calor a água recebe?",
    "resolucao": "Q = m · c · ΔT = 500 · 1 · (70 − 20) = 500 · 50 = 25 000 cal = 25 kcal."
   },
   "exercicios": [
    {
     "alternativas": [
      "1 600 cal",
      "16 000 cal",
      "160 000 cal",
      "2,5 cal",
      "0 cal, pois a temperatura não mudou"
     ],
     "correta": 1,
     "enunciado": "Um bloco de gelo de 200 g, já a 0 °C, é colocado numa bebida para resfriá-la e derrete por completo, permanecendo a 0 °C. Adote L_fusão = 80 cal/g. O calor absorvido pelo gelo nesse derretimento é de:",
     "gabarito": "Na fusão, Q = m · L = 200 · 80 = 16 000 cal. A temperatura constante não significa ausência de troca de calor: é justamente o calor latente trabalhando."
    },
    {
     "alternativas": [
      "60 s",
      "30 s",
      "15 s",
      "600 s",
      "1 500 s"
     ],
     "correta": 0,
     "enunciado": "Um aquecedor elétrico fornece 500 cal por segundo a 1 kg de água, sem perdas. Adote c_água = 1 cal/(g·°C). O tempo necessário para elevar a temperatura da água em 30 °C é de:",
     "gabarito": "Q = 1000 · 1 · 30 = 30 000 cal. Com 500 cal/s, o tempo é 30 000/500 = 60 s. Quem usa 1 kg como 1 g na fórmula encontra tempos mil vezes menores."
    },
    {
     "alternativas": [
      "20 °C",
      "40 °C",
      "50 °C",
      "60 °C",
      "100 °C"
     ],
     "correta": 2,
     "enunciado": "Numa garrafa térmica ideal, misturam-se 200 g de água a 80 °C com 200 g de água a 20 °C. A temperatura final de equilíbrio é de:",
     "gabarito": "Massas iguais da mesma substância: o equilíbrio é a média, (80 + 20)/2 = 50 °C. Qualquer resultado fora do intervalo entre 20 °C e 80 °C denuncia erro de sinal na equação ΣQ = 0."
    }
   ],
   "explicacao": [
    {
     "texto": "Quando um corpo só muda de temperatura, o calor trocado é Q = m · c · ΔT. O calor específico c indica quanto calor 1 g da substância precisa para variar 1 °C; para a água, c = 1 cal/(g·°C). Se ΔT é positivo, o corpo recebeu calor; se é negativo, cedeu. A unidade tradicional é a caloria, com 1 cal ≈ 4,2 J.",
     "titulo": "Calor sensível: Q = m·c·ΔT"
    },
    {
     "texto": "Na fusão, vaporização e processos inversos, a temperatura fica constante enquanto a substância muda de estado. O calor envolvido é Q = m · L, em que L é o calor latente da mudança. Para o gelo, L_fusão = 80 cal/g; para a água vaporizando, L ≈ 540 cal/g, valor alto que explica por que o suor refresca tanto ao evaporar e por que queimadura com vapor é tão grave.",
     "titulo": "Calor latente e mudanças de fase"
    },
    {
     "texto": "Num sistema isolado, a soma dos calores trocados é zero: o que um corpo cede, o outro recebe. Misturando massas iguais de água a 80 °C e a 20 °C, o equilíbrio fica a 50 °C, a média das temperaturas. Com massas ou substâncias diferentes, monta-se a equação Q_cedido + Q_recebido = 0, lembrando de incluir o calor latente se houver mudança de fase no caminho.",
     "titulo": "Trocas de calor e equilíbrio térmico"
    }
   ],
   "fala": [
    "Calor sensível é o que muda a temperatura; calor latente é o que muda o estado, sem o termômetro se mexer.",
    "Enquanto o gelo derrete, a mistura fica a 0 °C: toda a energia vai para quebrar a estrutura do gelo.",
    "Água demora para esquentar e para esfriar porque o calor específico dela é alto; é o que suaviza o clima do litoral."
   ],
   "fechamento": "Temperatura mudando pede m·c·ΔT, estado mudando pede m·L, e mistura isolada pede soma dos calores igual a zero.",
   "n": 15,
   "objetivo": "Calcular calor sensível e latente, interpretar curvas de aquecimento e resolver misturas sem mudança de fase.",
   "pegadinhas": [
    "Usar Q = m·c·ΔT durante a fusão ou vaporização, quando ΔT = 0 mas há calor trocado: aí vale Q = m·L.",
    "Esquecer o sinal do calor cedido ao montar a equação da mistura, chegando a uma temperatura de equilíbrio fora do intervalo entre as temperaturas iniciais."
   ],
   "quadro": [
    "Calor sensível: Q = m · c · ΔT",
    "Calor latente: Q = m · L (temperatura constante)",
    "Água: c = 1 cal/(g·°C); gelo: L = 80 cal/g",
    "Sistema isolado: ΣQ = 0",
    "1 cal ≈ 4,2 J"
   ],
   "tema": "Calor sensível, calor latente e mudanças de fase"
  },
  {
   "cai": "Aparece em garrafa térmica, telhado, roupa de inverno, brisa do mar e efeito estufa, quase sempre como questão conceitual sobre condução, convecção e radiação. Saber nomear o processo em cada situação resolve a maioria.",
   "exemplo": {
    "enunciado": "Uma parede de área 10 m² e espessura 0,2 m separa um ambiente a 30 °C do exterior a 10 °C. A condutividade térmica do material é k = 0,8 W/(m·°C). Qual é a taxa de calor que atravessa a parede por condução? E se a espessura dobrar?",
    "resolucao": "Fluxo = k·A·ΔT/espessura = 0,8 · 10 · 20/0,2 = 160/0,2 = 800 W. Dobrando a espessura para 0,4 m, o fluxo cai pela metade: 400 W. Parede mais grossa, menos calor atravessando por segundo."
   },
   "exercicios": [
    {
     "alternativas": [
      "a condução e a convecção, pois falta matéria para esses processos.",
      "apenas a radiação térmica.",
      "a pressão da bebida sobre as paredes.",
      "a evaporação da bebida.",
      "o calor específico da bebida."
     ],
     "correta": 0,
     "enunciado": "A garrafa térmica conserva bebidas quentes ou frias por horas. O vácuo existente entre suas paredes duplas tem a função principal de reduzir:",
     "gabarito": "Sem matéria entre as paredes, não há condução nem convecção significativas. A radiação é reduzida pelo espelhamento das paredes, não pelo vácuo. Pressão, evaporação e calor específico não são o alvo do vácuo."
    },
    {
     "alternativas": [
      "a água do mar esquenta mais rápido que a areia e empurra o ar.",
      "o ar frio é sempre atraído pela areia quente por gravidade.",
      "as ondas do mar empurram o ar em direção à praia.",
      "a radiação solar é refletida pela água em direção à terra.",
      "o ar sobre a terra, mais quente, sobe, e o ar mais frio do mar avança para ocupar seu lugar."
     ],
     "correta": 4,
     "enunciado": "Durante o dia, em regiões litorâneas, sopra frequentemente uma brisa do mar em direção à terra. Esse fenômeno ocorre porque:",
     "gabarito": "É convecção: a terra esquenta mais rápido que a água, o ar sobre ela dilata, fica menos denso e sobe; o ar mais frio sobre o mar se desloca horizontalmente para a terra, formando a brisa marítima."
    },
    {
     "alternativas": [
      "absorve uma fração maior da radiação solar incidente.",
      "impede a convecção do ar ao redor do corpo.",
      "tem maior calor específico que a branca.",
      "emite menos radiação que a branca na mesma temperatura.",
      "conduz melhor o calor do corpo para fora."
     ],
     "correta": 0,
     "enunciado": "Num dia de sol forte, uma pessoa com camiseta preta sente mais calor que outra com camiseta branca, nas mesmas condições. A explicação física é que a camiseta preta:",
     "gabarito": "Superfícies escuras absorvem mais radiação e também emitem mais; aqui o efeito dominante é a absorção da radiação do Sol. Condução, convecção e calor específico não explicam a diferença de cor."
    }
   ],
   "explicacao": [
    {
     "texto": "Na condução, a energia passa de partícula para partícula sem transporte de matéria, como ao longo do cabo de uma panela. Metais conduzem bem; madeira, isopor, lã e ar parado conduzem mal e servem de isolantes. O fluxo de calor por uma parede cresce com a área e com a diferença de temperatura, e diminui com a espessura: parede mais grossa isola mais. A sensação de frio ao tocar metal e madeira à mesma temperatura vem da condução mais rápida no metal, que rouba calor da mão depressa.",
     "titulo": "Condução: calor de vizinho para vizinho"
    },
    {
     "texto": "Na convecção, o próprio fluido se move: a parte aquecida dilata, fica menos densa e sobe, enquanto a parte fria desce. É o que move a água na panela, o ar sobre um aquecedor e a brisa marítima durante o dia, quando o ar sobre a terra quente sobe e o ar do mar avança para ocupar o lugar. Sem fluido ou com fluido impedido de circular, não há convecção.",
     "titulo": "Convecção: o fluido carrega o calor"
    },
    {
     "texto": "Todo corpo emite radiação térmica, ondas eletromagnéticas que atravessam o vácuo. Superfícies escuras e foscas absorvem e emitem bem; superfícies claras e espelhadas refletem. A garrafa térmica ataca os três processos: o vácuo entre as paredes corta condução e convecção, as paredes espelhadas reduzem a radiação e a tampa isolante diminui as perdas pela boca. O efeito estufa segue lógica parecida: gases da atmosfera absorvem parte da radiação infravermelha emitida pela Terra e dificultam sua saída para o espaço.",
     "titulo": "Radiação e a garrafa térmica"
    }
   ],
   "fala": [
    "Calor anda de três jeitos: encostando, que é condução; com o fluido se mexendo, que é convecção; e pelo espaço, sem precisar de matéria, que é radiação.",
    "O calor do Sol chega até nós por radiação, porque entre o Sol e a Terra quase não há matéria para conduzir ou convectar.",
    "Roupa de inverno não esquenta ninguém: ela só dificulta a saída do calor que o corpo produz."
   ],
   "fechamento": "Condução encosta, convecção circula, radiação atravessa o vácuo: identificar o processo é metade da questão.",
   "n": 16,
   "objetivo": "Distinguir condução, convecção e radiação e explicar como isolantes térmicos e a garrafa térmica reduzem cada uma delas.",
   "pegadinhas": [
    "Dizer que o cobertor ou a roupa de lã produzem calor: eles apenas reduzem a perda do calor do corpo.",
    "Atribuir a chegada do calor do Sol à convecção ou à condução, esquecendo que no espaço quase não há matéria e só a radiação atravessa o vácuo."
   ],
   "quadro": [
    "Condução: contato, sem transporte de matéria",
    "Convecção: fluido em movimento (sobe o quente)",
    "Radiação: ondas eletromagnéticas, atravessa o vácuo",
    "Escuro/fosco absorve; claro/espelhado reflete",
    "Garrafa térmica: vácuo + espelho + tampa isolante"
   ],
   "tema": "Propagação do calor e isolamento térmico"
  },
  {
   "cai": "Aparece em pneu que esquenta, seringa, balão e botijão, pedindo o que acontece com pressão, volume e temperatura numa transformação. Temperatura sempre em kelvin é o ponto que mais derruba aluno.",
   "exemplo": {
    "enunciado": "Um gás está num recipiente com pistão móvel, ocupando 2 L a 27 °C, sob pressão constante. Ele é aquecido até 327 °C. Qual passa a ser o seu volume?",
    "resolucao": "Convertendo: T₁ = 27 + 273 = 300 K e T₂ = 327 + 273 = 600 K. Na isobárica, V₂ = V₁ · T₂/T₁ = 2 · 600/300 = 4 L. A temperatura absoluta dobrou, o volume dobrou."
   },
   "exercicios": [
    {
     "alternativas": [
      "1 atm",
      "2 atm",
      "3 atm",
      "4 atm",
      "6 atm"
     ],
     "correta": 3,
     "enunciado": "Uma seringa fechada contém ar a 2 atm ocupando 3 L, à temperatura ambiente constante. Empurrando o êmbolo até o volume cair para 1,5 L, sem mudança de temperatura, a pressão do ar passa a ser de:",
     "gabarito": "Transformação isotérmica: p₂ = p₁ · V₁/V₂ = 2 · 3/1,5 = 4 atm. Volume caiu à metade, pressão dobrou."
    },
    {
     "alternativas": [
      "0,5 L",
      "1 L",
      "1,5 L",
      "2 L",
      "4 L"
     ],
     "correta": 3,
     "enunciado": "Um balão flexível contém 1 L de gás a 273 K, sob pressão constante igual à atmosférica. Aquecido até 546 K, o volume do balão passa a ser de:",
     "gabarito": "Isobárica: V₂ = V₁ · T₂/T₁ = 1 · 546/273 = 2 L. A temperatura absoluta dobrou, logo o volume dobra."
    },
    {
     "alternativas": [
      "0,67 atm",
      "1 atm",
      "4,5 atm",
      "2 atm",
      "1,5 atm"
     ],
     "correta": 4,
     "enunciado": "Um botijão rígido e fechado contém gás a 1 atm e 300 K. Deixado ao sol, o gás chega a 450 K. A nova pressão dentro do botijão é de:",
     "gabarito": "Volume constante: p₂ = p₁ · T₂/T₁ = 1 · 450/300 = 1,5 atm. É por isso que recipientes fechados de gás não devem ficar expostos a calor intenso."
    }
   ],
   "explicacao": [
    {
     "texto": "Para um gás ideal, p·V = n·R·T, em que n é o número de mols e T é a temperatura absoluta, em kelvin. Para uma quantidade fixa de gás, vale a equação geral: p₁·V₁/T₁ = p₂·V₂/T₂. Quase toda questão de transformação gasosa se resolve montando essa igualdade e cancelando a grandeza que não muda.",
     "titulo": "Equação de estado do gás ideal"
    },
    {
     "texto": "Na isotérmica (T constante), p·V é constante: comprimir à metade do volume dobra a pressão. Na isobárica (p constante), V/T é constante: aquecer de 300 K para 600 K dobra o volume, como num balão de ar quente. Na isocórica ou isovolumétrica (V constante), p/T é constante: é o pneu e o botijão fechado ao sol, cuja pressão sobe com a temperatura.",
     "titulo": "As três transformações clássicas"
    },
    {
     "texto": "A temperatura precisa estar em kelvin porque as proporcionalidades valem a partir do zero absoluto; usar Celsius destrói a conta, principalmente quando a temperatura passa perto de 0 °C. Pressão e volume podem ficar em atm e litros, desde que consistentes dos dois lados da equação. Em gráficos p × V, a isotérmica é uma curva hiperbólica; quanto mais afastada da origem, maior a temperatura.",
     "titulo": "Cuidados de unidade e de leitura"
    }
   ],
   "fala": [
    "Gás ideal obedece a uma conta só: p·V = n·R·T, com a temperatura em kelvin, sempre.",
    "Apertou o gás sem deixar esquentar, a pressão sobe: é a lei de Boyle, pressão e volume inversamente proporcionais.",
    "Pneu calibrado de manhã, depois de rodar no asfalto quente, marca pressão maior porque o ar de dentro esquentou."
   ],
   "fechamento": "Gás ideal é p·V = n·R·T com kelvin: identifique o que fica constante e a proporcionalidade faz o resto.",
   "n": 17,
   "objetivo": "Aplicar a equação geral dos gases e reconhecer as transformações isotérmica, isobárica e isocórica.",
   "pegadinhas": [
    "Usar a temperatura em Celsius na proporcionalidade: dobrar de 27 °C para 54 °C não dobra o volume de coisa nenhuma.",
    "Confundir os nomes: isobárica mantém a pressão, isocórica mantém o volume, isotérmica mantém a temperatura."
   ],
   "quadro": [
    "p·V = n·R·T  (T sempre em kelvin)",
    "Quantidade fixa: p₁V₁/T₁ = p₂V₂/T₂",
    "Isotérmica: p·V = constante",
    "Isobárica: V/T = constante",
    "Isocórica: p/T = constante"
   ],
   "tema": "Gases ideais e suas transformações"
  },
  {
   "cai": "Aparece em motor, compressor, expansão de gás e gráficos p × V, pedindo variação de energia interna, calor ou trabalho. O sinal do trabalho é o ponto crítico da questão.",
   "exemplo": {
    "enunciado": "Um gás recebe 500 J de calor de uma fonte e, ao expandir, realiza 200 J de trabalho empurrando um pistão. Qual é a variação da energia interna do gás?",
    "resolucao": "ΔU = Q − W = 500 − 200 = 300 J. A energia interna aumenta 300 J, ou seja, o gás termina mais quente do que começou."
   },
   "exercicios": [
    {
     "alternativas": [
      "−100 J",
      "0 J",
      "50 J",
      "200 J",
      "100 J"
     ],
     "correta": 4,
     "enunciado": "Numa bomba de encher pneu, o ar é comprimido rapidamente, sem tempo de trocar calor com o ambiente. Nesse processo, o trabalho realizado pelo gás é de −100 J. A variação da energia interna do ar é de:",
     "gabarito": "Compressão rápida é adiabática: Q = 0. ΔU = Q − W = 0 − (−100) = +100 J. A energia interna aumenta e o ar esquenta, como se percebe na bomba."
    },
    {
     "alternativas": [
      "20 J",
      "200 J",
      "2 000 J",
      "20 000 J",
      "200 000 J"
     ],
     "correta": 1,
     "enunciado": "Um gás se expande sob pressão constante de 1,0·10⁵ Pa, com o volume aumentando de 2 L. O trabalho realizado pelo gás nessa expansão é de:",
     "gabarito": "ΔV = 2 L = 0,002 m³. W = p · ΔV = 1,0·10⁵ · 0,002 = 200 J. O erro clássico é não converter litros para m³."
    },
    {
     "alternativas": [
      "400 J e 0 J",
      "0 J e 400 J",
      "200 J e 200 J",
      "400 J e 400 J",
      "−400 J e 0 J"
     ],
     "correta": 0,
     "enunciado": "Um gás ideal sofre uma expansão isotérmica, recebendo 400 J de calor da fonte. Nessa transformação, o trabalho realizado pelo gás e a variação de sua energia interna são, respectivamente:",
     "gabarito": "Temperatura constante em gás ideal significa ΔU = 0. Pela primeira lei, 0 = Q − W, logo W = Q = 400 J: todo o calor recebido se converte em trabalho."
    }
   ],
   "explicacao": [
    {
     "texto": "A energia interna U de um gás ideal depende só da sua temperatura: esquentou, U aumentou; esfriou, U diminuiu. A primeira lei da termodinâmica é a conservação de energia aplicada ao gás: ΔU = Q − W, em que Q é o calor recebido pelo gás e W é o trabalho realizado pelo gás. Se o gás recebe calor e não realiza trabalho, tudo vira energia interna; se expande sem receber calor, paga o trabalho com a própria energia interna e esfria.",
     "titulo": "Energia interna e a primeira lei"
    },
    {
     "texto": "Quando o gás expande empurrando um pistão, realiza trabalho positivo; quando é comprimido, o trabalho realizado pelo gás é negativo. Numa expansão a pressão constante, W = p · ΔV. Em qualquer transformação, o trabalho é numericamente igual à área sob a curva no gráfico p × V: expansão dá área positiva, compressão dá área negativa e, num ciclo fechado, o trabalho líquido é a área interna do ciclo.",
     "titulo": "Trabalho do gás e o gráfico p × V"
    },
    {
     "texto": "Na transformação isotérmica de um gás ideal, ΔT = 0, logo ΔU = 0 e Q = W: todo calor recebido vira trabalho. Na adiabática, Q = 0 e ΔU = −W: expandir adiabaticamente esfria o gás, comprimir esquenta, como na bomba de encher pneu. Na isocórica, W = 0 e ΔU = Q. Num ciclo completo, o gás volta ao estado inicial, ΔU = 0 e o calor líquido recebido é igual ao trabalho líquido realizado.",
     "titulo": "Casos especiais que caem sempre"
    }
   ],
   "fala": [
    "Primeira lei é contabilidade de energia: o que entra como calor ou sai como trabalho ou fica guardado dentro do gás.",
    "Gás que expande empurra o pistão e realiza trabalho; gás comprimido recebe trabalho.",
    "No gráfico pressão por volume, trabalho é área: decorou isso, resolveu metade das questões."
   ],
   "fechamento": "ΔU = Q − W com sinal certo e trabalho como área no p × V: é só isso, mas o sinal decide a questão.",
   "n": 18,
   "objetivo": "Aplicar a primeira lei da termodinâmica com a convenção de sinais correta e calcular o trabalho num gráfico pressão × volume.",
   "pegadinhas": [
    "Trocar o sinal do trabalho na compressão: se o gás é comprimido, o trabalho realizado por ele é negativo, e ΔU = Q − (negativo) aumenta.",
    "Achar que energia interna depende do volume ou da pressão isoladamente: no gás ideal, ela só depende da temperatura."
   ],
   "quadro": [
    "ΔU = Q − W  (W = trabalho realizado pelo gás)",
    "Expansão: W > 0   Compressão: W < 0",
    "Pressão constante: W = p · ΔV",
    "Trabalho = área no gráfico p × V",
    "Isotérmica: ΔU = 0   Adiabática: Q = 0   Isocórica: W = 0"
   ],
   "tema": "Primeira lei da termodinâmica e trabalho do gás"
  },
  {
   "cai": "Aparece em motor de carro, usina, geladeira e ar-condicionado, pedindo rendimento, calor rejeitado ou o limite de Carnot. Também cai como questão conceitual sobre a impossibilidade de rendimento de 100%.",
   "exemplo": {
    "enunciado": "Uma máquina térmica ideal de Carnot opera entre uma fonte quente a 600 K e uma fonte fria a 300 K. Qual é o seu rendimento máximo? Se ela recebe 1 000 J da fonte quente, quanto trabalho realiza no máximo?",
    "resolucao": "η_máx = 1 − 300/600 = 1 − 0,5 = 0,5, ou seja, 50%. Trabalho máximo: W = 0,5 · 1 000 = 500 J; os outros 500 J são rejeitados para a fonte fria."
   },
   "exercicios": [
    {
     "alternativas": [
      "25% e 1 500 J",
      "25% e 500 J",
      "40% e 1 500 J",
      "75% e 500 J",
      "100% e 0 J"
     ],
     "correta": 0,
     "enunciado": "Um motor recebe 2 000 J de calor da queima do combustível a cada ciclo e realiza 500 J de trabalho útil. O rendimento desse motor e o calor rejeitado por ciclo são, respectivamente:",
     "gabarito": "η = W/Q_quente = 500/2 000 = 25%. O calor rejeitado é 2 000 − 500 = 1 500 J. Rendimento de 100% violaria a segunda lei."
    },
    {
     "alternativas": [
      "20%",
      "40%",
      "60%",
      "67%",
      "100%"
     ],
     "correta": 1,
     "enunciado": "Uma usina idealizada opera segundo o ciclo de Carnot entre uma fonte quente a 500 K e uma fonte fria a 300 K. O rendimento máximo teórico dessa usina é de:",
     "gabarito": "η_máx = 1 − 300/500 = 1 − 0,6 = 0,4 = 40%. Quem calcula 300/500 = 60% esquece o 1 − na fórmula."
    },
    {
     "alternativas": [
      "é possível, basta usar materiais sem atrito.",
      "é possível apenas se a fonte estiver muito quente.",
      "funcionaria se o ciclo fosse suficientemente lento.",
      "viola a primeira lei da termodinâmica.",
      "viola a segunda lei da termodinâmica, mesmo sem atrito."
     ],
     "correta": 4,
     "enunciado": "Um inventor anuncia uma máquina que, em ciclos, retira calor de uma única fonte e o converte integralmente em trabalho, sem rejeitar calor algum. Pela física conhecida, essa máquina:",
     "gabarito": "A energia se conservaria, então a primeira lei não é o problema. A segunda lei proíbe converter todo o calor em trabalho num ciclo: sempre é preciso rejeitar parte para uma fonte fria, mesmo numa máquina ideal sem atrito."
    }
   ],
   "explicacao": [
    {
     "texto": "Uma máquina térmica retira calor Q_quente de uma fonte quente, realiza trabalho W e rejeita o restante Q_frio para uma fonte fria, em ciclos. Pela conservação de energia, Q_quente = W + Q_frio. O rendimento é a fração do calor recebido que vira trabalho: η = W/Q_quente. Motores reais têm rendimento bem abaixo de 100%, tipicamente algumas dezenas de por cento.",
     "titulo": "Como funciona uma máquina térmica"
    },
    {
     "texto": "A segunda lei da termodinâmica afirma, entre outras formulações, que é impossível uma máquina cíclica converter todo o calor recebido em trabalho, sem rejeitar nada para uma fonte fria. Também afirma que o calor não passa espontaneamente de um corpo frio para um quente: para isso, é preciso gastar trabalho, como fazem geladeira e ar-condicionado. Processos naturais têm sentido preferencial, ligado ao aumento da entropia do universo.",
     "titulo": "Segunda lei: há um limite que não se negocia"
    },
    {
     "texto": "A máquina ideal de Carnot, operando entre uma fonte quente a T_quente e uma fria a T_fria, ambas em kelvin, tem o maior rendimento possível entre essas temperaturas: η_máx = 1 − T_fria/T_quente. Nenhuma máquina real entre as mesmas fontes supera esse valor. Para aumentar o limite, é preciso fonte quente mais quente ou fonte fria mais fria, e é por isso que motores e usinas trabalham com temperaturas tão altas.",
     "titulo": "Ciclo de Carnot: o rendimento máximo"
    }
   ],
   "fala": [
    "Nenhuma máquina térmica transforma todo o calor em trabalho: sempre sobra um resto que vai para a fonte fria.",
    "Motor de carro joga fora, pelo escapamento e pelo radiador, mais energia do que entrega às rodas.",
    "Geladeira não cria frio do nada: ela gasta trabalho para empurrar calor de dentro para fora, contra o sentido natural."
   ],
   "fechamento": "Máquina térmica sempre rejeita calor: rendimento é trabalho sobre calor da fonte quente, e Carnot, em kelvin, marca o teto.",
   "n": 19,
   "objetivo": "Calcular rendimento de máquinas térmicas, aplicar o limite de Carnot e enunciar a segunda lei da termodinâmica.",
   "pegadinhas": [
    "Usar temperaturas em Celsius na fórmula de Carnot: a razão T_fria/T_quente só faz sentido em kelvin.",
    "Calcular o rendimento dividindo o trabalho pelo calor rejeitado: o denominador é sempre o calor retirado da fonte quente."
   ],
   "quadro": [
    "Q_quente = W + Q_frio",
    "Rendimento: η = W/Q_quente",
    "Carnot: η_máx = 1 − T_fria/T_quente  (kelvin)",
    "Rendimento de 100% é impossível (2ª lei)",
    "Calor espontâneo: do quente para o frio"
   ],
   "tema": "Máquinas térmicas, rendimento e segunda lei"
  },
  {
   "cai": "Aparece em som, luz, rádio, ultrassom e ondas na água, pedindo velocidade, frequência ou comprimento de onda a partir das outras grandezas. A equação fundamental da ondulatória resolve quase tudo.",
   "exemplo": {
    "enunciado": "Um alto-falante emite um som de frequência 170 Hz no ar, onde a velocidade do som é 340 m/s. Qual é o comprimento de onda desse som?",
    "resolucao": "De v = λ·f, λ = v/f = 340/170 = 2 m. É uma onda sonora de dois metros entre cristas vizinhas, típica de um som grave."
   },
   "exercicios": [
    {
     "alternativas": [
      "36 Hz e 0,028 s",
      "15 Hz e 0,25 s",
      "0,25 Hz e 4 s",
      "4 Hz e 4 s",
      "4 Hz e 0,25 s"
     ],
     "correta": 4,
     "enunciado": "Ondas se propagam num tanque com velocidade de 12 m/s e comprimento de onda de 3 m. A frequência dessas ondas e o seu período são, respectivamente:",
     "gabarito": "f = v/λ = 12/3 = 4 Hz. O período é T = 1/f = 0,25 s. Inverter a divisão dá 0,25 Hz, que é o valor do período disfarçado de frequência."
    },
    {
     "alternativas": [
      "3,4 m",
      "17 m",
      "34 m",
      "68 m",
      "340 m"
     ],
     "correta": 1,
     "enunciado": "Um morcego emite ultrassom e recebe o eco de um obstáculo 0,1 s depois da emissão. Adote a velocidade do som no ar como 340 m/s. A distância do morcego ao obstáculo é de aproximadamente:",
     "gabarito": "O som percorre ida e volta: distância total = 340 · 0,1 = 34 m. A distância até o obstáculo é metade disso, 17 m. Esquecer a volta é o erro clássico das questões de eco."
    },
    {
     "alternativas": [
      "a frequência fica igual e o comprimento de onda aumenta.",
      "a frequência aumenta e o comprimento de onda fica igual.",
      "a frequência e o comprimento de onda aumentam.",
      "a frequência diminui e o comprimento de onda fica igual.",
      "nada muda, pois é a mesma onda."
     ],
     "correta": 0,
     "enunciado": "Uma onda sonora passa do ar para a água, onde o som se propaga mais rápido. Nessa passagem, é correto afirmar que:",
     "gabarito": "A frequência é determinada pela fonte e não muda. Como v = λ·f e a velocidade aumenta na água, o comprimento de onda aumenta na mesma proporção."
    }
   ],
   "explicacao": [
    {
     "texto": "Numa onda periódica, o comprimento de onda λ é a distância entre duas cristas vizinhas; a frequência f é o número de oscilações por segundo, medida em hertz (Hz); e o período T é o tempo de uma oscilação completa, com T = 1/f. Ondas podem ser transversais, como as da luz e as de uma corda, com vibração perpendicular à propagação, ou longitudinais, como o som no ar, com vibração ao longo da propagação.",
     "titulo": "Anatomia de uma onda"
    },
    {
     "texto": "A velocidade de propagação é v = λ · f, ou equivalentemente v = λ/T. Conhecidas duas grandezas, a terceira sai direto. O som no ar viaja a cerca de 340 m/s e a luz no vácuo a 3,0·10⁸ m/s. Sons graves têm frequência baixa e comprimento de onda grande; sons agudos, o contrário. No espectro eletromagnético, todas as ondas viajam à mesma velocidade no vácuo, mudando apenas frequência e comprimento de onda.",
     "titulo": "Equação fundamental: v = λ·f"
    },
    {
     "texto": "Ao passar de um meio para outro, a velocidade da onda muda porque depende do meio, mas a frequência permanece a mesma, pois é determinada pela fonte que vibra. Como v = λ·f, o comprimento de onda muda na mesma proporção da velocidade. É o que acontece com a luz ao entrar na água e com o som ao passar do ar para a água: a nota musical continua a mesma, mas o comprimento de onda é outro.",
     "titulo": "Troca de meio: frequência é da fonte"
    }
   ],
   "fala": [
    "Onda transporta energia sem transportar matéria: a boia sobe e desce, mas não viaja com a onda do mar.",
    "Uma equação governa tudo aqui: velocidade é frequência vezes comprimento de onda.",
    "Quando a onda muda de meio, quem manda é a fonte: a frequência fica, a velocidade e o comprimento se ajustam."
   ],
   "fechamento": "v = λ·f e T = 1/f resolvem a conta; na troca de meio, a frequência fica e o comprimento de onda acompanha a velocidade.",
   "n": 20,
   "objetivo": "Relacionar velocidade, frequência, período e comprimento de onda e reconhecer o que muda quando a onda troca de meio.",
   "pegadinhas": [
    "Confundir período com frequência: se f = 5 Hz, o período é 0,2 s, e não 5 s.",
    "Achar que a frequência muda quando a onda entra em outro meio: quem muda é a velocidade e, com ela, o comprimento de onda."
   ],
   "quadro": [
    "v = λ · f",
    "T = 1/f   (período e frequência são inversos)",
    "Som no ar: v ≈ 340 m/s",
    "Luz no vácuo: c = 3,0·10⁸ m/s",
    "Mudou de meio: f fica, v e λ mudam"
   ],
   "tema": "Ondas: velocidade, frequência e comprimento de onda"
  },
  {
   "cai": "No ENEM, o som aparece ligado a música, audição, ultrassom e medição de distâncias, quase sempre cobrando a diferença entre altura, intensidade e timbre. A conta mais comum é a do eco, com o tempo de ida e volta da onda.",
   "exemplo": {
    "enunciado": "Um estudante grita diante de um paredão rochoso e ouve o eco 1,0 s depois. Adotando a velocidade do som no ar igual a 340 m/s, qual é a distância entre o estudante e o paredão?",
    "resolucao": "O som vai até o paredão e volta, percorrendo 2d em 1,0 s. Logo, 2d = v · Δt = 340 · 1,0 = 340 m. Portanto, d = 170 m. Quem esquece de dividir por 2 encontra 340 m, o dobro do correto."
   },
   "exercicios": [
    {
     "alternativas": [
      "A amplitude da onda",
      "A frequência da onda",
      "A velocidade do som no ar",
      "O comprimento de onda",
      "A intensidade sonora em decibéis"
     ],
     "correta": 1,
     "enunciado": "Em um show, o cantor sustenta uma nota cada vez mais aguda, sem alterar o volume do microfone. Do ponto de vista físico, o que está aumentando na onda sonora produzida?",
     "gabarito": "Nota mais aguda significa maior frequência, pois a altura depende da frequência. A amplitude e a intensidade não mudaram, já que o volume foi mantido. A velocidade do som no ar depende do meio, não da nota. Como v = λ · f e v é constante no mesmo meio, se f aumenta, λ diminui, e não aumenta."
    },
    {
     "alternativas": [
      "150 m",
      "375 m",
      "300 m",
      "600 m",
      "750 m"
     ],
     "correta": 2,
     "enunciado": "Um navio emite um pulso de ultrassom em direção ao fundo do mar e recebe o eco 0,40 s depois. Sabendo que a velocidade do som na água é de aproximadamente 1.500 m/s, a profundidade do local é de:",
     "gabarito": "O pulso percorre ida e volta: 2d = v · Δt = 1.500 · 0,40 = 600 m, logo d = 300 m. A alternativa de 600 m é o erro de quem não divide por 2; as demais não resultam dessa conta."
    },
    {
     "alternativas": [
      "altura dos sons",
      "frequência fundamental",
      "velocidade de propagação",
      "intensidade sonora",
      "timbre dos sons"
     ],
     "correta": 4,
     "enunciado": "Um violino e uma flauta tocam a mesma nota musical, com a mesma intensidade, e mesmo assim conseguimos identificar qual instrumento está tocando. Essa identificação é possível graças à diferença de:",
     "gabarito": "Mesma nota significa mesma frequência fundamental e mesma altura; a intensidade também foi dada como igual e a velocidade no ar é a mesma para os dois. O que muda é a forma da onda, ou seja, o timbre, a assinatura de cada instrumento."
    }
   ],
   "explicacao": [
    {
     "texto": "A altura do som depende da frequência da vibração. Frequência baixa gera som grave; frequência alta, som agudo. A voz humana e os instrumentos musicais mudam de nota mudando a frequência. O ouvido humano percebe, em geral, frequências entre cerca de 20 Hz e 20.000 Hz. Abaixo disso está o infrassom; acima, o ultrassom, usado em exames médicos e na ecolocalização de morcegos e golfinhos.",
     "titulo": "Altura: grave ou agudo"
    },
    {
     "texto": "A intensidade está ligada à amplitude da onda e à energia que ela transporta: é o que percebemos como som forte ou fraco, medido em decibéis (dB). Já o timbre é a 'assinatura' da fonte: é ele que permite distinguir um violão de um piano tocando a mesma nota, com a mesma intensidade. O timbre depende da forma da onda, isto é, da mistura de harmônicos que acompanha a frequência fundamental.",
     "titulo": "Intensidade e timbre"
    },
    {
     "texto": "Ao encontrar um obstáculo, o som pode ser refletido. Se o som refletido chega ao ouvido com atraso suficiente para ser percebido separado do som original, temos o eco; se chega quase junto, temos reverberação, comum em salas e igrejas. Adotando a velocidade do som no ar como 340 m/s, a distância até o obstáculo é d = v · Δt / 2, porque o som percorre o caminho duas vezes: ida e volta.",
     "titulo": "Eco e reverberação"
    }
   ],
   "fala": [
    "Som é vibração que precisa de meio material: no vácuo, não há som.",
    "Guardem três perguntas: o som é grave ou agudo? É forte ou fraco? Quem está produzindo? Cada pergunta é uma qualidade diferente.",
    "E quando o som bate e volta, ele vira uma régua: pelo tempo do eco a gente mede distância."
   ],
   "fechamento": "Altura é frequência, intensidade é energia, timbre é a assinatura da fonte — e o eco transforma tempo em distância.",
   "n": 21,
   "objetivo": "Distinguir altura, intensidade e timbre e calcular distâncias pelo eco usando a velocidade do som no ar.",
   "pegadinhas": [
    "Confundir altura com intensidade: som agudo não é som forte, e som grave não é som fraco; altura é frequência, intensidade é amplitude.",
    "No eco, esquecer que o tempo medido é de ida e volta e não dividir a distância por 2."
   ],
   "quadro": [
    "Altura → frequência: grave = f baixa · agudo = f alta",
    "Intensidade → amplitude/energia: forte ou fraco (dB)",
    "Timbre → forma da onda: distingue a fonte",
    "v = λ · f · som no ar ≈ 340 m/s",
    "Eco: d = v · Δt / 2 (ida e volta)"
   ],
   "tema": "Som: altura, intensidade, timbre e eco"
  },
  {
   "cai": "O ENEM cobra o efeito Doppler em sirenes, radares de trânsito, exames de ultrassom e na expansão do Universo. O essencial é prever se a frequência percebida aumenta ou diminui, e por quê.",
   "exemplo": {
    "enunciado": "A sirene de uma ambulância emite som de 680 Hz. A ambulância se aproxima de um pedestre parado a 34 m/s. Adotando a velocidade do som no ar igual a 340 m/s, qual frequência o pedestre percebe?",
    "resolucao": "Fonte se aproximando: f' = f · v/(v − vբ) = 680 · 340/(340 − 34) = 680 · 340/306 ≈ 756 Hz. Como esperado na aproximação, a frequência percebida (756 Hz) é maior que a emitida (680 Hz): o som soa mais agudo."
   },
   "exercicios": [
    {
     "alternativas": [
      "menor, e o som parece mais grave",
      "maior, e o som parece mais agudo",
      "igual, pois a fonte não muda de nota",
      "maior, porque o som fica mais fraco com a distância",
      "menor, porque a velocidade do som diminui"
     ],
     "correta": 0,
     "enunciado": "Um trem apita ao se afastar da estação, onde um passageiro aguarda parado. Comparada à frequência do apito emitido, a frequência percebida pelo passageiro é:",
     "gabarito": "No afastamento, as frentes de onda chegam mais espaçadas e a frequência percebida diminui: som mais grave. A fonte realmente não muda a nota emitida, mas a percebida muda — por isso a alternativa da igualdade falha. A intensidade diminui com a distância, mas isso não altera a frequência, e a velocidade do som no ar permanece a mesma."
    },
    {
     "alternativas": [
      "se aproximando da Terra",
      "se afastando da Terra",
      "parada em relação à Terra",
      "emitindo luz mais intensa",
      "mais quente do que o esperado"
     ],
     "correta": 1,
     "enunciado": "O espectro da luz de uma galáxia distante mostra as linhas características deslocadas para comprimentos de onda maiores do que os medidos em laboratório. Esse deslocamento para o vermelho indica que a galáxia está:",
     "gabarito": "Comprimento de onda maior significa frequência menor, o que, pelo efeito Doppler, corresponde ao afastamento da fonte. Na aproximação o deslocamento seria para o azul, com λ menor. Intensidade e temperatura não produzem esse deslocamento sistemático das linhas."
    },
    {
     "alternativas": [
      "773 Hz",
      "765 Hz",
      "850 Hz",
      "944 Hz",
      "680 Hz"
     ],
     "correta": 0,
     "enunciado": "Uma fonte sonora emite 850 Hz e se afasta de um observador parado a 34 m/s. Adotando a velocidade do som no ar igual a 340 m/s, a frequência percebida é aproximadamente:",
     "gabarito": "Fonte se afastando: f' = f · v/(v + vբ) = 850 · 340/(340 + 34) = 850 · 340/374 ≈ 773 Hz, menor que a emitida, como deve ser no afastamento. O valor 944 Hz sairia usando o sinal de aproximação; 850 Hz ignoraria o efeito."
    }
   ],
   "explicacao": [
    {
     "texto": "Quando a fonte se aproxima do observador, cada nova frente de onda é emitida mais perto da anterior, então as frentes chegam mais juntas: o comprimento de onda percebido diminui e a frequência percebida aumenta, som mais agudo. No afastamento ocorre o contrário: frentes mais espaçadas, frequência menor, som mais grave. O efeito existe sempre que há movimento relativo entre fonte e observador.",
     "titulo": "Aproximação comprime, afastamento estica"
    },
    {
     "texto": "Para o som, a frequência percebida é f' = f · (v ± vₒ) / (v ∓ vբ), em que v é a velocidade do som no meio (no ar, cerca de 340 m/s), vₒ é a velocidade do observador e vբ, a da fonte. A regra prática: aproximação aumenta f', afastamento diminui f'. Se só a fonte se move e se aproxima, usa-se f' = f · v / (v − vբ); se ela se afasta, f' = f · v / (v + vբ). Conferir o sentido pelo resultado esperado evita erro de sinal.",
     "titulo": "A fórmula e os sinais"
    },
    {
     "texto": "Radares de trânsito emitem ondas eletromagnéticas e medem a mudança de frequência da onda refletida pelo carro para calcular sua velocidade. O ultrassom Doppler mede a velocidade do fluxo sanguíneo e os batimentos do coração do feto. Na astronomia, a luz de galáxias distantes chega com frequência menor e comprimento de onda maior, deslocada para o vermelho (redshift), evidência de que elas se afastam e de que o Universo está em expansão.",
     "titulo": "Aplicações: radar, medicina e Universo"
    }
   ],
   "fala": [
    "Quem já ouviu uma ambulância passar conhece o efeito Doppler sem saber o nome: o som vem agudo, passa e fica grave.",
    "A fonte não mudou a nota. O que muda é a frequência que chega ao seu ouvido, porque as frentes de onda ficam comprimidas na aproximação e esticadas no afastamento.",
    "É esse mesmo efeito, com a luz, que mostra que as galáxias estão se afastando."
   ],
   "fechamento": "Aproximou, a frequência percebida sobe; afastou, desce — vale para a sirene na rua e para a galáxia no céu.",
   "n": 22,
   "objetivo": "Explicar a mudança de frequência percebida quando há movimento relativo entre fonte e observador e aplicá-la a situações do cotidiano e da astronomia.",
   "pegadinhas": [
    "Achar que a fonte muda a frequência emitida: quem muda é a frequência percebida pelo observador; a sirene emite sempre o mesmo som.",
    "Trocar o sinal na fórmula e obter frequência menor na aproximação — sempre confira se o resultado combina com 'aproximou, ficou agudo'."
   ],
   "quadro": [
    "Aproximação → f' maior (mais agudo)",
    "Afastamento → f' menor (mais grave)",
    "f' = f · (v ± vₒ) / (v ∓ vբ) · v(som no ar) ≈ 340 m/s",
    "Fonte aproxima: f' = f · v/(v − vբ)",
    "Redshift: λ maior → galáxia se afastando"
   ],
   "tema": "Efeito Doppler e suas aplicações"
  },
  {
   "cai": "É um dos temas mais cobrados de ondulatória no ENEM, sempre em contextos como fones com cancelamento de ruído, acústica de salas, ondas do mar e instrumentos musicais. O aluno precisa reconhecer o fenômeno na situação descrita.",
   "exemplo": {
    "enunciado": "Atrás de uma porta entreaberta, uma pessoa ouve claramente a conversa no cômodo vizinho, mas não enxerga quem está falando. Adotando a velocidade do som no ar igual a 340 m/s, explique usando o comprimento de onda de um som de 340 Hz e o da luz visível, da ordem de 5 × 10⁻⁷ m.",
    "resolucao": "Para o som, λ = v/f = 340/340 = 1,0 m, comparável à largura da abertura da porta, então ele difrata bem e contorna o obstáculo. Para a luz, λ ≈ 5 × 10⁻⁷ m é milhões de vezes menor que a abertura, a difração é desprezível e ela segue praticamente em linha reta. Por isso ouvimos sem ver."
   },
   "exercicios": [
    {
     "alternativas": [
      "difração do ruído ao redor do fone",
      "reflexão do ruído na superfície do fone",
      "refração do som ao entrar no ouvido",
      "ressonância da cavidade do ouvido",
      "interferência destrutiva entre as ondas"
     ],
     "correta": 4,
     "enunciado": "Fones de ouvido com cancelamento ativo de ruído captam o som do ambiente e emitem uma onda sonora de mesma frequência e amplitude, mas em oposição de fase em relação ao ruído. O silêncio percebido pelo usuário resulta de:",
     "gabarito": "Duas ondas de mesma frequência e amplitude em oposição de fase se anulam: interferência destrutiva. Difração é contornar obstáculos, reflexão é voltar ao mesmo meio, refração é mudar de meio e ressonância é amplificar vibração — nenhum deles descreve o cancelamento descrito."
    },
    {
     "alternativas": [
      "A frequência permanece e o comprimento de onda aumenta",
      "A frequência diminui e o comprimento de onda aumenta",
      "A frequência aumenta e o comprimento de onda diminui",
      "A frequência permanece e o comprimento de onda diminui",
      "Ambos permanecem, pois só a velocidade muda"
     ],
     "correta": 0,
     "enunciado": "Uma onda sonora passa do ar para a água, onde sua velocidade é maior. Ao atravessar a superfície de separação, o que acontece com a frequência e com o comprimento de onda do som?",
     "gabarito": "Na refração, a frequência é fixada pela fonte e não muda. Como v = λ · f e a velocidade aumenta na água, o comprimento de onda também aumenta, na mesma proporção. As alternativas que alteram a frequência ou mantêm λ contrariam essa relação."
    },
    {
     "alternativas": [
      "interferência construtiva",
      "ressonância",
      "difração",
      "reflexão",
      "efeito Doppler"
     ],
     "correta": 1,
     "enunciado": "Ao empurrar uma criança no balanço, o adulto percebe que empurrões pequenos, dados sempre no mesmo ritmo do vaivém, fazem a amplitude do movimento crescer bastante. Esse fenômeno é um exemplo de:",
     "gabarito": "Os empurrões são aplicados na frequência natural do balanço, e a amplitude cresce: ressonância. Não há superposição de ondas (interferência), contorno de obstáculo (difração), retorno da onda (reflexão) nem mudança de frequência percebida por movimento relativo (Doppler)."
    }
   ],
   "explicacao": [
    {
     "texto": "Na reflexão, a onda bate em um obstáculo e volta ao mesmo meio, mantendo velocidade, frequência e comprimento de onda — é o eco do som e a imagem no espelho. Na refração, a onda muda de meio e sua velocidade muda; como a frequência é determinada pela fonte e não se altera, o comprimento de onda muda para compensar, pois v = λ · f. É a refração que faz o canudo parecer quebrado no copo e as ondas do mar mudarem de direção ao chegar à praia.",
     "titulo": "Reflexão e refração"
    },
    {
     "texto": "Difração é a capacidade da onda de contornar obstáculos e se espalhar ao passar por uma abertura, efeito tanto mais evidente quanto maior o comprimento de onda em comparação com o obstáculo: por isso ouvimos quem fala atrás da porta, mas não vemos a pessoa. Na interferência, duas ondas se superpõem: se chegam em fase, reforçam-se (interferência construtiva); se chegam em oposição de fase, anulam-se parcial ou totalmente (destrutiva), princípio dos fones com cancelamento ativo de ruído.",
     "titulo": "Difração e interferência"
    },
    {
     "texto": "Todo sistema tem frequências naturais de vibração. Quando uma força externa oscila numa dessas frequências, a amplitude da vibração cresce muito: é a ressonância. Ela explica o balanço que sobe com empurrões no ritmo certo, a caixa de ressonância dos instrumentos de corda e o cuidado de engenheiros com pontes e prédios expostos a vento e terremotos. Ressonância não é 'a onda bater e voltar': é vibração amplificada por coincidência de frequências.",
     "titulo": "Ressonância"
    }
   ],
   "fala": [
    "Toda onda, seja som, luz ou onda na água, obedece ao mesmo conjunto de fenômenos.",
    "A prova quase nunca pergunta a definição pura: ela descreve uma situação e pede o nome do fenômeno. Então vamos treinar o reconhecimento.",
    "E guardem a regra de ouro da refração: quem manda na frequência é a fonte; a velocidade é que muda de meio para meio."
   ],
   "fechamento": "Reconhecer o fenômeno na situação é metade da questão — a outra metade é lembrar o que muda e o que se conserva.",
   "n": 23,
   "objetivo": "Identificar reflexão, refração, difração, interferência e ressonância em situações reais e prever o que muda e o que se conserva em cada uma.",
   "pegadinhas": [
    "Dizer que na refração a frequência muda: quem muda é a velocidade e o comprimento de onda; a frequência é da fonte e se conserva.",
    "Confundir ressonância com reflexão: ressonância é amplificação por igualdade de frequências, não onda que bate e volta."
   ],
   "quadro": [
    "Reflexão: volta ao mesmo meio (eco, espelho)",
    "Refração: muda o meio → muda v e λ; f não muda",
    "Difração: contorna obstáculos; maior se λ é grande",
    "Interferência: em fase soma · em oposição cancela",
    "Ressonância: frequência externa = natural → amplitude ↑"
   ],
   "tema": "Fenômenos ondulatórios: reflexão, refração, difração, interferência e ressonância"
  },
  {
   "cai": "O ENEM adora relacionar cada faixa do espectro a uma tecnologia: rádio, micro-ondas, infravermelho, luz visível, ultravioleta, raios X e gama. A conta típica é c = λ · f, e o conceito-chave é que todas viajam à mesma velocidade no vácuo.",
   "exemplo": {
    "enunciado": "Um forno de micro-ondas funciona com frequência de aproximadamente 2,45 GHz, ou seja, 2,45 × 10⁹ Hz. Adotando c = 3 × 10⁸ m/s, qual é o comprimento de onda dessa radiação?",
    "resolucao": "De c = λ · f, temos λ = c/f = (3 × 10⁸)/(2,45 × 10⁹) ≈ 0,12 m, cerca de 12 cm. É um comprimento de onda centimétrico, bem maior que o da luz visível, coerente com a posição das micro-ondas no espectro."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,33 m",
      "30 m",
      "300 m",
      "3.000 m",
      "3,0 m"
     ],
     "correta": 4,
     "enunciado": "Uma emissora de rádio FM transmite na frequência de 100 MHz, isto é, 1,0 × 10⁸ Hz. Adotando c = 3 × 10⁸ m/s, o comprimento de onda dessa transmissão é de:",
     "gabarito": "λ = c/f = (3 × 10⁸)/(1,0 × 10⁸) = 3,0 m. As outras alternativas resultam de erros de potência de dez na divisão."
    },
    {
     "alternativas": [
      "ultravioleta",
      "raio X",
      "raio gama",
      "micro-ondas",
      "infravermelho"
     ],
     "correta": 4,
     "enunciado": "Câmeras de visão noturna e termômetros de testa sem contato detectam a radiação emitida pelo corpo humano em função de sua temperatura. Essa radiação pertence à faixa do:",
     "gabarito": "Corpos à temperatura ambiente emitem principalmente infravermelho, a radiação associada ao calor, logo abaixo da luz visível no espectro. Ultravioleta, raios X e gama são muito mais energéticos e não são emitidos pelo corpo; micro-ondas têm frequência menor que o infravermelho e não correspondem a essa emissão térmica."
    },
    {
     "alternativas": [
      "a onda de rádio tem o maior comprimento de onda",
      "os raios X têm a maior velocidade",
      "a luz visível tem a maior frequência",
      "os três têm o mesmo comprimento de onda",
      "a onda de rádio tem a maior energia por fóton"
     ],
     "correta": 0,
     "enunciado": "Comparando uma onda de rádio, luz visível e raios X, todos se propagando no vácuo, é correto afirmar que:",
     "gabarito": "No espectro, as ondas de rádio têm as menores frequências e, por c = λ · f, os maiores comprimentos de onda. Todas têm a mesma velocidade c no vácuo. A maior frequência e a maior energia por fóton são dos raios X, não da luz visível nem do rádio."
    }
   ],
   "explicacao": [
    {
     "texto": "Ondas eletromagnéticas são oscilações de campos elétrico e magnético que se propagam sem precisar de meio material, todas com velocidade c = 3 × 10⁸ m/s no vácuo. Em ordem crescente de frequência (e decrescente de comprimento de onda): ondas de rádio, micro-ondas, infravermelho, luz visível, ultravioleta, raios X e raios gama. Vale sempre c = λ · f: frequência alta significa comprimento de onda curto.",
     "titulo": "Uma família só, várias faixas"
    },
    {
     "texto": "Ondas de rádio levam transmissões de rádio, TV e celular. Micro-ondas aquecem alimentos, fazem funcionar o Wi-Fi e os radares. O infravermelho é a radiação do calor, usado em controles remotos e câmeras térmicas. A luz visível é a faixa que o olho detecta. O ultravioleta bronzeia e pode causar queimaduras e câncer de pele, sendo em grande parte filtrado pela camada de ozônio. Raios X atravessam tecidos moles e formam imagens de ossos; raios gama, os mais energéticos, são usados em radioterapia e esterilização.",
     "titulo": "Aplicações de cada faixa"
    },
    {
     "texto": "A energia transportada por cada fóton cresce com a frequência. Por isso, do ultravioleta em diante, a radiação pode ionizar átomos e danificar células, exigindo proteção: protetor solar contra o ultravioleta, avental de chumbo nos exames de raios X. Já rádio, micro-ondas e infravermelho são radiações não ionizantes: seus efeitos principais são aquecimento e indução de correntes, não a quebra de moléculas.",
     "titulo": "Energia e ionização"
    }
   ],
   "fala": [
    "Luz visível é só uma fatia estreita de um espectro enorme de ondas eletromagnéticas.",
    "Todas elas viajam no vácuo à mesma velocidade, 3 × 10⁸ metros por segundo. O que muda de uma para outra é a frequência e o comprimento de onda.",
    "E quanto maior a frequência, maior a energia de cada fóton — é por isso que ultravioleta queima a pele e rádio, não."
   ],
   "fechamento": "Mesma velocidade para todas; o que separa rádio de raio X é a frequência — e é ela que decide aplicação e risco.",
   "n": 24,
   "objetivo": "Ordenar as faixas do espectro eletromagnético por frequência e comprimento de onda e associar cada uma às suas aplicações e riscos.",
   "pegadinhas": [
    "Achar que raios X viajam mais rápido que ondas de rádio: no vácuo, todas as ondas eletromagnéticas têm a mesma velocidade c.",
    "Inverter a ordem do espectro: frequência alta corresponde a comprimento de onda curto, não longo."
   ],
   "quadro": [
    "c = λ · f · c = 3 × 10⁸ m/s no vácuo (todas as faixas)",
    "f crescente: rádio → micro-ondas → infravermelho → visível → UV → X → gama",
    "λ crescente é a ordem inversa",
    "Maior f → maior energia do fóton",
    "UV, X e gama: ionizantes · exigem proteção"
   ],
   "tema": "Espectro eletromagnético e suas aplicações"
  },
  {
   "cai": "Espelhos aparecem no ENEM em retrovisores, espelhos de maquiagem, dentista e telescópios. A prova cobra o tipo de imagem formada e, às vezes, a equação dos espelhos esféricos.",
   "exemplo": {
    "enunciado": "Um objeto é colocado a 30 cm de um espelho côncavo de distância focal 10 cm. Determine a posição e as características da imagem.",
    "resolucao": "Pela equação de Gauss: 1/10 = 1/30 + 1/p', logo 1/p' = 1/10 − 1/30 = 2/30 e p' = 15 cm. O aumento é A = −p'/p = −15/30 = −0,5. A imagem é real (p' positivo), invertida (sinal negativo) e tem metade do tamanho do objeto, formada a 15 cm do espelho."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,75 m",
      "1,5 m",
      "3,0 m",
      "4,5 m",
      "6,0 m"
     ],
     "correta": 2,
     "enunciado": "Uma pessoa se aproxima de um espelho plano fixo na parede e para a 1,5 m dele. A distância entre a pessoa e sua imagem é de:",
     "gabarito": "A imagem se forma a 1,5 m atrás do espelho, simétrica ao objeto. A distância pessoa–imagem é 1,5 + 1,5 = 3,0 m. Quem responde 1,5 m confunde a distância ao espelho com a distância à imagem."
    },
    {
     "alternativas": [
      "amplia a imagem dos objetos",
      "oferece campo visual mais amplo, com imagem menor",
      "forma imagens reais projetáveis",
      "inverte a imagem, facilitando a leitura",
      "concentra a luz em um foco real"
     ],
     "correta": 1,
     "enunciado": "Retrovisores de automóveis e espelhos de vigilância em lojas costumam ser convexos porque esse tipo de espelho:",
     "gabarito": "O espelho convexo diverge os raios, ampliando o campo visual, ao custo de formar imagem virtual, direita e menor. Ampliar e concentrar no foco são características do côncavo; imagem real projetável também é do côncavo, não do convexo."
    },
    {
     "alternativas": [
      "real, invertida e menor",
      "real, direita e maior",
      "virtual, invertida e menor",
      "virtual, direita e maior",
      "virtual, direita e do mesmo tamanho"
     ],
     "correta": 3,
     "enunciado": "Um dentista usa um pequeno espelho côncavo para examinar um dente, posicionando-o bem perto do espelho, entre o foco e o vértice. Nessas condições, a imagem observada é:",
     "gabarito": "Com o objeto entre o foco e o vértice do espelho côncavo, a imagem é virtual, direita e ampliada — exatamente o que o dentista quer. Imagens reais do côncavo são invertidas; imagem do mesmo tamanho só ocorreria com o objeto sobre o centro de curvatura, formando imagem real e invertida."
    }
   ],
   "explicacao": [
    {
     "texto": "O espelho plano forma imagem virtual (atrás do espelho, não projetável), direita, do mesmo tamanho do objeto e simétrica em relação ao espelho: se o objeto está a 2 m do espelho, a imagem está a 2 m atrás dele, e a distância entre objeto e imagem é de 4 m. Há inversão lateral: a mão direita da imagem corresponde à esquerda do objeto, efeito importante em ambulâncias, com a palavra escrita invertida para ser lida no retrovisor.",
     "titulo": "Espelho plano"
    },
    {
     "texto": "O espelho côncavo (parte interna da esfera) concentra os raios paralelos no foco e pode formar imagens reais e invertidas, projetáveis, ou virtuais, direitas e ampliadas quando o objeto está entre o foco e o vértice — é o espelho de maquiagem e o do dentista. O espelho convexo (parte externa) diverge os raios e forma sempre imagem virtual, direita e menor, com campo visual amplo: é o retrovisor e o espelho de segurança de lojas e garagens. A distância focal é metade do raio de curvatura: f = R/2.",
     "titulo": "Espelhos esféricos: foco e tipos de imagem"
    },
    {
     "texto": "Para espelhos esféricos, vale 1/f = 1/p + 1/p', em que p é a distância do objeto ao espelho e p', a da imagem, com f positivo no côncavo e negativo no convexo. O aumento linear é A = −p'/p: se |A| é maior que 1, a imagem é ampliada; se é menor, reduzida; o sinal negativo indica imagem invertida e o positivo, direita. Imagem real tem p' positivo e pode ser projetada numa tela.",
     "titulo": "Equação de Gauss e aumento"
    }
   ],
   "fala": [
    "Espelho plano não amplia nem reduz: a imagem é do mesmo tamanho, só que trocada esquerda-direita.",
    "Espelho convexo, o do retrovisor, mostra um campo enorme, mas tudo menor — por isso o aviso de que os objetos estão mais perto do que parecem.",
    "E o côncavo é o espelho curinga: dependendo de onde está o objeto, ele amplia, reduz ou projeta a imagem."
   ],
   "fechamento": "Plano copia, convexo afasta e amplia o campo, côncavo depende da posição — e a equação de Gauss resolve o resto.",
   "n": 25,
   "objetivo": "Prever as características da imagem em espelhos planos, côncavos e convexos e usar a equação de Gauss para localizar a imagem.",
   "pegadinhas": [
    "Dizer que a imagem do espelho plano fica 'de cabeça para baixo': ela é direita, o que inverte é esquerda e direita.",
    "Esquecer que no espelho convexo a imagem é sempre menor — é exatamente por isso que o retrovisor engana sobre a distância."
   ],
   "quadro": [
    "Plano: imagem virtual, direita, mesmo tamanho, simétrica",
    "Côncavo: concentra no foco · f = R/2 (f > 0)",
    "Convexo: sempre virtual, direita e menor · campo amplo",
    "1/f = 1/p + 1/p' · A = −p'/p",
    "p' > 0 → imagem real (projetável) · p' < 0 → virtual"
   ],
   "tema": "Espelhos planos e esféricos"
  },
  {
   "cai": "Refração cai no ENEM com piscina que parece rasa, miragens, lentes e, principalmente, fibras ópticas da internet. Os conceitos cobrados são índice de refração, mudança de velocidade e ângulo limite.",
   "exemplo": {
    "enunciado": "A luz se propaga num vidro de índice de refração 1,5. Adotando c = 3 × 10⁸ m/s, calcule a velocidade da luz nesse vidro e o ângulo limite para a passagem do vidro para o ar (n = 1).",
    "resolucao": "Velocidade: v = c/n = (3 × 10⁸)/1,5 = 2 × 10⁸ m/s. Ângulo limite: sen L = n_ar/n_vidro = 1/1,5 ≈ 0,67, o que corresponde a L ≈ 42°. Incidindo no vidro com ângulo maior que cerca de 42° em relação à normal, a luz sofre reflexão total e não sai para o ar."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,5",
      "1,5",
      "2,0",
      "3,0",
      "4,5"
     ],
     "correta": 2,
     "enunciado": "Em certo material transparente, a luz se propaga com velocidade de 1,5 × 10⁸ m/s. Adotando c = 3 × 10⁸ m/s, o índice de refração desse material é:",
     "gabarito": "n = c/v = (3 × 10⁸)/(1,5 × 10⁸) = 2,0. O valor 0,5 seria a razão invertida, v/c; índice menor que 1 não ocorre para meios materiais comuns, pois a luz é sempre mais lenta neles que no vácuo."
    },
    {
     "alternativas": [
      "refração com desvio para fora da fibra",
      "difração ao longo da fibra",
      "absorção completa pela casca",
      "interferência destrutiva consigo mesma",
      "reflexão total de volta ao núcleo"
     ],
     "correta": 4,
     "enunciado": "Numa fibra óptica, o núcleo tem índice de refração maior que o da casca que o envolve. A luz que viaja pelo núcleo permanece aprisionada porque, ao atingir a fronteira com a casca com ângulo de incidência suficientemente grande, ela sofre:",
     "gabarito": "Indo do meio de maior índice (núcleo) para o de menor (casca) com ângulo acima do limite, ocorre reflexão total e a luz volta ao núcleo, repetindo o processo ao longo da fibra. Se houvesse refração para fora, o sinal se perderia; difração, absorção e interferência não explicam o confinamento."
    },
    {
     "alternativas": [
      "aproxima-se da normal e diminui de velocidade",
      "afasta-se da normal e aumenta de velocidade",
      "mantém a direção e a velocidade",
      "aproxima-se da normal e aumenta de velocidade",
      "afasta-se da normal e mantém a frequência alterada"
     ],
     "correta": 0,
     "enunciado": "Um raio de luz passa do ar para a água incidindo obliquamente. Ao entrar na água, em relação à direção original, o raio:",
     "gabarito": "A água é mais refringente que o ar (n maior), então a luz fica mais lenta e o raio se aproxima da normal. A frequência não muda na refração, o que invalida a última alternativa; direção e velocidade só se manteriam se os meios fossem iguais."
    }
   ],
   "explicacao": [
    {
     "texto": "O índice de refração de um meio é n = c/v, a razão entre a velocidade da luz no vácuo (c = 3 × 10⁸ m/s) e sua velocidade no meio. Quanto maior n, mais lenta a luz e mais refringente o meio: o ar tem n ≈ 1, a água, cerca de 1,33, e o vidro comum, cerca de 1,5. Na refração, a frequência da luz não muda — a cor se mantém —, mas a velocidade e o comprimento de onda mudam.",
     "titulo": "Índice de refração e velocidade"
    },
    {
     "texto": "Ao passar de um meio para outro com incidência oblíqua, a luz desvia: aproxima-se da normal ao entrar num meio mais refringente e afasta-se dela ao entrar num meio menos refringente. A lei de Snell quantifica: n₁ · sen θ₁ = n₂ · sen θ₂, com os ângulos medidos em relação à normal. Se a incidência é perpendicular à superfície, não há desvio, apenas mudança de velocidade. É a refração que faz a piscina parecer mais rasa do que é e produz miragens no asfalto quente.",
     "titulo": "Lei de Snell e o desvio"
    },
    {
     "texto": "Quando a luz vai de um meio mais refringente para um menos refringente, aumentando o ângulo de incidência, o raio refratado se afasta cada vez mais da normal, até sair rasante à superfície: esse é o ângulo limite L, com sen L = n_menor/n_maior. Acima dele, não há refração: ocorre reflexão total, com toda a luz refletida. Na fibra óptica, um núcleo de vidro de maior índice é cercado por uma casca de menor índice; a luz incide nas paredes acima do ângulo limite e fica aprisionada, refletindo sucessivamente até a outra ponta, transportando dados com pouquíssima perda.",
     "titulo": "Ângulo limite, reflexão total e fibra óptica"
    }
   ],
   "fala": [
    "Quando a luz muda de meio, ela muda de velocidade — e é isso que faz o canudo parecer quebrado no copo d'água.",
    "Se ela tenta sair de um meio mais refringente com inclinação demais, não consegue: reflete tudo de volta. É a reflexão total.",
    "É esse aprisionamento da luz que faz a internet chegar pela fibra óptica."
   ],
   "fechamento": "Mudou de meio, mudou a velocidade; inclinou demais no meio mais refringente, a luz fica presa — e a fibra óptica agradece.",
   "n": 26,
   "objetivo": "Usar o índice de refração e a lei de Snell para prever o desvio da luz e explicar a reflexão total nas fibras ópticas.",
   "pegadinhas": [
    "Achar que a reflexão total pode ocorrer em qualquer sentido: ela só acontece indo do meio de maior índice para o de menor, e acima do ângulo limite.",
    "Medir os ângulos de Snell em relação à superfície em vez da normal — a lei usa sempre o ângulo com a normal."
   ],
   "quadro": [
    "n = c/v · c = 3 × 10⁸ m/s · ar ≈ 1 · água ≈ 1,33 · vidro ≈ 1,5",
    "Snell: n₁ · sen θ₁ = n₂ · sen θ₂ (ângulos com a normal)",
    "Entra em meio mais refringente → aproxima da normal",
    "Reflexão total: do maior n para o menor n, θ > L",
    "sen L = n_menor/n_maior · fibra óptica aprisiona a luz"
   ],
   "tema": "Refração da luz, reflexão total e fibras ópticas"
  },
  {
   "cai": "Lentes e visão são presença constante no ENEM: miopia, hipermetropia, óculos, lupa e câmera fotográfica. O aluno precisa ligar o defeito ao tipo de lente corretora e entender onde a imagem se forma no olho.",
   "exemplo": {
    "enunciado": "Um estudante míope usa óculos com lentes de vergência −2,0 dioptrias. Qual é a distância focal dessas lentes e de que tipo elas são?",
    "resolucao": "De V = 1/f, temos f = 1/V = 1/(−2,0) = −0,50 m, ou seja, distância focal de 50 cm. O sinal negativo indica lente divergente, exatamente a usada para corrigir a miopia, espalhando os raios antes de entrarem no olho para que a imagem caia sobre a retina."
   },
   "exercicios": [
    {
     "alternativas": [
      "divergentes, que espalham os raios de luz",
      "convergentes, que aumentam a convergência dos raios",
      "planas, apenas para proteção dos olhos",
      "cilíndricas, para corrigir a curvatura da córnea",
      "divergentes, com vergência positiva"
     ],
     "correta": 1,
     "enunciado": "Uma pessoa com hipermetropia tem dificuldade para ler de perto porque a imagem dos objetos próximos se formaria atrás da retina. Para corrigir esse defeito, os óculos devem ter lentes:",
     "gabarito": "Se a imagem se formaria atrás da retina, é preciso convergir mais os raios, trazendo o foco para a frente: lente convergente. Lente divergente pioraria o problema e é a correção da miopia; lente cilíndrica corrige astigmatismo; e vergência positiva é característica de lente convergente, não divergente."
    },
    {
     "alternativas": [
      "real, invertida e menor",
      "real, direita e maior",
      "virtual, invertida e maior",
      "virtual, direita e maior",
      "virtual, direita e menor"
     ],
     "correta": 3,
     "enunciado": "Ao usar uma lupa, o leitor posiciona a lente convergente bem perto do texto, com o objeto entre o foco e a lente. A imagem observada é:",
     "gabarito": "Com o objeto entre o foco e a lente convergente, a imagem é virtual, direita e ampliada — o efeito da lupa. Imagens reais de lentes convergentes são invertidas, e imagem virtual menor é típica da lente divergente."
    },
    {
     "alternativas": [
      "0,04 di",
      "0,25 di",
      "4,0 di",
      "2,5 di",
      "25 di"
     ],
     "correta": 2,
     "enunciado": "Uma lente convergente tem distância focal de 25 cm. Sua vergência, em dioptrias, é de:",
     "gabarito": "V = 1/f com f em metros: f = 0,25 m, logo V = 1/0,25 = 4,0 dioptrias, positivas por ser lente convergente. Usar f em centímetros daria 0,04, o erro clássico dessa conta."
    }
   ],
   "explicacao": [
    {
     "texto": "A lente convergente (bordas finas) faz raios paralelos se encontrarem no foco e pode formar imagens reais e invertidas, como na câmera e no projetor, ou virtuais, direitas e ampliadas, como na lupa, quando o objeto está entre o foco e a lente. A lente divergente (bordas grossas) espalha os raios e forma sempre imagem virtual, direita e menor. A vergência da lente, medida em dioptrias (o popular 'grau'), é V = 1/f, com f em metros: positiva para convergente e negativa para divergente.",
     "titulo": "Lentes convergentes e divergentes"
    },
    {
     "texto": "No olho, a luz atravessa a córnea e o cristalino, que juntos funcionam como uma lente convergente de foco ajustável. A imagem se forma invertida sobre a retina, e o cérebro interpreta a orientação correta. Para enxergar de perto e de longe, o cristalino muda de formato — processo chamado acomodação — alterando sua vergência. A pupila regula a quantidade de luz que entra, como o diafragma de uma câmera.",
     "titulo": "O olho como sistema óptico"
    },
    {
     "texto": "Na miopia, o olho é 'longo demais' ou o cristalino converge em excesso: a imagem de objetos distantes se forma antes da retina, e a correção usa lente divergente. Na hipermetropia, a imagem se formaria atrás da retina, com dificuldade para perto, e a correção usa lente convergente. A presbiopia, a 'vista cansada' da idade, é a perda da capacidade de acomodação do cristalino e também se corrige com lente convergente para leitura. O astigmatismo, causado por curvatura irregular da córnea, é corrigido com lentes cilíndricas.",
     "titulo": "Defeitos da visão e suas correções"
    }
   ],
   "fala": [
    "Lente convergente junta os raios, como a lupa e a lente dos óculos de quem tem hipermetropia.",
    "Lente divergente espalha os raios, e é ela que corrige a miopia.",
    "O olho é uma câmera: a córnea e o cristalino fazem o papel da lente, e a retina é o filme onde a imagem precisa cair certinha."
   ],
   "fechamento": "Miopia espalha com divergente, hipermetropia junta com convergente — e o grau da lente é o inverso do foco em metros.",
   "n": 27,
   "objetivo": "Diferenciar lentes convergentes e divergentes, explicar a formação da imagem no olho e associar cada defeito da visão à sua correção.",
   "pegadinhas": [
    "Trocar as correções: miopia pede lente divergente e hipermetropia, convergente — associar 'míope não enxerga longe, precisa espalhar a luz' ajuda a não inverter.",
    "Esquecer que a vergência usa f em metros: uma lente de f = 25 cm tem V = 1/0,25 = 4 dioptrias, e não 1/25."
   ],
   "quadro": [
    "Convergente (bordas finas): junta raios · V > 0",
    "Divergente (bordas grossas): espalha raios · V < 0",
    "Vergência: V = 1/f (f em metros, V em dioptrias)",
    "Miopia: imagem antes da retina → lente divergente",
    "Hipermetropia/presbiopia: imagem atrás → lente convergente"
   ],
   "tema": "Lentes, olho humano e defeitos da visão"
  },
  {
   "cai": "Eletrostática aparece no ENEM em contextos como raios, choques, pintura eletrostática e desfibriladores. A prova cobra atração e repulsão, a ideia de campo e, com menos frequência, a conta da lei de Coulomb.",
   "exemplo": {
    "enunciado": "Uma carga puntiforme Q = 2,0 μC (2,0 × 10⁻⁶ C) está fixa no vácuo. Determine o campo elétrico e o potencial elétrico a 30 cm (0,30 m) dessa carga. Use k = 9 × 10⁹ N·m²/C².",
    "resolucao": "Campo: E = k · Q/d² = (9 × 10⁹ · 2,0 × 10⁻⁶)/(0,30)² = (1,8 × 10⁴)/(0,09) = 2,0 × 10⁵ N/C, apontando para longe da carga, pois ela é positiva. Potencial: V = k · Q/d = (9 × 10⁹ · 2,0 × 10⁻⁶)/0,30 = (1,8 × 10⁴)/0,30 = 6,0 × 10⁴ V."
   },
   "exercicios": [
    {
     "alternativas": [
      "+4 μC em A e 0 em B",
      "+3 μC em cada uma",
      "+6 μC em A e −2 μC em B, sem alteração",
      "0 em cada uma, pois as cargas se anulam",
      "+2 μC em cada uma"
     ],
     "correta": 4,
     "enunciado": "Duas esferas metálicas idênticas, A com carga +6 μC e B com carga −2 μC, são postas em contato e depois separadas. Ao final, a carga de cada esfera será de:",
     "gabarito": "A carga total se conserva: +6 + (−2) = +4 μC. Como as esferas são idênticas, ao contato a carga se divide igualmente: +2 μC para cada uma. Não há anulação completa porque os módulos iniciais são diferentes."
    },
    {
     "alternativas": [
      "F/4",
      "F/2",
      "2F",
      "4F",
      "F, pois a força não depende da distância"
     ],
     "correta": 0,
     "enunciado": "A força elétrica entre duas cargas puntiformes separadas por certa distância vale F. Se a distância entre elas for dobrada, mantidas as cargas, a nova força será:",
     "gabarito": "Pela lei de Coulomb, F é inversamente proporcional ao quadrado da distância. Dobrar d multiplica o denominador por 4, reduzindo a força a F/4. A dependência não é linear, por isso F/2 está errada."
    },
    {
     "alternativas": [
      "no sentido contrário ao do campo, ganhando energia cinética",
      "no sentido do campo, ganhando energia cinética",
      "perpendicularmente ao campo, sem ganhar energia",
      "no sentido do campo, perdendo energia cinética",
      "não se deslocará, pois o campo é uniforme"
     ],
     "correta": 1,
     "enunciado": "Uma carga de prova positiva é abandonada, a partir do repouso, num ponto de uma região onde existe campo elétrico uniforme. Desprezando a gravidade, ela se deslocará:",
     "gabarito": "A força sobre uma carga positiva tem o mesmo sentido do campo, F = q · E, então ela acelera nesse sentido e ganha energia cinética, à custa da energia potencial elétrica. Campo uniforme não significa força nula, apenas força constante."
    }
   ],
   "explicacao": [
    {
     "texto": "A carga elétrica é quantizada em múltiplos da carga elementar e = 1,6 × 10⁻¹⁹ C, e a carga total de um sistema isolado se conserva. A força entre duas cargas puntiformes é dada pela lei de Coulomb: F = k · |Q · q| / d², com k = 9 × 10⁹ N·m²/C² no vácuo. A força é de repulsão entre cargas de mesmo sinal e de atração entre sinais opostos, e diminui com o quadrado da distância: dobrar a distância reduz a força a um quarto.",
     "titulo": "Carga elétrica e lei de Coulomb"
    },
    {
     "texto": "Uma carga Q cria ao seu redor um campo elétrico E, que indica a força que uma carga de prova sofreria em cada ponto: E = F/q. Para uma carga puntiforme, E = k · |Q| / d², com direção radial: o campo 'sai' das cargas positivas e 'entra' nas negativas. O campo é uma grandeza vetorial, medido em N/C, e existe independentemente de haver outra carga no local para senti-lo.",
     "titulo": "Campo elétrico"
    },
    {
     "texto": "O potencial elétrico V em um ponto mede a energia potencial por unidade de carga: V = k · Q / d para uma carga puntiforme, em volts. Diferente do campo, o potencial é escalar e carrega o sinal da carga. Uma carga q num ponto de potencial V tem energia potencial U = q · V, e o trabalho da força elétrica ao deslocá-la entre dois pontos depende só da diferença de potencial: W = q · (V_inicial − V_final). Cargas positivas tendem a se mover para potenciais menores; cargas negativas, para potenciais maiores.",
     "titulo": "Potencial elétrico e energia"
    }
   ],
   "fala": [
    "Cargas de mesmo sinal se repelem, de sinais opostos se atraem — essa é a regra número um da eletricidade.",
    "Campo elétrico é a 'influência' que uma carga cria ao redor dela: outra carga colocada ali sente força.",
    "E potencial é o campo pensado em termos de energia: quanto trabalho custa trazer uma carga até aquele ponto."
   ],
   "fechamento": "Coulomb dá a força, o campo descreve a influência em cada ponto e o potencial traduz tudo em energia por carga.",
   "n": 28,
   "objetivo": "Aplicar a lei de Coulomb e distinguir campo elétrico de potencial elétrico, relacionando-os à força e à energia.",
   "pegadinhas": [
    "Confundir campo com potencial: o campo é vetor e cai com 1/d²; o potencial é escalar, tem sinal e cai com 1/d.",
    "Esquecer de converter microcoulombs e centímetros para o SI antes de usar a lei de Coulomb."
   ],
   "quadro": [
    "Mesmo sinal repele · sinais opostos atraem",
    "Coulomb: F = k · |Q · q| / d² · k = 9 × 10⁹ (SI)",
    "Campo: E = F/q = k · |Q| / d² (vetor, N/C)",
    "Potencial: V = k · Q / d (escalar, volts)",
    "Energia: U = q · V · W = q · ΔV"
   ],
   "tema": "Carga elétrica, campo e potencial elétrico"
  },
  {
   "cai": "Circuitos são o coração da eletricidade no ENEM: chuveiro, lâmpadas, baterias e instalações residenciais. A lei de Ohm e a ideia de corrente como fluxo de carga aparecem em praticamente toda prova.",
   "exemplo": {
    "enunciado": "Um chuveiro elétrico de resistência 20 Ω é ligado a uma rede de 220 V. Qual é a corrente que atravessa o chuveiro e quanta carga passa por ele em 1 minuto de funcionamento?",
    "resolucao": "Pela lei de Ohm: i = U/R = 220/20 = 11 A. A carga em 60 s é ΔQ = i · Δt = 11 · 60 = 660 C. Ou seja, a cada segundo passam 11 coulombs pelo chuveiro, totalizando 660 C em um minuto."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,25 Ω",
      "4,0 Ω",
      "9,0 Ω",
      "15 Ω",
      "36 Ω"
     ],
     "correta": 1,
     "enunciado": "Uma lâmpada de lanterna funciona ligada a uma pilha de 12 V, sendo atravessada por uma corrente de 3,0 A. A resistência elétrica do filamento da lâmpada é de:",
     "gabarito": "Pela lei de Ohm, R = U/i = 12/3,0 = 4,0 Ω. O valor 36 Ω resultaria de multiplicar tensão por corrente, que é a potência, não a resistência."
    },
    {
     "alternativas": [
      "0,25 A",
      "90 A",
      "150 A",
      "4,0 A",
      "3.600 A"
     ],
     "correta": 3,
     "enunciado": "Num fio condutor, passam 120 C de carga em 30 s. A intensidade da corrente elétrica nesse fio é de:",
     "gabarito": "i = ΔQ/Δt = 120/30 = 4,0 A. Multiplicar carga por tempo daria 3.600, sem significado físico aqui; somar ou subtrair também não corresponde à definição de corrente."
    },
    {
     "alternativas": [
      "permanece a mesma",
      "cai pela metade",
      "quadruplica",
      "dobra de valor",
      "anula-se, pois o resistor queima"
     ],
     "correta": 3,
     "enunciado": "Um resistor ôhmico é ligado inicialmente a uma tensão de 110 V. Se a tensão aplicada for dobrada para 220 V, mantida a temperatura do resistor, a corrente que o atravessa:",
     "gabarito": "Como i = U/R e a resistência é constante para um resistor ôhmico à mesma temperatura, dobrar a tensão dobra a corrente. A corrente só quadruplicaria se a resistência caísse pela metade ao mesmo tempo, o que não foi dado."
    }
   ],
   "explicacao": [
    {
     "texto": "A corrente elétrica mede a quantidade de carga que atravessa uma seção do condutor por unidade de tempo: i = ΔQ/Δt, em ampères (1 A = 1 C/s). Nos metais, quem se move são os elétrons, mas o sentido convencional da corrente é o oposto ao do movimento deles, como se cargas positivas fluíssem do polo positivo para o negativo fora da fonte. Num circuito em série, a corrente é a mesma em todos os pontos: ela não é 'gasta' ao passar pelos aparelhos.",
     "titulo": "Corrente elétrica"
    },
    {
     "texto": "A tensão elétrica, ou diferença de potencial (ddp), é a energia fornecida por unidade de carga, medida em volts: é ela que mantém a corrente circulando. A resistência elétrica mede a oposição do condutor à passagem da corrente, em ohms (Ω), e depende do material, do comprimento e da espessura do fio: fio mais longo e mais fino tem maior resistência. Resistores transformam energia elétrica em calor, efeito usado em chuveiros, ferros de passar e aquecedores.",
     "titulo": "Tensão e resistência"
    },
    {
     "texto": "Para muitos condutores, mantida a temperatura, tensão e corrente são proporcionais: U = R · i, a lei de Ohm. Com ela, conhecendo duas grandezas, encontra-se a terceira. Por exemplo, um aparelho ligado a 220 V que consome 10 A tem resistência equivalente de 22 Ω. Atenção: a resistência de um aparelho é uma característica dele; se a tensão muda, quem muda é a corrente, e não o contrário.",
     "titulo": "Lei de Ohm"
    }
   ],
   "fala": [
    "Corrente elétrica é carga em movimento: quantos coulombs passam por segundo num fio.",
    "A tensão é o 'empurrão' que faz a carga andar, e a resistência é a dificuldade do caminho.",
    "A lei de Ohm junta os três: tensão igual a resistência vezes corrente. Quem domina essa relação resolve metade da eletricidade da prova."
   ],
   "fechamento": "Corrente é carga por tempo, tensão é o empurrão e U = R · i amarra os três em qualquer circuito simples.",
   "n": 29,
   "objetivo": "Relacionar corrente, tensão e resistência pela lei de Ohm e interpretar o que cada grandeza significa num circuito simples.",
   "pegadinhas": [
    "Achar que a corrente é consumida pelos aparelhos: o que se transforma é a energia; a corrente que entra num aparelho em série é a mesma que sai.",
    "Inverter a lei de Ohm e calcular i = R/U em vez de i = U/R — confira sempre as unidades: volts divididos por ohms dão ampères."
   ],
   "quadro": [
    "Corrente: i = ΔQ/Δt (ampères = C/s)",
    "Tensão U (volts): energia por carga",
    "Resistência R (ohms): oposição à corrente",
    "Lei de Ohm: U = R · i",
    "Série: mesma corrente · paralelo: mesma tensão"
   ],
   "tema": "Corrente elétrica, tensão e lei de Ohm"
  },
  {
   "cai": "É provavelmente a conta mais presente no ENEM: chuveiro, conta de luz, eletrodomésticos e economia de energia. O aluno precisa calcular potência, transformar em kWh e estimar custo.",
   "exemplo": {
    "enunciado": "Um chuveiro de 5.500 W é usado 30 minutos por dia, todos os dias, durante um mês de 30 dias. Se o preço do kWh é de R$ 0,80, qual é o consumo mensal e o custo aproximado desse chuveiro?",
    "resolucao": "Potência em kW: 5.500 W = 5,5 kW. Tempo mensal: 0,5 h/dia × 30 dias = 15 h. Consumo: E = P · Δt = 5,5 × 15 = 82,5 kWh. Custo: 82,5 × 0,80 = R$ 66,00 por mês, sem contar impostos e taxas. É por isso que o chuveiro costuma ser o maior item da conta de luz."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,15 kWh",
      "15 kWh",
      "1,5 kWh",
      "50 kWh",
      "1.500 kWh"
     ],
     "correta": 2,
     "enunciado": "Uma lâmpada LED de 10 W fica acesa 5 horas por dia. Em um mês de 30 dias, seu consumo de energia será de:",
     "gabarito": "Potência: 10 W = 0,010 kW. Tempo mensal: 5 × 30 = 150 h. Consumo: E = 0,010 × 150 = 1,5 kWh. Os demais valores resultam de erros de conversão entre W e kW ou entre dias e horas."
    },
    {
     "alternativas": [
      "5 W",
      "220 W",
      "440 W",
      "9.680 W",
      "1.100 W"
     ],
     "correta": 4,
     "enunciado": "Um ferro de passar de resistência 44 Ω é ligado a uma rede de 220 V. A potência dissipada pelo ferro é de:",
     "gabarito": "Usando P = U²/R: P = 220²/44 = 48.400/44 = 1.100 W. Conferindo pela corrente: i = U/R = 220/44 = 5 A e P = U · i = 220 × 5 = 1.100 W. O valor 5 é a corrente em ampères, não a potência."
    },
    {
     "alternativas": [
      "o aquecedor consome 10 vezes mais energia que a geladeira",
      "não é possível comparar sem saber a tensão da rede",
      "a geladeira consome 10 vezes mais energia que o aquecedor",
      "o aquecedor consome o dobro da energia da geladeira",
      "os dois consomem a mesma energia por dia"
     ],
     "correta": 4,
     "enunciado": "Dois aparelhos são usados em uma residência: um aquecedor de 2.000 W, ligado 1 hora por dia, e uma geladeira de 200 W, que funciona em média 10 horas por dia. Comparando o consumo diário de energia dos dois, é correto afirmar que:",
     "gabarito": "Aquecedor: 2,0 kW × 1 h = 2,0 kWh por dia. Geladeira: 0,2 kW × 10 h = 2,0 kWh por dia. Os consumos são iguais: potência menor compensada por tempo maior de uso. A tensão não é necessária porque as potências já foram dadas."
    }
   ],
   "explicacao": [
    {
     "texto": "A potência elétrica mede a energia transformada por unidade de tempo e, para qualquer aparelho, vale P = U · i, com P em watts. Combinando com a lei de Ohm, também valem P = R · i² e P = U²/R, úteis conforme os dados do problema. A potência indicada na etiqueta do aparelho é a que ele desenvolve quando ligado à tensão especificada: um chuveiro de 5.500 W em 220 V consome corrente de 25 A.",
     "titulo": "Potência elétrica"
    },
    {
     "texto": "A energia consumida é E = P · Δt. Como o watt vezes o segundo (joule) gera números enormes para o uso doméstico, as concessionárias cobram em quilowatt-hora: 1 kWh é a energia de um aparelho de 1 kW (1.000 W) funcionando por 1 hora. Para calcular o consumo mensal, multiplica-se a potência em kW pelas horas de uso no mês; o custo é esse consumo multiplicado pelo preço do kWh, somados impostos e taxas.",
     "titulo": "Energia consumida e o kWh"
    },
    {
     "texto": "Economizar energia é reduzir potência ou tempo de uso: trocar lâmpadas incandescentes por LED, reduzir o tempo de banho e evitar o modo de espera de vários aparelhos. A potência também dimensiona a instalação: fios e disjuntores devem suportar a corrente total dos aparelhos ligados ao mesmo tempo, pois corrente excessiva aquece os fios pelo efeito Joule e pode causar incêndios — é para isso que o disjuntor desarma.",
     "titulo": "Economia e dimensionamento"
    }
   ],
   "fala": [
    "Potência é a rapidez com que o aparelho transforma energia: um chuveiro de 5.500 watts transforma muita energia em pouco tempo.",
    "A conta de luz não cobra potência, cobra energia: potência multiplicada pelo tempo de uso, em quilowatt-hora.",
    "É por isso que um aparelho fraco ligado o dia inteiro pode gastar mais que um aparelho forte usado por poucos minutos."
   ],
   "fechamento": "Potência vezes tempo é energia, e é a energia em kWh que aparece na conta — quem entende isso, entende a conta de luz.",
   "n": 30,
   "objetivo": "Calcular a potência de aparelhos elétricos e o consumo de energia em kWh, estimando o custo na conta de luz.",
   "pegadinhas": [
    "Confundir potência (kW) com energia (kWh): a conta cobra energia, que depende também do tempo de uso.",
    "Esquecer de converter watts para quilowatts e minutos para horas antes de multiplicar pelo preço do kWh."
   ],
   "quadro": [
    "P = U · i = R · i² = U²/R (watts)",
    "Energia: E = P · Δt",
    "1 kWh = 1 kW durante 1 h (unidade da conta de luz)",
    "Consumo (kWh) = P (kW) × horas de uso",
    "Custo = consumo × preço do kWh"
   ],
   "tema": "Potência elétrica e consumo de energia"
  },
  {
   "cai": "Aparece em circuitos de lâmpadas, chuveiros e instalações, pedindo resistência equivalente, corrente ou brilho. O ENEM cobra reconhecer série e paralelo no desenho, não decorar fórmula solta.",
   "exemplo": {
    "enunciado": "Um resistor de 2 Ω está em série com o conjunto paralelo formado por resistores de 6 Ω e 3 Ω. O conjunto é ligado a uma fonte de 12 V. Qual é a corrente em cada resistor do paralelo?",
    "resolucao": "Paralelo: Req = (6·3)/(6+3) = 2 Ω. Total: 2 + 2 = 4 Ω, logo a corrente da fonte é i = 12/4 = 3 A. No resistor de 2 Ω caem U = 2·3 = 6 V, sobrando 6 V para o paralelo. Assim, no de 6 Ω: i = 6/6 = 1 A; no de 3 Ω: i = 6/3 = 2 A. Conferindo: 1 + 2 = 3 A, a corrente total."
   },
   "exercicios": [
    {
     "alternativas": [
      "20 V",
      "40 V",
      "60 V",
      "80 V",
      "120 V"
     ],
     "correta": 1,
     "enunciado": "Três resistores de 10 Ω, 20 Ω e 30 Ω são ligados em série a uma fonte de 120 V. A tensão no resistor de 20 Ω é:",
     "gabarito": "Req = 60 Ω e i = 120/60 = 2 A, igual em todos. No de 20 Ω: U = 20·2 = 40 V. As outras seriam as tensões nos demais resistores (20 V e 60 V) ou a tensão total, que não cai em um resistor só."
    },
    {
     "alternativas": [
      "18 Ω e 0,67 A",
      "9 Ω e 1,3 A",
      "6 Ω e 2 A",
      "4 Ω e 3 A",
      "3 Ω e 4 A"
     ],
     "correta": 3,
     "enunciado": "Uma lâmpada de resistência 12 Ω e outra de 6 Ω, ligadas em paralelo a uma fonte de 12 V, são substituídas por um único resistor equivalente. Esse resistor e a corrente total do circuito valem, respectivamente:",
     "gabarito": "1/Req = 1/12 + 1/6 = 3/12, logo Req = 4 Ω e i = 12/4 = 3 A (1 A numa lâmpada, 2 A na outra). Somar 12 + 6 = 18 Ω é o erro de tratar paralelo como série."
    },
    {
     "alternativas": [
      "1",
      "2",
      "4",
      "8",
      "16"
     ],
     "correta": 2,
     "enunciado": "Dois resistores iguais de 20 Ω podem ser ligados em série ou em paralelo a uma fonte de 100 V. A razão entre a potência total dissipada na ligação em paralelo e na ligação em série é:",
     "gabarito": "Série: Req = 40 Ω, P = 100²/40 = 250 W. Paralelo: Req = 10 Ω, P = 100²/10 = 1 000 W. Razão = 1 000/250 = 4. A resistência cai por 4, então a potência sobe por 4."
    }
   ],
   "explicacao": [
    {
     "texto": "Resistores em série são percorridos pela mesma corrente. As tensões se somam e a resistência equivalente é a soma: Req = R1 + R2 + ... Quanto maior a resistência, maior a parcela da tensão nela, pois U = R·i com i igual para todos.",
     "titulo": "Série: um caminho só"
    },
    {
     "texto": "Resistores em paralelo estão sob a mesma tensão. As correntes se somam e vale 1/Req = 1/R1 + 1/R2 + ... A equivalente é sempre menor que o menor resistor do conjunto, porque abrir um novo caminho facilita a passagem da corrente.",
     "titulo": "Paralelo: vários caminhos"
    },
    {
     "texto": "Resolva de dentro para fora: substitua cada bloco por sua equivalente até restar um resistor só, ache a corrente total e depois volte desfazendo os blocos. Para brilho e aquecimento, compare a potência P = U²/R = R·i² em cada resistor.",
     "titulo": "Associação mista e potência"
    }
   ],
   "fala": [
    "Na série, a corrente é a mesma e a tensão se reparte. No paralelo, a tensão é a mesma e a corrente se reparte.",
    "Antes de qualquer conta, redesenhe o circuito e pergunte: quem está em série com quem, quem está em paralelo com quem?"
   ],
   "fechamento": "Série reparte tensão, paralelo reparte corrente: com isso você desmonta qualquer circuito do ENEM.",
   "n": 31,
   "objetivo": "Calcular resistência equivalente, correntes e tensões em associações em série, em paralelo e mistas.",
   "pegadinhas": [
    "Somar resistências em paralelo como se fosse série — no paralelo a equivalente diminui.",
    "Usar a tensão total da fonte em cada resistor de uma associação mista, esquecendo a queda nos blocos em série."
   ],
   "quadro": [
    "Série: i igual · U se soma · Req = R1 + R2",
    "Paralelo: U igual · i se soma · 1/Req = 1/R1 + 1/R2",
    "Paralelo de dois: Req = (R1·R2)/(R1 + R2)",
    "Mista: reduza bloco a bloco, depois volte",
    "Potência em cada um: P = U²/R = R·i²"
   ],
   "tema": "Associação de resistores"
  },
  {
   "cai": "Tema clássico de cotidiano: por que o disjuntor desarma ao ligar chuveiro e forno juntos, e o que é um curto-circuito. A conta é quase sempre P = U·i somando os aparelhos do mesmo circuito.",
   "exemplo": {
    "enunciado": "Um chuveiro de 5 500 W é ligado em 220 V num circuito protegido por disjuntor de 20 A. O disjuntor suporta o chuveiro sozinho?",
    "resolucao": "i = P/U = 5 500/220 = 25 A. Como 25 A > 20 A, o disjuntor desarma mesmo com o chuveiro sozinho. Seria necessário um disjuntor de pelo menos 25 A (na prática, 32 A) e fiação compatível."
   },
   "exercicios": [
    {
     "alternativas": [
      "8,5 W",
      "142 W",
      "1 270 W",
      "1 905 W",
      "2 540 W"
     ],
     "correta": 3,
     "enunciado": "Um circuito de tomadas de 127 V é protegido por um disjuntor de 15 A. A maior potência que pode ser ligada simultaneamente nesse circuito, sem desarmar o disjuntor, é aproximadamente:",
     "gabarito": "Pmáx = U·imáx = 127·15 = 1 905 W. Dividir 127 por 15 ou multiplicar por 10 são erros de operação; 2 540 W corresponderia a 20 A."
    },
    {
     "alternativas": [
      "a resistência do caminho fica quase nula e a corrente cresce muito",
      "a tensão da rede cai a zero e os aparelhos param",
      "a resistência aumenta e o fio esquenta por falta de corrente",
      "o disjuntor detecta a falta de um aparelho no circuito",
      "a potência dos aparelhos ligados dobra de repente"
     ],
     "correta": 0,
     "enunciado": "Ao encostar um fio desencapado no outro, ocorre um curto-circuito e o disjuntor desarma quase instantaneamente. Isso acontece porque, no curto,",
     "gabarito": "Com R ≈ 0, i = U/R fica enorme e o disjuntor interrompe para proteger a fiação do aquecimento. A tensão da rede não zera, e a resistência diminui, não aumenta."
    },
    {
     "alternativas": [
      "Nada: a corrente total é de cerca de 10 A",
      "O disjuntor desarma: a corrente total é de cerca de 15,2 A",
      "Nada: cada aparelho usa um disjuntor próprio",
      "O disjuntor desarma: a corrente total é de cerca de 30 A",
      "A tensão cai para 110 V e os aparelhos enfraquecem"
     ],
     "correta": 1,
     "enunciado": "Numa cozinha em 220 V, funcionam ao mesmo tempo uma geladeira de 150 W, um micro-ondas de 1 200 W e um forno elétrico de 2 000 W, todos no mesmo circuito com disjuntor de 15 A. O que acontece?",
     "gabarito": "Potência total = 150 + 1 200 + 2 000 = 3 350 W. i = 3 350/220 ≈ 15,2 A, acima dos 15 A do disjuntor, que desarma. Em paralelo as correntes se somam; a tensão continua 220 V."
    }
   ],
   "explicacao": [
    {
     "texto": "Tomadas e lâmpadas estão em paralelo sob 127 V ou 220 V. Ligar mais um aparelho abre um novo caminho e aumenta a corrente total nos fios que alimentam o circuito, sem mudar a tensão dos demais.",
     "titulo": "A casa é um paralelo gigante"
    },
    {
     "texto": "Ambos interrompem o circuito quando a corrente ultrapassa o valor nominal. O fusível derrete e precisa ser trocado; o disjuntor desarma e pode ser religado. A corrente de cada aparelho é i = P/U, e o que conta é a soma dos que funcionam ao mesmo tempo.",
     "titulo": "Fusível e disjuntor"
    },
    {
     "texto": "É o contato direto entre os fios, com resistência quase nula. Por i = U/R, a corrente fica enorme, os fios aquecem por efeito Joule (P = R·i²) e há risco de incêndio. Fio desencapado e benjamim sobrecarregado são os contextos típicos da prova.",
     "titulo": "Curto-circuito"
    }
   ],
   "fala": [
    "Em casa, tudo é ligado em paralelo: cada aparelho recebe a tensão da rede e puxa sua própria corrente.",
    "O disjuntor não protege o aparelho, protege a fiação: ele desarma quando a soma das correntes passa do limite."
   ],
   "fechamento": "Some as correntes de quem está ligado junto: é essa soma que o disjuntor enxerga.",
   "n": 32,
   "objetivo": "Dimensionar corrente de aparelhos, prever o desarme de disjuntores e explicar curto-circuito e a função do fusível.",
   "pegadinhas": [
    "Comparar potências direto com o disjuntor, sem converter para corrente com i = P/U.",
    "Achar que no curto-circuito a corrente zera — é o contrário: ela dispara porque a resistência some."
   ],
   "quadro": [
    "Casa: aparelhos em paralelo, U fixa",
    "Corrente de cada aparelho: i = P/U",
    "Disjuntor: desarma se Σi passar do nominal",
    "Curto: R ≈ 0 → i enorme → aquecimento",
    "Potência máxima do circuito: Pmáx = U·imáx"
   ],
   "tema": "Circuitos domésticos: fusível, disjuntor e curto-circuito"
  },
  {
   "cai": "Cai em contextos de flash de câmera, desfibrilador, telas sensíveis ao toque e armazenamento de energia. O ENEM pede carga, energia ou o efeito de mudar tensão e associação.",
   "exemplo": {
    "enunciado": "O capacitor de um flash fotográfico tem capacitância de 2 000 μF e é carregado a 12 V. Quanta carga e quanta energia ele armazena?",
    "resolucao": "C = 2 000·10⁻⁶ = 2·10⁻³ F. Carga: Q = C·U = 2·10⁻³·12 = 0,024 C. Energia: E = C·U²/2 = 2·10⁻³·144/2 = 0,144 J. É essa energia, liberada de uma vez, que produz o clarão."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,005 J",
      "0,05 J",
      "0,5 J",
      "5 J",
      "50 J"
     ],
     "correta": 1,
     "enunciado": "Um capacitor de 10 μF é ligado a uma fonte de 100 V. A energia armazenada nele é:",
     "gabarito": "E = C·U²/2 = 10·10⁻⁶·10 000/2 = 0,05 J. Esquecer o /2 dobra o resultado; esquecer o 10⁻⁶ infla a resposta em um milhão de vezes."
    },
    {
     "alternativas": [
      "3 μF e 12 μF",
      "6 μF e 6 μF",
      "12 μF e 3 μF",
      "12 μF e 12 μF",
      "36 μF e 1 μF"
     ],
     "correta": 2,
     "enunciado": "Dois capacitores iguais de 6 μF são associados primeiro em paralelo e depois em série. As capacitâncias equivalentes são, respectivamente:",
     "gabarito": "Paralelo: Ceq = 6 + 6 = 12 μF. Série: 1/Ceq = 1/6 + 1/6 = 1/3, logo Ceq = 3 μF. É o inverso do comportamento dos resistores."
    },
    {
     "alternativas": [
      "4",
      "2",
      "1,5",
      "√2",
      "0,5"
     ],
     "correta": 3,
     "enunciado": "Num desfibrilador, para dobrar a energia do choque mantendo o mesmo capacitor, a tensão de carga deve ser multiplicada por:",
     "gabarito": "Como E = C·U²/2, a energia cresce com o quadrado da tensão. Para E dobrar, U deve crescer de √2 ≈ 1,41 vez. Dobrar U quadruplicaria a energia."
    }
   ],
   "explicacao": [
    {
     "texto": "A capacitância C mede quanta carga o capacitor guarda por volt aplicado: Q = C·U. A unidade é o farad (F), grande demais para o dia a dia; usam-se μF (10⁻⁶ F) e pF (10⁻¹² F). Capacitância depende da geometria: placas maiores e mais próximas guardam mais.",
     "titulo": "Capacitância e carga"
    },
    {
     "texto": "A energia guardada é E = C·U²/2, que também pode ser escrita como E = Q·U/2 = Q²/(2C). Como depende de U², pequenas mudanças de tensão mudam muito a energia — é o princípio do flash e do desfibrilador.",
     "titulo": "Energia armazenada"
    },
    {
     "texto": "Em paralelo, as capacitâncias se somam: Ceq = C1 + C2. Em série, vale 1/Ceq = 1/C1 + 1/C2 — exatamente o inverso dos resistores. Em série a carga é a mesma em todos; em paralelo, a tensão é a mesma.",
     "titulo": "Associações"
    }
   ],
   "fala": [
    "Capacitor é um reservatório de carga: ele guarda energia no campo elétrico entre as placas.",
    "Dobrou a tensão, a energia quadruplica — porque ela depende do quadrado da tensão."
   ],
   "fechamento": "Q = C·U para a carga, C·U²/2 para a energia: duas fórmulas resolvem o tema inteiro.",
   "n": 33,
   "objetivo": "Calcular carga e energia de um capacitor e associar capacitores em série e em paralelo.",
   "pegadinhas": [
    "Esquecer de converter μF para farad antes da conta.",
    "Trocar as associações: capacitor em paralelo soma direto, ao contrário do resistor."
   ],
   "quadro": [
    "Carga: Q = C·U",
    "Energia: E = C·U²/2 = Q·U/2",
    "Paralelo: Ceq = C1 + C2 (U igual)",
    "Série: 1/Ceq = 1/C1 + 1/C2 (Q igual)",
    "1 μF = 10⁻⁶ F"
   ],
   "tema": "Capacitores e energia armazenada"
  },
  {
   "cai": "Aparece em motores, alto-falantes, bússolas, trens de levitação e no desvio de partículas. A prova cobra força sobre fio e sobre carga, e a ideia de que força magnética não acelera a partícula.",
   "exemplo": {
    "enunciado": "Um fio retilíneo de 0,5 m, percorrido por corrente de 4 A, está perpendicular a um campo magnético de 0,2 T. Qual é a força magnética sobre o fio?",
    "resolucao": "F = B·i·L·sen90° = 0,2·4·0,5·1 = 0,4 N. É essa força, aplicada nas espiras de uma bobina, que faz o eixo de um motor girar."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,03 N",
      "0,3 N",
      "3 N",
      "30 N",
      "300 N"
     ],
     "correta": 1,
     "enunciado": "Uma partícula de carga 2 μC entra com velocidade de 3·10⁵ m/s, perpendicularmente, num campo magnético de 0,5 T. O módulo da força magnética sobre ela é:",
     "gabarito": "F = q·v·B = 2·10⁻⁶·3·10⁵·0,5 = 0,3 N. O erro comum é esquecer o 10⁻⁶ do microcoulomb e responder um milhão de vezes maior."
    },
    {
     "alternativas": [
      "2·10⁻⁷ T",
      "2·10⁻⁶ T",
      "2·10⁻⁵ T",
      "2·10⁻⁴ T",
      "2·10⁻³ T"
     ],
     "correta": 2,
     "enunciado": "Um fio longo e retilíneo é percorrido por uma corrente de 10 A. O campo magnético a 0,1 m do fio vale: (μ0 = 4π·10⁻⁷ T·m/A)",
     "gabarito": "B = μ0·i/(2π·r) = (4π·10⁻⁷·10)/(2π·0,1) = 2·10⁻⁵ T, comparável ao campo magnético da Terra."
    },
    {
     "alternativas": [
      "uma reta com velocidade crescente",
      "uma reta com velocidade constante",
      "uma parábola, como num lançamento",
      "um círculo cada vez mais rápido",
      "um círculo com velocidade de módulo constante"
     ],
     "correta": 4,
     "enunciado": "Um elétron entra numa região de campo magnético uniforme, perpendicularmente às linhas de campo. Desprezando outras forças, ele passa a descrever:",
     "gabarito": "A força magnética é perpendicular à velocidade e funciona como força centrípeta: movimento circular uniforme. Como não realiza trabalho, o módulo da velocidade não muda."
    }
   ],
   "explicacao": [
    {
     "texto": "Ímãs e correntes elétricas criam campo magnético B, medido em tesla (T). Polos iguais se repelem, diferentes se atraem. Ao redor de um fio longo, B = μ0·i/(2π·r): diminui com a distância e cresce com a corrente. A Terra também é um ímã, e é isso que orienta a bússola.",
     "titulo": "Campo magnético"
    },
    {
     "texto": "Um fio de comprimento L, com corrente i, num campo B, sofre força F = B·i·L·senθ. É essa força que gira o motor elétrico e move a bobina do alto-falante. O sentido vem da regra da mão esquerda (ou do produto vetorial).",
     "titulo": "Força sobre um fio com corrente"
    },
    {
     "texto": "Uma carga q com velocidade v num campo B sofre F = q·v·B·senθ, sempre perpendicular a v. Por isso ela descreve movimento circular uniforme, com raio r = m·v/(q·B), sem ganhar nem perder velocidade — a força magnética não realiza trabalho.",
     "titulo": "Força sobre uma carga"
    }
   ],
   "fala": [
    "Ímã não puxa qualquer coisa: campo magnético age sobre ímãs, correntes e cargas em movimento.",
    "Força magnética é sempre perpendicular à velocidade: ela curva a trajetória, mas não muda o módulo da velocidade."
   ],
   "fechamento": "Corrente e carga em movimento sentem o campo; carga parada, não.",
   "n": 34,
   "objetivo": "Calcular a força magnética sobre condutores e cargas e descrever o movimento de uma carga num campo magnético.",
   "pegadinhas": [
    "Achar que a força magnética acelera a partícula e aumenta sua velocidade — ela só muda a direção.",
    "Aplicar força magnética em carga parada: sem movimento, não há força magnética."
   ],
   "quadro": [
    "Fio longo: B = μ0·i/(2π·r)",
    "Força no fio: F = B·i·L·senθ",
    "Força na carga: F = q·v·B·senθ",
    "Carga em B: círculo de raio r = m·v/(q·B)",
    "Força magnética não muda |v|, só a direção"
   ],
   "tema": "Campo magnético e força magnética"
  },
  {
   "cai": "É a física por trás de usinas, carregadores sem fio, fogões de indução e da rede elétrica. O ENEM cobra a ideia de variação de fluxo e as contas do transformador.",
   "exemplo": {
    "enunciado": "Uma bobina de 100 espiras sofre uma variação de fluxo magnético de 0,02 Wb em 0,1 s. Qual é a tensão induzida nela?",
    "resolucao": "ε = N·ΔΦ/Δt = 100·0,02/0,1 = 20 V. Se a mesma variação acontecesse em metade do tempo, a tensão dobraria para 40 V."
   },
   "exercicios": [
    {
     "alternativas": [
      "11 V",
      "22 V",
      "110 V",
      "220 V",
      "4 400 V"
     ],
     "correta": 0,
     "enunciado": "Um transformador ideal tem 1 000 espiras no primário, ligado a 220 V, e 50 espiras no secundário. A tensão no secundário é:",
     "gabarito": "Us = Up·Ns/Np = 220·50/1 000 = 11 V. Inverter a razão das espiras daria 4 400 V, que é o erro clássico."
    },
    {
     "alternativas": [
      "deflete só nos instantes em que o ímã entra ou sai",
      "deflete e fica defletido enquanto o ímã estiver lá",
      "gira continuamente, gerando corrente alternada",
      "deflete proporcionalmente à força do ímã",
      "não deflete nunca, nem com o ímã em movimento"
     ],
     "correta": 0,
     "enunciado": "Um ímã é colocado parado dentro de uma bobina ligada a um galvanômetro. O ponteiro do aparelho:",
     "gabarito": "Só há tensão induzida enquanto o fluxo varia, ou seja, ao aproximar ou afastar o ímã. Parado, o fluxo é constante e a corrente é zero."
    },
    {
     "alternativas": [
      "a resistência da lâmpada diminui com a velocidade",
      "o fluxo magnético varia mais rapidamente, gerando maior tensão",
      "o ímã do dínamo fica mais forte com o giro",
      "a corrente vira contínua e rende mais",
      "o número de espiras efetivo aumenta"
     ],
     "correta": 1,
     "enunciado": "Numa bicicleta com dínamo, ao pedalar mais rápido, o farol brilha mais forte porque:",
     "gabarito": "Girar mais rápido aumenta ΔΦ/Δt e, pela lei de Faraday, a tensão induzida. Ímã, espiras e resistência não mudam com a pedalada."
    }
   ],
   "explicacao": [
    {
     "texto": "O fluxo magnético Φ mede quanto campo atravessa uma espira. Se o fluxo varia, surge uma tensão induzida: ε = N·ΔΦ/Δt, onde N é o número de espiras. Variar rápido, ter muitas espiras e campo forte aumentam a tensão gerada.",
     "titulo": "Fluxo e lei de Faraday"
    },
    {
     "texto": "Num gerador, uma bobina gira dentro de um campo magnético (ou o ímã gira perto da bobina). O fluxo varia continuamente e surge tensão alternada. Girar mais rápido aumenta a tensão e a frequência — é o que acontece no dínamo da bicicleta.",
     "titulo": "Geradores"
    },
    {
     "texto": "Duas bobinas enroladas no mesmo núcleo de ferro. A razão das tensões acompanha a razão das espiras: Us/Up = Ns/Np. Como a potência se conserva (Up·ip = Us·is no caso ideal), elevar a tensão reduz a corrente na mesma proporção. Transformador só funciona com corrente alternada, porque precisa de fluxo variando.",
     "titulo": "Transformadores"
    }
   ],
   "fala": [
    "Não basta ter ímã perto da bobina: para gerar corrente, o fluxo magnético precisa estar mudando.",
    "Transformador troca tensão por corrente, mas não cria energia: a potência que entra é a que sai."
   ],
   "fechamento": "Indução é variação: fluxo mudando vira tensão, e é assim que a energia elétrica é gerada e transportada.",
   "n": 35,
   "objetivo": "Explicar a indução pela variação do fluxo magnético e calcular tensões em geradores e transformadores.",
   "pegadinhas": [
    "Achar que ímã parado dentro da bobina gera corrente — sem variação de fluxo, a tensão induzida é zero.",
    "Pensar que transformador aumenta a potência: ele aumenta a tensão e diminui a corrente na mesma proporção."
   ],
   "quadro": [
    "Tensão induzida: ε = N·ΔΦ/Δt",
    "Sem variação de fluxo, sem indução",
    "Transformador: Us/Up = Ns/Np",
    "Potência ideal: Up·ip = Us·is",
    "Transformador exige corrente alternada"
   ],
   "tema": "Indução eletromagnética, geradores e transformadores"
  },
  {
   "cai": "Cai em questões de matriz energética, perdas na transmissão e rendimento de motores. O raciocínio central é converter energia de uma forma em outra e contabilizar as perdas.",
   "exemplo": {
    "enunciado": "Uma cidade consome 10 000 W transmitidos por uma linha de resistência 10 Ω. Compare a perda nos fios se a transmissão for feita a 1 000 V e a 10 000 V.",
    "resolucao": "A 1 000 V: i = P/U = 10 000/1 000 = 10 A; perda = R·i² = 10·100 = 1 000 W. A 10 000 V: i = 1 A; perda = 10·1 = 10 W. Multiplicar a tensão por 10 dividiu a perda por 100 — é por isso que a transmissão usa alta tensão."
   },
   "exercicios": [
    {
     "alternativas": [
      "50 kW",
      "100 kW",
      "250 kW",
      "500 kW",
      "5 000 kW"
     ],
     "correta": 3,
     "enunciado": "Numa hidrelétrica, 1 000 kg de água por segundo caem de uma altura de 50 m. Desprezando perdas e usando g = 10 m/s², a potência gerada é:",
     "gabarito": "A cada segundo, a energia potencial convertida é m·g·h = 1 000·10·50 = 500 000 J, ou seja, P = 500 kW. Esquecer o g ou a vazão por segundo são os erros típicos."
    },
    {
     "alternativas": [
      "80% e 200 W",
      "80% e 800 W",
      "20% e 200 W",
      "125% e 200 W",
      "20% e 800 W"
     ],
     "correta": 0,
     "enunciado": "Um motor elétrico consome 1 000 W da rede e entrega 800 W de potência mecânica. Seu rendimento e a potência dissipada em calor são:",
     "gabarito": "η = 800/1 000 = 80%. O que não vira trabalho mecânico vira calor: 1 000 − 800 = 200 W. Rendimento acima de 100% é impossível."
    },
    {
     "alternativas": [
      "0,4 kWh",
      "1 kWh",
      "2 kWh",
      "4 kWh",
      "10 kWh"
     ],
     "correta": 2,
     "enunciado": "Um painel solar de 2 m² recebe irradiação de 1 000 W/m² e tem eficiência de 20%. Funcionando 5 h nessas condições, a energia elétrica gerada é:",
     "gabarito": "Potência recebida: 2·1 000 = 2 000 W; aproveitada: 20% de 2 000 = 400 W. Em 5 h: E = 0,4 kW·5 h = 2 kWh. Esquecer a eficiência daria 10 kWh."
    }
   ],
   "explicacao": [
    {
     "texto": "Na hidrelétrica, energia potencial gravitacional da água vira cinética e depois elétrica. Na termelétrica e na nuclear, o calor gera vapor que gira a turbina. Na eólica, é a energia cinética do vento; na solar fotovoltaica, a luz vira eletricidade direto no painel. Em todas, a potência é energia por tempo: P = E/Δt.",
     "titulo": "Usinas: conversão de energia"
    },
    {
     "texto": "Nos fios, a perda por efeito Joule é Pperda = R·i². Para transmitir a mesma potência P = U·i, elevar a tensão reduz a corrente — e a perda cai com o quadrado dela. Por isso as linhas usam centenas de milhares de volts, e transformadores reduzem a tensão perto das casas.",
     "titulo": "Transmissão em alta tensão"
    },
    {
     "texto": "O motor faz o caminho inverso do gerador: energia elétrica vira mecânica. O rendimento é η = Pútil/Ptotal, sempre menor que 100%, porque parte vira calor. O mesmo vale para qualquer máquina: rendimento é o que aproveita dividido pelo que entra.",
     "titulo": "Motores e rendimento"
    }
   ],
   "fala": [
    "Toda usina faz a mesma coisa: transforma alguma energia em energia elétrica, sempre perdendo um pouco no caminho.",
    "Transmite-se em tensão altíssima por um motivo só: corrente baixa perde pouca energia nos fios."
   ],
   "fechamento": "Energia se converte, potência se conta por segundo, e perda nos fios se combate com tensão alta.",
   "n": 36,
   "objetivo": "Relacionar energia e potência em usinas, explicar a transmissão em alta tensão e calcular rendimento de motores.",
   "pegadinhas": [
    "Achar que alta tensão aumenta a perda: a perda depende da corrente, e ela cai quando a tensão sobe.",
    "Confundir potência (W) com energia (kWh) ao calcular consumo e conta de luz."
   ],
   "quadro": [
    "Potência: P = E/Δt",
    "Perda nos fios: Pperda = R·i²",
    "Transmitir: P = U·i → U alta, i baixa",
    "Rendimento: η = Pútil/Ptotal",
    "Energia: E = P·Δt (kWh = kW × h)"
   ],
   "tema": "Usinas, transmissão de energia e motores elétricos"
  },
  {
   "cai": "Aparece em painéis solares, sensores, portas automáticas e na ideia de que a luz é feita de pacotes de energia. O ENEM cobra o limiar de frequência e a diferença entre intensidade e energia do fóton.",
   "exemplo": {
    "enunciado": "Luz de comprimento de onda 400 nm atinge um metal cuja função trabalho é 2,1 eV. Qual é a energia cinética máxima dos elétrons arrancados? (Use E(eV) ≈ 1 240/λ(nm).)",
    "resolucao": "Energia do fóton: E = 1 240/400 = 3,1 eV. Como 3,1 eV > 2,1 eV, há emissão. Ec = 3,1 − 2,1 = 1,0 eV."
   },
   "exercicios": [
    {
     "alternativas": [
      "Elétrons são arrancados com Ec = 0,4 eV",
      "Elétrons são arrancados depois de acumular energia",
      "Elétrons são arrancados com Ec = 2,5 eV",
      "Nenhum elétron é arrancado, pois cada fóton tem energia insuficiente",
      "O metal esquenta e emite elétrons por efeito fotoelétrico"
     ],
     "correta": 3,
     "enunciado": "Um metal tem função trabalho de 2,5 eV. Luz de 600 nm (fótons de aproximadamente 2,1 eV), mesmo muito intensa, incide sobre ele. O que acontece?",
     "gabarito": "Cada fóton tem 2,1 eV, menos que os 2,5 eV necessários. Intensidade maior só traz mais fótons fracos; a energia não se acumula num elétron só."
    },
    {
     "alternativas": [
      "o efeito fotoelétrico deixa de ocorrer",
      "o número de fótons por segundo dobra",
      "a função trabalho do metal dobra",
      "a energia cinética dos elétrons fica igual",
      "a energia de cada fóton dobra"
     ],
     "correta": 4,
     "enunciado": "Mantendo a intensidade da luz, dobra-se a frequência dos fótons que atingem um metal que já emitia elétrons. É correto afirmar que:",
     "gabarito": "E = h·f: dobrar f dobra a energia de cada fóton, e o excesso sobre φ aumenta a Ec dos elétrons. A função trabalho é do metal e não muda."
    },
    {
     "alternativas": [
      "é invisível ao olho humano e suficiente para detectar presença",
      "tem fótons mais energéticos e atravessa paredes",
      "arranca elétrons de qualquer material com facilidade",
      "viaja mais rápido que a luz ultravioleta",
      "tem comprimento de onda menor que o da luz visível"
     ],
     "correta": 0,
     "enunciado": "Num sensor de porta automática, usa-se luz infravermelha, e não ultravioleta, principalmente porque o infravermelho:",
     "gabarito": "O sensor só precisa detectar interrupção ou reflexão do feixe; o infravermelho é invisível e seguro. Seus fótons são menos energéticos que os do ultravioleta, e toda luz viaja à mesma velocidade no vácuo."
    }
   ],
   "explicacao": [
    {
     "texto": "Einstein propôs que a luz é feita de fótons, cada um com energia E = h·f = h·c/λ, onde h = 6,6·10⁻³⁴ J·s. Frequência maior (menor comprimento de onda) significa fóton mais energético: ultravioleta carrega mais energia por fóton que o infravermelho.",
     "titulo": "O fóton"
    },
    {
     "texto": "Ao atingir um metal, um fóton pode arrancar um elétron, mas só se sua energia superar a função trabalho φ, a energia mínima para liberar o elétron. O excesso vira energia cinética: Ec = h·f − φ. Abaixo da frequência de corte, nenhum elétron sai, por mais intensa que seja a luz.",
     "titulo": "Efeito fotoelétrico"
    },
    {
     "texto": "Aumentar a intensidade da luz aumenta o número de fótons por segundo, não a energia de cada um. Com luz acima do limiar, mais intensidade arranca mais elétrons (mais corrente), mas cada elétron sai com a mesma energia máxima.",
     "titulo": "Intensidade não é energia do fóton"
    }
   ],
   "fala": [
    "A luz chega em pacotes, os fótons. Cada pacote tem energia que depende só da frequência: E = h·f.",
    "Luz fraca e violeta pode arrancar elétron; luz fortíssima e vermelha, não. Não é força, é energia por pacote."
   ],
   "fechamento": "Frequência decide se o elétron sai; intensidade decide quantos saem.",
   "n": 37,
   "objetivo": "Calcular a energia do fóton e explicar por que só luz acima de certa frequência arranca elétrons de um metal.",
   "pegadinhas": [
    "Achar que aumentar a intensidade da luz vermelha acaba arrancando elétrons — sem frequência mínima, não arranca.",
    "Confundir energia do fóton com energia total do feixe: um fóton só interage com um elétron."
   ],
   "quadro": [
    "Energia do fóton: E = h·f = h·c/λ",
    "Fotoelétrico: Ec = h·f − φ",
    "Só emite se h·f > φ (frequência de corte)",
    "Intensidade = nº de fótons, não energia de cada um",
    "Atalho: E(eV) ≈ 1 240/λ(nm)"
   ],
   "tema": "Efeito fotoelétrico e o fóton"
  },
  {
   "cai": "Cai em datação por carbono-14, medicina nuclear, usinas e descarte de rejeitos. A conta típica é a meia-vida: dividir a quantidade por 2 a cada período.",
   "exemplo": {
    "enunciado": "Uma amostra radioativa de 80 g tem meia-vida de 8 dias. Quantos gramas do material original restam após 24 dias?",
    "resolucao": "24 dias correspondem a 24/8 = 3 meias-vidas. A cada uma, a massa cai à metade: 80 → 40 → 20 → 10 g. Restam 10 g do material original."
   },
   "exercicios": [
    {
     "alternativas": [
      "2 865 anos",
      "5 730 anos",
      "8 595 anos",
      "11 460 anos",
      "22 920 anos"
     ],
     "correta": 3,
     "enunciado": "Um fóssil contém 1/4 da quantidade de carbono-14 de um organismo vivo. Sendo a meia-vida do carbono-14 de 5 730 anos, a idade aproximada do fóssil é:",
     "gabarito": "Restar 1/4 = (1/2)² significa que passaram 2 meias-vidas: 2·5 730 = 11 460 anos."
    },
    {
     "alternativas": [
      "alfa, que atravessa qualquer material",
      "gama, muito penetrante por ser radiação eletromagnética",
      "beta, que só o chumbo consegue parar",
      "de nêutrons lentos, que o chumbo absorve totalmente",
      "de calor, que acompanha qualquer decaimento"
     ],
     "correta": 1,
     "enunciado": "Para blindar uma fonte radioativa num laboratório, escolhe-se uma parede espessa de chumbo principalmente por causa da emissão:",
     "gabarito": "A gama é a mais penetrante das três e exige material denso e espesso como o chumbo. Alfa é barrada por papel e beta, por uma placa de alumínio."
    },
    {
     "alternativas": [
      "aumentam ambos de 1 unidade",
      "diminuem ambos de 1 unidade",
      "o atômico fica igual e o de massa diminui de 1",
      "o atômico aumenta de 1 e o de massa fica igual",
      "ficam ambos iguais, pois só sai um elétron"
     ],
     "correta": 3,
     "enunciado": "Num decaimento beta, um nêutron do núcleo se transforma em próton, emitindo um elétron. Nesse processo, o número atômico e o número de massa do núcleo:",
     "gabarito": "Ganha-se um próton, logo o número atômico sobe 1 e o elemento muda. O total de prótons + nêutrons não muda, então o número de massa fica igual."
    }
   ],
   "explicacao": [
    {
     "texto": "A emissão alfa é um núcleo de hélio (2 prótons e 2 nêutrons): pesada, pouco penetrante, barrada por uma folha de papel. A beta é um elétron emitido quando um nêutron vira próton: penetração média, barrada por alumínio. A gama é radiação eletromagnética de alta energia: muito penetrante, exige chumbo ou concreto.",
     "titulo": "Alfa, beta e gama"
    },
    {
     "texto": "A meia-vida T é o tempo para a quantidade de núcleos radioativos cair à metade. Após n meias-vidas, resta a fração (1/2)ⁿ da quantidade inicial. É assim que se data material orgânico antigo com o carbono-14, cuja meia-vida é de cerca de 5 730 anos.",
     "titulo": "Meia-vida"
    },
    {
     "texto": "Na fissão, um núcleo pesado como o urânio-235 se parte, liberando energia e nêutrons que podem provocar novas fissões em cadeia — é o princípio da usina nuclear. Na fusão, núcleos leves se juntam, como no Sol, liberando ainda mais energia por massa, mas exigindo temperaturas extremas.",
     "titulo": "Fissão, fusão e energia nuclear"
    }
   ],
   "fala": [
    "Núcleo instável se transforma sozinho, emitindo radiação. Não dá para acelerar nem frear esse processo com temperatura ou pressão.",
    "Meia-vida é o tempo para metade dos núcleos decaírem — depois dela, metade da metade, e assim por diante."
   ],
   "fechamento": "Meia-vida é divisão por dois repetida; alfa, beta e gama se distinguem pela penetração.",
   "n": 38,
   "objetivo": "Descrever as emissões alfa, beta e gama, calcular decaimentos por meia-vida e explicar fissão e fusão.",
   "pegadinhas": [
    "Pensar que após duas meias-vidas o material acaba — resta 1/4, depois 1/8, e nunca chega exatamente a zero nessa conta.",
    "Confundir penetração com perigo absoluto: a alfa é pouco penetrante, mas muito danosa se a fonte for ingerida ou inalada."
   ],
   "quadro": [
    "Alfa: núcleo de He · pouco penetrante",
    "Beta: elétron · n → p + e⁻",
    "Gama: onda eletromagnética · muito penetrante",
    "Após n meias-vidas: resta (1/2)ⁿ do inicial",
    "Fissão: núcleo pesado se parte · Fusão: leves se juntam"
   ],
   "tema": "Radioatividade, meia-vida e energia nuclear"
  },
  {
   "cai": "É a habilidade que atravessa a prova inteira: ler gráfico, converter unidade e estimar ordem de grandeza sem calculadora. Quem domina isso ganha tempo em todas as questões.",
   "exemplo": {
    "enunciado": "O gráfico velocidade × tempo de um carro mostra a velocidade subindo linearmente de 0 a 20 m/s nos primeiros 10 s e mantendo 20 m/s dos 10 s aos 20 s. Qual foi o deslocamento total?",
    "resolucao": "O deslocamento é a área sob o gráfico. Triângulo inicial: 10·20/2 = 100 m. Retângulo seguinte: 10·20 = 200 m. Total: 300 m."
   },
   "exercicios": [
    {
     "alternativas": [
      "R$ 0,48",
      "R$ 1,60",
      "R$ 48,00",
      "R$ 6,00",
      "R$ 4,80"
     ],
     "correta": 4,
     "enunciado": "Um aquecedor de 2 000 W fica ligado por 3 h. Sendo o preço do kWh igual a R$ 0,80, o custo dessa utilização é:",
     "gabarito": "Energia = 2 kW·3 h = 6 kWh. Custo = 6·0,80 = R$ 4,80. Usar 2 000 W sem converter para kW infla o resultado mil vezes."
    },
    {
     "alternativas": [
      "10³",
      "10⁴",
      "10⁵",
      "10⁶",
      "10⁷"
     ],
     "correta": 2,
     "enunciado": "Estimando que o coração de uma pessoa bate, em média, 70 vezes por minuto, o número de batimentos em um dia é da ordem de:",
     "gabarito": "70·60·24 = 100 800 ≈ 10⁵ batimentos por dia. As alternativas diferem por fatores de 10, então a estimativa arredondada já decide."
    },
    {
     "alternativas": [
      "30 km/h",
      "40 km/h",
      "60 km/h",
      "120 km/h",
      "240 km/h"
     ],
     "correta": 2,
     "enunciado": "Num gráfico posição × tempo de um ônibus, a reta sobe de 0 a 120 km entre 0 e 2 h. A velocidade média do ônibus nesse trecho é:",
     "gabarito": "A velocidade é a inclinação: Δs/Δt = 120/2 = 60 km/h. Multiplicar em vez de dividir daria 240, o erro de quem confunde inclinação com área."
    }
   ],
   "explicacao": [
    {
     "texto": "Num gráfico, a inclinação (Δy/Δx) costuma ser uma grandeza física: no gráfico posição × tempo, é a velocidade; no de velocidade × tempo, a aceleração. A área sob a curva também: velocidade × tempo dá deslocamento; força × deslocamento dá trabalho; potência × tempo dá energia.",
     "titulo": "Inclinação e área"
    },
    {
     "texto": "km/h para m/s: divida por 3,6. Litro para m³: 1 m³ = 1 000 L. Energia elétrica: kWh é potência em kW vezes tempo em horas. Pressão, densidade e vazão pedem atenção a cm, g e minutos escondidos no enunciado.",
     "titulo": "Unidades que mais caem"
    },
    {
     "texto": "Estimar é arredondar com critério: coração a 70 batimentos por minuto bate cerca de 70·60·24 ≈ 100 mil vezes por dia, ordem de 10⁵. No ENEM, as alternativas de estimativa costumam diferir por fatores de 10, então acertar a ordem de grandeza já resolve.",
     "titulo": "Estimativas e ordem de grandeza"
    }
   ],
   "fala": [
    "Gráfico de Física quase sempre pede duas coisas: a inclinação da reta ou a área embaixo da curva.",
    "Antes de calcular, converta as unidades. Metade dos erros de prova nasce de km/h misturado com segundo."
   ],
   "fechamento": "Inclinação, área, unidade convertida e ordem de grandeza: quatro ferramentas para a prova inteira.",
   "n": 39,
   "objetivo": "Extrair informações de gráficos (inclinação e área), converter unidades usuais e fazer estimativas de ordem de grandeza.",
   "pegadinhas": [
    "Ler o valor do eixo sem olhar a unidade: gráfico em km/h e tempo em segundos pede conversão antes da conta.",
    "Confundir inclinação com área — posição × tempo pede inclinação para velocidade; velocidade × tempo pede área para deslocamento."
   ],
   "quadro": [
    "Inclinação = Δy/Δx (ex.: v no gráfico s × t)",
    "Área sob a curva (ex.: Δs no gráfico v × t)",
    "km/h → m/s: dividir por 3,6",
    "Energia: kWh = kW × h",
    "Ordem de grandeza: arredonde e conte os zeros"
   ],
   "tema": "Física no cotidiano: leitura de gráficos, unidades e estimativas"
  },
  {
   "cai": "A prova mistura os temas em contextos de cotidiano, tecnologia e meio ambiente. Revisar com prioridade e ter estratégia de ataque vale tanto quanto saber o conteúdo.",
   "exemplo": {
    "enunciado": "Um chuveiro de 5 500 W é usado 30 min por dia durante 30 dias. Com o kWh a R$ 0,80, qual é o custo mensal só do chuveiro?",
    "resolucao": "Tempo total: 0,5 h·30 = 15 h. Energia: 5,5 kW·15 h = 82,5 kWh. Custo: 82,5·0,80 = R$ 66,00. Questões de conta de luz são das mais frequentes: potência em kW vezes tempo em horas."
   },
   "exercicios": [
    {
     "alternativas": [
      "0,5 m",
      "1 m",
      "2 m",
      "5 m",
      "20 m"
     ],
     "correta": 2,
     "enunciado": "Um som de frequência 170 Hz se propaga no ar com velocidade de 340 m/s. O comprimento de onda desse som é:",
     "gabarito": "λ = v/f = 340/170 = 2 m. Inverter a divisão daria 0,5 m, erro clássico na relação fundamental das ondas v = λ·f."
    },
    {
     "alternativas": [
      "5 000 cal",
      "10 000 cal",
      "20 000 cal",
      "30 000 cal",
      "40 000 cal"
     ],
     "correta": 2,
     "enunciado": "Para aquecer 500 g de água de 20 °C até 60 °C, sendo o calor específico da água 1 cal/(g·°C), a quantidade de calor necessária é:",
     "gabarito": "Q = m·c·ΔT = 500·1·40 = 20 000 cal. Usar a temperatura final (60) em vez da variação (40) daria 30 000 cal."
    },
    {
     "alternativas": [
      "5 m/s",
      "10 m/s",
      "15 m/s",
      "25 m/s",
      "50 m/s"
     ],
     "correta": 1,
     "enunciado": "Um objeto é solto do repouso de uma altura de 5 m. Desprezando a resistência do ar e usando g = 10 m/s², sua velocidade ao atingir o solo é:",
     "gabarito": "Por energia: m·g·h = m·v²/2, logo v = √(2·g·h) = √(2·10·5) = √100 = 10 m/s. Esquecer a raiz quadrada daria 100, fora das alternativas plausíveis."
    }
   ],
   "explicacao": [
    {
     "texto": "Priorize eletricidade (circuitos, potência, conta de luz), energia e suas conversões, ondas (som, luz, espectro eletromagnético) e calor (calorimetria e mudanças de estado). Depois, mecânica básica (velocidade média, leis de Newton, energia mecânica) e óptica. Refaça questões resolvidas em vez de só reler teoria.",
     "titulo": "Onde concentrar a revisão"
    },
    {
     "texto": "Faça uma primeira passada resolvendo o que você sabe de imediato e marcando o resto. Na segunda, ataque as médias. Deixe as que exigem conta longa ou texto enorme para o fim. Nunca trave mais de alguns minutos numa questão só: ela vale o mesmo que as outras.",
     "titulo": "Ordem de ataque"
    },
    {
     "texto": "Corte alternativas com unidade errada, ordem de grandeza absurda ou que contradizem o fenômeno (por exemplo, rendimento acima de 100%). Estime antes de calcular: se a conta der 10 mil watts para uma lâmpada, algo está errado. Desconfie de alternativa que repete um número do enunciado sem operação nenhuma.",
     "titulo": "Eliminação de alternativas"
    }
   ],
   "fala": [
    "Na reta final, não se estuda tudo igual: eletricidade, energia, ondas e calor concentram a maior parte das questões de Física.",
    "Questão difícil não vale mais que questão fácil. Garanta as fáceis primeiro e volte para as outras com o tempo que sobrar."
   ],
   "fechamento": "Prioridade nos temas fortes, ordem certa de ataque e eliminação com critério: é assim que se fecha a prova.",
   "n": 40,
   "objetivo": "Priorizar os temas fortes, atacar as questões na ordem certa e eliminar alternativas com critério.",
   "pegadinhas": [
    "Gastar o tempo da prova numa questão difícil e deixar questões fáceis em branco no fim.",
    "Marcar a alternativa sem conferir unidade e ordem de grandeza do resultado."
   ],
   "quadro": [
    "Prioridade: eletricidade · energia · ondas · calor",
    "1ª passada: fáceis · 2ª: médias · fim: difíceis",
    "Elimine por unidade e ordem de grandeza",
    "Estime antes de calcular",
    "Questão travada: marque e siga"
   ],
   "tema": "Revisão final: os temas que mais caem e estratégia de prova"
  }
 ]
};
