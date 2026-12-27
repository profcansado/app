// App Professor Cansado — ENEM: Apostila de Matemática
// (Igor, 2026-12-27: apostila de cursinho na aba ENEM, separada por
// matéria, ciclo de aulas objetivas nos temas das provas anteriores;
// cada aula completa — o que falar, como explicar, exemplo resolvido
// e exercícios projetáveis, gabarito só na tela.)
// Conteúdo original do app, sem reprodução de questões do Inep.
window.PACK_CONTEUDO = window.PACK_CONTEUDO || {};
window.PACK_CONTEUDO.enemApostila = window.PACK_CONTEUDO.enemApostila || { ciclos: {} };
window.PACK_CONTEUDO.enemApostila.ciclos.matematica = {
 "aulas": [
  {
   "cai": "Cai em receitas, misturas, mapas, divisão de despesas e comparação de preços, quase sempre disfarçada em situação do dia a dia. Quem monta a proporção certa resolve em menos de um minuto.",
   "exemplo": {
    "enunciado": "Uma receita pede 2 xícaras de açúcar para 5 de farinha. Para uma festa, serão usadas 20 xícaras de farinha. Quantas de açúcar?",
    "resolucao": "Monte a proporção na mesma ordem: açúcar/farinha = 2/5 = x/20. Produto cruzado: 5x = 40, logo x = 8 xícaras. Confira pelo fator de escala: a farinha multiplicou por 4 (de 5 para 20), então o açúcar também multiplica por 4: 2 vezes 4 = 8."
   },
   "exercicios": [
    {
     "alternativas": [
      "6 xícaras",
      "9 xícaras",
      "8 xícaras",
      "10 xícaras",
      "18 xícaras"
     ],
     "correta": 2,
     "enunciado": "Uma receita de bolo usa 3 xícaras de farinha para cada 2 xícaras de açúcar. Para preparar uma versão maior da receita usando 12 xícaras de farinha, mantendo o mesmo sabor, quantas xícaras de açúcar devem ser usadas?",
     "gabarito": "A proporção é farinha/açúcar = 3/2 = 12/x, logo 3x = 24 e x = 8. Pelo fator de escala: a farinha multiplicou por 4, então o açúcar vai de 2 para 8. Quem marca 6 somou em vez de multiplicar; 18 inverteu a razão."
    },
    {
     "alternativas": [
      "25 meninas",
      "15 meninas",
      "20 meninas",
      "24 meninas",
      "30 meninas"
     ],
     "correta": 0,
     "enunciado": "Numa turma de 40 estudantes, a razão entre o número de meninos e o número de meninas é de 3 para 5. Mantida essa proporção, quantas meninas há nessa turma?",
     "gabarito": "Some as partes: 3 + 5 = 8 partes para 40 estudantes, ou seja, 5 estudantes por parte. Meninas são 5 partes: 5 vezes 5 = 25. A alternativa de 15 é o número de meninos; 20 seria metade da turma, ignorando a razão dada."
    },
    {
     "alternativas": [
      "5 litros",
      "9 litros",
      "14 litros",
      "35 litros",
      "10 litros"
     ],
     "correta": 4,
     "enunciado": "Um pintor mistura tinta azul e tinta branca na razão de 2 para 7 para obter um tom claro. Se ele preparar 45 litros dessa mistura, quantos litros de tinta azul ele terá usado?",
     "gabarito": "Total de partes: 2 + 7 = 9, e cada parte vale 45/9 = 5 litros. A tinta azul tem 2 partes: 2 vezes 5 = 10 litros. Quem marca 35 calculou a tinta branca (7 partes); 9 litros confunde o número de partes com o volume."
    }
   ],
   "explicacao": [
    {
     "texto": "A razão entre a e b é a/b, com b diferente de zero. Ela pode ser simplificada como fração: 12 para 8 é o mesmo que 3 para 2, porque dividimos os dois termos por 4 sem mudar a comparação.",
     "titulo": "O que é razão"
    },
    {
     "texto": "Se a/b = c/d, então a vezes d é igual a b vezes c. Esse produto cruzado é a ferramenta para achar o termo desconhecido: monte a igualdade respeitando a ordem das grandezas e só depois calcule.",
     "titulo": "Proporção e produto cruzado"
    },
    {
     "texto": "Para repartir um total na razão 3:5, some as partes (3 + 5 = 8), descubra quanto vale cada parte dividindo o total por 8 e multiplique por 3 e por 5. A soma das partes tem de fechar o total.",
     "titulo": "Dividir em partes proporcionais"
    }
   ],
   "fala": [
    "Razão é comparação por divisão: dizer 3 para 2 é dizer que, a cada 3 de um, há 2 do outro.",
    "Proporção é igualdade de razões. Se uma grandeza dobra, a outra dobra junto: é isso que a conta traduz."
   ],
   "fechamento": "Razão compara, proporção iguala: monte na mesma ordem, cruze os produtos e confira pelo fator de escala.",
   "n": 1,
   "objetivo": "Montar e resolver proporções, simplificar razões e dividir uma quantidade em partes proporcionais.",
   "pegadinhas": [
    "Inverter a ordem de um lado da proporção: açúcar sobre farinha dos dois lados, sempre na mesma ordem.",
    "Somar em vez de multiplicar: se a receita dobra, cada ingrediente dobra; nada de acrescentar a mesma quantidade aos dois."
   ],
   "quadro": [
    "Razão a : b  =  a/b  (simplifique como fração)",
    "a/b = c/d  →  a·d = b·c",
    "Repartir na razão p:q → cada parte = total/(p+q)"
   ],
   "tema": "Razão e proporção"
  },
  {
   "cai": "Aparece em mapas, plantas de casas, maquetes e fotos ampliadas, pedindo distância real, medida no desenho ou área real. A pegadinha clássica é esquecer que área escala ao quadrado.",
   "exemplo": {
    "enunciado": "Num mapa de escala 1:200 000, duas cidades distam 4,5 cm. Qual é a distância real entre elas, em quilômetros?",
    "resolucao": "Distância real = 4,5 vezes 200 000 = 900 000 cm. Convertendo: 900 000 cm são 9 000 m, que são 9 km. O caminho seguro é multiplicar primeiro e converter a unidade no fim, conferindo se o resultado faz sentido para duas cidades."
   },
   "exercicios": [
    {
     "alternativas": [
      "300 m",
      "3 km",
      "1,5 km",
      "30 km",
      "300 km"
     ],
     "correta": 1,
     "enunciado": "Num mapa rodoviário cuja escala é 1:50 000, a distância entre duas cidades, medida com régua sobre o mapa, é de 6 centímetros. A distância real entre essas duas cidades é de:",
     "gabarito": "Distância real = 6 vezes 50 000 = 300 000 cm. Como 100 000 cm formam 1 km, são 3 km. Quem marca 300 m errou a conversão por um fator 10; 30 km e 300 km erram a conversão no outro sentido."
    },
    {
     "alternativas": [
      "25 cm",
      "40 cm",
      "75 cm",
      "60 cm",
      "375 cm"
     ],
     "correta": 3,
     "enunciado": "Um arquiteto constrói a maquete de um prédio de 15 metros de altura usando a escala 1:25. Na maquete pronta, qual será a altura desse prédio, em centímetros?",
     "gabarito": "Passe a altura real para centímetros: 15 m são 1 500 cm. Na escala 1:25, divide-se por 25: 1 500/25 = 60 cm. Quem marca 375 multiplicou em vez de dividir; 25 cm é só o denominador da escala, sem conta nenhuma."
    },
    {
     "alternativas": [
      "40 m²",
      "80 m²",
      "160 m²",
      "400 m²",
      "1 600 m²"
     ],
     "correta": 2,
     "enunciado": "Numa planta baixa de escala 1:200, um terreno retangular aparece medindo 8 cm de comprimento por 5 cm de largura. A área real desse terreno, em metros quadrados, é de:",
     "gabarito": "Cada lado real: 8 vezes 200 = 1 600 cm = 16 m, e 5 vezes 200 = 1 000 cm = 10 m. Área real: 16 vezes 10 = 160 m². Quem multiplica a área do desenho (40 cm²) só por 200, sem elevar ao quadrado, chega a um valor muito menor."
    }
   ],
   "explicacao": [
    {
     "texto": "Na escala 1:N, a medida real é a medida do desenho multiplicada por N, na mesma unidade. Um trecho de 4 cm numa escala 1:25 000 mede 4 vezes 25 000 = 100 000 cm no real, ou seja, 1 000 m, que é 1 km.",
     "titulo": "Lendo a escala"
    },
    {
     "texto": "Para desenhar, divida a medida real por N, depois de colocá-la na mesma unidade do desenho. Um prédio de 30 m, que são 3 000 cm, numa maquete 1:100 vira 3 000/100 = 30 cm de altura.",
     "titulo": "Do real para o desenho"
    },
    {
     "texto": "Se os comprimentos multiplicam por N, as áreas multiplicam por N ao quadrado. Um quadrado de 1 cm de lado na escala 1:100 representa 1 m por 1 m, ou seja, 1 metro quadrado, e não 100 centímetros quadrados.",
     "titulo": "Área escala ao quadrado"
    }
   ],
   "fala": [
    "Escala 1 para 50 mil quer dizer: cada centímetro no papel vale 50 mil centímetros no mundo real.",
    "Antes de calcular, converta a unidade. Centímetro no papel quase sempre vira metro ou quilômetro na resposta."
   ],
   "fechamento": "Escala é multiplicar ou dividir por N na mesma unidade; em área, o fator vai ao quadrado.",
   "n": 2,
   "objetivo": "Converter medidas entre desenho e realidade usando a escala, inclusive em áreas.",
   "pegadinhas": [
    "Responder em centímetros quando a pergunta pede quilômetros: a conversão de unidade faz parte da questão.",
    "Multiplicar a área do desenho por N em vez de N ao quadrado: comprimento escala com N, área com N²."
   ],
   "quadro": [
    "Escala 1:N → real = desenho × N (mesma unidade)",
    "Desenho = real ÷ N",
    "Áreas: multiplicar por N²",
    "1 km = 100 000 cm · 1 m = 100 cm"
   ],
   "tema": "Escala: mapa, planta e maquete"
  },
  {
   "cai": "É a conta mais cobrada da prova: produção, consumo, velocidade, preço por quantidade. Cai direta e inversa, e o erro favorito é tratar inversa como direta.",
   "exemplo": {
    "enunciado": "Um carro percorre 240 km com 20 litros de combustível. Mantido o consumo, quantos litros gastará numa viagem de 600 km?",
    "resolucao": "Consumo e distância são diretamente proporcionais: 240/600 = 20/x, logo 240x = 12 000 e x = 50 litros. Confira pelo consumo unitário: 240/20 = 12 km por litro, e 600/12 = 50 litros. Os dois caminhos têm de concordar."
   },
   "exercicios": [
    {
     "alternativas": [
      "1 280 peças",
      "500 peças",
      "1 000 peças",
      "1 600 peças",
      "6 400 peças"
     ],
     "correta": 0,
     "enunciado": "Numa fábrica, 5 máquinas iguais produzem 800 peças em um dia de trabalho. Se a fábrica colocar 8 dessas máquinas para funcionar, no mesmo ritmo, quantas peças serão produzidas em um dia?",
     "gabarito": "Máquinas e peças são diretamente proporcionais: 5/8 = 800/x, logo 5x = 6 400 e x = 1 280. Quem marca 500 inverteu a proporção; 6 400 é o produto cruzado sem dividir por 5 no passo final da conta."
    },
    {
     "alternativas": [
      "30 litros",
      "36 litros",
      "40 litros",
      "54 litros",
      "37,5 litros"
     ],
     "correta": 4,
     "enunciado": "Um carro faz, em média, 12 quilômetros com cada litro de combustível. Para percorrer uma viagem de 450 quilômetros mantendo esse consumo médio, o motorista gastará aproximadamente:",
     "gabarito": "Litros = distância dividida pelo consumo: 450/12 = 37,5 litros. Quem marca 54 multiplicou 450 por 0,12 ou confundiu a operação; 36 litros corresponderia a percorrer só 432 km, e 40 litros, a 480 km de viagem."
    },
    {
     "alternativas": [
      "18 dias",
      "8 dias",
      "10 dias",
      "6 dias",
      "16 dias"
     ],
     "correta": 1,
     "enunciado": "Quatro pintores, trabalhando no mesmo ritmo, pintam uma casa inteira em 12 dias. Se a equipe for reforçada para 6 pintores de mesmo rendimento, em quantos dias a casa ficará pintada?",
     "gabarito": "Pintores e dias são inversamente proporcionais: o produto é constante, 4 vezes 12 = 48 pintor-dias. Com 6 pintores: 48/6 = 8 dias. Quem marca 18 tratou como direta, cruzando os produtos; mais gente tem de significar menos tempo."
    }
   ],
   "explicacao": [
    {
     "texto": "Quando dobrar uma grandeza dobra a outra, a razão entre elas é constante. Monte a proporção na mesma ordem e use o produto cruzado: 5 kg custam 40 reais, então 8 kg custam x, com 5/8 = 40/x, donde x = 64 reais.",
     "titulo": "Grandezas diretamente proporcionais"
    },
    {
     "texto": "Quando dobrar uma grandeza reduz a outra à metade, o produto entre elas é constante. Se 4 pintores levam 6 dias, o total é 24 pintor-dias; com 8 pintores, são 24/8 = 3 dias. Aqui não se cruza: iguala-se o produto.",
     "titulo": "Grandezas inversamente proporcionais"
    },
    {
     "texto": "Fixe uma grandeza e imagine a outra crescendo. Mais máquinas, mais peças: direta. Mais máquinas, menos tempo: inversa. Essa pergunta de dez segundos evita o erro mais comum da prova inteira.",
     "titulo": "Como decidir"
    }
   ],
   "fala": [
    "Antes de montar qualquer conta, pergunte: se um aumenta, o outro aumenta junto ou diminui?",
    "Direta: os dois crescem juntos. Inversa: um cresce e o outro encolhe, como operários e dias de obra."
   ],
   "fechamento": "Direta cruza, inversa iguala o produto: decidir o tipo antes da conta é metade da questão.",
   "n": 3,
   "objetivo": "Resolver problemas de proporcionalidade direta e inversa identificando o tipo antes de montar a conta.",
   "pegadinhas": [
    "Tratar grandeza inversa como direta: mais operários significa menos dias, e a conta muda de produto cruzado para produto constante.",
    "Misturar unidades no meio da proporção, como horas de um lado e minutos do outro, sem converter antes."
   ],
   "quadro": [
    "Direta: a/b = c/x  →  produto cruzado",
    "Inversa: a·b = c·x  (produto constante)",
    "Pergunta-chave: um sobe, o outro sobe ou desce?"
   ],
   "tema": "Regra de três simples"
  },
  {
   "cai": "Cai em produção com máquinas, horas e dias, e em ração para animais por período. São três grandezas ou mais, e cada uma precisa ser classificada em relação à incógnita.",
   "exemplo": {
    "enunciado": "Seis operários, trabalhando 8 horas por dia, constroem um muro em 5 dias. Quantos dias levariam 10 operários, trabalhando 6 horas por dia, no mesmo ritmo?",
    "resolucao": "O trabalho total é 6 vezes 8 vezes 5 = 240 operário-horas. A nova equipe entrega 10 vezes 6 = 60 operário-horas por dia, logo leva 240/60 = 4 dias. Pensar em total de trabalho é o atalho que dispensa montar a composta inteira."
   },
   "exercicios": [
    {
     "alternativas": [
      "1 200 garrafas",
      "1 800 garrafas",
      "3 600 garrafas",
      "2 400 garrafas",
      "4 800 garrafas"
     ],
     "correta": 3,
     "enunciado": "Quatro máquinas, trabalhando 6 horas por dia, produzem 1 200 garrafas. Mantido o ritmo, quantas garrafas produzirão 6 máquinas trabalhando 8 horas por dia?",
     "gabarito": "Produção cresce com máquinas e com horas: fator máquinas 6/4 = 1,5 e fator horas 8/6, cujo produto é 2. Logo, 1 200 vezes 2 = 2 400 garrafas. Quem marca 1 800 considerou só as máquinas e esqueceu as horas a mais por dia."
    },
    {
     "alternativas": [
      "4 dias",
      "9 dias",
      "6 dias",
      "12 dias",
      "18 dias"
     ],
     "correta": 2,
     "enunciado": "Dez operários constroem um muro de 20 metros de comprimento em 6 dias. Trabalhando no mesmo ritmo, quantos dias levarão 15 operários para construir um muro de 30 metros?",
     "gabarito": "Mais operários reduzem o tempo (fator 10/15) e muro maior aumenta (fator 30/20). Tempo novo: 6 vezes 10/15 vezes 30/20 = 6 dias: os efeitos se cancelam. Quem marca 9 considerou só o tamanho do muro; 4, só o reforço da equipe."
    },
    {
     "alternativas": [
      "15 dias",
      "10 dias",
      "25 dias",
      "26 dias",
      "30 dias"
     ],
     "correta": 0,
     "enunciado": "Um fazendeiro tem ração suficiente para alimentar 30 animais durante 20 dias. Se ele comprar mais 10 animais, passando a ter 40, por quantos dias a mesma quantidade de ração será suficiente?",
     "gabarito": "Animais e dias são inversamente proporcionais: 30 vezes 20 = 600 animal-dias de ração. Com 40 animais: 600/40 = 15 dias. Quem marca 26 ou 30 tratou como direta; com mais bocas, a ração acaba antes, nunca depois."
    }
   ],
   "explicacao": [
    {
     "texto": "Escreva cada situação numa linha e cada grandeza numa coluna, com a incógnita numa das colunas. A tabela organiza o problema e impede misturar, por exemplo, horas por dia com número de dias.",
     "titulo": "Montando a tabela"
    },
    {
     "texto": "Para cada coluna, pergunte em relação à incógnita: se essa grandeza aumenta, a incógnita aumenta (direta, fração como está) ou diminui (inversa, fração virada)? A resposta decide se a fração entra normal ou invertida.",
     "titulo": "Classificando cada grandeza"
    },
    {
     "texto": "A razão da coluna da incógnita é igual ao produto das razões das outras colunas, já viradas quando inversas. Simplifique antes de multiplicar: cortar fatores comuns deixa a conta curta e segura.",
     "titulo": "A conta final"
    }
   ],
   "fala": [
    "Na composta, não existe uma proporção só: existe uma pergunta para cada grandeza em relação à que você procura.",
    "Monte a tabela, fixe a coluna da incógnita e vire as frações das grandezas inversas."
   ],
   "fechamento": "Composta é várias perguntas simples: classifique cada grandeza contra a incógnita e multiplique os fatores.",
   "n": 4,
   "objetivo": "Resolver problemas com três ou mais grandezas, classificando cada uma como direta ou inversa em relação à incógnita.",
   "pegadinhas": [
    "Classificar a grandeza em relação a outra qualquer, e não em relação à incógnita: é sempre contra a coluna do x.",
    "Esquecer uma grandeza da tabela, como as horas por dia, e resolver como se fosse regra de três simples."
   ],
   "quadro": [
    "Tabela: uma linha por situação, uma coluna por grandeza",
    "Inversa em relação à incógnita → fração virada",
    "x = valor conhecido × produto das razões ajustadas"
   ],
   "tema": "Regra de três composta"
  },
  {
   "cai": "Porcentagem é o tema campeão da prova: desconto, imposto, pesquisa, crescimento populacional. Quase sempre a conta é curta e o que decide é saber sobre qual valor a porcentagem incide.",
   "exemplo": {
    "enunciado": "Numa loja, um tênis de 320 reais está com 15 por cento de desconto. Qual é o preço final?",
    "resolucao": "O desconto é 15 por cento de 320: 320 vezes 0,15 = 48 reais. Preço final: 320 menos 48 = 272 reais. Direto pelo fator: pagar 85 por cento do preço é 320 vezes 0,85 = 272. As duas vias conferem o resultado."
   },
   "exercicios": [
    {
     "alternativas": [
      "R$ 60,00",
      "R$ 200,00",
      "R$ 215,00",
      "R$ 300,00",
      "R$ 180,00"
     ],
     "correta": 4,
     "enunciado": "Uma camisa que custava 240 reais entrou em promoção com 25 por cento de desconto sobre o preço original. Depois de aplicado o desconto, quanto o cliente pagará pela camisa?",
     "gabarito": "O desconto é 25 por cento de 240, ou seja, 60 reais. O preço final é 240 menos 60 = 180 reais. Quem marca 60 respondeu o valor do desconto, não o preço pago; 300 somou o desconto em vez de subtrair do preço original."
    },
    {
     "alternativas": [
      "18%",
      "30%",
      "25%",
      "33%",
      "42%"
     ],
     "correta": 1,
     "enunciado": "Numa escola, 18 dos 60 estudantes de uma turma faltaram num dia de chuva forte. A porcentagem de estudantes ausentes nessa turma, nesse dia, foi de:",
     "gabarito": "A taxa é a parte dividida pelo todo: 18/60 = 0,30, ou seja, 30 por cento. Quem marca 18 por cento copiou o número de faltantes como se já fosse a taxa; 42 por cento viria de usar os presentes (42) no lugar dos ausentes."
    },
    {
     "alternativas": [
      "R$ 300,00",
      "R$ 2 620,00",
      "R$ 2 750,00",
      "R$ 2 800,00",
      "R$ 3 120,00"
     ],
     "correta": 3,
     "enunciado": "Um trabalhador que recebia salário mensal de 2 500 reais teve um reajuste de 12 por cento sobre esse valor. Depois do reajuste, o novo salário mensal dele passou a ser de:",
     "gabarito": "O aumento é 12 por cento de 2 500, ou seja, 300 reais. Novo salário: 2 500 mais 300 = 2 800 reais. Quem marca 300 respondeu só o aumento; 2 750 corresponderia a um reajuste de 10 por cento, e não de 12."
    }
   ],
   "explicacao": [
    {
     "texto": "Para achar p por cento de um valor V, multiplique V por p/100. Assim, 15 por cento de 200 é 200 vezes 0,15 = 30. Atalhos úteis: 10 por cento é dividir por 10; 50 por cento é a metade; 25 por cento é a quarta parte.",
     "titulo": "Porcentagem de um valor"
    },
    {
     "texto": "Para saber que porcentagem a parte representa do todo, divida a parte pelo todo e multiplique por 100. Se 18 de 60 alunos faltaram, a taxa é 18/60 = 0,30, ou seja, 30 por cento da turma.",
     "titulo": "Descobrindo a taxa"
    },
    {
     "texto": "Se a parte conhecida corresponde a p por cento, o todo é a parte dividida por p/100. Se 30 reais são 15 por cento do preço, o preço é 30/0,15 = 200 reais. Dividir, e não multiplicar, é o passo que muita gente inverte.",
     "titulo": "Achando o todo"
    }
   ],
   "fala": [
    "Porcentagem é fração de denominador 100: 25 por cento é 25 sobre 100, ou seja, 0,25.",
    "Três perguntas resolvem tudo: quanto é a parte, qual é a taxa e qual é o todo."
   ],
   "fechamento": "Parte, taxa ou todo: identifique qual dos três a questão pede e sobre qual valor a porcentagem incide.",
   "n": 5,
   "objetivo": "Calcular porcentagem de um valor, descobrir a taxa e achar o valor total a partir da parte.",
   "pegadinhas": [
    "Aplicar a porcentagem sobre o valor errado: desconto é sobre o preço original, aumento é sobre o salário atual.",
    "Confundir pontos percentuais com porcentagem: subir de 10 por cento para 15 por cento são 5 pontos, mas 50 por cento de aumento na taxa."
   ],
   "quadro": [
    "p% de V  =  V × p/100",
    "Taxa = parte ÷ todo × 100",
    "Todo = parte ÷ (p/100)"
   ],
   "tema": "Porcentagem: o básico bem feito"
  },
  {
   "cai": "Cai em promoção sobre promoção, reajuste após reajuste e inflação acumulada. A armadilha central é somar as porcentagens como se incidissem sobre o mesmo valor.",
   "exemplo": {
    "enunciado": "Um produto de 500 reais sofre aumento de 10 por cento e, no mês seguinte, desconto de 10 por cento. Qual é o preço final?",
    "resolucao": "Após o aumento: 500 vezes 1,10 = 550 reais. Após o desconto: 550 vezes 0,90 = 495 reais. Não volta aos 500, porque o desconto de 10 por cento incidiu sobre 550, valor maior que o original. Fator total: 1,10 vezes 0,90 = 0,99, ou seja, queda de 1 por cento."
   },
   "exercicios": [
    {
     "alternativas": [
      "R$ 200,00",
      "R$ 190,00",
      "R$ 198,00",
      "R$ 180,00",
      "R$ 220,00"
     ],
     "correta": 2,
     "enunciado": "Um aparelho custa 200 reais. Ele sofre um aumento de 10 por cento e, na semana seguinte, um desconto de 10 por cento sobre o novo preço. O preço final do aparelho será de:",
     "gabarito": "Após o aumento: 200 vezes 1,10 = 220 reais. Após o desconto: 220 vezes 0,90 = 198 reais. Quem marca 200 supôs que aumento e desconto iguais se cancelam, mas o desconto incidiu sobre 220, e não sobre os 200 iniciais."
    },
    {
     "alternativas": [
      "R$ 720,00",
      "R$ 600,00",
      "R$ 700,00",
      "R$ 740,00",
      "R$ 1 000,00"
     ],
     "correta": 0,
     "enunciado": "O preço de um alimento subiu 20 por cento num mês e, no mês seguinte, subiu outros 20 por cento sobre o preço já reajustado. Um item que custava 500 reais antes dos dois aumentos passou a custar:",
     "gabarito": "Fatores: 1,20 vezes 1,20 = 1,44, aumento total de 44 por cento. Preço final: 500 vezes 1,44 = 720 reais. Quem marca 700 somou as taxas (40 por cento); o segundo aumento incidiu sobre 600, e não sobre os 500 originais."
    },
    {
     "alternativas": [
      "R$ 240,00",
      "R$ 160,00",
      "R$ 280,00",
      "R$ 360,00",
      "R$ 252,00"
     ],
     "correta": 4,
     "enunciado": "Uma loja anuncia 30 por cento de desconto num produto de 400 reais e, para pagamento à vista, concede mais 10 por cento de desconto sobre o preço já reduzido. O preço final à vista é de:",
     "gabarito": "Primeiro desconto: 400 vezes 0,70 = 280 reais. Segundo: 280 vezes 0,90 = 252 reais. Quem marca 240 somou os descontos (40 por cento sobre 400); na verdade o desconto total é de 37 por cento, pois 0,70 vezes 0,90 = 0,63."
    }
   ],
   "explicacao": [
    {
     "texto": "Aumentar p por cento equivale a multiplicar por 1 + p/100. Descontar p por cento equivale a multiplicar por 1 menos p/100. Trabalhar com o fator transforma qualquer sequência de reajustes num produto simples.",
     "titulo": "Fator de aumento e de desconto"
    },
    {
     "texto": "Aplique os fatores um após o outro: preço vezes fator 1 vezes fator 2. Como multiplicação é comutativa, a ordem dos descontos não altera o preço final, embora altere os valores intermediários.",
     "titulo": "Sequência de variações"
    },
    {
     "texto": "Multiplique todos os fatores e compare com 1: fator final 1,44 significa aumento total de 44 por cento; fator 0,63 significa desconto total de 37 por cento. É assim que se responde quanto foi a variação no período inteiro.",
     "titulo": "Variação total equivalente"
    }
   ],
   "fala": [
    "Porcentagem sucessiva não se soma: se multiplica, porque a segunda incide sobre o valor já mexido.",
    "Pense em fatores: aumentar 10 por cento é multiplicar por 1,10; descontar 10 por cento é multiplicar por 0,90."
   ],
   "fechamento": "Sucessivo se resolve com fatores multiplicados: somar taxas é o erro que a questão foi feita para pegar.",
   "n": 6,
   "objetivo": "Aplicar fatores de aumento e desconto em sequência e calcular a variação total equivalente.",
   "pegadinhas": [
    "Somar as taxas: 20 por cento mais 20 por cento não são 40, são 44, porque o segundo aumento incide sobre o preço já aumentado.",
    "Achar que aumento e desconto iguais se cancelam: o desconto incide sobre valor maior e o preço final fica abaixo do inicial."
   ],
   "quadro": [
    "Aumento de p% → × (1 + p/100)",
    "Desconto de p% → × (1 − p/100)",
    "Sucessivos: multiplicar os fatores, nunca somar as taxas"
   ],
   "tema": "Aumentos e descontos sucessivos"
  },
  {
   "cai": "Cai em empréstimo, investimento, cartão e financiamento, pedindo montante, juros ou comparação entre regimes. A diferença entre simples e composto é o coração da questão.",
   "exemplo": {
    "enunciado": "Um capital de 2 000 reais é aplicado a juros compostos de 10 por cento ao ano. Qual é o montante após 2 anos?",
    "resolucao": "Ano 1: 2 000 vezes 1,10 = 2 200 reais. Ano 2: 2 200 vezes 1,10 = 2 420 reais. Pela fórmula: 2 000 vezes 1,10 ao quadrado = 2 000 vezes 1,21 = 2 420. Nos juros simples seriam 2 400: os 20 reais de diferença são o juro sobre o juro do primeiro ano."
   },
   "exercicios": [
    {
     "alternativas": [
      "R$ 240,00",
      "R$ 2 240,00",
      "R$ 2 120,00",
      "R$ 2 400,00",
      "R$ 2 600,00"
     ],
     "correta": 1,
     "enunciado": "Uma pessoa aplica 2 000 reais a juros simples de 2 por cento ao mês, durante 6 meses, sem fazer retiradas. Ao final desse período, o montante acumulado por ela será de:",
     "gabarito": "Juros simples: J = 2 000 vezes 0,02 vezes 6 = 240 reais. Montante: 2 000 mais 240 = 2 240 reais. Quem marca 240 respondeu só os juros; 2 400 usaria taxa total de 20 por cento, e não 2 por cento por 6 meses."
    },
    {
     "alternativas": [
      "R$ 1 100,00",
      "R$ 1 200,00",
      "R$ 1 220,00",
      "R$ 1 210,00",
      "R$ 2 000,00"
     ],
     "correta": 3,
     "enunciado": "Um investimento de 1 000 reais rende juros compostos de 10 por cento ao ano. Mantida essa taxa e sem novas aplicações, o valor acumulado ao final de 2 anos será de:",
     "gabarito": "Montante composto: 1 000 vezes 1,10 ao quadrado = 1 000 vezes 1,21 = 1 210 reais. Quem marca 1 200 calculou juros simples (10 por cento de 1 000, duas vezes); no composto, o segundo ano rende também sobre os 100 reais do primeiro."
    },
    {
     "alternativas": [
      "R$ 250,00",
      "R$ 500,00",
      "R$ 750,00",
      "R$ 1 000,00",
      "R$ 5 750,00"
     ],
     "correta": 2,
     "enunciado": "Um capital de 5 000 reais ficou aplicado a juros simples de 5 por cento ao ano durante 3 anos. Nesse período, o total de juros recebido pelo investidor foi de:",
     "gabarito": "J = C vezes i vezes t = 5 000 vezes 0,05 vezes 3 = 750 reais de juros. Quem marca 5 750 respondeu o montante (capital mais juros), que a questão não pediu; 250 reais seria o juro de um único ano de aplicação."
    }
   ],
   "explicacao": [
    {
     "texto": "Nos juros simples, J = C vezes i vezes t, com a taxa i na mesma unidade do tempo t. O montante é M = C + J. Capital de 1 000 reais a 2 por cento ao mês por 5 meses rende J = 1 000 vezes 0,02 vezes 5 = 100 reais.",
     "titulo": "Juros simples"
    },
    {
     "texto": "Nos compostos, M = C vezes (1 + i) elevado a t. Cada período multiplica o montante pelo fator 1 + i, como nos aumentos sucessivos. É a mesma ideia da aula anterior aplicada ao dinheiro ao longo do tempo.",
     "titulo": "Juros compostos"
    },
    {
     "texto": "No primeiro período, simples e composto rendem igual. Do segundo em diante, o composto rende mais, e a diferença cresce com o tempo. Em prova, confira sempre se a taxa e o tempo estão na mesma unidade: taxa ao mês pede tempo em meses.",
     "titulo": "Comparando os regimes"
    }
   ],
   "fala": [
    "Juro simples cresce em linha reta: todo período rende sobre o capital inicial, sempre o mesmo valor.",
    "Juro composto é juro sobre juro: a base cresce, e é por isso que dívida de cartão explode."
   ],
   "fechamento": "Simples soma sempre o mesmo; composto multiplica pelo fator. Confira a unidade da taxa e do tempo.",
   "n": 7,
   "objetivo": "Calcular juros e montante nos regimes simples e composto e comparar os dois.",
   "pegadinhas": [
    "Usar a fórmula do simples numa questão de composto, ou somar a taxa pelo número de períodos: 10 por cento ao ano por 2 anos não são 20 por cento no regime composto.",
    "Misturar taxa mensal com tempo em anos sem converter um dos dois para a unidade do outro."
   ],
   "quadro": [
    "Simples: J = C·i·t   ·   M = C + J",
    "Composto: M = C·(1 + i)^t",
    "Taxa e tempo sempre na mesma unidade"
   ],
   "tema": "Juros simples e compostos"
  },
  {
   "cai": "É presença garantida: barras, linhas, setores e tabelas com dados de economia, saúde e meio ambiente. A conta costuma ser fácil; o que reprova é ler o eixo, a legenda ou a unidade errados.",
   "exemplo": {
    "enunciado": "Uma tabela mostra a produção de uma fábrica: janeiro 400 peças, fevereiro 500, março 600. Qual foi o aumento percentual de janeiro para março?",
    "resolucao": "O aumento absoluto foi de 600 menos 400 = 200 peças. O aumento percentual divide pelo valor inicial: 200/400 = 0,50, ou seja, 50 por cento. Dividir pelo valor final daria 33 por cento, que é a resposta de quem troca a base da comparação."
   },
   "exercicios": [
    {
     "alternativas": [
      "125 unidades",
      "110 unidades",
      "120 unidades",
      "130 unidades",
      "500 unidades"
     ],
     "correta": 0,
     "enunciado": "Uma tabela registra as vendas de uma loja em quatro dias: segunda-feira 120 unidades, terça-feira 150, quarta-feira 90 e quinta-feira 140. A média diária de vendas nesses quatro dias foi de:",
     "gabarito": "Some os quatro dias: 120 + 150 + 90 + 140 = 500 unidades. Divida pelos 4 dias: 500/4 = 125 unidades por dia. Quem marca 500 esqueceu de dividir; 120 é apenas o valor de segunda-feira, e não a média do período."
    },
    {
     "alternativas": [
      "20%",
      "25%",
      "60%",
      "130%",
      "30%"
     ],
     "correta": 4,
     "enunciado": "Um gráfico de barras mostra que o número de matrículas de um curso passou de 200 alunos num ano para 260 alunos no ano seguinte. O aumento percentual no número de matrículas foi de:",
     "gabarito": "O aumento absoluto é 260 menos 200 = 60 alunos. Em porcentagem sobre o valor inicial: 60/200 = 0,30, ou seja, 30 por cento. Quem marca 60 por cento confundiu o aumento absoluto com a taxa; 130 por cento é a razão entre o final e o inicial."
    },
    {
     "alternativas": [
      "400 pessoas",
      "600 pessoas",
      "450 pessoas",
      "750 pessoas",
      "1 500 pessoas"
     ],
     "correta": 1,
     "enunciado": "Num gráfico de setores sobre a preferência de 1 500 entrevistados, 40 por cento escolheram a opção A como favorita. O número de entrevistados que escolheram a opção A foi de:",
     "gabarito": "Quantidade é porcentagem vezes total: 40 por cento de 1 500 é 0,40 vezes 1 500 = 600 pessoas. Quem marca 750 calculou a metade dos entrevistados; 1 500 é o total da pesquisa, e não a fatia da opção A."
    }
   ],
   "explicacao": [
    {
     "texto": "Confira a escala do eixo vertical: ela pode começar acima de zero, exagerando diferenças, ou estar em milhares, milhões, por cento. Um valor lido na unidade errada contamina toda a conta que vem depois.",
     "titulo": "Lendo os eixos"
    },
    {
     "texto": "Variação absoluta é a diferença entre os valores; variação percentual é essa diferença dividida pelo valor inicial. Subir de 200 para 260 é subir 60 unidades, o que corresponde a 60/200 = 30 por cento, e não a 60 por cento.",
     "titulo": "Variação absoluta e percentual"
    },
    {
     "texto": "No gráfico de setores, cada fatia é uma porcentagem do total: multiplique a porcentagem pelo total para achar a quantidade. Em tabelas, some linhas e colunas com calma e confira se o total fecha com o enunciado.",
     "titulo": "Gráfico de setores e tabelas"
    }
   ],
   "fala": [
    "Antes de qualquer conta, leia título, eixos, unidade e legenda. É ali que a questão esconde a armadilha.",
    "Gráfico não é desenho bonito: cada altura, cada fatia e cada ponto é um número esperando ser lido."
   ],
   "fechamento": "Ler título, eixo e unidade primeiro; variação percentual sempre sobre o valor inicial.",
   "n": 8,
   "objetivo": "Extrair valores, variações e porcentagens de gráficos e tabelas sem cair em erro de leitura.",
   "pegadinhas": [
    "Dividir a variação pelo valor final em vez do inicial: porcentagem de aumento sempre usa o ponto de partida como base.",
    "Ignorar a unidade do eixo, como valores em milhares, e responder mil vezes menor que o correto."
   ],
   "quadro": [
    "Título, eixos, unidade e legenda antes da conta",
    "Variação % = (final − inicial) ÷ inicial × 100",
    "Setor: quantidade = porcentagem × total"
   ],
   "tema": "Leitura de gráficos e tabelas"
  },
  {
   "cai": "Cai com notas, salários, idades e temperaturas, pedindo a medida certa para cada situação. A prova adora salário médio distorcido por um valor extremo, em que a mediana conta a história verdadeira.",
   "exemplo": {
    "enunciado": "Os salários de cinco funcionários são 2 000, 2 200, 2 400, 2 600 e 10 800 reais. Compare média e mediana.",
    "resolucao": "A soma é 20 000 reais e a média é 20 000/5 = 4 000 reais, valor que ninguém na lista recebe. Ordenados, o valor do meio é 2 400 reais, a mediana, bem mais próxima do salário típico. O salário de 10 800 puxou a média para cima sem mudar a mediana."
   },
   "exercicios": [
    {
     "alternativas": [
      "7,0",
      "7,5",
      "8,5",
      "8,0",
      "40,0"
     ],
     "correta": 3,
     "enunciado": "As notas de uma estudante em cinco avaliações ao longo do bimestre foram 6, 8, 7, 9 e 10, todas com o mesmo peso. A média aritmética das notas dessa estudante foi de:",
     "gabarito": "Some as notas: 6 + 8 + 7 + 9 + 10 = 40. Divida pelas 5 avaliações: 40/5 = 8,0. Quem marca 40 esqueceu de dividir pela quantidade de notas; 7,5 e 8,5 viriam de somas erradas dos valores da lista apresentada."
    },
    {
     "alternativas": [
      "14 anos",
      "15 anos",
      "14,5 anos",
      "13,5 anos",
      "17 anos"
     ],
     "correta": 2,
     "enunciado": "As idades de seis participantes de uma oficina são 12, 15, 13, 18, 14 e 16 anos. A mediana das idades desse grupo de participantes é de:",
     "gabarito": "Ordene: 12, 13, 14, 15, 16, 18. Com seis valores, a mediana é a média dos dois centrais: (14 + 15)/2 = 14,5 anos. Quem marca 14 ou 15 pegou só um dos centrais; a mediana de quantidade par fica entre os dois valores do meio."
    },
    {
     "alternativas": [
      "5 unidades",
      "3 unidades",
      "7 unidades",
      "8 unidades",
      "6 unidades"
     ],
     "correta": 0,
     "enunciado": "Durante uma semana, uma papelaria vendeu por dia as seguintes quantidades de um caderno: 3, 5, 5, 7, 5, 8 e 7 unidades. A moda dessas vendas diárias é de:",
     "gabarito": "A moda é o valor mais frequente: o 5 aparece três vezes, o 7 aparece duas, e os demais, uma vez cada. Logo, a moda é 5 unidades. Quem marca 7 escolheu o segundo mais frequente; 8 é o máximo da lista, que não tem relação com a moda."
    }
   ],
   "explicacao": [
    {
     "texto": "A média é a soma de todos os valores dividida pela quantidade deles. Notas 6, 8, 7, 9 e 10 somam 40, e a média é 40/5 = 8. A média usa todos os dados, por isso um valor muito alto ou muito baixo a desloca.",
     "titulo": "Média aritmética"
    },
    {
     "texto": "Ordene os valores e pegue o do meio. Com quantidade par, a mediana é a média dos dois valores centrais. Idades 12, 13, 14, 15, 16 e 18 têm mediana (14 + 15)/2 = 14,5. Esquecer de ordenar antes é o erro clássico.",
     "titulo": "Mediana"
    },
    {
     "texto": "A moda é o valor mais frequente, útil para tamanho de roupa mais vendido ou nota mais comum. Para renda e salário, a mediana descreve melhor o típico, porque poucos valores altíssimos inflam a média sem representar a maioria.",
     "titulo": "Moda e escolha da medida"
    }
   ],
   "fala": [
    "Média soma tudo e divide; mediana é o valor do meio; moda é o que mais se repete.",
    "Um valor extremo puxa a média, mas quase não mexe na mediana. É essa diferença que a prova cobra."
   ],
   "fechamento": "Média usa todos, mediana é o meio ordenado, moda é o que repete: escolha conforme o que a situação pede.",
   "n": 9,
   "objetivo": "Calcular média, mediana e moda e escolher a medida adequada para descrever um conjunto de dados.",
   "pegadinhas": [
    "Calcular a mediana sem ordenar os valores: o meio da lista bagunçada não é a mediana de nada.",
    "Usar a média para descrever salário típico quando há um valor extremo distorcendo o conjunto inteiro."
   ],
   "quadro": [
    "Média = soma ÷ quantidade",
    "Mediana: ordenar e pegar o meio (par: média dos dois centrais)",
    "Moda = valor mais frequente"
   ],
   "tema": "Média, mediana e moda"
  },
  {
   "cai": "Cai em nota final com pesos diferentes e em comparação de regularidade: dois atletas, duas máquinas, dois investimentos com a mesma média. Quem tem menor desvio é o mais regular, e é isso que a questão pergunta.",
   "exemplo": {
    "enunciado": "Dois jogadores têm média de 20 pontos por jogo. O desvio padrão de um é 2 e o do outro é 8. Quem é mais regular?",
    "resolucao": "O de desvio 2: seus pontos ficam perto dos 20 quase sempre, enquanto o de desvio 8 oscila muito, com jogos fracos e jogos excelentes. Mesma média, regularidade bem diferente. Em prova, menor desvio padrão significa desempenho mais constante."
   },
   "exercicios": [
    {
     "alternativas": [
      "7,0",
      "7,5",
      "6,8",
      "14,0",
      "7,2"
     ],
     "correta": 4,
     "enunciado": "Numa disciplina, a prova final tem peso 3 e o trabalho tem peso 2. Um estudante tirou 8 na prova e 6 no trabalho. A média ponderada final desse estudante na disciplina foi de:",
     "gabarito": "Média ponderada: (8 vezes 3 + 6 vezes 2) dividido por (3 + 2) = (24 + 12)/5 = 36/5 = 7,2. Quem marca 7,0 fez a média simples de 8 e 6, ignorando os pesos; a prova, com peso maior, puxa a média para perto do 8."
    },
    {
     "alternativas": [
      "o de maior desvio é o mais regular",
      "o de menor desvio é o mais regular",
      "os dois têm desempenho idêntico em todas as partidas do campeonato",
      "o de menor desvio tem média maior",
      "desvio padrão não mede regularidade"
     ],
     "correta": 1,
     "enunciado": "Dois atletas têm a mesma média de pontos por partida ao longo de um campeonato, mas desvios padrão diferentes: um deles tem desvio padrão pequeno e o outro, desvio padrão grande. Sobre o desempenho deles, é correto afirmar que:",
     "gabarito": "O desvio padrão mede o espalhamento em torno da média: quanto menor, mais os valores ficam perto da média e mais regular é o atleta. Como as médias são iguais, não há média maior; e desempenho idêntico em todas as partidas exigiria desvio zero nos dois."
    },
    {
     "alternativas": [
      "2",
      "4",
      "10",
      "5",
      "20"
     ],
     "correta": 3,
     "enunciado": "Considere os valores 1, 3, 5 e 7, cuja média aritmética é 4. A variância desse conjunto de valores, calculada como a média dos quadrados dos desvios em relação à média, é igual a:",
     "gabarito": "Desvios em relação à média 4: menos 3, menos 1, 1 e 3. Quadrados: 9, 1, 1 e 9, somando 20. Variância é a média desses quadrados: 20/4 = 5. Quem marca 20 esqueceu de dividir pela quantidade de valores; 10 dividiu só por 2."
    }
   ],
   "explicacao": [
    {
     "texto": "Multiplique cada valor pelo seu peso, some tudo e divida pela soma dos pesos. Prova peso 3 com nota 8 e trabalho peso 2 com nota 6: (24 + 12)/(3 + 2) = 36/5 = 7,2. Dividir pela quantidade de itens, e não pela soma dos pesos, é o erro padrão.",
     "titulo": "Média ponderada"
    },
    {
     "texto": "A variância é a média dos quadrados dos desvios em relação à média. Para 2, 4 e 6, a média é 4, os desvios são menos 2, 0 e 2, os quadrados somam 8 e a variância é 8/3, aproximadamente 2,67. Elevar ao quadrado impede desvios positivos e negativos de se cancelarem.",
     "titulo": "Variância"
    },
    {
     "texto": "O desvio padrão é a raiz quadrada da variância e volta à unidade original dos dados. Entre dois conjuntos com a mesma média, o de menor desvio padrão é o mais regular e previsível: é a resposta típica em questões de atleta constante e máquina precisa.",
     "titulo": "Desvio padrão e regularidade"
    }
   ],
   "fala": [
    "Na média ponderada, cada nota entra multiplicada pelo seu peso. Peso maior, voz maior na média.",
    "Desvio padrão mede o quanto os dados fogem da média. Desvio pequeno: conjunto regular. Desvio grande: conjunto espalhado."
   ],
   "fechamento": "Peso entra multiplicando e desvio pequeno é regularidade: as duas ideias resolvem a aula inteira.",
   "n": 10,
   "objetivo": "Calcular média ponderada e interpretar variância e desvio padrão como medidas de dispersão.",
   "pegadinhas": [
    "Dividir a média ponderada pelo número de itens em vez da soma dos pesos, o que derruba o resultado.",
    "Achar que desvio padrão maior é melhor: ele mede espalhamento, então maior desvio significa menos regularidade."
   ],
   "quadro": [
    "Ponderada = Σ(valor × peso) ÷ Σ(pesos)",
    "Variância = média dos quadrados dos desvios",
    "Desvio padrão = raiz da variância; menor = mais regular"
   ],
   "tema": "Média ponderada, variância e desvio padrão"
  },
  {
   "cai": "Cai em sorteio, urna, dado, carta e pesquisa, quase sempre com conta curta. O trabalho é contar direito os casos favoráveis e os possíveis, sem esquecer ninguém no denominador.",
   "exemplo": {
    "enunciado": "Numa caixa há 4 bolas vermelhas, 6 azuis e 10 verdes. Sorteando uma ao acaso, qual é a probabilidade de sair azul?",
    "resolucao": "Total de bolas: 4 + 6 + 10 = 20. Favoráveis: as 6 azuis. Probabilidade: 6/20 = 3/10 = 30 por cento. O erro comum é dividir 6 por 14, contando só as bolas que não são azuis, ou por 10, a cor mais numerosa."
   },
   "exercicios": [
    {
     "alternativas": [
      "16,7%",
      "33,3%",
      "30%",
      "50%",
      "70%"
     ],
     "correta": 2,
     "enunciado": "Uma urna contém 3 bolas vermelhas, 5 bolas azuis e 2 bolas verdes, todas do mesmo tamanho. Retirando uma bola ao acaso dessa urna, a probabilidade de ela ser vermelha é de:",
     "gabarito": "Total de bolas: 3 + 5 + 2 = 10. Favoráveis: as 3 vermelhas. Probabilidade: 3/10 = 30 por cento. Quem marca 70 por cento calculou a probabilidade de não sair vermelha; 50 por cento corresponde às bolas azuis, que são 5 das 10."
    },
    {
     "alternativas": [
      "50%",
      "16,7%",
      "33,3%",
      "66,7%",
      "83,3%"
     ],
     "correta": 0,
     "enunciado": "Um dado comum, com faces numeradas de 1 a 6, é lançado uma única vez sobre uma mesa. A probabilidade de o número obtido nesse lançamento ser um número par é de:",
     "gabarito": "Os pares são 2, 4 e 6: 3 casos favoráveis em 6 possíveis, ou seja, 3/6 = 1/2 = 50 por cento. Quem marca 16,7 por cento calculou a chance de um único número específico; 33,3 por cento contaria apenas 2 casos favoráveis."
    },
    {
     "alternativas": [
      "5%",
      "12,5%",
      "25%",
      "40%",
      "20%"
     ],
     "correta": 4,
     "enunciado": "Vinte cartas numeradas de 1 a 20 são embaralhadas e uma delas é retirada ao acaso. A probabilidade de a carta retirada trazer um número múltiplo de 5 é de:",
     "gabarito": "Os múltiplos de 5 entre 1 e 20 são 5, 10, 15 e 20: 4 casos favoráveis em 20 possíveis, ou seja, 4/20 = 20 por cento. Quem marca 5 por cento contou um único múltiplo; 25 por cento contaria 5 casos, incluindo um que não existe na lista."
    }
   ],
   "explicacao": [
    {
     "texto": "Num espaço com resultados igualmente prováveis, P = número de casos favoráveis dividido pelo número de casos possíveis. O resultado fica entre 0 e 1, ou entre 0 e 100 por cento. Probabilidade maior que 1 denuncia conta errada na hora.",
     "titulo": "A definição que resolve"
    },
    {
     "texto": "Liste ou conte com calma quem satisfaz a condição: pares no dado são 2, 4 e 6, três casos em seis, probabilidade de 1/2. Em urna, some todas as bolas para o denominador, mesmo as de cores que não interessam.",
     "titulo": "Contando os favoráveis"
    },
    {
     "texto": "As três formas dizem o mesmo: 3/10 é 0,3 e também 30 por cento. Simplifique a fração quando der e confira se a alternativa está na forma pedida, porque a prova mistura as representações de propósito.",
     "titulo": "Fração, decimal e porcentagem"
    }
   ],
   "fala": [
    "Probabilidade é favoráveis sobre possíveis. Se todos os resultados têm a mesma chance, é só contar.",
    "O denominador é o total de casos, incluindo os que você não quer. Esquecer alguém ali muda tudo."
   ],
   "fechamento": "Favoráveis sobre possíveis, com o total completo no denominador: contar bem é a questão inteira.",
   "n": 11,
   "objetivo": "Calcular probabilidades em espaços equiprováveis e expressar o resultado em fração ou porcentagem.",
   "pegadinhas": [
    "Montar o denominador só com os casos favoráveis ou só com os desfavoráveis: ele é sempre o total.",
    "Responder probabilidade maior que 100 por cento sem perceber que a fração foi invertida."
   ],
   "quadro": [
    "P = favoráveis ÷ possíveis  (0 ≤ P ≤ 1)",
    "Denominador = total de casos, sem exceção",
    "3/10 = 0,3 = 30%"
   ],
   "tema": "Probabilidade: casos favoráveis e possíveis"
  },
  {
   "cai": "Cai em retirar sem reposição, em pelo menos um, em chover ou fazer sol. São três ideias: o complementar, a união com interseção e a probabilidade depois que algo já aconteceu.",
   "exemplo": {
    "enunciado": "A probabilidade de um time vencer um jogo é de 65 por cento. Qual é a probabilidade de ele não vencer?",
    "resolucao": "Não vencer é o complementar de vencer: 100 menos 65 = 35 por cento, incluindo empate e derrota. O complementar resolve sem precisar separar os outros resultados um a um, que é exatamente a economia que a prova espera."
   },
   "exercicios": [
    {
     "alternativas": [
      "30%",
      "70%",
      "40%",
      "60%",
      "100%"
     ],
     "correta": 1,
     "enunciado": "A previsão do tempo estima em 30 por cento a probabilidade de chover amanhã numa cidade. Com base nessa previsão, a probabilidade de não chover amanhã nessa cidade é de:",
     "gabarito": "Chover e não chover são eventos complementares e somam 100 por cento: 100 menos 30 = 70 por cento. Quem marca 30 por cento repetiu a probabilidade dada; 100 por cento significaria certeza de não chover, o que a previsão não afirma."
    },
    {
     "alternativas": [
      "50%",
      "60%",
      "66,7%",
      "55,6%",
      "40%"
     ],
     "correta": 3,
     "enunciado": "Uma caixa tem 6 bolas vermelhas e 4 bolas azuis. Uma bola vermelha é retirada e não é devolvida à caixa. Em seguida, retira-se outra bola ao acaso. A probabilidade de a segunda bola também ser vermelha é de aproximadamente:",
     "gabarito": "Depois da primeira retirada restam 5 vermelhas em 9 bolas no total: 5/9 é aproximadamente 55,6 por cento. Quem marca 60 por cento usou a composição inicial (6 em 10), ignorando que a bola retirada não voltou para a caixa."
    },
    {
     "alternativas": [
      "70%",
      "80%",
      "60%",
      "10%",
      "100%"
     ],
     "correta": 2,
     "enunciado": "Numa turma, a probabilidade de um estudante escolhido ao acaso praticar futebol é de 40 por cento, a de praticar vôlei é de 30 por cento e a de praticar os dois esportes é de 10 por cento. A probabilidade de ele praticar futebol ou vôlei é de:",
     "gabarito": "Pela regra da união: 40 + 30 menos 10 = 60 por cento, subtraindo quem pratica os dois para não contar duas vezes. Quem marca 70 por cento apenas somou as probabilidades e contou os praticantes dos dois esportes em dobro."
    }
   ],
   "explicacao": [
    {
     "texto": "A probabilidade de um evento acontecer mais a de ele não acontecer somam 1. Se a chance de chover é 30 por cento, a de não chover é 70 por cento. Para pelo menos um sucesso, calcule a chance de nenhum e subtraia de 1: costuma ser bem mais curto.",
     "titulo": "Evento complementar"
    },
    {
     "texto": "P(A ou B) = P(A) + P(B) menos P(A e B). A interseção é subtraída porque foi contada duas vezes. Se os eventos não podem ocorrer juntos, a interseção é zero e basta somar as probabilidades.",
     "titulo": "União de eventos"
    },
    {
     "texto": "Quando algo já aconteceu, o espaço muda: numa urna com 6 vermelhas e 4 azuis, depois de sair uma vermelha restam 5 vermelhas em 9 bolas, e a chance da próxima ser vermelha é 5/9. Atualize numerador e denominador a cada retirada sem reposição.",
     "titulo": "Condicional e sem reposição"
    }
   ],
   "fala": [
    "Pelo menos um quase sempre se resolve pelo contrário: um menos a probabilidade de nenhum.",
    "Sem reposição, o total diminui a cada retirada. É esse detalhe que muda a segunda fração."
   ],
   "fechamento": "Complementar para o pelo menos um, interseção subtraída na união e total atualizado sem reposição.",
   "n": 12,
   "objetivo": "Usar o evento complementar, a regra da união e a probabilidade condicional em retiradas sem reposição.",
   "pegadinhas": [
    "Somar P(A) com P(B) esquecendo de subtrair a interseção, contando duas vezes quem está nos dois eventos.",
    "Manter o denominador original na segunda retirada sem reposição, como se a bola tivesse voltado para a urna."
   ],
   "quadro": [
    "P(não A) = 1 − P(A)",
    "P(A ou B) = P(A) + P(B) − P(A e B)",
    "Sem reposição: atualizar total e favoráveis"
   ],
   "tema": "Probabilidade: complementar, união e condicional"
  },
  {
   "cai": "Cai em senha, placa, fila, cardápio e combinação de roupas. A pergunta que organiza tudo é quantas escolhas há em cada etapa e se a ordem importa.",
   "exemplo": {
    "enunciado": "Quantas placas podem ser formadas com 2 letras seguidas de 3 algarismos, podendo repetir letras e algarismos?",
    "resolucao": "Cada letra tem 26 opções e cada algarismo tem 10: 26 vezes 26 vezes 10 vezes 10 vezes 10 = 676 000 placas. Como a repetição é permitida, nenhuma etapa perde opções. Se letras e algarismos tivessem de ser distintos, as contagens cairiam a cada posição."
   },
   "exercicios": [
    {
     "alternativas": [
      "720",
      "1 000",
      "729",
      "30",
      "5 040"
     ],
     "correta": 0,
     "enunciado": "Um cadeado abre com uma senha de 3 dígitos, cada um podendo ser qualquer algarismo de 0 a 9, sem repetição de dígitos na mesma senha. Quantas senhas diferentes podem ser formadas para esse cadeado?",
     "gabarito": "Sem repetição: 10 opções para o primeiro dígito, 9 para o segundo e 8 para o terceiro: 10 vezes 9 vezes 8 = 720 senhas. Quem marca 1 000 permitiu repetição; 30 somou as opções das três etapas em vez de multiplicá-las."
    },
    {
     "alternativas": [
      "25",
      "60",
      "240",
      "3 125",
      "120"
     ],
     "correta": 4,
     "enunciado": "Cinco amigos vão tirar uma foto em fila, um ao lado do outro, todos aparecendo na imagem. De quantas maneiras diferentes esses cinco amigos podem se organizar nessa fila para a foto?",
     "gabarito": "É permutação de 5 elementos distintos: 5 fatorial = 5 vezes 4 vezes 3 vezes 2 vezes 1 = 120 filas. Quem marca 25 fez 5 ao quadrado; 3 125 é 5 elevado à quinta, como se cada posição tivesse sempre 5 opções, com repetição de pessoas."
    },
    {
     "alternativas": [
      "5 200",
      "67 600",
      "676",
      "135 200",
      "10 000"
     ],
     "correta": 1,
     "enunciado": "Um sistema de placas usa 2 letras, escolhidas entre 26, seguidas de 2 algarismos, escolhidos entre 10, podendo repetir letras e algarismos. O número total de placas diferentes nesse sistema é de:",
     "gabarito": "Pelo princípio multiplicativo: 26 vezes 26 vezes 10 vezes 10 = 676 vezes 100 = 67 600 placas. Quem marca 5 200 multiplicou só uma letra pelos algarismos; 676 contou apenas as letras e esqueceu os dois algarismos da placa."
    }
   ],
   "explicacao": [
    {
     "texto": "Se uma tarefa tem etapas com a, b e c opções, o total de maneiras é a vezes b vezes c. Um cardápio com 3 entradas, 4 pratos e 2 sobremesas permite 3 vezes 4 vezes 2 = 24 refeições diferentes, sem precisar listar nenhuma.",
     "titulo": "Princípio multiplicativo"
    },
    {
     "texto": "Ordenar n elementos distintos em fila pode ser feito de n fatorial maneiras: 5 pessoas formam 5 vezes 4 vezes 3 vezes 2 vezes 1 = 120 filas. Cada posição ocupada reduz em um as opções da próxima, porque ninguém se repete.",
     "titulo": "Permutação"
    },
    {
     "texto": "Se a repetição é permitida, como em senha de dígitos, cada posição mantém todas as opções: 10 vezes 10 vezes 10 = 1 000 senhas de 3 dígitos. Se os dígitos devem ser distintos, as opções caem: 10 vezes 9 vezes 8 = 720. Ler essa condição é metade da questão.",
     "titulo": "Com e sem repetição"
    }
   ],
   "fala": [
    "Contagem é multiplicação de escolhas: para cada opção da primeira etapa, todas as da segunda continuam valendo.",
    "Se a ordem muda o resultado, como numa senha ou numa fila, cada arranjo conta separadamente."
   ],
   "fechamento": "Multiplique as escolhas de cada etapa e confira se a repetição é permitida antes de contar.",
   "n": 13,
   "objetivo": "Contar possibilidades multiplicando as escolhas de cada etapa e calcular permutações de elementos distintos.",
   "pegadinhas": [
    "Somar as opções das etapas em vez de multiplicar: 3 entradas e 4 pratos não são 7 refeições, são 12.",
    "Ignorar a condição de elementos distintos e contar senhas com repetição quando ela foi proibida."
   ],
   "quadro": [
    "Etapas independentes: multiplicar as opções",
    "Fila de n distintos: n! = n·(n−1)·...·1",
    "Repetição permitida mantém as opções; proibida, reduz"
   ],
   "tema": "Contagem: princípio multiplicativo e permutação"
  },
  {
   "cai": "Cai em comissão, pódio, dupla, sorteio de prêmios e escolha de sabores. A decisão entre arranjo e combinação é uma pergunta só: trocar a ordem cria um resultado novo?",
   "exemplo": {
    "enunciado": "De quantas maneiras uma comissão de 2 pessoas pode ser formada a partir de um grupo de 7?",
    "resolucao": "Ordem não importa numa comissão: C(7,2) = 7 vezes 6 dividido por 2 = 21 comissões. A divisão por 2 corrige a contagem dupla: escolher Ana depois Bia e Bia depois Ana formam a mesma comissão, e não duas comissões diferentes."
   },
   "exercicios": [
    {
     "alternativas": [
      "30",
      "720",
      "1 000",
      "120",
      "36"
     ],
     "correta": 3,
     "enunciado": "Uma escola precisa formar uma comissão de 3 estudantes escolhidos entre 10 voluntários, sem cargos diferenciados dentro da comissão. O número de comissões diferentes que podem ser formadas é de:",
     "gabarito": "Sem cargos, a ordem não importa: C(10,3) = 10 vezes 9 vezes 8 dividido por 6 = 720/6 = 120 comissões. Quem marca 720 calculou o arranjo, contando cada comissão 6 vezes, uma para cada ordem de escolha dos três nomes."
    },
    {
     "alternativas": [
      "56",
      "24",
      "336",
      "512",
      "168"
     ],
     "correta": 2,
     "enunciado": "Numa corrida com 8 atletas, serão premiados o primeiro, o segundo e o terceiro colocados, sem empates. O número de pódios diferentes possíveis nessa corrida é de:",
     "gabarito": "No pódio a ordem importa: 8 opções para o ouro, 7 para a prata e 6 para o bronze, total 8 vezes 7 vezes 6 = 336. Quem marca 56 usou combinação, como se ouro, prata e bronze fossem intercambiáveis, o que não são numa premiação."
    },
    {
     "alternativas": [
      "15",
      "12",
      "30",
      "36",
      "720"
     ],
     "correta": 0,
     "enunciado": "Uma sorveteria oferece 6 sabores e um cliente vai escolher 2 sabores diferentes para montar sua casquinha, sem se importar com a ordem em que serão servidos. O número de escolhas diferentes é de:",
     "gabarito": "Sem ordem: C(6,2) = 6 vezes 5 dividido por 2 = 15 duplas de sabores. Quem marca 30 contou cada dupla duas vezes, uma para cada ordem de servir; 36 seria 6 ao quadrado, permitindo repetir o mesmo sabor nas duas bolas."
    }
   ],
   "explicacao": [
    {
     "texto": "Escolher k elementos entre n, sem ordem, é combinação: C(n,k) = n fatorial dividido por k fatorial vezes (n menos k) fatorial. Escolher 2 sabores entre 6 dá 6 vezes 5 dividido por 2 = 15 duplas, porque cada dupla foi contada duas vezes na multiplicação direta.",
     "titulo": "Combinação: ordem não importa"
    },
    {
     "texto": "Escolher e ordenar k elementos entre n é arranjo: A(n,k) = n vezes (n menos 1) até completar k fatores. Pódio com 3 lugares entre 8 atletas: 8 vezes 7 vezes 6 = 336 pódios possíveis, sem dividir por nada.",
     "titulo": "Arranjo: ordem importa"
    },
    {
     "texto": "Pegue um resultado e troque dois elementos de lugar. Se virou outro resultado válido e diferente, é arranjo; se é o mesmo resultado com outra descrição, é combinação. Esse teste de dez segundos decide a fórmula antes de qualquer conta.",
     "titulo": "O teste da troca"
    }
   ],
   "fala": [
    "Comissão não tem ordem: Ana, Bia e Caio é a mesma comissão em qualquer ordem de chamada.",
    "Pódio tem ordem: ouro, prata e bronze trocados são resultados completamente diferentes."
   ],
   "fechamento": "Trocar a ordem cria resultado novo? Se sim, arranjo; se não, combinação. O resto é conta.",
   "n": 14,
   "objetivo": "Distinguir arranjo de combinação e calcular os dois em situações de escolha e de ordenação.",
   "pegadinhas": [
    "Usar arranjo em comissão, contando a mesma equipe várias vezes conforme a ordem em que os nomes foram chamados.",
    "Usar combinação em pódio ou senha, apagando diferenças de posição que a situação considera resultados distintos."
   ],
   "quadro": [
    "Combinação C(n,k) = n! ÷ (k!(n−k)!)  ·  ordem não importa",
    "Arranjo A(n,k) = n·(n−1)·...  ·  ordem importa",
    "Teste: trocar dois cria resultado novo?"
   ],
   "tema": "Arranjo e combinação: a ordem importa?"
  },
  {
   "cai": "Cai em fileiras de cinema, prestações, crescimento constante e soma de parcelas. A PA é a matemática do ritmo fixo: sempre soma a mesma razão.",
   "exemplo": {
    "enunciado": "Um auditório tem 15 cadeiras na primeira fileira e cada fileira seguinte tem 3 cadeiras a mais. Quantas cadeiras tem a oitava fileira?",
    "resolucao": "É PA de primeiro termo 15 e razão 3. Oitava fileira: 15 + 7 vezes 3 = 15 + 21 = 36 cadeiras. São 7 saltos da primeira à oitava fileira. Quem usa 8 saltos chega a 39, errando justamente a contagem que a fórmula protege com o menos 1."
   },
   "exercicios": [
    {
     "alternativas": [
      "29",
      "35",
      "50",
      "17",
      "32"
     ],
     "correta": 4,
     "enunciado": "Uma sequência numérica começa com o termo 5 e cada termo seguinte é obtido somando 3 ao termo anterior, formando uma progressão aritmética. O décimo termo dessa sequência é igual a:",
     "gabarito": "Termo geral: a_10 = 5 + 9 vezes 3 = 5 + 27 = 32, com nove saltos de razão até o décimo termo. Quem marca 35 usou dez saltos; 29 parou no nono termo da sequência, um antes do que a questão pediu para calcular."
    },
    {
     "alternativas": [
      "155",
      "175",
      "310",
      "350",
      "70"
     ],
     "correta": 1,
     "enunciado": "Considere a progressão aritmética de primeiro termo 4 e razão 3, cujos termos iniciais são 4, 7, 10, 13 e assim por diante. A soma dos 10 primeiros termos dessa progressão é igual a:",
     "gabarito": "O décimo termo é 4 + 9 vezes 3 = 31. A soma é 10 vezes (4 + 31) dividido por 2 = 10 vezes 35 dividido por 2 = 175. Quem marca 350 esqueceu de dividir por 2; 310 usaria só o último termo multiplicado pela quantidade de termos."
    },
    {
     "alternativas": [
      "28 poltronas",
      "32 poltronas",
      "120 poltronas",
      "30 poltronas",
      "22 poltronas"
     ],
     "correta": 3,
     "enunciado": "Num cinema, a primeira fileira tem 12 poltronas e cada fileira seguinte tem 2 poltronas a mais que a anterior. Mantido esse padrão, o número de poltronas da décima fileira desse cinema é de:",
     "gabarito": "PA de primeiro termo 12 e razão 2: décima fileira = 12 + 9 vezes 2 = 30 poltronas. Quem marca 32 contou dez saltos em vez de nove; 120 multiplicou a primeira fileira pelo número de fileiras, ignorando o crescimento de 2 em 2."
    }
   ],
   "explicacao": [
    {
     "texto": "O termo de posição n é a_n = a_1 + (n menos 1) vezes r, em que r é a razão. O menos 1 aparece porque do primeiro termo ao segundo há um único salto. Numa PA de primeiro termo 5 e razão 3, o décimo termo é 5 + 9 vezes 3 = 32.",
     "titulo": "Termo geral"
    },
    {
     "texto": "A soma dos n primeiros termos é S_n = n vezes (a_1 + a_n) dividido por 2: quantidade de termos vezes a média entre o primeiro e o último. É o truque de emparelhar extremos, que somam sempre o mesmo valor.",
     "titulo": "Soma dos termos"
    },
    {
     "texto": "Diferenças iguais entre termos vizinhos indicam PA: fileiras que crescem de 2 em 2 cadeiras, economia que aumenta o mesmo valor todo mês, temperatura que sobe o mesmo tanto por hora. Identificou ritmo constante, a fórmula entra.",
     "titulo": "Reconhecendo a PA"
    }
   ],
   "fala": [
    "Na PA, cada termo nasce do anterior somando a mesma razão. Crescimento de ritmo constante é PA.",
    "Para ir do primeiro ao décimo termo, são nove saltos de razão, não dez. Contar os saltos evita o erro clássico."
   ],
   "fechamento": "Ritmo constante é PA: termo geral com n menos 1 saltos e soma pela média dos extremos.",
   "n": 15,
   "objetivo": "Calcular termo geral e soma dos termos de uma progressão aritmética em contextos de crescimento constante.",
   "pegadinhas": [
    "Usar n saltos em vez de n menos 1 no termo geral, chegando um termo além do pedido.",
    "Na soma, esquecer de dividir por 2, respondendo o dobro do total correto de cadeiras ou de reais."
   ],
   "quadro": [
    "a_n = a_1 + (n − 1)·r",
    "S_n = n·(a_1 + a_n) ÷ 2",
    "Do 1º ao n-ésimo termo: n − 1 saltos"
   ],
   "tema": "Progressão aritmética"
  },
  {
   "cai": "Cai em bactérias que dobram, investimento que rende porcentagem e decaimento de remédio. A PG é a matemática do crescimento proporcional: multiplica sempre pela mesma razão.",
   "exemplo": {
    "enunciado": "Uma cultura começa com 200 bactérias e dobra a cada hora. Quantas bactérias haverá após 5 horas?",
    "resolucao": "Após cada hora multiplica por 2: 200, 400, 800, 1 600, 3 200 e, após 5 horas, 6 400 bactérias. Pela fórmula do crescimento: 200 vezes 2 elevado à quinta = 200 vezes 32 = 6 400. Contar as horas como expoente, e não os termos, evita o deslize de uma dobra."
   },
   "exercicios": [
    {
     "alternativas": [
      "96",
      "384",
      "192",
      "21",
      "128"
     ],
     "correta": 2,
     "enunciado": "Considere a progressão geométrica cujos primeiros termos são 3, 6, 12, 24, sempre dobrando de um termo para o seguinte. O sétimo termo dessa progressão é igual a:",
     "gabarito": "Termo geral: a_7 = 3 vezes 2 elevado à sexta = 3 vezes 64 = 192. Quem marca 96 parou no sexto termo; 384 avançou um termo a mais, usando expoente 7 em vez de 6 na fórmula do termo geral da progressão."
    },
    {
     "alternativas": [
      "8 000",
      "2 000",
      "4 000",
      "16 000",
      "10 000"
     ],
     "correta": 0,
     "enunciado": "Uma colônia começa com 500 bactérias e o número de bactérias dobra a cada hora, sem mortes no período observado. Ao final de 4 horas, o número de bactérias dessa colônia será de:",
     "gabarito": "Dobrar 4 vezes é multiplicar por 2 elevado à quarta, que é 16: 500 vezes 16 = 8 000 bactérias. Quem marca 2 000 multiplicou 500 por 4, como se o crescimento fosse linear; 4 000 dobrou apenas três vezes em vez de quatro."
    },
    {
     "alternativas": [
      "60",
      "72",
      "108",
      "162",
      "80"
     ],
     "correta": 4,
     "enunciado": "A soma dos quatro primeiros termos da progressão geométrica de primeiro termo 2 e razão 3, cujos termos são 2, 6, 18 e 54, é igual a:",
     "gabarito": "Somando termo a termo: 2 + 6 + 18 + 54 = 80. Quem marca 72 esqueceu o primeiro termo na soma; 162 é o quinto termo da progressão, e não a soma dos quatro primeiros termos que a questão pediu para calcular."
    }
   ],
   "explicacao": [
    {
     "texto": "O termo de posição n é a_n = a_1 vezes q elevado a n menos 1, em que q é a razão. Na PG 3, 6, 12, o sétimo termo é 3 vezes 2 elevado à sexta = 3 vezes 64 = 192. O expoente é n menos 1 pelo mesmo motivo dos saltos da PA.",
     "titulo": "Termo geral"
    },
    {
     "texto": "A soma dos n primeiros termos, com razão diferente de 1, é S_n = a_1 vezes (q elevado a n menos 1) dividido por (q menos 1). Para somas curtas, somar termo a termo costuma ser mais rápido e mais seguro que aplicar a fórmula.",
     "titulo": "Soma dos termos"
    },
    {
     "texto": "Crescer 10 por cento ao período é PG de razão 1,10; perder 20 por cento ao período é razão 0,80. Juros compostos, população e decaimento radioativo são PGs disfarçadas, e reconhecer isso liga esta aula à de juros e à de função exponencial.",
     "titulo": "PG e porcentagem"
    }
   ],
   "fala": [
    "Na PG, cada termo nasce do anterior multiplicando pela mesma razão. Dobrar, triplicar, cair pela metade: tudo PG.",
    "Razão maior que 1 cresce; razão entre 0 e 1 diminui. O sinal da razão decide o comportamento."
   ],
   "fechamento": "Multiplicar sempre pela mesma razão é PG: expoente n menos 1 e atenção redobrada à contagem das dobras.",
   "n": 16,
   "objetivo": "Calcular termo geral e soma de uma progressão geométrica e reconhecer crescimento ou decaimento exponencial.",
   "pegadinhas": [
    "Somar a razão em vez de multiplicar, tratando PG como PA e subestimando brutalmente o crescimento.",
    "Errar o expoente por um: do primeiro termo ao sétimo são seis multiplicações, não sete."
   ],
   "quadro": [
    "a_n = a_1 · q^(n−1)",
    "S_n = a_1·(q^n − 1) ÷ (q − 1)",
    "Crescer p% → q = 1 + p/100 · cair p% → q = 1 − p/100"
   ],
   "tema": "Progressão geométrica"
  },
  {
   "cai": "Cai como relação entre grandezas: custo conforme a quantidade, altura conforme o tempo, conta conforme o consumo. A prova entrega gráfico ou tabela e pede valor, domínio ou comportamento.",
   "exemplo": {
    "enunciado": "O custo de produção de x peças é C(x) = 500 + 20x reais. Qual é o custo de produzir 30 peças e o que significa o 500?",
    "resolucao": "C(30) = 500 + 20 vezes 30 = 500 + 600 = 1 100 reais. O 500 é o custo fixo, pago mesmo produzindo zero peças; os 20 reais são o custo de cada peça adicional. Interpretar os coeficientes no contexto é o que a questão costuma pedir depois da conta."
   },
   "exercicios": [
    {
     "alternativas": [
      "5",
      "7",
      "10",
      "13",
      "2"
     ],
     "correta": 1,
     "enunciado": "Considere a função definida por f(x) = 2x menos 3, para todo número real x. O valor dessa função quando x é igual a 5, ou seja, o valor de f(5), é igual a:",
     "gabarito": "Substitua x por 5: f(5) = 2 vezes 5 menos 3 = 10 menos 3 = 7. Quem marca 10 esqueceu de subtrair o 3; 13 somou o 3 em vez de subtrair, trocando o sinal do termo independente da lei da função dada."
    },
    {
     "alternativas": [
      "o tempo pode ser qualquer número real, inclusive valores negativos bem grandes",
      "o volume pode ficar negativo",
      "o tempo só assume valores inteiros",
      "o tempo vai de zero até o tanque esvaziar",
      "não há limite para o volume"
     ],
     "correta": 3,
     "enunciado": "Um tanque começa com 1 000 litros e é esvaziado a uma vazão constante, de modo que o volume restante é função do tempo decorrido. Sobre o domínio dessa função no contexto descrito, é correto afirmar que:",
     "gabarito": "No contexto, o tempo começa em zero e termina quando o tanque esvazia: antes disso não há processo e depois não há volume negativo. O domínio matemático da fórmula seria maior, mas a situação física restringe os valores que fazem sentido para a função."
    },
    {
     "alternativas": [
      "x = 1 e x = 6",
      "x = 0 e x = 5",
      "x = 2 e x = −2",
      "x = 4 apenas",
      "x = −4 apenas"
     ],
     "correta": 2,
     "enunciado": "Considere a função definida por f(x) = x ao quadrado menos 4, para todo número real x. Os valores de x para os quais essa função se anula, isto é, f(x) igual a zero, são:",
     "gabarito": "Resolver x ao quadrado menos 4 = 0 dá x ao quadrado = 4, logo x = 2 ou x = menos 2, pois os dois elevados ao quadrado resultam em 4. Quem marca apenas 4 confundiu a raiz quadrada com o próprio número que aparece na lei da função."
    }
   ],
   "explicacao": [
    {
     "texto": "Uma relação é função quando cada valor de entrada corresponde a exatamente um valor de saída. No gráfico, uma reta vertical não pode cortar a curva em dois pontos: se cortasse, uma entrada teria duas saídas, o que a definição proíbe.",
     "titulo": "O que é função"
    },
    {
     "texto": "f de 5 significa substituir x por 5 na lei da função e calcular. Se f(x) = 2x menos 3, então f(5) = 10 menos 3 = 7. A notação assusta mais que a conta: é substituição direta, com atenção aos sinais.",
     "titulo": "Calculando valores"
    },
    {
     "texto": "O domínio matemático pode ser todos os reais, mas o contexto restringe: tempo não é negativo, quantidade de produtos é inteira, tanque tem capacidade máxima. A prova cobra justamente essa leitura do que faz sentido na situação descrita.",
     "titulo": "Domínio no contexto"
    }
   ],
   "fala": [
    "Função é máquina de entrada e saída: cada entrada tem uma única saída, sem exceção.",
    "Domínio é o que pode entrar; imagem é o que sai. No contexto, os dois têm limite prático."
   ],
   "fechamento": "Função é entrada única com saída única: substitua para calcular e leia o domínio no contexto.",
   "n": 17,
   "objetivo": "Reconhecer função, calcular valores, identificar domínio e imagem e ler comportamento em gráfico.",
   "pegadinhas": [
    "Trocar entrada e saída: dado o custo, achar a quantidade exige resolver a equação, e não apenas substituir.",
    "Ignorar o domínio do contexto e aceitar tempo negativo ou fração de pessoa como resposta válida."
   ],
   "quadro": [
    "Cada entrada → uma única saída",
    "f(a): substituir x por a e calcular",
    "Domínio: valores que fazem sentido no contexto"
   ],
   "tema": "Função: conceito, domínio e gráfico"
  },
  {
   "cai": "Cai em táxi, plano de celular, conta de água e salário com comissão. É a função da vida real com custo fixo mais parte variável, e comparar dois planos é questão clássica.",
   "exemplo": {
    "enunciado": "Um plano de internet cobra 60 reais fixos mais 2 reais por gigabyte extra. Outro cobra 90 fixos mais 1 real por gigabyte. Para quantos gigabytes empatam?",
    "resolucao": "Igualando: 60 + 2x = 90 + x, logo x = 30 gigabytes, com custo de 120 reais nos dois. Abaixo de 30, vence o primeiro, de fixo menor; acima, o segundo, de taxa menor. O empate é a fronteira que a questão quer que você encontre."
   },
   "exercicios": [
    {
     "alternativas": [
      "R$ 36,00",
      "R$ 30,00",
      "R$ 42,00",
      "R$ 18,00",
      "R$ 72,00"
     ],
     "correta": 0,
     "enunciado": "Uma corrida de táxi cobra 6 reais de bandeirada, valor fixo da corrida, mais 2,50 reais por quilômetro rodado. O preço de uma corrida de 12 quilômetros nesse táxi será de:",
     "gabarito": "Preço = 6 + 2,50 vezes 12 = 6 + 30 = 36 reais. Quem marca 30 esqueceu a bandeirada e cobrou só os quilômetros; 42 somou a bandeirada duas vezes ou multiplicou o fixo pela distância percorrida na corrida."
    },
    {
     "alternativas": [
      "50 minutos",
      "80 minutos",
      "120 minutos",
      "200 minutos",
      "100 minutos"
     ],
     "correta": 4,
     "enunciado": "Um plano de celular A cobra 30 reais fixos mais 0,50 real por minuto de ligação. Um plano B cobra 50 reais fixos mais 0,30 real por minuto. Os dois planos custam o mesmo valor quando o uso mensal é de:",
     "gabarito": "Igualando os custos: 30 + 0,50x = 50 + 0,30x, logo 0,20x = 20 e x = 100 minutos, custando 80 reais nos dois planos. Quem marca 50 ou 200 errou a passagem dos termos; conferir substituindo 100 nos dois planos fecha a conta."
    },
    {
     "alternativas": [
      "600 litros",
      "400 litros",
      "700 litros",
      "300 litros",
      "1 600 litros"
     ],
     "correta": 1,
     "enunciado": "Um reservatório com 1 000 litros de água é esvaziado a uma vazão constante de 20 litros por minuto, sem entrada de água. Depois de 30 minutos de esvaziamento, o volume restante no reservatório será de:",
     "gabarito": "Volume após t minutos: 1 000 menos 20t. Para t = 30: 1 000 menos 600 = 400 litros restantes. Quem marca 600 respondeu o volume que saiu do reservatório, e não o que restou; a função é decrescente porque a vazão retira água do tanque."
    }
   ],
   "explicacao": [
    {
     "texto": "f(x) = a·x + b, com a diferente de zero. O b é o valor inicial, onde a reta corta o eixo vertical; o a é quanto f cresce quando x aumenta uma unidade. Se a é positivo, a função cresce; se negativo, decresce, como tanque esvaziando.",
     "titulo": "A lei da função afim"
    },
    {
     "texto": "Identifique o fixo e o variável: bandeirada mais preço por quilômetro, mensalidade mais preço por minuto, salário base mais comissão por venda. Escreva a função antes de substituir qualquer número: o modelo certo resolve metade das alternativas.",
     "titulo": "Montando o modelo"
    },
    {
     "texto": "Para achar onde dois planos empatam, iguale as funções e resolva a equação. Antes do empate vence um, depois vence o outro: quem tem menor taxa por unidade vence no uso intenso, mesmo com fixo maior. Testar um valor de cada lado confirma a conclusão.",
     "titulo": "Comparando dois planos"
    }
   ],
   "fala": [
    "Função afim é fixo mais variável: f de x igual a a x mais b, em que b é o ponto de partida.",
    "O coeficiente a é a taxa por unidade. Quem tem taxa menor vence nas quantidades grandes."
   ],
   "fechamento": "Fixo mais taxa vezes quantidade: monte a função, iguale para comparar e interprete os coeficientes.",
   "n": 18,
   "objetivo": "Modelar situações com função afim, interpretar coeficientes e comparar dois planos igualando as funções.",
   "pegadinhas": [
    "Confundir fixo com taxa ao montar a função: o que multiplica x é sempre o preço por unidade.",
    "Concluir que o plano de fixo menor é sempre melhor, sem comparar as taxas por unidade nos usos grandes."
   ],
   "quadro": [
    "f(x) = a·x + b  ·  b = fixo, a = taxa por unidade",
    "a > 0 cresce · a < 0 decresce",
    "Empate entre planos: igualar as funções"
   ],
   "tema": "Função afim: reta, taxa e comparação de planos"
  },
  {
   "cai": "Cai em lucro máximo, altura máxima de projétil, área máxima de cercado e preço que maximiza receita. A pergunta quase sempre é o vértice da parábola, não a fórmula de Bhaskara inteira.",
   "exemplo": {
    "enunciado": "O lucro de uma loja é L(x) = menos x² + 20x, em que x é a quantidade vendida. Qual quantidade maximiza o lucro e qual é esse lucro?",
    "resolucao": "x do vértice: menos 20 dividido por 2 vezes menos 1 = 10 unidades. Lucro máximo: menos 100 + 200 = 100. As raízes são 0 e 20, e o vértice no meio confirma o 10. Vender além de 10 reduz o lucro, mesmo vendendo mais."
   },
   "exercicios": [
    {
     "alternativas": [
      "5 itens",
      "20 itens",
      "100 itens",
      "10 itens",
      "0 itens"
     ],
     "correta": 3,
     "enunciado": "O lucro mensal de uma pequena empresa, em função da quantidade x de itens vendidos, é dado por L(x) = menos x ao quadrado mais 20x, em milhares de reais. O lucro é máximo quando a quantidade vendida é de:",
     "gabarito": "A abscissa do vértice é menos b sobre 2a: menos 20 dividido por menos 2 = 10 itens. Quem marca 100 respondeu o lucro máximo em milhares de reais, e não a quantidade; 20 é uma das raízes, onde o lucro volta a ser zero."
    },
    {
     "alternativas": [
      "4 metros",
      "40 metros",
      "20 metros",
      "80 metros",
      "10 metros"
     ],
     "correta": 2,
     "enunciado": "A altura de um projétil lançado para cima é dada por h(t) = menos 5t ao quadrado mais 20t, em metros, com t em segundos. A altura máxima atingida por esse projétil é de:",
     "gabarito": "O instante do vértice é menos 20 dividido por menos 10 = 2 segundos. A altura nesse instante: menos 5 vezes 4 mais 20 vezes 2 = menos 20 mais 40 = 20 metros. Quem marca 4 respondeu o tempo em que o projétil volta ao solo, e não a altura máxima."
    },
    {
     "alternativas": [
      "225 m²",
      "150 m²",
      "300 m²",
      "900 m²",
      "15 m²"
     ],
     "correta": 0,
     "enunciado": "Um retângulo tem perímetro de 60 metros. Chamando um dos lados de x, o outro mede 30 menos x e a área é A(x) = x vezes (30 menos x). A maior área possível para esse retângulo é de:",
     "gabarito": "A área é máxima no vértice: x = 30 dividido por 2 = 15 metros, um quadrado de lado 15. Área máxima: 15 vezes 15 = 225 metros quadrados. Quem marca 15 respondeu o lado do quadrado; 900 seria o perímetro ao quadrado, sem relação com a área pedida."
    }
   ],
   "explicacao": [
    {
     "texto": "f(x) = a·x² + b·x + c, com a diferente de zero. Se a é positivo, a parábola abre para cima e tem mínimo; se a é negativo, abre para baixo e tem máximo. O c é onde a curva corta o eixo vertical, o valor inicial da situação.",
     "titulo": "A forma da parábola"
    },
    {
     "texto": "A abscissa do vértice é x_v = menos b dividido por 2a. Substituindo x_v na função, obtém-se o valor máximo ou mínimo. Em lucro, x_v é a quantidade que maximiza; em projétil, é o instante da altura máxima. A questão pede um dos dois, confira qual.",
     "titulo": "O vértice"
    },
    {
     "texto": "As raízes, quando existem, são onde a parábola corta o eixo horizontal, e o vértice fica exatamente no meio delas. Se as raízes são 0 e 20, o vértice está em x = 10 sem conta nenhuma: simetria resolve rápido quem enxerga o gráfico.",
     "titulo": "Raízes e simetria"
    }
   ],
   "fala": [
    "Parábola com a negativo tem teto: o vértice é o ponto mais alto, o máximo que a situação alcança.",
    "O x do vértice é menos b sobre 2a. É essa coordenada que responde quanto produzir, quando atinge o topo."
   ],
   "fechamento": "Vértice é a resposta: menos b sobre 2a para o ponto, substituição para o valor extremo.",
   "n": 19,
   "objetivo": "Encontrar vértice, valor máximo ou mínimo e raízes de uma função quadrática em contextos aplicados.",
   "pegadinhas": [
    "Responder o valor máximo quando a questão pede a quantidade que o produz, ou o contrário: x do vértice e f do vértice são respostas diferentes.",
    "Errar o sinal no menos b sobre 2a quando a e b têm sinais que se cancelam, deslocando o vértice para o lado errado."
   ],
   "quadro": [
    "f(x) = a·x² + b·x + c",
    "x do vértice = −b ÷ (2a); substituir para o valor extremo",
    "a < 0 máximo · a > 0 mínimo · vértice no meio das raízes"
   ],
   "tema": "Função quadrática: vértice, máximo e mínimo"
  },
  {
   "cai": "Cai em população, bactéria, remédio no sangue e substância radioativa. É a PG virando função: a variável está no expoente e cada período multiplica pelo mesmo fator.",
   "exemplo": {
    "enunciado": "Uma população de 5 000 habitantes cresce 10 por cento ao ano. Qual é a população após 2 anos?",
    "resolucao": "Modelo: 5 000 vezes 1,10 elevado ao tempo. Após 2 anos: 5 000 vezes 1,21 = 6 050 habitantes. Não é 6 000, porque o segundo ano cresce 10 por cento sobre 5 500, e não sobre os 5 000 iniciais: é o juro composto com outro nome."
   },
   "exercicios": [
    {
     "alternativas": [
      "20 miligramas",
      "40 miligramas",
      "26,7 miligramas",
      "0 miligrama",
      "10 miligramas"
     ],
     "correta": 4,
     "enunciado": "Um medicamento de 80 miligramas é eliminado pelo organismo de modo que sua quantidade cai pela metade a cada 6 horas. Depois de 18 horas da ingestão, a quantidade restante desse medicamento no organismo será de:",
     "gabarito": "Em 18 horas passam 3 meias-vidas: 80 vira 40, depois 20, depois 10 miligramas. Quem marca 20 contou só duas meias-vidas; 26,7 dividiria 80 por 3, como se a queda fosse linear, e zero ignoraria que cada corte é sobre o restante."
    },
    {
     "alternativas": [
      "3 000 usuários",
      "8 000 usuários",
      "6 000 usuários",
      "9 000 usuários",
      "10 000 usuários"
     ],
     "correta": 1,
     "enunciado": "O número de usuários de um aplicativo é dado por N(t) = 1 000 vezes 2 elevado a t, em que t é o tempo em meses desde o lançamento. Ao final de 3 meses, o número de usuários desse aplicativo será de:",
     "gabarito": "Substitua t = 3: 1 000 vezes 2 elevado à terceira = 1 000 vezes 8 = 8 000 usuários. Quem marca 3 000 ou 6 000 tratou o crescimento como linear; na exponencial, cada mês dobra o total acumulado, e não soma uma parcela fixa."
    },
    {
     "alternativas": [
      "decrescente em todo o domínio",
      "constante, pois a base não muda ao longo do tempo de observação",
      "crescente só para x negativo",
      "crescente em todo o domínio",
      "sempre negativa"
     ],
     "correta": 3,
     "enunciado": "Considere uma função exponencial de base maior que 1, como f(x) = 3 elevado a x, definida para todo número real x. Sobre o comportamento dessa função, é correto afirmar que ela é:",
     "gabarito": "Base maior que 1 significa multiplicar por um fator maior que 1 a cada passo: os valores aumentam sempre, e a função é crescente em todo o domínio, permanecendo positiva. Base entre 0 e 1 daria o comportamento contrário, de decaimento ao longo do tempo."
    }
   ],
   "explicacao": [
    {
     "texto": "f(x) = valor inicial vezes base elevado a x. A base é o fator de cada período: crescer 10 por cento ao ano é base 1,10; perder metade a cada 6 horas é base 0,5 a cada 6 horas. Identificar o período da base é o primeiro passo de qualquer questão.",
     "titulo": "A forma da função"
    },
    {
     "texto": "Substitua o tempo contando quantos períodos se passaram: após 3 dobras, multiplica-se por 2 elevado à terceira, que é 8. Escrever a sequência dos primeiros valores confere o expoente e evita o erro de uma multiplicação a mais ou a menos.",
     "titulo": "Calculando valores"
    },
    {
     "texto": "Com base entre 0 e 1, a função diminui aproximando-se de zero sem nunca chegar nele. Meia-vida de 6 horas significa: 80 miligramas viram 40 em 6 horas, 20 em 12 e 10 em 18. Cada meia-vida corta o restante pela metade, nunca zera de uma vez.",
     "titulo": "Decaimento e meia-vida"
    }
   ],
   "fala": [
    "Na exponencial, quem manda é o fator por período: base maior que 1 cresce, base entre 0 e 1 decai.",
    "Meia-vida é o tempo para cair à metade. Depois de duas meias-vidas, resta um quarto, não zero."
   ],
   "fechamento": "Base é o fator do período: maior que 1 cresce, entre 0 e 1 decai, meia-vida corta o restante.",
   "n": 20,
   "objetivo": "Modelar crescimento e decaimento exponencial, calcular valores e interpretar a base da função.",
   "pegadinhas": [
    "Somar a porcentagem pelo número de períodos, como se crescer 10 por cento ao ano por 3 anos fosse crescer 30 por cento no total.",
    "Achar que após duas meias-vidas a substância acabou: resta um quarto da quantidade inicial, e não zero."
   ],
   "quadro": [
    "f(x) = inicial · base^x",
    "Base > 1 cresce · 0 < base < 1 decai",
    "Meia-vida: cada período, metade do que restava"
   ],
   "tema": "Função exponencial: crescimento e decaimento"
  },
  {
   "cai": "Cai em terremoto, acidez, som e crescimento que pede o tempo. Logaritmo é a pergunta inversa da exponencial: a que expoente elevo a base para chegar neste valor?",
   "exemplo": {
    "enunciado": "Uma substância tem concentração de íons igual a 10 elevado a menos 3. Qual é o pH e o que acontece se a concentração subir para 10 elevado a menos 2?",
    "resolucao": "O pH é menos o expoente: concentração 10 elevado a menos 3 dá pH 3. Se a concentração sobe para 10 elevado a menos 2, dez vezes maior, o pH cai para 2: uma unidade a menos no índice, dez vezes mais acidez. A escala anda ao contrário da concentração."
   },
   "exercicios": [
    {
     "alternativas": [
      "4",
      "6",
      "5",
      "16",
      "64"
     ],
     "correta": 2,
     "enunciado": "O logaritmo de 32 na base 2, ou seja, o expoente ao qual se deve elevar a base 2 para obter o número 32, é igual a:",
     "gabarito": "Como 2 elevado à quinta é 32, o logaritmo de 32 na base 2 é 5. Quem marca 16 dividiu 32 por 2, confundindo logaritmo com divisão; 4 daria 2 elevado à quarta, que é 16, e 6 daria 64, passando do valor pedido."
    },
    {
     "alternativas": [
      "1 000 vezes maior",
      "3 vezes maior",
      "10 vezes maior",
      "100 vezes maior",
      "7 000 vezes maior"
     ],
     "correta": 0,
     "enunciado": "Na escala Richter, cada aumento de 1 unidade na magnitude de um terremoto corresponde a multiplicar por 10 a energia liberada. Um terremoto de magnitude 7 libera, em relação a um de magnitude 4, uma energia:",
     "gabarito": "A diferença de magnitude é 7 menos 4 = 3 unidades, e cada unidade multiplica a energia por 10: 10 elevado à terceira = 1 000 vezes maior. Quem marca 3 vezes tratou a escala como linear, somando onde deveria multiplicar potências de 10."
    },
    {
     "alternativas": [
      "−5",
      "10",
      "50",
      "100 000",
      "5"
     ],
     "correta": 4,
     "enunciado": "O pH de uma solução é definido como menos o logaritmo, na base 10, da concentração de íons de hidrogênio. Uma solução cuja concentração é de 10 elevado a menos 5 tem pH igual a:",
     "gabarito": "Pela definição, pH = menos log de 10 elevado a menos 5 = menos o expoente menos 5 = 5. Quem marca menos 5 esqueceu o sinal negativo da definição; 100 000 é o inverso da concentração, e não o índice logarítmico pedido na questão."
    }
   ],
   "explicacao": [
    {
     "texto": "log na base b de a é o expoente x tal que b elevado a x é igual a a. Assim, log de 100 na base 10 é 2, porque 10 ao quadrado é 100. Resolver logaritmo simples é reescrever a igualdade como potência e comparar expoentes.",
     "titulo": "A definição"
    },
    {
     "texto": "A magnitude de um terremoto usa logaritmo na base 10 da energia liberada. Um terremoto de magnitude 6 libera mil vezes a energia de um de magnitude 3, porque a diferença de 3 no índice significa 10 elevado à terceira. Diferença de 1 já é dez vezes mais energia.",
     "titulo": "Escala Richter"
    },
    {
     "texto": "O pH é menos o logaritmo da concentração de íons: concentração de 10 elevado a menos 5 corresponde a pH 5. Cair 1 unidade de pH significa ficar dez vezes mais ácido. Decibéis seguem a mesma lógica: a escala comprime números enormes em índices pequenos.",
     "titulo": "pH e outras escalas"
    }
   ],
   "fala": [
    "Logaritmo é expoente disfarçado: log de 32 na base 2 é 5 porque 2 elevado à quinta é 32.",
    "Em escala logarítmica, somar 1 no índice multiplica a grandeza por 10. É por isso que terremoto 6 é muito mais que o dobro do 3."
   ],
   "fechamento": "Logaritmo é expoente: em escala logarítmica, cada unidade a mais multiplica a grandeza por dez.",
   "n": 21,
   "objetivo": "Calcular logaritmos simples e interpretar escalas logarítmicas de terremoto, pH e intensidade.",
   "pegadinhas": [
    "Tratar escala logarítmica como linear: magnitude 6 não é o dobro da magnitude 3 em energia, é mil vezes maior.",
    "Confundir logaritmo com divisão: log de 32 na base 2 não é 16, é o expoente 5 que produz 32."
   ],
   "quadro": [
    "log_b(a) = x  ⇔  b^x = a",
    "Diferença de 1 no índice = 10 vezes a grandeza",
    "pH = −log(concentração)"
   ],
   "tema": "Logaritmos e escalas: Richter, pH e decibéis"
  },
  {
   "cai": "Cai em ingresso com dois preços, mistura, idade e compra com troco. Sistema é só duas informações sobre duas incógnitas: o trabalho é traduzir o texto para as duas equações.",
   "exemplo": {
    "enunciado": "Num cinema, 10 ingressos custaram 260 reais no total. Adulto paga 30 e criança paga 20. Quantos adultos foram?",
    "resolucao": "Chame adultos de x e crianças de y: x + y = 10 e 30x + 20y = 260. Da primeira, y = 10 menos x; substituindo: 30x + 200 menos 20x = 260, logo 10x = 60 e x = 6 adultos, com 4 crianças. Confira: 6 vezes 30 mais 4 vezes 20 = 180 + 80 = 260."
   },
   "exercicios": [
    {
     "alternativas": [
      "4 adultos",
      "6 adultos",
      "5 adultos",
      "8 adultos",
      "13 adultos"
     ],
     "correta": 1,
     "enunciado": "Um grupo de 10 pessoas foi ao cinema e gastou 260 reais com ingressos. O ingresso de adulto custa 30 reais e o de criança custa 20 reais. O número de adultos desse grupo era de:",
     "gabarito": "Com x adultos e y crianças: x + y = 10 e 30x + 20y = 260. Substituindo y = 10 menos x: 30x + 200 menos 20x = 260, logo x = 6 adultos. Quem marca 4 respondeu o número de crianças; 13 adultos nem caberia num grupo de 10 pessoas."
    },
    {
     "alternativas": [
      "x = 2",
      "x = 5",
      "x = 7",
      "x = 12",
      "x = −12"
     ],
     "correta": 3,
     "enunciado": "O valor de x que satisfaz a equação do primeiro grau 3x menos 7 igual a 2x mais 5, com x sendo um número real, é igual a:",
     "gabarito": "Passando o 2x para a esquerda e o menos 7 para a direita: 3x menos 2x = 5 mais 7, logo x = 12. Confira: 36 menos 7 = 29 e 24 mais 5 = 29. Quem marca menos 12 errou o sinal ao transpor os termos da igualdade."
    },
    {
     "alternativas": [
      "1 e 6",
      "−2 e −3",
      "2 e 3",
      "0 e 5",
      "5 e 6"
     ],
     "correta": 2,
     "enunciado": "As raízes da equação do segundo grau x ao quadrado menos 5x mais 6 igual a zero, isto é, os valores de x que a satisfazem, são:",
     "gabarito": "Por soma e produto: as raízes somam 5 e multiplicam 6, logo são 2 e 3. Quem marca 1 e 6 acertou o produto, mas a soma daria 7; menos 2 e menos 3 erram os sinais, pois a soma das raízes é positiva nesta equação."
    }
   ],
   "explicacao": [
    {
     "texto": "Isole a incógnita desfazendo soma e multiplicação: de 3x menos 7 igual a 2x mais 5, passe o 2x para a esquerda e o menos 7 para a direita, obtendo x igual a 12. Conferir substituindo na equação original pega erro de sinal na hora.",
     "titulo": "Equação do primeiro grau"
    },
    {
     "texto": "Com duas incógnitas, use substituição ou adição: isole uma variável numa equação e substitua na outra, ou some as equações para eliminar uma variável. Ingressos de adulto e criança com total de pessoas e total arrecadado é o modelo clássico da prova.",
     "titulo": "Sistema linear"
    },
    {
     "texto": "x² menos 5x mais 6 igual a zero se resolve por soma e produto: dois números que somam 5 e multiplicam 6 são 2 e 3, as raízes. Bhaskara resolve sempre, mas soma e produto é mais rápido quando as raízes são inteiras pequenas, como a prova costuma montar.",
     "titulo": "Equação do segundo grau"
    }
   ],
   "fala": [
    "Equação é balança: o que faz de um lado, faz do outro. Isolar a incógnita é desfazer as operações na ordem inversa.",
    "Sistema com duas incógnitas pede duas equações. Cada frase do enunciado costuma entregar uma delas."
   ],
   "fechamento": "Duas incógnitas, duas equações; isole, substitua e confira o resultado na situação original.",
   "n": 22,
   "objetivo": "Resolver equações do primeiro e do segundo grau e sistemas lineares traduzindo situações do cotidiano.",
   "pegadinhas": [
    "Montar uma equação só para duas incógnitas e tentar adivinhar: sistema precisa das duas informações do enunciado.",
    "Errar o sinal ao passar termo de um lado para o outro da igualdade, o erro mais frequente em equação do primeiro grau."
   ],
   "quadro": [
    "Isolar desfazendo operações, conferindo por substituição",
    "Sistema: substituição ou adição para eliminar uma variável",
    "2º grau: soma e produto quando as raízes são inteiras"
   ],
   "tema": "Equações e sistemas: achar o desconhecido"
  },
  {
   "cai": "Cai em telhado, rampa, estrutura e ângulo que falta. A soma dos ângulos internos é 180 graus, e essa única frase resolve a maioria das questões do tema.",
   "exemplo": {
    "enunciado": "Num triângulo isósceles, o ângulo do vértice mede 40 graus. Quanto medem os ângulos da base?",
    "resolucao": "Sobram 180 menos 40 = 140 graus para os dois ângulos da base, que são iguais: 70 graus cada um. O erro comum é dividir 180 por 2 esquecendo de descontar o vértice, ou responder 140 como se fosse um único ângulo da base."
   },
   "exercicios": [
    {
     "alternativas": [
      "70 graus",
      "60 graus",
      "80 graus",
      "110 graus",
      "180 graus"
     ],
     "correta": 0,
     "enunciado": "Num triângulo desenhado para um projeto de telhado, dois dos ângulos internos medem 50 graus e 60 graus. A medida do terceiro ângulo interno desse triângulo é de:",
     "gabarito": "A soma dos ângulos internos é 180 graus: o terceiro mede 180 menos 50 menos 60 = 70 graus. Quem marca 110 somou os dois ângulos conhecidos em vez de subtraí-los de 180; 180 é a soma total, e não a medida de um único ângulo."
    },
    {
     "alternativas": [
      "40 graus",
      "60 graus",
      "80 graus",
      "140 graus",
      "70 graus"
     ],
     "correta": 4,
     "enunciado": "Um triângulo isósceles tem o ângulo do vértice medindo 40 graus e os dois ângulos da base com medidas iguais entre si. A medida de cada ângulo da base desse triângulo é de:",
     "gabarito": "Restam 180 menos 40 = 140 graus para os dois ângulos da base, iguais entre si: 140 dividido por 2 = 70 graus cada um. Quem marca 140 esqueceu de dividir pelos dois ângulos; 60 graus seria o ângulo de um triângulo equilátero."
    },
    {
     "alternativas": [
      "50 graus",
      "70 graus",
      "60 graus",
      "170 graus",
      "30 graus"
     ],
     "correta": 1,
     "enunciado": "Num triângulo, um ângulo externo mede 120 graus e um dos ângulos internos não adjacentes a ele mede 50 graus. A medida do outro ângulo interno não adjacente a esse ângulo externo é de:",
     "gabarito": "O ângulo externo é a soma dos dois internos não adjacentes: 120 = 50 + x, logo x = 70 graus. Quem marca 170 somou 120 com 50; 60 graus é o interno adjacente ao externo, suplemento de 120, que não era o ângulo pedido."
    }
   ],
   "explicacao": [
    {
     "texto": "Os três ângulos internos de um triângulo somam 180 graus. Conhecidos dois, o terceiro é 180 menos a soma deles. É a conta mais curta da geometria e aparece disfarçada em telhado, escada e desenho técnico.",
     "titulo": "Soma dos ângulos internos"
    },
    {
     "texto": "No isósceles, os ângulos da base são iguais: conhecido o ângulo do vértice, cada ângulo da base é (180 menos o vértice) dividido por 2. No equilátero, todos medem 60 graus, porque os três lados e os três ângulos são iguais.",
     "titulo": "Triângulo isósceles e equilátero"
    },
    {
     "texto": "O ângulo externo num vértice é igual à soma dos dois ângulos internos não adjacentes a ele. Também é o suplemento do interno vizinho: externo mais interno adjacente somam 180 graus, por formarem um ângulo raso sobre a reta.",
     "titulo": "Ângulo externo"
    }
   ],
   "fala": [
    "Some os três ângulos de qualquer triângulo: sempre 180 graus, do menor ao maior.",
    "Ângulo externo é a soma dos dois internos que não estão ao lado dele. Atalho elegante e cobrado."
   ],
   "fechamento": "Internos somam 180, base do isósceles reparte o resto e externo soma os não adjacentes.",
   "n": 23,
   "objetivo": "Usar a soma dos ângulos internos, ângulo externo e propriedades do triângulo isósceles.",
   "pegadinhas": [
    "Dividir 180 por 2 no isósceles sem descontar o ângulo do vértice antes de repartir o restante.",
    "Somar o ângulo externo com o interno adjacente como se fossem iguais: eles são suplementares, somam 180 graus."
   ],
   "quadro": [
    "Internos somam 180°",
    "Isósceles: ângulos da base iguais",
    "Externo = soma dos internos não adjacentes"
   ],
   "tema": "Triângulos: ângulos e classificação"
  },
  {
   "cai": "Cai em escada encostada, diagonal de tela, distância entre pontos e cabo de poste. Sempre que houver ângulo reto e dois lados conhecidos, o terceiro sai por Pitágoras.",
   "exemplo": {
    "enunciado": "Uma escada de 5 metros está encostada numa parede, com o pé a 3 metros da parede. A que altura ela toca a parede?",
    "resolucao": "A escada é a hipotenusa, 5; um cateto é 3; o outro é a altura h. Então h ao quadrado = 25 menos 9 = 16, e h = 4 metros. É o terno 3-4-5: quem reconhece responde sem montar a conta inteira, mas conferindo quem é a hipotenusa."
   },
   "exercicios": [
    {
     "alternativas": [
      "2 metros",
      "6 metros",
      "8 metros",
      "4 metros",
      "15 metros"
     ],
     "correta": 3,
     "enunciado": "Uma escada de 5 metros de comprimento está encostada numa parede vertical, com o pé da escada a 3 metros de distância da base da parede. A altura em que o topo da escada toca a parede é de:",
     "gabarito": "A escada é a hipotenusa: altura ao quadrado = 5 ao quadrado menos 3 ao quadrado = 25 menos 9 = 16, logo a altura é 4 metros, o terno 3-4-5. Quem marca 8 somou 5 com 3; 2 subtraiu os lados em vez de subtrair os quadrados."
    },
    {
     "alternativas": [
      "14 metros",
      "48 metros",
      "10 metros",
      "7 metros",
      "100 metros"
     ],
     "correta": 2,
     "enunciado": "Um terreno retangular mede 6 metros de largura por 8 metros de comprimento. A diagonal desse terreno, que liga dois cantos opostos em linha reta, mede:",
     "gabarito": "A diagonal é a hipotenusa do triângulo de catetos 6 e 8: diagonal ao quadrado = 36 + 64 = 100, logo a diagonal mede 10 metros. Quem marca 14 somou os lados; 48 é a área do terreno, e 100 é o quadrado da diagonal, sem tirar a raiz."
    },
    {
     "alternativas": [
      "13 metros",
      "7 metros",
      "17 metros",
      "60 metros",
      "169 metros"
     ],
     "correta": 0,
     "enunciado": "Um cabo de aço liga o topo de um poste de 12 metros de altura a um ponto no chão, a 5 metros da base do poste, formando um triângulo retângulo. O comprimento desse cabo é de:",
     "gabarito": "O cabo é a hipotenusa: comprimento ao quadrado = 12 ao quadrado mais 5 ao quadrado = 144 + 25 = 169, logo o cabo mede 13 metros, o terno 5-12-13. Quem marca 17 somou os catetos; 169 é o quadrado do comprimento, faltando extrair a raiz."
    }
   ],
   "explicacao": [
    {
     "texto": "Se os catetos medem a e b e a hipotenusa mede c, então c ao quadrado é igual a a ao quadrado mais b ao quadrado. Para achar a hipotenusa, some os quadrados e tire a raiz; para achar um cateto, subtraia os quadrados e tire a raiz.",
     "titulo": "O teorema"
    },
    {
     "texto": "Os trios 3-4-5, 5-12-13, 6-8-10 e 8-15-17 aparecem o tempo todo, inclusive multiplicados: 9-12-15 é o 3-4-5 vezes 3. Reconhecer o terno dispensa a conta e ganha o tempo que a prova cobra em outras questões.",
     "titulo": "Ternos pitagóricos"
    },
    {
     "texto": "Diagonal de retângulo, altura de escada encostada na parede, distância em linha reta entre dois pontos do mapa e comprimento de cabo inclinado são Pitágoras disfarçados. Procure o ângulo reto: parede com chão, lados do retângulo, eixos do plano.",
     "titulo": "Onde ele se esconde"
    }
   ],
   "fala": [
    "Num triângulo retângulo, o quadrado da hipotenusa é a soma dos quadrados dos catetos.",
    "A hipotenusa é o lado oposto ao ângulo reto e é sempre o maior lado. Identifique ela primeiro."
   ],
   "fechamento": "Ângulo reto mais dois lados é Pitágoras: hipotenusa soma quadrados, cateto subtrai.",
   "n": 24,
   "objetivo": "Aplicar o teorema de Pitágoras para achar hipotenusa ou cateto em situações com ângulo reto.",
   "pegadinhas": [
    "Somar os lados em vez dos quadrados: hipotenusa de catetos 3 e 4 é 5, e não 7.",
    "Tratar o lado conhecido maior como cateto quando ele é a hipotenusa, somando onde devia subtrair."
   ],
   "quadro": [
    "c² = a² + b²  (c = hipotenusa, oposta ao ângulo reto)",
    "Cateto: subtrair os quadrados e tirar a raiz",
    "Ternos: 3-4-5 · 5-12-13 · 6-8-10 · 8-15-17"
   ],
   "tema": "Teorema de Pitágoras"
  },
  {
   "cai": "Cai em sombra de prédio, foto ampliada, mapa e altura inacessível medida com espelho ou estaca. Triângulos semelhantes têm ângulos iguais e lados proporcionais: é proporção com desenho.",
   "exemplo": {
    "enunciado": "Uma pessoa de 1,80 metro projeta sombra de 1,20 metro. No mesmo horário, um prédio projeta sombra de 10 metros. Qual é a altura do prédio?",
    "resolucao": "A razão altura sobre sombra é a mesma: 1,80/1,20 = 1,5. Altura do prédio = 1,5 vezes 10 = 15 metros. Pela proporção: h/10 = 1,80/1,20, logo h = 15. O mesmo horário garante o mesmo ângulo do sol, que é o que torna os triângulos semelhantes."
   },
   "exercicios": [
    {
     "alternativas": [
      "12 metros",
      "13,5 metros",
      "18 metros",
      "25 metros",
      "15 metros"
     ],
     "correta": 4,
     "enunciado": "Uma pessoa de 1,80 metro de altura projeta uma sombra de 1,20 metro no chão. No mesmo horário, um prédio projeta uma sombra de 10 metros. A altura desse prédio é de:",
     "gabarito": "Altura e sombra são proporcionais: h/10 = 1,80/1,20 = 1,5, logo h = 15 metros. Quem marca 12 inverteu a razão, usando sombra sobre altura; 18 multiplicaria a altura da pessoa pela sombra do prédio sem montar a proporção correta."
    },
    {
     "alternativas": [
      "18 cm²",
      "36 cm²",
      "27 cm²",
      "81 cm²",
      "12 cm²"
     ],
     "correta": 1,
     "enunciado": "Dois triângulos semelhantes têm lados correspondentes na razão de 1 para 2, ou seja, cada lado do maior mede o dobro do lado correspondente do menor. Se a área do triângulo menor é 9 centímetros quadrados, a área do maior é de:",
     "gabarito": "A razão de áreas é o quadrado da razão de lados: 2 ao quadrado = 4, logo a área maior é 9 vezes 4 = 36 centímetros quadrados. Quem marca 18 apenas dobrou a área, usando a razão dos lados onde deveria usar o quadrado dela."
    },
    {
     "alternativas": [
      "20 cm",
      "30 cm",
      "40 cm",
      "37,5 cm",
      "375 cm"
     ],
     "correta": 3,
     "enunciado": "Uma fotografia retangular de 10 centímetros de largura por 15 centímetros de altura será ampliada mantendo as proporções, até a largura passar a medir 25 centímetros. A nova altura da fotografia ampliada será de:",
     "gabarito": "A largura multiplicou por 2,5 (de 10 para 25), então a altura também multiplica por 2,5: 15 vezes 2,5 = 37,5 centímetros. Quem marca 30 somou 15 à altura, como somou 15 à largura; ampliação proporcional multiplica, não acrescenta a mesma medida."
    }
   ],
   "explicacao": [
    {
     "texto": "Dois triângulos são semelhantes quando têm ângulos correspondentes iguais, o que garante lados proporcionais. Retas paralelas cortando transversais, o teorema de Tales, geram segmentos proporcionais e triângulos semelhantes dentro da mesma figura.",
     "titulo": "Quando são semelhantes"
    },
    {
     "texto": "Identifique lados correspondentes, os que estão entre os mesmos ângulos, e monte a igualdade de razões na mesma ordem. Na sombra: altura da pessoa sobre sombra da pessoa igual a altura do prédio sobre sombra do prédio, tudo no mesmo horário.",
     "titulo": "Montando a proporção"
    },
    {
     "texto": "Se os lados estão na razão k, as áreas estão na razão k ao quadrado. Dobrar os lados quadruplica a área. É o mesmo cuidado da escala: comprimento multiplica por k, área multiplica por k ao quadrado, e a prova adora cobrar essa diferença.",
     "titulo": "Áreas de figuras semelhantes"
    }
   ],
   "fala": [
    "Semelhante é mesmo formato, tamanho diferente: ângulos iguais, lados na mesma proporção.",
    "Sombra é o clássico: no mesmo horário, altura e sombra guardam a mesma razão para todo mundo."
   ],
   "fechamento": "Mesmo formato, lados proporcionais; em área, a razão vai ao quadrado.",
   "n": 25,
   "objetivo": "Usar semelhança de triângulos para medir alturas e distâncias inacessíveis e relacionar áreas semelhantes.",
   "pegadinhas": [
    "Montar a proporção com lados trocados, altura de um sobre sombra do outro, invertendo a razão sem perceber.",
    "Usar a razão dos lados para as áreas: se os lados dobram, a área quadruplica, e não apenas dobra."
   ],
   "quadro": [
    "Ângulos iguais → lados proporcionais",
    "Altura/sombra igual para todos no mesmo horário",
    "Razão de áreas = (razão de lados)²"
   ],
   "tema": "Semelhança de triângulos e Tales"
  },
  {
   "cai": "Cai em terreno, piso, parede para pintar e azulejo para comprar. Área é a geometria do dinheiro gasto por metro quadrado, e a prova mistura forma com custo.",
   "exemplo": {
    "enunciado": "Um terreno em forma de trapézio tem bases de 20 e 14 metros e altura de 10 metros. Qual é sua área e quanto custa gramá-lo a 30 reais o metro quadrado?",
    "resolucao": "Área: (20 + 14)/2 vezes 10 = 17 vezes 10 = 170 metros quadrados. Custo: 170 vezes 30 = 5 100 reais. A média das bases, 17, é a largura média do terreno: pensar assim confere se o resultado está entre o retângulo menor e o maior possíveis."
   },
   "exercicios": [
    {
     "alternativas": [
      "140 m²",
      "200 m²",
      "170 m²",
      "340 m²",
      "34 m²"
     ],
     "correta": 2,
     "enunciado": "Um terreno em forma de trapézio tem bases medindo 20 metros e 14 metros, e a distância entre essas bases, que é a altura do trapézio, mede 10 metros. A área desse terreno é de:",
     "gabarito": "Área do trapézio: (20 + 14)/2 vezes 10 = 17 vezes 10 = 170 metros quadrados. Quem marca 340 esqueceu de dividir a soma das bases por 2; 200 e 140 usaram só uma das bases, como se o terreno fosse um retângulo comum."
    },
    {
     "alternativas": [
      "80 peças",
      "20 peças",
      "40 peças",
      "100 peças",
      "400 peças"
     ],
     "correta": 0,
     "enunciado": "Um piso retangular de 5 metros de comprimento por 4 metros de largura será revestido com peças quadradas de 0,25 metro quadrado cada uma, sem sobras nem cortes. O número de peças necessárias é de:",
     "gabarito": "Área do piso: 5 vezes 4 = 20 metros quadrados. Peças: 20 dividido por 0,25 = 80 peças. Quem marca 20 respondeu a área do piso, e não a quantidade de peças; dividir por um quarto equivale a multiplicar por 4, e não a dividir por 4."
    },
    {
     "alternativas": [
      "84 cm²",
      "19 cm²",
      "36 cm²",
      "168 cm²",
      "42 cm²"
     ],
     "correta": 4,
     "enunciado": "Uma placa triangular de sinalização tem base medindo 12 centímetros e altura relativa a essa base medindo 7 centímetros. A área da superfície dessa placa triangular é de:",
     "gabarito": "Área do triângulo: base vezes altura dividido por 2 = 12 vezes 7 dividido por 2 = 84/2 = 42 centímetros quadrados. Quem marca 84 esqueceu a divisão por 2, calculando a área do retângulo de mesma base e altura que contém o triângulo."
    }
   ],
   "explicacao": [
    {
     "texto": "Área do retângulo é base vezes altura; do quadrado, lado ao quadrado; do paralelogramo, base vezes altura, com a altura sendo a distância perpendicular entre as bases, e não o lado inclinado. Confundir altura com lado inclinado é o erro clássico.",
     "titulo": "Retângulo, quadrado e paralelogramo"
    },
    {
     "texto": "Área do triângulo é base vezes altura dividido por 2: ele é metade de um paralelogramo de mesma base e altura. Área do trapézio é a média das bases vezes a altura: (base maior + base menor)/2 vezes altura, como um retângulo de base média.",
     "titulo": "Triângulo e trapézio"
    },
    {
     "texto": "Área do losango é o produto das diagonais dividido por 2. Para figuras irregulares, decomponha em formas conhecidas ou complete um retângulo e subtraia o que sobra: as duas estratégias resolvem quase todo terreno em L que a prova desenha.",
     "titulo": "Losango e decomposição"
    }
   ],
   "fala": [
    "Área mede superfície e sai em unidade quadrada: metro quadrado, centímetro quadrado. Sem o quadrado, está errado.",
    "Figura complicada se decompõe: corte em retângulos e triângulos conhecidos e some as partes."
   ],
   "fechamento": "Base vezes altura, com divisão por 2 onde a figura é metade: e unidade sempre ao quadrado.",
   "n": 26,
   "objetivo": "Calcular áreas das figuras planas básicas e usar o resultado em problemas de custo e quantidade de material.",
   "pegadinhas": [
    "Esquecer de dividir por 2 na área do triângulo e do trapézio, respondendo o dobro da área verdadeira.",
    "Usar o lado inclinado como altura no paralelogramo e no trapézio: altura é sempre perpendicular à base."
   ],
   "quadro": [
    "Retângulo: base × altura · Triângulo: base × altura ÷ 2",
    "Trapézio: (B + b)/2 × altura · Losango: diagonais ÷ 2",
    "Figura irregular: decompor ou completar e subtrair"
   ],
   "tema": "Áreas: triângulo, retângulo, trapézio e losango"
  },
  {
   "cai": "Cai em pizza, pista de corrida, roda, praça circular e irrigação. Comprimento usa 2 pi r, área usa pi r ao quadrado, e trocar as duas fórmulas é o erro que a questão espera.",
   "exemplo": {
    "enunciado": "Uma praça circular tem raio de 20 metros. Quantos metros de cerca são necessários para contorná-la e qual é sua área?",
    "resolucao": "Cerca é comprimento: 2 vezes 3,14 vezes 20 = 125,6 metros. Área é superfície: 3,14 vezes 400 = 1 256 metros quadrados. As duas respostas usam o mesmo raio e o mesmo pi, mas uma mede a volta e a outra, o chão: unidade e ordem de grandeza denunciam a troca."
   },
   "exercicios": [
    {
     "alternativas": [
      "62,8 cm²",
      "314 cm²",
      "157 cm²",
      "628 cm²",
      "100 cm²"
     ],
     "correta": 1,
     "enunciado": "Uma pizza circular tem raio de 10 centímetros. Usando pi igual a 3,14, a área da superfície dessa pizza, desconsiderando a borda, é de aproximadamente:",
     "gabarito": "Área do círculo: pi vezes r ao quadrado = 3,14 vezes 100 = 314 centímetros quadrados. Quem marca 62,8 calculou o comprimento da circunferência (2 pi r); 628 dobrou a área, e 100 esqueceu de multiplicar por pi no cálculo final."
    },
    {
     "alternativas": [
      "157 metros",
      "628 metros",
      "7 850 metros",
      "314 metros",
      "100 metros"
     ],
     "correta": 3,
     "enunciado": "Uma pista de corrida tem formato circular com raio de 50 metros. Usando pi igual a 3,14, o comprimento de uma volta completa nessa pista é de aproximadamente:",
     "gabarito": "Comprimento: 2 vezes pi vezes r = 2 vezes 3,14 vezes 50 = 314 metros por volta. Quem marca 7 850 calculou a área do círculo (pi r ao quadrado); 157 é meia volta, e 628 corresponderia a usar o diâmetro como se fosse o raio."
    },
    {
     "alternativas": [
      "37,68 cm²",
      "226,08 cm²",
      "113,04 cm²",
      "452,16 cm²",
      "75,36 cm²"
     ],
     "correta": 2,
     "enunciado": "Um setor circular de raio 12 centímetros tem ângulo central de 90 graus, formando exatamente um quarto de círculo. Usando pi igual a 3,14, a área desse setor circular é de aproximadamente:",
     "gabarito": "Área do círculo inteiro: 3,14 vezes 144 = 452,16 centímetros quadrados. O setor de 90 graus é um quarto: 452,16 dividido por 4 = 113,04. Quem marca 452,16 respondeu o círculo todo; 226,08 é a metade do círculo, setor de 180 graus."
    }
   ],
   "explicacao": [
    {
     "texto": "C = 2 vezes pi vezes r, ou pi vezes o diâmetro. Uma roda de raio 0,5 metro percorre, a cada volta, 2 vezes 3,14 vezes 0,5 = 3,14 metros. Problemas de volta completa, cerca em volta e distância percorrida pela roda usam o comprimento.",
     "titulo": "Comprimento da circunferência"
    },
    {
     "texto": "A = pi vezes r ao quadrado. Pizza de raio 10 centímetros tem área de 3,14 vezes 100 = 314 centímetros quadrados. Dobrar o raio quadruplica a área: é por isso que pizza grande rende muito mais que duas pequenas de metade do raio.",
     "titulo": "Área do círculo"
    },
    {
     "texto": "A área do setor é a fração ângulo/360 da área do círculo inteiro. Setor de 90 graus é um quarto do círculo; de 60 graus, um sexto. O comprimento do arco segue a mesma fração do comprimento total da circunferência.",
     "titulo": "Setor circular"
    }
   ],
   "fala": [
    "Comprimento é a volta: 2 pi r. Área é a superfície: pi r ao quadrado. Uma é cerca, outra é piso.",
    "Setor é fatia: a fração do círculo correspondente ao ângulo central sobre 360 graus."
   ],
   "fechamento": "Volta é 2 pi r, superfície é pi r ao quadrado e setor é a fração do ângulo sobre 360.",
   "n": 27,
   "objetivo": "Calcular comprimento da circunferência, área do círculo e área de setor circular.",
   "pegadinhas": [
    "Trocar comprimento por área, respondendo a volta quando a questão pede a superfície, ou o contrário.",
    "Usar o diâmetro no lugar do raio nas fórmulas, dobrando o comprimento e quadruplicando a área sem perceber."
   ],
   "quadro": [
    "Comprimento: C = 2·π·r",
    "Área: A = π·r²",
    "Setor: (ângulo ÷ 360°) × área do círculo · π ≈ 3,14"
   ],
   "tema": "Círculo: comprimento, área e setor"
  },
  {
   "cai": "Cai em ladrilho, mosaico e polígono regular de muitos lados. Duas fórmulas resolvem: soma dos ângulos internos e número de diagonais.",
   "exemplo": {
    "enunciado": "Quantos lados tem um polígono regular cujo ângulo interno mede 135 graus?",
    "resolucao": "A soma é (n menos 2) vezes 180 e cada ângulo é a soma dividida por n: (n menos 2) vezes 180 = 135n. Resolvendo: 180n menos 360 = 135n, logo 45n = 360 e n = 8 lados, o octógono. Conferir com o octógono conhecido valida a equação montada."
   },
   "exercicios": [
    {
     "alternativas": [
      "720 graus",
      "360 graus",
      "540 graus",
      "900 graus",
      "1 080 graus"
     ],
     "correta": 0,
     "enunciado": "Um mosaico é formado por peças em forma de hexágono, polígono de 6 lados. A soma das medidas dos ângulos internos de um hexágono qualquer é igual a:",
     "gabarito": "Soma dos internos: (6 menos 2) vezes 180 = 4 vezes 180 = 720 graus. Quem marca 540 calculou a soma do pentágono; 1 080 usou 6 vezes 180, esquecendo o menos 2 que vem da decomposição do polígono em triângulos a partir de um vértice."
    },
    {
     "alternativas": [
      "6 lados",
      "7 lados",
      "9 lados",
      "12 lados",
      "8 lados"
     ],
     "correta": 4,
     "enunciado": "Um polígono regular tem cada ângulo interno medindo 135 graus, todos iguais entre si. O número de lados desse polígono regular é igual a:",
     "gabarito": "A soma dos internos é (n menos 2) vezes 180 = 135n. Então 180n menos 360 = 135n, donde 45n = 360 e n = 8 lados. Quem marca 6 pensou no hexágono, cujo ângulo interno regular mede 120 graus, e não os 135 graus dados na questão."
    },
    {
     "alternativas": [
      "16",
      "20",
      "24",
      "28",
      "64"
     ],
     "correta": 1,
     "enunciado": "Um octógono, polígono de 8 lados, será desenhado com todas as suas diagonais traçadas a partir dos vértices. O número total de diagonais desse octógono é igual a:",
     "gabarito": "Diagonais: n vezes (n menos 3) dividido por 2 = 8 vezes 5 dividido por 2 = 20 diagonais. Quem marca 40, fora das opções, esqueceria a divisão por 2; 28 contaria também os lados como se fossem diagonais do polígono desenhado."
    }
   ],
   "explicacao": [
    {
     "texto": "Um polígono de n lados se decompõe em n menos 2 triângulos, logo a soma dos ângulos internos é (n menos 2) vezes 180 graus. Hexágono: 4 vezes 180 = 720 graus. Quadrilátero: 360 graus, que confere com o retângulo de quatro ângulos retos.",
     "titulo": "Soma dos ângulos internos"
    },
    {
     "texto": "No polígono regular, todos os ângulos internos são iguais: cada um mede a soma dividida por n. O hexágono regular tem ângulos de 720/6 = 120 graus. Conhecido o ângulo interno, dá para descobrir o número de lados resolvendo a equação correspondente.",
     "titulo": "Polígono regular"
    },
    {
     "texto": "O total de diagonais é n vezes (n menos 3) dividido por 2. De cada vértice partem n menos 3 diagonais, pois não se liga ao próprio vértice nem aos dois vizinhos, e a divisão por 2 corrige a contagem dupla de cada diagonal.",
     "titulo": "Número de diagonais"
    }
   ],
   "fala": [
    "De um vértice, o polígono se divide em triângulos: é daí que nasce a fórmula dos ângulos internos.",
    "Diagonal liga vértices não vizinhos. De cada vértice saem n menos 3 diagonais, e cada uma é contada duas vezes."
   ],
   "fechamento": "Menos 2 triângulos para os ângulos, n menos 3 por vértice para as diagonais, dividindo por 2.",
   "n": 28,
   "objetivo": "Calcular soma e medida dos ângulos internos e o número de diagonais de um polígono.",
   "pegadinhas": [
    "Usar n vezes 180 na soma dos ângulos internos, esquecendo o menos 2 da decomposição em triângulos.",
    "Esquecer de dividir por 2 no número de diagonais, contando cada diagonal uma vez de cada ponta."
   ],
   "quadro": [
    "Soma dos internos: (n − 2) × 180°",
    "Regular: cada ângulo = soma ÷ n",
    "Diagonais: n·(n − 3) ÷ 2"
   ],
   "tema": "Polígonos: ângulos internos e diagonais"
  },
  {
   "cai": "Cai em rampa, altura de prédio com ângulo de observação, sombra e distância inacessível. Seno, cosseno e tangente ligam ângulo a lados: escolher a razão certa é a questão.",
   "exemplo": {
    "enunciado": "Do chão, a 20 metros de um prédio, o topo é visto sob ângulo de 45 graus. Qual é a altura do prédio?",
    "resolucao": "A altura é o cateto oposto e a distância é o adjacente: tangente de 45 = altura/20. Como a tangente de 45 é 1, a altura é 20 metros. Ângulo de 45 graus forma triângulo isósceles: altura e distância iguais, conferência visual imediata."
   },
   "exercicios": [
    {
     "alternativas": [
      "8,7 metros",
      "10 metros",
      "20 metros",
      "5 metros",
      "2,5 metros"
     ],
     "correta": 3,
     "enunciado": "Uma rampa de acesso tem 10 metros de comprimento inclinado e forma ângulo de 30 graus com o chão horizontal. Sabendo que o seno de 30 graus é 0,5, a altura que essa rampa vence, do chão ao topo, é de:",
     "gabarito": "A altura é o cateto oposto ao ângulo de 30 graus e a rampa é a hipotenusa: seno de 30 = altura/10, logo altura = 10 vezes 0,5 = 5 metros. Quem marca 8,7 usou o cosseno, que daria a projeção horizontal da rampa, e não a altura vencida."
    },
    {
     "alternativas": [
      "4 metros",
      "11,3 metros",
      "8 metros",
      "16 metros",
      "64 metros"
     ],
     "correta": 2,
     "enunciado": "Uma árvore projeta sombra de 8 metros no chão plano, e os raios do sol formam ângulo de 45 graus com o chão, tocando o topo da árvore. Sabendo que a tangente de 45 graus é 1, a altura dessa árvore é de:",
     "gabarito": "A altura é o oposto e a sombra é o adjacente: tangente de 45 = altura/8, e como a tangente vale 1, a altura é 8 metros. Quem marca 11,3 calculou a hipotenusa do triângulo; com ângulo de 45 graus, altura e sombra têm a mesma medida."
    },
    {
     "alternativas": [
      "10 metros",
      "17,3 metros",
      "11,5 metros",
      "40 metros",
      "5 metros"
     ],
     "correta": 0,
     "enunciado": "Um fio esticado de 20 metros liga o topo de um mastro a um ponto do chão, formando ângulo de 60 graus com o chão. Sabendo que o cosseno de 60 graus é 0,5, a distância horizontal do ponto de fixação até a base do mastro é de:",
     "gabarito": "A distância horizontal é o cateto adjacente ao ângulo de 60 graus e o fio é a hipotenusa: cosseno de 60 = distância/20, logo distância = 20 vezes 0,5 = 10 metros. Quem marca 17,3 usou o seno, que daria a altura do mastro, e não a distância pedida."
    }
   ],
   "explicacao": [
    {
     "texto": "Em relação a um ângulo agudo do triângulo retângulo: seno = cateto oposto/hipotenusa, cosseno = cateto adjacente/hipotenusa e tangente = cateto oposto/cateto adjacente. A frase soh-cah-toa guarda as três na ordem e evita a troca mais comum.",
     "titulo": "As três razões"
    },
    {
     "texto": "30, 45 e 60 graus têm valores conhecidos: seno de 30 é 1/2, cosseno de 60 é 1/2, tangente de 45 é 1, seno de 60 e cosseno de 30 são raiz de 3 sobre 2. A prova usa esses ângulos justamente para a conta sair sem calculadora.",
     "titulo": "Ângulos notáveis"
    },
    {
     "texto": "Desenhe o triângulo, marque o ângulo, nomeie oposto, adjacente e hipotenusa e escolha a razão que envolve o lado conhecido e o procurado. Altura com distância horizontal pede tangente; comprimento inclinado com altura pede seno.",
     "titulo": "Montando o problema"
    }
   ],
   "fala": [
    "Seno é oposto sobre hipotenusa, cosseno é adjacente sobre hipotenusa, tangente é oposto sobre adjacente.",
    "Antes de escolher a razão, nomeie os lados em relação ao ângulo dado. Oposto e adjacente mudam conforme o ângulo."
   ],
   "fechamento": "Nomeie os lados pelo ângulo, escolha a razão que liga conhecido e procurado e use os notáveis.",
   "n": 29,
   "objetivo": "Usar seno, cosseno e tangente para achar lados e alturas em triângulos retângulos com ângulos notáveis.",
   "pegadinhas": [
    "Nomear oposto e adjacente em relação ao ângulo errado: os catetos trocam de papel conforme o ângulo escolhido.",
    "Usar seno quando o lado conhecido é o adjacente e o procurado é o oposto: aí a razão certa é a tangente."
   ],
   "quadro": [
    "sen = oposto/hipotenusa · cos = adjacente/hipotenusa · tg = oposto/adjacente",
    "sen 30° = cos 60° = 1/2 · tg 45° = 1",
    "sen 60° = cos 30° = √3/2 ≈ 0,87"
   ],
   "tema": "Trigonometria no triângulo retângulo"
  },
  {
   "cai": "Cai quando o triângulo não é retângulo: dois lados e o ângulo entre eles, ou lado e ângulos opostos. É Pitágoras generalizado para qualquer triângulo.",
   "exemplo": {
    "enunciado": "Dois lados de um triângulo medem 5 e 8, com ângulo de 60 graus entre eles. Quanto mede o terceiro lado?",
    "resolucao": "Pela lei dos cossenos: c ao quadrado = 25 + 64 menos 2 vezes 5 vezes 8 vezes 0,5 = 89 menos 40 = 49, logo c = 7. Sem a correção do cosseno seriam raiz de 89, perto de 9,4: o ângulo fechado de 60 graus encurta o lado oposto."
   },
   "exercicios": [
    {
     "alternativas": [
      "9 centímetros",
      "11 centímetros",
      "13 centímetros",
      "89 centímetros",
      "7 centímetros"
     ],
     "correta": 4,
     "enunciado": "Dois lados de um triângulo medem 5 centímetros e 8 centímetros, e o ângulo formado entre esses dois lados mede 60 graus. Sabendo que o cosseno de 60 graus é 0,5, o terceiro lado desse triângulo mede:",
     "gabarito": "Pela lei dos cossenos: c ao quadrado = 25 + 64 menos 2 vezes 5 vezes 8 vezes 0,5 = 89 menos 40 = 49, logo c = 7 centímetros. Quem marca 89 esqueceu de tirar a raiz e de aplicar a correção; 13 somaria os dois lados conhecidos do triângulo."
    },
    {
     "alternativas": [
      "10 centímetros",
      "5 centímetros",
      "20 centímetros",
      "2,5 centímetros",
      "7,1 centímetros"
     ],
     "correta": 1,
     "enunciado": "Num triângulo, um lado mede 10 centímetros e o ângulo oposto a ele mede 90 graus. Outro ângulo do triângulo mede 30 graus, cujo seno é 0,5. Pela lei dos senos, o lado oposto ao ângulo de 30 graus mede:",
     "gabarito": "Pela lei dos senos: lado dividido pelo seno de 30 = 10 dividido pelo seno de 90, ou seja, lado/0,5 = 10/1, logo o lado mede 5 centímetros. Quem marca 20 inverteu a proporção; o lado oposto ao menor ângulo é o menor lado do triângulo."
    },
    {
     "alternativas": [
      "45 graus",
      "60 graus",
      "120 graus",
      "90 graus",
      "180 graus"
     ],
     "correta": 3,
     "enunciado": "Um triângulo tem lados medindo 3, 4 e 5 unidades de comprimento. O ângulo oposto ao maior lado, que mede 5 unidades, é um ângulo de:",
     "gabarito": "Como 3 ao quadrado mais 4 ao quadrado = 9 + 16 = 25 = 5 ao quadrado, vale Pitágoras e o ângulo oposto ao lado 5 é reto, de 90 graus. É o terno 3-4-5: o maior lado é a hipotenusa, e o ângulo da frente dela é sempre o ângulo reto."
    }
   ],
   "explicacao": [
    {
     "texto": "O quadrado de um lado é a soma dos quadrados dos outros dois menos 2 vezes o produto deles pelo cosseno do ângulo entre eles. Com ângulo de 90 graus, o cosseno é zero e volta Pitágoras. Use quando conhece dois lados e o ângulo entre eles, ou os três lados.",
     "titulo": "Lei dos cossenos"
    },
    {
     "texto": "Cada lado dividido pelo seno do ângulo oposto resulta na mesma constante, o diâmetro da circunferência circunscrita. Use quando conhece um par lado e ângulo oposto e procura outro lado ou ângulo do mesmo triângulo.",
     "titulo": "Lei dos senos"
    },
    {
     "texto": "Dois lados e o ângulo entre eles, ou três lados: cossenos. Um lado e seu ângulo oposto conhecidos, com outro ângulo ou lado em jogo: senos. Identificar o que foi dado decide a lei antes de qualquer substituição de valores.",
     "titulo": "Escolhendo a lei"
    }
   ],
   "fala": [
    "Lei dos cossenos é Pitágoras com correção: o termo menos 2ab cosseno ajusta pelo ângulo entre os lados.",
    "Lei dos senos emparelha lado com ângulo oposto: cada lado dividido pelo seno do ângulo da frente dá o mesmo valor."
   ],
   "fechamento": "Cossenos para dois lados e o ângulo entre eles; senos para lado emparelhado com ângulo oposto.",
   "n": 30,
   "objetivo": "Aplicar a lei dos cossenos e a lei dos senos em triângulos quaisquer.",
   "pegadinhas": [
    "Usar Pitágoras puro num triângulo sem ângulo reto, esquecendo o termo de correção com o cosseno.",
    "Na lei dos senos, emparelhar o lado com um ângulo que não é o oposto a ele, quebrando a igualdade das razões."
   ],
   "quadro": [
    "c² = a² + b² − 2ab·cos(ângulo entre a e b)",
    "a/sen A = b/sen B = c/sen C",
    "cos 60° = 0,5 · cos 90° = 0 · cos 120° = −0,5"
   ],
   "tema": "Lei dos senos e lei dos cossenos"
  },
  {
   "cai": "Cai em piscina, caixa d'água, tanque e embalagem, pedindo capacidade em litros. Volume de prisma é área da base vezes altura, e mil litros cabem num metro cúbico.",
   "exemplo": {
    "enunciado": "Uma piscina retangular mede 10 metros por 5 metros, com 2 metros de profundidade. Quantos litros de água cabem nela?",
    "resolucao": "Volume: 10 vezes 5 vezes 2 = 100 metros cúbicos. Convertendo: 100 vezes 1 000 = 100 000 litros. Quem responde 100 litros esqueceu a conversão; quem responde 100 metros cúbicos acertou o volume, mas não a unidade que a pergunta pediu."
   },
   "exercicios": [
    {
     "alternativas": [
      "9 m³",
      "12 m³",
      "24 m³",
      "36 m³",
      "100 m³"
     ],
     "correta": 2,
     "enunciado": "Uma caixa retangular de armazenamento mede 2 metros de comprimento, 3 metros de largura e 4 metros de altura. O volume interno dessa caixa, desconsiderando a espessura das paredes, é de:",
     "gabarito": "Volume da caixa: 2 vezes 3 vezes 4 = 24 metros cúbicos. Quem marca 9 somou as três dimensões; 12 multiplicou só duas delas, calculando uma área, e não o volume que a questão pediu para a caixa de armazenamento."
    },
    {
     "alternativas": [
      "100 000 litros",
      "100 litros",
      "1 000 litros",
      "10 000 litros",
      "1 000 000 de litros"
     ],
     "correta": 0,
     "enunciado": "Uma piscina retangular mede 10 metros de comprimento, 5 metros de largura e 2 metros de profundidade, e será enchida até a borda. Sabendo que 1 metro cúbico equivale a 1 000 litros, a capacidade dessa piscina é de:",
     "gabarito": "Volume: 10 vezes 5 vezes 2 = 100 metros cúbicos. Em litros: 100 vezes 1 000 = 100 000 litros. Quem marca 100 litros esqueceu a conversão; cada metro cúbico guarda mil litros, e é esse fator que separa as alternativas da questão."
    },
    {
     "alternativas": [
      "30 cm³",
      "16 cm³",
      "120 cm³",
      "600 cm³",
      "60 cm³"
     ],
     "correta": 4,
     "enunciado": "Um prisma reto tem base triangular com área de 6 centímetros quadrados e altura, isto é, distância entre as bases triangulares, de 10 centímetros. O volume desse prisma é de:",
     "gabarito": "Volume do prisma: área da base vezes altura = 6 vezes 10 = 60 centímetros cúbicos. Quem marca 30 dividiu por 2 sem necessidade, confundindo com a área do triângulo; a área da base já veio pronta no enunciado, bastando multiplicar pela altura."
    }
   ],
   "explicacao": [
    {
     "texto": "V = área da base vezes altura. Na caixa retangular, é comprimento vezes largura vezes altura. No prisma triangular, calcule primeiro a área do triângulo da base e multiplique pelo comprimento do prisma, como uma barra de seção triangular.",
     "titulo": "Volume do prisma"
    },
    {
     "texto": "Um metro cúbico equivale a 1 000 litros e a 1 000 000 de centímetros cúbicos. Um litro equivale a 1 000 centímetros cúbicos, o volume de um cubo de 10 centímetros de lado. Converter antes de responder na unidade pedida é parte da questão.",
     "titulo": "Conversões de volume"
    },
    {
     "texto": "Tempo para encher é volume dividido pela vazão, nas mesmas unidades. Piscina de 100 metros cúbicos com vazão de 2 metros cúbicos por hora leva 50 horas. Misturar litros com metros cúbicos sem converter é o erro que a prova planta.",
     "titulo": "Capacidade e enchimento"
    }
   ],
   "fala": [
    "Volume de prisma é base vezes altura: imagine a base subindo e preenchendo o sólido inteiro.",
    "Um metro cúbico são mil litros. Essa conversão sozinha resolve metade das questões de caixa d'água."
   ],
   "fechamento": "Base vezes altura para o volume, fator mil para passar de metro cúbico a litro.",
   "n": 31,
   "objetivo": "Calcular volume de prismas e converter entre metros cúbicos e litros em problemas de capacidade.",
   "pegadinhas": [
    "Responder o volume em metros cúbicos quando a questão pede litros, esquecendo o fator mil da conversão.",
    "Somar as três dimensões da caixa em vez de multiplicá-las, confundindo volume com perímetro ou com área."
   ],
   "quadro": [
    "Prisma: V = área da base × altura",
    "Caixa: comprimento × largura × altura",
    "1 m³ = 1 000 litros · 1 litro = 1 000 cm³"
   ],
   "tema": "Volumes: prismas e caixa d'água"
  },
  {
   "cai": "Cai em lata, tanque cilíndrico, cano e rolo de papel. O cilindro é um prisma de base circular: volume é área do círculo vezes altura.",
   "exemplo": {
    "enunciado": "Um tanque cilíndrico tem raio de 2 metros e altura de 3 metros. Qual é sua capacidade em litros?",
    "resolucao": "Volume: 3,14 vezes 4 vezes 3 = 37,68 metros cúbicos. Em litros: 37,68 vezes 1 000 = 37 680 litros. A conta encadeia cilindro e conversão: quem para nos metros cúbicos entrega a resposta na unidade errada para uma pergunta de capacidade."
   },
   "exercicios": [
    {
     "alternativas": [
      "157 cm³",
      "785 cm³",
      "314 cm³",
      "1 570 cm³",
      "250 cm³"
     ],
     "correta": 1,
     "enunciado": "Uma lata cilíndrica tem raio da base medindo 5 centímetros e altura de 10 centímetros. Usando pi igual a 3,14, o volume interno dessa lata é de aproximadamente:",
     "gabarito": "Volume: pi vezes r ao quadrado vezes h = 3,14 vezes 25 vezes 10 = 785 centímetros cúbicos. Quem marca 314 calculou só a área lateral ou esqueceu um fator; 250 é r ao quadrado vezes h sem multiplicar por pi no resultado final."
    },
    {
     "alternativas": [
      "18,84 m³",
      "75,36 m³",
      "12,56 m³",
      "37,68 m³",
      "113,04 m³"
     ],
     "correta": 3,
     "enunciado": "Um reservatório cilíndrico tem raio de 2 metros e altura de 3 metros. Usando pi igual a 3,14, o volume desse reservatório, em metros cúbicos, é de aproximadamente:",
     "gabarito": "Volume: 3,14 vezes 2 ao quadrado vezes 3 = 3,14 vezes 4 vezes 3 = 37,68 metros cúbicos. Quem marca 18,84 usou o raio sem elevar ao quadrado; 12,56 é só a área da base circular, sem multiplicar pela altura do reservatório."
    },
    {
     "alternativas": [
      "47,1 cm²",
      "141,3 cm²",
      "94,2 cm²",
      "15 cm²",
      "30 cm²"
     ],
     "correta": 2,
     "enunciado": "O rótulo de uma lata cilíndrica cobre apenas a superfície lateral da lata, sem as tampas. A lata tem raio de 3 centímetros e altura de 5 centímetros. Usando pi igual a 3,14, a área desse rótulo é de aproximadamente:",
     "gabarito": "Área lateral: 2 vezes pi vezes r vezes h = 2 vezes 3,14 vezes 3 vezes 5 = 94,2 centímetros quadrados. Quem marca 47,1 esqueceu o fator 2 do comprimento da circunferência; o rótulo desenrolado é um retângulo de largura igual à volta completa da lata."
    }
   ],
   "explicacao": [
    {
     "texto": "V = pi vezes r ao quadrado vezes h, a área da base circular multiplicada pela altura. Lata de raio 5 e altura 10 centímetros: 3,14 vezes 25 vezes 10 = 785 centímetros cúbicos, perto de 785 mililitros de capacidade.",
     "titulo": "Volume do cilindro"
    },
    {
     "texto": "A lateral, desenrolada, é um retângulo de lados 2 pi r e h: área lateral = 2 pi r h. A área total soma a lateral com as duas bases circulares, 2 pi r ao quadrado. Rótulo de lata pede a lateral; material da lata inteira pede a total.",
     "titulo": "Área lateral e total"
    },
    {
     "texto": "O enunciado costuma dar o diâmetro, e as fórmulas pedem o raio, metade dele. Usar o diâmetro como raio quadruplica o volume. Antes de substituir, divida o diâmetro por 2 e confira se o resultado tem tamanho plausível para o objeto descrito.",
     "titulo": "Raio contra diâmetro"
    }
   ],
   "fala": [
    "Cilindro é círculo empilhado: volume é pi r ao quadrado vezes altura, a base circular subindo.",
    "Área lateral desenrolada vira retângulo: comprimento da circunferência vezes altura."
   ],
   "fechamento": "Volume é base circular vezes altura; lateral desenrolada é retângulo de largura 2 pi r.",
   "n": 32,
   "objetivo": "Calcular volume e área lateral e total do cilindro em contextos de tanque, lata e embalagem.",
   "pegadinhas": [
    "Usar o diâmetro no lugar do raio, quadruplicando o volume do tanque sem perceber o exagero do resultado.",
    "Calcular a área total quando a questão pede só o rótulo lateral, somando as bases que não serão cobertas."
   ],
   "quadro": [
    "Volume: V = π·r²·h",
    "Área lateral: 2·π·r·h · Total: lateral + 2·π·r²",
    "Diâmetro dado → raio é a metade · π ≈ 3,14"
   ],
   "tema": "Cilindro: volume e área lateral"
  },
  {
   "cai": "Cai em pirâmide de base quadrada, cone de sorvete, funil e monte de areia. Pirâmide e cone guardam um terço do prisma e do cilindro de mesma base e altura.",
   "exemplo": {
    "enunciado": "Um monte de areia em forma de cone tem raio de 3 metros e altura de 2 metros. Qual é o volume de areia?",
    "resolucao": "V = 3,14 vezes 9 vezes 2 dividido por 3 = 3,14 vezes 6 = 18,84 metros cúbicos. O dividido por 3 cancela com o 2 e o 9 de forma conveniente: simplificar antes de multiplicar deixa a conta curta e reduz o risco de erro de calculadora mental."
   },
   "exercicios": [
    {
     "alternativas": [
      "48 cm³",
      "36 cm³",
      "72 cm³",
      "144 cm³",
      "24 cm³"
     ],
     "correta": 0,
     "enunciado": "Uma pirâmide de base quadrada tem lado da base medindo 6 centímetros e altura de 4 centímetros, medida do vértice ao plano da base. O volume dessa pirâmide é de:",
     "gabarito": "Área da base: 6 ao quadrado = 36 centímetros quadrados. Volume: 36 vezes 4 dividido por 3 = 48 centímetros cúbicos. Quem marca 144 esqueceu de dividir por 3, calculando o volume do prisma de mesma base e altura que a pirâmide."
    },
    {
     "alternativas": [
      "113,04 cm³",
      "18,84 cm³",
      "75,36 cm³",
      "12,56 cm³",
      "37,68 cm³"
     ],
     "correta": 4,
     "enunciado": "Um cone circular reto tem raio da base de 3 centímetros e altura de 4 centímetros. Usando pi igual a 3,14, o volume desse cone é de aproximadamente:",
     "gabarito": "Volume do cone: pi vezes r ao quadrado vezes h dividido por 3 = 3,14 vezes 9 vezes 4 dividido por 3 = 37,68 centímetros cúbicos. Quem marca 113,04 esqueceu a divisão por 3 e calculou o cilindro de mesma base e altura do cone."
    },
    {
     "alternativas": [
      "8 centímetros",
      "4 centímetros",
      "2 centímetros",
      "15 centímetros",
      "25 centímetros"
     ],
     "correta": 1,
     "enunciado": "Um cone circular reto tem raio da base medindo 3 centímetros e geratriz, o lado inclinado do cone, medindo 5 centímetros. A altura desse cone, do vértice ao centro da base, mede:",
     "gabarito": "Raio, altura e geratriz formam triângulo retângulo com a geratriz como hipotenusa: altura ao quadrado = 25 menos 9 = 16, logo a altura é 4 centímetros. Quem marca 8 somou raio e geratriz; 2 subtraiu os lados em vez dos quadrados."
    }
   ],
   "explicacao": [
    {
     "texto": "V = área da base vezes altura dividido por 3. Pirâmide de base quadrada de lado 6 e altura 4: base de área 36, volume 36 vezes 4 dividido por 3 = 48. A altura é a distância perpendicular do vértice ao plano da base, e não a aresta inclinada.",
     "titulo": "Volume da pirâmide"
    },
    {
     "texto": "V = pi vezes r ao quadrado vezes h dividido por 3, um terço do cilindro de mesma base e altura. Cone de raio 3 e altura 4: 3,14 vezes 9 vezes 4 dividido por 3 = 37,68. Esquecer o dividido por 3 é o erro que as alternativas preparam.",
     "titulo": "Volume do cone"
    },
    {
     "texto": "A geratriz é o lado inclinado do cone, do vértice à borda da base. Ela é a hipotenusa do triângulo de catetos raio e altura: geratriz ao quadrado = r ao quadrado + h ao quadrado. Cone de raio 3 e altura 4 tem geratriz 5, o terno conhecido.",
     "titulo": "Geratriz do cone"
    }
   ],
   "fala": [
    "Pirâmide e cone são a versão afunilada: mesmo base e altura, um terço do volume do sólido reto.",
    "No cone, raio, altura e geratriz formam triângulo retângulo. Pitágoras resolve o lado que falta."
   ],
   "fechamento": "Um terço do sólido reto de mesma base e altura, e geratriz por Pitágoras com o raio.",
   "n": 33,
   "objetivo": "Calcular volume de pirâmide e cone e relacionar raio, altura e geratriz do cone por Pitágoras.",
   "pegadinhas": [
    "Esquecer de dividir por 3 e entregar o volume do cilindro ou do prisma, três vezes maior que o correto.",
    "Usar a aresta inclinada da pirâmide como altura: altura é perpendicular à base, medida por dentro do sólido."
   ],
   "quadro": [
    "Pirâmide: V = área da base × altura ÷ 3",
    "Cone: V = π·r²·h ÷ 3",
    "Geratriz² = raio² + altura²"
   ],
   "tema": "Pirâmide e cone: o terço do volume"
  },
  {
   "cai": "Cai em bola, globo, tanque esférico e material para revestir caixa e cubo. Esfera tem fórmulas próprias e superfície pede somar as faces sem esquecer nenhuma.",
   "exemplo": {
    "enunciado": "Uma bola esférica tem raio de 10 centímetros. Qual é o volume dela, aproximadamente?",
    "resolucao": "V = 4/3 vezes 3,14 vezes 1 000, aproximadamente 4 186,7 centímetros cúbicos, perto de 4,2 litros. O raio ao cubo domina a conta: uma bola de raio 20 teria oito vezes esse volume, e não o dobro, como a intuição linear sugere."
   },
   "exercicios": [
    {
     "alternativas": [
      "37,68 cm³",
      "75,36 cm³",
      "226,08 cm³",
      "113,04 cm³",
      "28,26 cm³"
     ],
     "correta": 3,
     "enunciado": "Uma esfera maciça tem raio medindo 3 centímetros. Usando pi igual a 3,14, o volume dessa esfera é de aproximadamente:",
     "gabarito": "Volume da esfera: 4/3 vezes pi vezes r ao cubo = 4/3 vezes 3,14 vezes 27 = 113,04 centímetros cúbicos. Quem marca 28,26 usou r ao quadrado em vez de r ao cubo; 37,68 é o volume de um cone de mesmo raio e altura igual ao diâmetro."
    },
    {
     "alternativas": [
      "78,5 cm²",
      "157 cm²",
      "314 cm²",
      "628 cm²",
      "125 cm²"
     ],
     "correta": 2,
     "enunciado": "Uma bola esférica tem raio de 5 centímetros e será totalmente revestida com um material adesivo. Usando pi igual a 3,14, a área da superfície dessa bola é de aproximadamente:",
     "gabarito": "Área da esfera: 4 vezes pi vezes r ao quadrado = 4 vezes 3,14 vezes 25 = 314 centímetros quadrados. Quem marca 78,5 calculou só pi r ao quadrado, a área de um círculo de mesmo raio; a superfície da esfera vale quatro desses círculos."
    },
    {
     "alternativas": [
      "96 cm²",
      "64 cm²",
      "48 cm²",
      "16 cm²",
      "256 cm²"
     ],
     "correta": 0,
     "enunciado": "Um cubo de aresta medindo 4 centímetros será pintado por fora, em todas as suas faces, sem deixar nenhuma sem pintura. A área total a ser pintada nesse cubo é de:",
     "gabarito": "Cada face tem área 4 ao quadrado = 16 centímetros quadrados, e o cubo tem 6 faces: 6 vezes 16 = 96 centímetros quadrados. Quem marca 64 calculou o volume do cubo; 16 é a área de uma única face, esquecendo as outras cinco faces do sólido."
    }
   ],
   "explicacao": [
    {
     "texto": "A = 4 vezes pi vezes r ao quadrado. Esfera de raio 5: 4 vezes 3,14 vezes 25 = 314 centímetros quadrados, o material para revestir a bola inteira. Dobrar o raio quadruplica a área, como em qualquer superfície semelhante.",
     "titulo": "Área da esfera"
    },
    {
     "texto": "V = 4/3 vezes pi vezes r ao cubo. Esfera de raio 3: 4/3 vezes 3,14 vezes 27 = 113,04 centímetros cúbicos. O raio ao cubo faz o volume crescer rápido: dobrar o raio multiplica o volume por 8, fato cobrado em comparação de bolas e tanques.",
     "titulo": "Volume da esfera"
    },
    {
     "texto": "Some a área de todas as faces: cubo de aresta a tem 6 faces de área a ao quadrado, total 6a ao quadrado. Caixa sem tampa tem cinco faces, e é esse detalhe do enunciado que decide a conta: conte as faces que realmente serão revestidas.",
     "titulo": "Área total de sólidos"
    }
   ],
   "fala": [
    "Esfera: área é 4 pi r ao quadrado, volume é 4 terços de pi r ao cubo. O expoente acompanha a dimensão.",
    "Área total é soma das faces. Cubo tem seis faces iguais: seis vezes o lado ao quadrado."
   ],
   "fechamento": "Esfera com r ao quadrado na área e r ao cubo no volume; superfície é soma das faces pedidas.",
   "n": 34,
   "objetivo": "Calcular volume e área da esfera e a área total de sólidos como o cubo.",
   "pegadinhas": [
    "Trocar área por volume da esfera, usando r ao quadrado onde o volume pede r ao cubo, ou o contrário.",
    "Contar seis faces numa caixa sem tampa ou num tanque aberto, somando material que não será usado."
   ],
   "quadro": [
    "Esfera: A = 4·π·r² · V = (4/3)·π·r³",
    "Cubo: área total = 6·a² · volume = a³",
    "Conte as faces pedidas: sem tampa, uma a menos"
   ],
   "tema": "Esfera e área de superfície de sólidos"
  },
  {
   "cai": "Cai em mapa com coordenadas, distância entre cidades no plano e centro de circunferência. Distância entre pontos é Pitágoras com as diferenças das coordenadas.",
   "exemplo": {
    "enunciado": "Qual é a distância entre os pontos (1, 2) e (4, 6) no plano cartesiano?",
    "resolucao": "Diferenças: em x, 4 menos 1 = 3; em y, 6 menos 2 = 4. Distância: raiz de 9 mais 16 = raiz de 25 = 5 unidades. É o terno 3-4-5 outra vez: a geometria analítica é a geometria plana com coordenadas fazendo o papel das medidas."
   },
   "exercicios": [
    {
     "alternativas": [
      "7 unidades",
      "3 unidades",
      "25 unidades",
      "10 unidades",
      "5 unidades"
     ],
     "correta": 4,
     "enunciado": "No plano cartesiano, considere os pontos A de coordenadas (1, 2) e B de coordenadas (4, 6). A distância em linha reta entre esses dois pontos é igual a:",
     "gabarito": "Diferenças: 4 menos 1 = 3 em x e 6 menos 2 = 4 em y. Distância: raiz de 3 ao quadrado mais 4 ao quadrado = raiz de 25 = 5 unidades. Quem marca 7 somou as diferenças; 25 é o quadrado da distância, faltando extrair a raiz quadrada."
    },
    {
     "alternativas": [
      "(10, 14)",
      "(5, 7)",
      "(3, 3)",
      "(6, 7)",
      "(5, 6)"
     ],
     "correta": 1,
     "enunciado": "Um segmento de reta tem extremos nos pontos de coordenadas (2, 4) e (8, 10) no plano cartesiano. As coordenadas do ponto médio desse segmento são:",
     "gabarito": "Ponto médio é a média das coordenadas: ((2 + 8)/2, (4 + 10)/2) = (10/2, 14/2) = (5, 7). Quem marca (10, 14) somou as coordenadas sem dividir por 2; (3, 3) calculou metade das diferenças, e não a média dos extremos do segmento."
    },
    {
     "alternativas": [
      "centro (−3, 2) e raio 5",
      "centro (3, 2) e raio 25",
      "centro (3, −2) e raio 25",
      "centro (3, −2) e raio 5",
      "centro (−3, −2) e raio 10"
     ],
     "correta": 3,
     "enunciado": "Uma circunferência no plano cartesiano tem equação (x menos 3) ao quadrado mais (y mais 2) ao quadrado igual a 25. O centro e o raio dessa circunferência são, respectivamente:",
     "gabarito": "Comparando com (x menos a) ao quadrado mais (y menos b) ao quadrado igual a r ao quadrado: a = 3, b = menos 2 e r ao quadrado = 25, logo r = 5. Quem marca raio 25 esqueceu a raiz; o sinal do centro em y é o contrário do que aparece na equação."
    }
   ],
   "explicacao": [
    {
     "texto": "Entre (x1, y1) e (x2, y2), a distância é a raiz quadrada de (x2 menos x1) ao quadrado mais (y2 menos y1) ao quadrado. É Pitágoras aplicado às diferenças horizontais e verticais entre os pontos do plano cartesiano.",
     "titulo": "Distância entre dois pontos"
    },
    {
     "texto": "O ponto médio do segmento tem coordenadas iguais às médias das coordenadas dos extremos. Entre (2, 4) e (8, 10), o ponto médio é ((2+8)/2, (4+10)/2) = (5, 7). É a mesma ideia da média aritmética aplicada a cada eixo separadamente.",
     "titulo": "Ponto médio"
    },
    {
     "texto": "A equação (x menos a) ao quadrado mais (y menos b) ao quadrado igual a r ao quadrado descreve circunferência de centro (a, b) e raio r. Atenção ao sinal: (y mais 2) ao quadrado significa centro com ordenada menos 2, porque a forma é y menos b.",
     "titulo": "Circunferência no plano"
    }
   ],
   "fala": [
    "Distância entre pontos é hipotenusa: diferenças em x e em y são os catetos do triângulo escondido.",
    "Ponto médio é média das coordenadas: soma os x e divide por 2, soma os y e divide por 2."
   ],
   "fechamento": "Diferenças viram catetos, ponto médio é média e centro se lê com o sinal trocado.",
   "n": 35,
   "objetivo": "Calcular distância entre pontos, ponto médio de segmento e ler centro e raio na equação da circunferência.",
   "pegadinhas": [
    "Somar as diferenças em vez de aplicar Pitágoras: distância entre (1, 2) e (4, 6) é 5, e não 7.",
    "Ler o centro da circunferência com o sinal trocado: (x menos 3) indica centro em 3, e (y mais 2), centro em menos 2."
   ],
   "quadro": [
    "Distância: √[(Δx)² + (Δy)²]",
    "Ponto médio: média das coordenadas",
    "(x−a)² + (y−b)² = r² → centro (a, b), raio r"
   ],
   "tema": "Geometria analítica: distância e ponto médio"
  },
  {
   "cai": "Cai como gráfico de função afim com coordenadas, taxa de variação entre dois pontos e retas paralelas. Coeficiente angular é a inclinação: quanto y sobe para cada unidade de x.",
   "exemplo": {
    "enunciado": "Uma reta passa pelos pontos (1, 3) e (4, 9). Qual é sua equação?",
    "resolucao": "Inclinação: (9 menos 3)/(4 menos 1) = 6/3 = 2. Equação: y = 2x + b; usando o ponto (1, 3): 3 = 2 + b, logo b = 1 e a reta é y = 2x + 1. Confira no outro ponto: 2 vezes 4 + 1 = 9, como devia ser."
   },
   "exercicios": [
    {
     "alternativas": [
      "3",
      "6",
      "2",
      "1",
      "1/3"
     ],
     "correta": 2,
     "enunciado": "Uma reta no plano cartesiano passa pelos pontos de coordenadas (0, 2) e (3, 8). O coeficiente angular dessa reta, que mede sua inclinação, é igual a:",
     "gabarito": "Coeficiente angular: variação de y sobre variação de x = (8 menos 2)/(3 menos 0) = 6/3 = 2. Quem marca 1/3 inverteu a fração; 6 é apenas a variação de y, sem dividir pela variação de x entre os dois pontos dados da reta."
    },
    {
     "alternativas": [
      "9",
      "7",
      "8",
      "10",
      "12"
     ],
     "correta": 0,
     "enunciado": "Considere a reta de equação y igual a 2x mais 1 no plano cartesiano. Quando x assume o valor 4, o valor correspondente de y sobre essa reta é igual a:",
     "gabarito": "Substitua x = 4 na equação: y = 2 vezes 4 mais 1 = 8 mais 1 = 9. Quem marca 8 esqueceu o termo independente; 7 subtrairia o 1 em vez de somar, trocando o sinal do coeficiente linear da equação da reta apresentada."
    },
    {
     "alternativas": [
      "y = −3x + 2",
      "y = 2x + 3",
      "y = (1/3)x + 2",
      "y = 3y + 2",
      "y = 3x − 5"
     ],
     "correta": 4,
     "enunciado": "Considere a reta de equação y igual a 3x mais 2 no plano cartesiano. Uma reta paralela a ela, passando por outro ponto do plano, pode ter equação:",
     "gabarito": "Retas paralelas têm o mesmo coeficiente angular: a dada tem inclinação 3, logo a paralela também tem inclinação 3, mudando só o termo independente, como em y = 3x menos 5. Inclinação menos 1/3 seria perpendicular, e menos 3 inverteria o sentido da reta."
    }
   ],
   "explicacao": [
    {
     "texto": "Entre dois pontos, m = (y2 menos y1) dividido por (x2 menos x1). Reta por (0, 2) e (3, 8): m = 6/3 = 2, ou seja, y sobe 2 para cada 1 que x avança. É exatamente o coeficiente a da função afim, lido agora entre pontos do gráfico.",
     "titulo": "Coeficiente angular"
    },
    {
     "texto": "Na forma y = m·x + b, o b é onde a reta corta o eixo vertical. Conhecidos m e um ponto, substitua o ponto para achar b. Reta de inclinação 2 passando por (0, 1) é y = 2x + 1, e em x = 4 vale y = 9.",
     "titulo": "Equação da reta"
    },
    {
     "texto": "Retas paralelas têm coeficientes angulares iguais. Retas perpendiculares têm coeficientes cujo produto é menos 1: inclinação 2 é perpendicular a inclinação menos 1/2. Em questão de gráfico, compare inclinações antes de montar qualquer equação completa.",
     "titulo": "Paralelas e perpendiculares"
    }
   ],
   "fala": [
    "Coeficiente angular é subida sobre avanço: variação de y dividida pela variação de x entre dois pontos.",
    "Retas paralelas têm o mesmo coeficiente angular. É a mesma inclinação, só muda onde cruzam o eixo."
   ],
   "fechamento": "Inclinação é Δy sobre Δx; paralela mantém a inclinação e muda o corte no eixo.",
   "n": 36,
   "objetivo": "Calcular coeficiente angular, montar a equação da reta e reconhecer retas paralelas e perpendiculares.",
   "pegadinhas": [
    "Inverter a fração do coeficiente angular, dividindo a variação de x pela de y e obtendo a inclinação trocada.",
    "Confundir o b da equação com o valor de y num ponto qualquer: b é só o corte no eixo vertical, em x igual a zero."
   ],
   "quadro": [
    "m = Δy ÷ Δx",
    "y = m·x + b  (b = corte no eixo y)",
    "Paralelas: m iguais · Perpendiculares: produto −1"
   ],
   "tema": "Reta no plano: coeficiente angular e equação"
  },
  {
   "cai": "Cai em pesquisa com dois gostos, alunos que fazem duas atividades e quem não faz nenhuma. O diagrama de Venn organiza a contagem e a interseção é o centro da questão.",
   "exemplo": {
    "enunciado": "Numa turma de 40 alunos, 25 gostam de futebol, 20 de vôlei e 10 dos dois. Quantos não gostam de nenhum?",
    "resolucao": "União: 25 + 20 menos 10 = 35 alunos gostam de pelo menos um. Nenhum: 40 menos 35 = 5 alunos. Pelo diagrama: só futebol 15, só vôlei 10, os dois 10, somando 35, e restam 5 fora dos círculos. As duas vias têm de fechar o total da turma."
   },
   "exercicios": [
    {
     "alternativas": [
      "0 estudante",
      "20 estudantes",
      "40 estudantes",
      "60 estudantes",
      "80 estudantes"
     ],
     "correta": 1,
     "enunciado": "Numa escola com 100 estudantes, 60 praticam futebol, 40 praticam vôlei e 20 praticam os dois esportes. O número de estudantes que não praticam nenhum desses dois esportes é de:",
     "gabarito": "União: 60 + 40 menos 20 = 80 estudantes praticam pelo menos um esporte. Nenhum: 100 menos 80 = 20 estudantes. Quem marca 0 somou 60 com 40 sem subtrair a interseção, contando duas vezes os 20 que praticam os dois esportes."
    },
    {
     "alternativas": [
      "55",
      "65",
      "15",
      "45",
      "5"
     ],
     "correta": 3,
     "enunciado": "Dois conjuntos A e B têm, respectivamente, 30 e 25 elementos, e a interseção entre eles tem 10 elementos. O número de elementos da união desses dois conjuntos é igual a:",
     "gabarito": "União: n(A) + n(B) menos interseção = 30 + 25 menos 10 = 45 elementos. Quem marca 55 apenas somou os totais, contando duas vezes os 10 elementos comuns; 15 seria o número de elementos que estão só em B, e não na união pedida."
    },
    {
     "alternativas": [
      "65 pessoas",
      "15 pessoas",
      "35 pessoas",
      "50 pessoas",
      "115 pessoas"
     ],
     "correta": 2,
     "enunciado": "Numa pesquisa, 50 pessoas disseram gostar de café e 15 disseram gostar de café e de chá ao mesmo tempo. O número de pessoas que gostam somente de café, e não de chá, é de:",
     "gabarito": "Somente café é o total de café menos quem gosta dos dois: 50 menos 15 = 35 pessoas. Quem marca 50 ignorou a interseção; 65 somaria os dois números dados, como se ninguém estivesse nos dois grupos ao mesmo tempo na pesquisa."
    }
   ],
   "explicacao": [
    {
     "texto": "O número de elementos da união é n(A) + n(B) menos n(A interseção B), porque quem está nos dois foi contado duas vezes. É a mesma regra da probabilidade da união, agora contando pessoas em vez de chances.",
     "titulo": "União e interseção"
    },
    {
     "texto": "Comece pela interseção, no meio. Depois, só A é o total de A menos a interseção, e só B é o total de B menos a interseção. Quem não está em nenhum é o total geral menos todos os que estão em pelo menos um conjunto.",
     "titulo": "Preenchendo o diagrama"
    },
    {
     "texto": "Pelo menos um, só um, nenhum e os dois são regiões diferentes do diagrama. Sublinhar qual região a pergunta pede evita entregar a união quando pediram só A, erro clássico em questão de pesquisa com dois itens.",
     "titulo": "Lendo o enunciado"
    }
   ],
   "fala": [
    "Quem está nos dois conjuntos é contado duas vezes se somarmos os totais. A interseção corrige isso.",
    "Comece o diagrama pelo meio: primeiro a interseção, depois os que estão só em cada conjunto."
   ],
   "fechamento": "Comece pela interseção, subtraia a contagem dupla e confira qual região foi pedida.",
   "n": 37,
   "objetivo": "Contar elementos em uniões, interseções e complementos usando diagramas de Venn.",
   "pegadinhas": [
    "Somar os totais dos dois conjuntos sem subtrair a interseção, contando duas vezes quem está nos dois.",
    "Entregar a união quando a pergunta pede quem está só num conjunto, ou o contrário: confira a região pedida."
   ],
   "quadro": [
    "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
    "Só A = n(A) − interseção",
    "Nenhum = total − união"
   ],
   "tema": "Conjuntos e diagramas: quem está nos dois?"
  },
  {
   "cai": "Cai em tabela de preços por quantidade, estoque por loja e custo total de uma compra. Matriz é tabela organizada, e multiplicar matriz por vetor é somar preço vezes quantidade linha a linha.",
   "exemplo": {
    "enunciado": "Uma loja vende dois produtos a 2 e 3 reais. Um cliente compra 10 do primeiro e 20 do segundo. Qual é o total, em linguagem de matriz?",
    "resolucao": "A linha de preços é 2 e 3, o vetor de quantidades é 10 e 20. O produto é 2 vezes 10 mais 3 vezes 20 = 20 + 60 = 80 reais. Cada parcela é um item da compra: a matriz só organiza a conta que o caixa faria de qualquer jeito."
   },
   "exercicios": [
    {
     "alternativas": [
      "4",
      "3",
      "6",
      "8",
      "10"
     ],
     "correta": 0,
     "enunciado": "Considere as matrizes A, de linhas 1, 2 e 3, 4, e B, de linhas 5, 0 e 1, 2, ambas de ordem 2. Na matriz soma A mais B, o elemento localizado na segunda linha e primeira coluna é igual a:",
     "gabarito": "Na segunda linha e primeira coluna, A tem o elemento 3 e B tem o elemento 1: a soma nessa posição é 3 mais 1 = 4. Quem marca 6 somou os elementos da segunda coluna; posição em matriz se lê linha primeiro, coluna depois, sem trocar a ordem."
    },
    {
     "alternativas": [
      "R$ 50,00",
      "R$ 60,00",
      "R$ 100,00",
      "R$ 600,00",
      "R$ 80,00"
     ],
     "correta": 4,
     "enunciado": "Uma cantina vende suco a 2 reais e sanduíche a 3 reais. Um cliente compra 10 sucos e 20 sanduíches para uma festa. O valor total dessa compra, calculado item a item, é de:",
     "gabarito": "Total: 2 vezes 10 mais 3 vezes 20 = 20 mais 60 = 80 reais, o produto da linha de preços pelo vetor de quantidades. Quem marca 50 somou preços e quantidades sem multiplicar; 600 multiplicou tudo de uma vez, misturando os itens da compra."
    },
    {
     "alternativas": [
      "14",
      "10",
      "5",
      "12",
      "24"
     ],
     "correta": 1,
     "enunciado": "O determinante da matriz de ordem 2 cujas linhas são 3, 1 e 2, 4, calculado como o produto da diagonal principal menos o produto da diagonal secundária, é igual a:",
     "gabarito": "Determinante: 3 vezes 4 menos 1 vezes 2 = 12 menos 2 = 10. Quem marca 14 somou os produtos das diagonais em vez de subtrair o da secundária; 12 é só o produto da diagonal principal, sem completar a definição do determinante."
    }
   ],
   "explicacao": [
    {
     "texto": "Somam-se matrizes de mesmo tamanho elemento a elemento, na mesma posição: o elemento da linha 2, coluna 1 da soma é a soma dos elementos da linha 2, coluna 1 de cada matriz. Posição trocada é o erro típico de quem lê a tabela com pressa.",
     "titulo": "Soma de matrizes"
    },
    {
     "texto": "Cada linha da matriz multiplica o vetor elemento a elemento e soma: linha de preços 2 e 3 com quantidades 10 e 20 dá custo 2 vezes 10 mais 3 vezes 20 = 80. É a conta da compra inteira organizada em tabela, muito cobrada com estoque e cardápio.",
     "titulo": "Produto matriz por vetor"
    },
    {
     "texto": "Para a matriz de linhas a, b e c, d, o determinante é a vezes d menos b vezes c: produto da diagonal principal menos produto da secundária. Determinante zero indica linhas proporcionais, situação que aparece em sistema sem solução única.",
     "titulo": "Determinante de ordem 2"
    }
   ],
   "fala": [
    "Matriz é tabela com endereço: linha e coluna dizem onde cada número mora.",
    "Multiplicar matriz por vetor é, em cada linha, somar produtos: preço vezes quantidade, item a item."
   ],
   "fechamento": "Posição é linha e coluna, produto soma preço vezes quantidade e determinante subtrai as diagonais.",
   "n": 38,
   "objetivo": "Somar matrizes, multiplicar matriz por vetor em contexto de custos e calcular determinante de ordem 2.",
   "pegadinhas": [
    "Somar matrizes em posições trocadas, linha com coluna, embaralhando os dados da tabela original.",
    "No determinante, somar os produtos das diagonais em vez de subtrair o da diagonal secundária."
   ],
   "quadro": [
    "Soma: elemento a elemento, mesma posição",
    "Matriz × vetor: cada linha soma preço × quantidade",
    "det [[a, b], [c, d]] = a·d − b·c"
   ],
   "tema": "Matrizes: tabelas que calculam"
  },
  {
   "cai": "Cai em distância astronômica, tamanho de vírus, velocidade e conversão entre quilômetros, metros e centímetros. Unidade errada derruba questão fácil: converter é parte da matemática da prova.",
   "exemplo": {
    "enunciado": "A distância da Terra ao Sol é de cerca de 150 milhões de quilômetros. Escreva em notação científica, em metros.",
    "resolucao": "150 milhões de quilômetros são 1,5 vezes 10 elevado à oitava quilômetros. Passando para metros, multiplica por 1 000, ou 10 elevado à terceira: 1,5 vezes 10 elevado à décima primeira metros. A notação científica torna comparável um número que, por extenso, ninguém lê sem errar os zeros."
   },
   "exercicios": [
    {
     "alternativas": [
      "250 metros",
      "25 metros",
      "25 000 metros",
      "2 500 metros",
      "0,0025 metro"
     ],
     "correta": 3,
     "enunciado": "Uma trilha de caminhada tem extensão total de 2,5 quilômetros, do início ao mirante no topo do morro. Essa mesma extensão, expressa em metros, corresponde a:",
     "gabarito": "Cada quilômetro tem 1 000 metros: 2,5 vezes 1 000 = 2 500 metros. Quem marca 250 multiplicou por 100, como se fosse conversão de metros para centímetros; 25 000 multiplicaria por 10 000, exagerando um fator 10 na conversão pedida."
    },
    {
     "alternativas": [
      "36 000",
      "3 600",
      "360 000",
      "3 600 000",
      "0,00036"
     ],
     "correta": 2,
     "enunciado": "Um número escrito em notação científica como 3,6 vezes 10 elevado à quinta potência, usado para representar uma grande quantidade de itens, corresponde ao número:",
     "gabarito": "10 elevado à quinta é 100 000, e 3,6 vezes 100 000 = 360 000. Quem marca 36 000 contou um zero a menos no expoente; na notação científica, o expoente positivo indica quantas casas a vírgula anda para a direita ao escrever o número."
    },
    {
     "alternativas": [
      "25 m/s",
      "9 m/s",
      "15 m/s",
      "324 m/s",
      "36 m/s"
     ],
     "correta": 0,
     "enunciado": "Um carro trafega numa rodovia a 90 quilômetros por hora, velocidade constante. Essa mesma velocidade, expressa em metros por segundo, corresponde a:",
     "gabarito": "Para converter km/h em m/s, divide-se por 3,6: 90 dividido por 3,6 = 25 metros por segundo. Quem marca 324 multiplicou por 3,6, fazendo a conversão no sentido contrário; 36 m/s corresponderia a uma velocidade de quase 130 quilômetros por hora."
    }
   ],
   "explicacao": [
    {
     "texto": "Quilômetro, metro, centímetro e milímetro diferem por fatores de 10, 100 e 1 000: 1 km = 1 000 m, 1 m = 100 cm. Em área, o fator vai ao quadrado: 1 metro quadrado são 10 000 centímetros quadrados. Em volume, ao cubo: 1 metro cúbico são 1 000 litros.",
     "titulo": "Escada das unidades"
    },
    {
     "texto": "Para passar de km/h para m/s, divida por 3,6; para o caminho inverso, multiplique por 3,6. Assim, 90 km/h são 25 m/s, e 10 m/s são 36 km/h. A prova mistura as unidades de propósito em questões de trânsito e de esporte.",
     "titulo": "Velocidade: km/h e m/s"
    },
    {
     "texto": "Escreva o número como mantissa entre 1 e 10 vezes potência de 10: 360 000 é 3,6 vezes 10 elevado à quinta; 0,00025 é 2,5 vezes 10 elevado a menos 4. Multiplicar soma os expoentes, dividir subtrai, e a mantissa se ajusta no fim para ficar entre 1 e 10.",
     "titulo": "Notação científica"
    }
   ],
   "fala": [
    "Converter unidade é multiplicar ou dividir por potências de 10, conforme a escada das medidas.",
    "Notação científica é um número entre 1 e 10 vezes potência de 10. É o formato dos números enormes e dos minúsculos."
   ],
   "fechamento": "Fator ao quadrado em área, ao cubo em volume, 3,6 na velocidade e mantissa entre 1 e 10.",
   "n": 39,
   "objetivo": "Converter unidades de comprimento, área, volume e velocidade e operar com notação científica.",
   "pegadinhas": [
    "Converter área e volume com o fator linear: metro quadrado para centímetro quadrado multiplica por 10 000, e não por 100.",
    "Deixar a mantissa fora do intervalo entre 1 e 10, como 36 vezes 10 elevado à quarta em vez de 3,6 vezes 10 elevado à quinta."
   ],
   "quadro": [
    "1 km = 1 000 m · 1 m = 100 cm · 1 m² = 10 000 cm²",
    "km/h → m/s: ÷ 3,6 · m/s → km/h: × 3,6",
    "Notação: mantissa entre 1 e 10 × 10^expoente"
   ],
   "tema": "Unidades de medida e notação científica"
  },
  {
   "cai": "A prova inteira cobra o mesmo gesto: ler a situação, identificar a grandeza e só então escolher a conta. Esta aula amarra porcentagem, função, gráfico e unidade num único método de ataque.",
   "exemplo": {
    "enunciado": "Uma conta de luz cobra 0,80 real por quilowatt-hora mais taxa fixa de 20 reais. Quanto paga quem consumiu 150 quilowatt-hora?",
    "resolucao": "É função afim: total = 20 + 0,80 vezes 150 = 20 + 120 = 140 reais. Estimativa prévia: 150 vezes 0,80 fica perto de 120, mais a taxa, perto de 140. Alternativas como 120 esquecem a taxa fixa, e 1 200 erram a casa decimal do preço unitário."
   },
   "exercicios": [
    {
     "alternativas": [
      "R$ 120,00",
      "R$ 170,00",
      "R$ 130,00",
      "R$ 1 200,00",
      "R$ 140,00"
     ],
     "correta": 4,
     "enunciado": "Uma conta de energia elétrica cobra 0,80 real por quilowatt-hora consumido, mais uma taxa fixa mensal de 20 reais. Uma residência que consumiu 150 quilowatt-hora no mês pagará, nessa conta, o valor de:",
     "gabarito": "Total: taxa fixa mais consumo vezes preço unitário = 20 mais 0,80 vezes 150 = 20 mais 120 = 140 reais. Quem marca 120 esqueceu a taxa fixa; 1 200 errou a casa decimal do preço por quilowatt-hora ao montar a multiplicação do consumo."
    },
    {
     "alternativas": [
      "R$ 200,00",
      "R$ 180,00",
      "R$ 540,00",
      "R$ 160,00",
      "R$ 1 620,00"
     ],
     "correta": 1,
     "enunciado": "Um produto de 600 reais é vendido com 10 por cento de desconto e o valor final pode ser dividido em 3 parcelas iguais, sem juros. O valor de cada uma dessas parcelas será de:",
     "gabarito": "Com o desconto: 600 vezes 0,90 = 540 reais. Dividindo em 3 parcelas iguais: 540 dividido por 3 = 180 reais por parcela. Quem marca 200 dividiu o preço sem desconto; 540 é o valor total já descontado, e não o valor de cada parcela da compra."
    },
    {
     "alternativas": [
      "20%",
      "80%",
      "125%",
      "25%",
      "200%"
     ],
     "correta": 3,
     "enunciado": "A produção mensal de uma fábrica passou de 80 toneladas num mês para 100 toneladas no mês seguinte, após a instalação de uma máquina nova. O aumento percentual dessa produção mensal foi de:",
     "gabarito": "O aumento absoluto é 100 menos 80 = 20 toneladas. Em porcentagem sobre o valor inicial: 20 dividido por 80 = 0,25, ou seja, 25 por cento. Quem marca 20 por cento confundiu o aumento absoluto com a taxa; 125 por cento é a razão entre o valor final e o inicial."
    }
   ],
   "explicacao": [
    {
     "texto": "Sublinhe o que a questão pede, com a unidade da resposta. Liste os dados úteis e descarte os de enfeite. Nomeie o tema: porcentagem, proporção, função, área. Só então monte a conta. Quem começa calculando sem nomear o tema costuma resolver a questão errada com capricho.",
     "titulo": "O método de ataque"
    },
    {
     "texto": "Antes do resultado exato, estime a ordem de grandeza: desconto de 10 por cento em 600 fica perto de 540, nunca 60 nem 5 400. Depois da conta, confira unidade, sinal e plausibilidade no contexto. Estimativa elimina metade das alternativas sem conta nenhuma.",
     "titulo": "Estimativa e conferência"
    },
    {
     "texto": "Questão travada por mais de três minutos deve ser marcada e revisitada no fim: a prova premia quem colhe primeiro as questões do seu nível. Comece pelas de leitura direta, porcentagem, gráfico e proporção, que pagam o mesmo ponto das mais longas.",
     "titulo": "Gerenciando o tempo"
    }
   ],
   "fala": [
    "Questão do ENEM se resolve em três tempos: o que se pede, quais dados servem e qual conta liga os dois.",
    "Alternativa também é informação: se os valores são parecidos, a diferença entre eles denuncia o erro que a prova espera."
   ],
   "fechamento": "Ler, nomear o tema, estimar e só então calcular: o método vale para a prova inteira.",
   "n": 40,
   "objetivo": "Aplicar um método de leitura e resolução a questões mistas de matemática aplicada no estilo da prova.",
   "pegadinhas": [
    "Começar a conta sem sublinhar o que foi pedido, entregando o desconto quando pediram o preço final, ou o volume quando pediram litros.",
    "Gastar dez minutos numa questão só e deixar três fáceis em branco no fim da prova por falta de tempo."
   ],
   "quadro": [
    "Pedir → dados úteis → tema → conta",
    "Estime a ordem de grandeza antes de calcular",
    "Confira unidade e plausibilidade no fim"
   ],
   "tema": "Revisão: interpretar antes de calcular"
  }
 ],
 "blocos": [
  {
   "aulas": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8
   ],
   "titulo": "Matemática do dia a dia: proporção, porcentagem e dinheiro"
  },
  {
   "aulas": [
    9,
    10,
    11,
    12,
    13,
    14
   ],
   "titulo": "Dados, chance e contagem"
  },
  {
   "aulas": [
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22
   ],
   "titulo": "Sequências, funções e álgebra"
  },
  {
   "aulas": [
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30
   ],
   "titulo": "Geometria plana e trigonometria"
  },
  {
   "aulas": [
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40
   ],
   "titulo": "Geometria espacial, analítica e reta final"
  }
 ]
};
