// Avaliação — App Professor Cansado
// Banco de questões originais com gabarito comentado, rubricas,
// modelos de recuperação e frases para conselho e relatórios.
// Tuplas compactas são expandidas para os objetos do contrato:
// questoes {id,materia,etapa,ano,bncc,enunciado,alternativas,correta,gabarito}
window.PACK_CONTEUDO = window.PACK_CONTEUDO || {};
(function () {
  "use strict";
  const Q = [
    // ---------- Fundamental I · Língua Portuguesa ----------
    ["fi-lp-01","Língua Portuguesa","fi","3º ano","EF15LP03","Leia: “Marina guardou a chave dentro da caixa azul, em cima da estante.” Onde Marina guardou a chave?",["Embaixo da estante","Dentro da caixa azul","Na mochila da escola","Atrás da porta"],1,"A informação está explícita no texto: a chave ficou dentro da caixa azul, que estava em cima da estante."],
    ["fi-lp-02","Língua Portuguesa","fi","4º ano","EF15LP05","“O céu escureceu de repente e João correu para recolher a roupa do varal.” O que podemos concluir?",["João não gosta de roupa limpa","Provavelmente vai chover","O varal quebrou","João estava com pressa de sair"],1,"O céu escurecendo indica chuva chegando; por isso João recolhe a roupa. É uma informação implícita, deduzida das pistas."],
    ["fi-lp-03","Língua Portuguesa","fi","5º ano","EF35LP03","Leia: “Separar o lixo ajuda a cidade. O papel, o vidro e o plástico podem virar produtos novos, e menos lixo vai para os aterros.” Qual é a ideia central do texto?",["Aterros são lugares grandes","Separar o lixo traz benefícios para a cidade e para o ambiente","Vidro é o material mais importante","Toda cidade tem coleta seletiva"],1,"Todas as frases do parágrafo sustentam a mesma ideia: separar o lixo é bom porque permite reciclar e reduz o lixo nos aterros."],
    ["fi-lp-04","Língua Portuguesa","fi","3º ano","EF15LP06","Um texto com lista de ingredientes e modo de preparo é, principalmente:",["Um poema","Uma notícia","Uma receita","Um bilhete"],2,"Ingredientes + modo de preparo são as marcas típicas do gênero receita, que ensina a fazer algo passo a passo."],
    ["fi-lp-05","Língua Portuguesa","fi","4º ano","EF35LP05","Na frase “Sentamos no banco da praça para conversar”, a palavra “banco” significa:",["Lugar onde guardamos dinheiro","Assento comprido para sentar","Grupo de peixes","Mesa de trabalho"],1,"O sentido depende do contexto: na praça, banco é o assento. A mesma palavra muda de significado conforme a frase."],
    ["fi-lp-06","Língua Portuguesa","fi","5º ano","EF15LP07","Leia os versos: “O rio passa cantando / entre pedras e capim, / leva folhas, leva sonhos, / mas não leva o meu jardim.” O tema do poema é:",["A escola","A natureza e o rio","Uma viagem de ônibus","O trabalho no campo"],1,"Os versos falam do rio, das pedras, do capim e do jardim: o tema é a natureza."],
    ["fi-lp-07","Língua Portuguesa","fi","5º ano","EF35LP09","Em um texto, começar um parágrafo novo serve, principalmente, para:",["Enfeitar a página","Indicar uma ideia ou parte nova do texto","Gastar mais papel","Esconder um erro"],1,"O parágrafo organiza o texto em partes: cada um desenvolve uma ideia, o que facilita a leitura."],
    ["fi-lp-08","Língua Portuguesa","fi","3º ano","EF15LP04","Na frase “Vovó mora numa casinha cheia de flores”, a palavra “casinha” transmite principalmente:",["Medo","Carinho","Pressa","Tristeza"],1,"O diminutivo aqui não indica só tamanho: ele expressa carinho pela casa da avó."],
    ["fi-lp-09","Língua Portuguesa","fi","4º ano","EF35LP07","Qual palavra está escrita corretamente?",["Cabessa","Cabeça","Cabesa","Cabeçsa"],1,"“Cabeça” se escreve com ç. As outras formas não seguem a ortografia da palavra."],
    ["fi-lp-10","Língua Portuguesa","fi","2º ano","EF15LP06","Qual frase faz uma pergunta?",["O gato dormiu no sofá.","Você viu o meu lápis?","Que dia bonito!","Feche a porta, por favor."],1,"A frase interrogativa faz uma pergunta e termina com ponto de interrogação."],
    // ---------- Fundamental I · Matemática ----------
    ["fi-mat-01","Matemática","fi","4º ano","EF04MA09","Uma pizza foi dividida em 4 partes iguais e Ana comeu 3. Que fração da pizza Ana comeu?",["1/4","3/4","4/3","3/1"],1,"O denominador (4) mostra em quantas partes iguais a pizza foi dividida; o numerador (3), quantas partes Ana comeu: 3/4."],
    ["fi-mat-02","Matemática","fi","5º ano","EF05MA03","Quanto é 2/5 de 20 balas?",["4 balas","8 balas","10 balas","12 balas"],1,"Divida 20 por 5 (cada parte vale 4) e pegue 2 partes: 2 × 4 = 8 balas."],
    ["fi-mat-03","Matemática","fi","3º ano","EF03MA06","A professora tem 6 caixas com 8 lápis em cada uma. Quantos lápis há ao todo?",["14","42","48","56"],2,"São 6 grupos de 8: 6 × 8 = 48 lápis."],
    ["fi-mat-04","Matemática","fi","2º ano","EF02MA06","Numa turma há 47 alunos de manhã e 25 à tarde. Quantos alunos há nas duas turmas juntas?",["62","72","82","22"],1,"47 + 25 = 72. Some as dezenas (40 + 20 = 60) e as unidades (7 + 5 = 12): 60 + 12 = 72."],
    ["fi-mat-05","Matemática","fi","5º ano","EF05MA07","Um caderno custa R$ 12,50 e uma caneta, R$ 7,75. Pagando com uma nota de R$ 50, qual é o troco?",["R$ 20,25","R$ 29,75","R$ 30,25","R$ 39,75"],1,"A compra soma 12,50 + 7,75 = 20,25. O troco é 50 − 20,25 = 29,75."],
    ["fi-mat-06","Matemática","fi","5º ano","EF05MA20","Um quadrado tem lado de 7 cm. Qual é o seu perímetro?",["14 cm","21 cm","28 cm","49 cm"],2,"Perímetro é a soma dos lados: 7 + 7 + 7 + 7 = 28 cm. (49 cm seria a área.)"],
    ["fi-mat-07","Matemática","fi","5º ano","EF05MA24","Numa pesquisa, 18 alunos preferem futebol, 12 preferem vôlei e 6 preferem natação. Quantos alunos a mais preferem futebol em relação à natação?",["6","12","24","30"],1,"Compare futebol e natação: 18 − 6 = 12. Logo, 12 alunos a mais preferem futebol."],
    ["fi-mat-08","Matemática","fi","3º ano","EF03MA06","36 balas serão divididas igualmente entre 4 crianças. Quantas balas cada uma recebe?",["8","9","12","32"],1,"36 ÷ 4 = 9 balas para cada criança."],
    ["fi-mat-09","Matemática","fi","5º ano","EF05MA04","Qual fração é equivalente a 2/3?",["3/4","4/6","2/6","5/3"],1,"Multiplicando numerador e denominador por 2: 2/3 = 4/6. O valor não muda."],
    ["fi-mat-10","Matemática","fi","4º ano","EF04MA05","Para calcular 25 × 16 de cabeça, um caminho esperto é:",["25 × 10 + 6","100 × 4, porque 25 × 4 = 100 e 16 = 4 × 4","25 + 16 + 25","16 × 16 + 25"],1,"Como 16 = 4 × 4, então 25 × 16 = (25 × 4) × 4 = 100 × 4 = 400. Usar propriedades facilita o cálculo mental."],
    ["fi-mat-11","Matemática","fi","5º ano","EF05MA12","3 cadernos custam R$ 18. Mantendo o mesmo preço, quanto custam 5 cadernos?",["R$ 20","R$ 25","R$ 30","R$ 36"],2,"Cada caderno custa 18 ÷ 3 = 6 reais. Cinco cadernos: 5 × 6 = 30 reais."],
    ["fi-mat-12","Matemática","fi","2º ano","EF02MA01","Qual é o maior número?",["409","490","904","94"],2,"Compare primeiro a centena: 904 tem 9 centenas, mais que 490 e 409 (4 centenas) e que 94 (nenhuma centena)."],
    // ---------- Fundamental I · Ciências ----------
    ["fi-ci-01","Ciências","fi","3º ano","EF03CI04","O morcego voa, mas não é uma ave. Ele é um mamífero porque:",["Tem asas","Nasce de ovo","Mama quando filhote e tem pelos","Voa à noite"],2,"Mamíferos mamam quando filhotes e têm pelos no corpo. Voar não é exclusividade das aves."],
    ["fi-ci-02","Ciências","fi","4º ano","EF04CI04","Na cadeia capim → gafanhoto → sapo, quem é o produtor, isto é, quem produz o próprio alimento?",["O gafanhoto","O sapo","O capim","Nenhum deles"],2,"As plantas produzem o próprio alimento pela fotossíntese; os animais dependem delas direta ou indiretamente."],
    ["fi-ci-03","Ciências","fi","5º ano","EF05CI02","A roupa molhada seca no varal porque a água:",["Congela","Evapora, virando vapor","Derrete","Vira gelo"],1,"A água líquida da roupa passa para o estado gasoso (evaporação) e se mistura ao ar."],
    ["fi-ci-04","Ciências","fi","2º ano","EF02CI01","Para fazer uma panela que vai ao fogo, o material mais adequado é:",["Papel","Metal","Tecido","Plástico fino"],1,"O metal resiste ao calor e conduz bem a temperatura para cozinhar; papel e tecido queimariam."],
    ["fi-ci-05","Ciências","fi","4º ano","EF04CI07","O dia e a noite acontecem porque:",["O Sol gira ao redor da Terra","A Terra gira em torno do próprio eixo","A Lua cobre o Sol toda noite","As nuvens escondem o Sol"],1,"A rotação da Terra faz cada lugar passar pela parte iluminada (dia) e pela parte escura (noite)."],
    ["fi-ci-06","Ciências","fi","5º ano","EF05CI07","A função principal do coração é:",["Produzir sangue","Bombear o sangue pelo corpo","Filtrar o ar","Guardar oxigênio"],1,"O coração funciona como uma bomba que empurra o sangue para todo o corpo, levando oxigênio e nutrientes."],
    ["fi-ci-07","Ciências","fi","3º ano","EF03CI09","Para uma planta crescer bem no vaso, além de luz, ela precisa de:",["Areia seca apenas","Solo com nutrientes e água","Pedras grandes","Sombra o dia todo"],1,"O solo fornece nutrientes e sustenta a planta; a água é essencial para suas funções."],
    ["fi-ci-08","Ciências","fi","5º ano","EF05CI05","Qual atitude ajuda a cuidar da água?",["Deixar a torneira aberta escovando os dentes","Consertar vazamentos e fechar a torneira ao escovar os dentes","Lavar a calçada com mangueira todo dia","Tomar banhos cada vez mais longos"],1,"Fechar a torneira e consertar vazamentos economizam água sem perder higiene."],
    // ---------- Fundamental I · História ----------
    ["fi-hi-01","História","fi","3º ano","EF03HI01","A população brasileira se formou, principalmente, a partir de quais povos?",["Apenas europeus","Indígenas, africanos e europeus","Apenas indígenas","Apenas africanos"],1,"O Brasil se formou do encontro — muitas vezes violento — de povos indígenas, africanos trazidos à força e europeus colonizadores."],
    ["fi-hi-02","História","fi","5º ano","EF05HI10","Uma festa popular tradicional de uma cidade é um exemplo de patrimônio:",["Material, porque é um prédio","Imaterial, porque é um costume passado de geração em geração","Natural, porque vem da natureza","Particular, porque pertence a uma pessoa"],1,"Patrimônio imaterial são costumes, festas, músicas e saberes transmitidos entre gerações."],
    ["fi-hi-03","História","fi","4º ano","EF04HI01","Uma fotografia antiga da escola pode ajudar o historiador a saber:",["O futuro da escola","Como eram as roupas, o prédio e as pessoas naquela época","A nota dos alunos","O que vai acontecer amanhã"],1,"Fotografias são fontes históricas: mostram aspectos do passado que podem ser observados e interpretados."],
    ["fi-hi-04","História","fi","5º ano","EF05HI04","Qual é um direito garantido às crianças no Brasil?",["Trabalhar em vez de estudar","Estudar e brincar com segurança","Votar nas eleições","Dirigir carro"],1,"Crianças têm direito à educação, à saúde, ao lazer e à proteção. Votar e dirigir são direitos de adultos."],
    ["fi-hi-05","História","fi","2º ano","EF02HI01","Quais lugares são espaços de convivência da comunidade?",["Apenas a própria casa","Escola, praça e biblioteca do bairro","Somente o shopping","Nenhum lugar"],1,"Escola, praça e biblioteca são espaços onde as pessoas convivem, aprendem e participam da vida do bairro."],
    // ---------- Fundamental I · Geografia ----------
    ["fi-ge-01","Geografia","fi","4º ano","EF04GE09","Num mapa, a legenda serve para:",["Enfeitar o desenho","Explicar o significado dos símbolos e cores usados","Mostrar o nome do desenhista","Indicar a hora"],1,"A legenda traduz os símbolos do mapa: sem ela, não sabemos o que cada cor e desenho representam."],
    ["fi-ge-02","Geografia","fi","3º ano","EF03GE04","Depois de dias de chuva forte, o rio da cidade encheu. Isso aconteceu porque:",["O rio decidiu crescer","A água da chuva escoou para o rio, aumentando seu volume","O Sol esquentou o rio","As árvores empurraram a água"],1,"A chuva que cai na região escoa para córregos e rios, elevando o nível da água."],
    ["fi-ge-03","Geografia","fi","5º ano","EF05GE07","Jogar lixo no córrego do bairro causa, principalmente:",["Água mais limpa","Poluição, mau cheiro e risco de enchente e doenças","Mais peixes","Chuva mais forte"],1,"O lixo polui a água, entope a passagem e favorece doenças e enchentes."],
    ["fi-ge-04","Geografia","fi","4º ano","EF04GE10","Para transportar muita carga por uma distância longa dentro do país, um meio adequado é:",["Bicicleta","Trem ou caminhão","Patinete","Carrinho de mão"],1,"Trens e caminhões carregam grandes quantidades por longas distâncias."],
    ["fi-ge-05","Geografia","fi","1º ano","EF01GE01","Para explicar onde fica a escola, um ponto de referência útil é:",["“Fica longe”","“Fica ao lado da padaria, em frente à praça”","“Fica num lugar bonito”","“Fica aqui”"],1,"Pontos de referência conhecidos (padaria, praça) ajudam a localizar lugares no espaço."],
    // ---------- Fundamental I · Arte ----------
    ["fi-ar-01","Arte","fi","3º ano","EF15AR02","Quais são elementos das artes visuais?",["Ponto, linha, forma e cor","Apenas o lápis","Som e silêncio","Palco e figurino"],0,"Ponto, linha, forma, cor, espaço e movimento são elementos constitutivos das artes visuais."],
    ["fi-ar-02","Arte","fi","4º ano","EF15AR14","O que diferencia o som de um violão do som de uma flauta, mesmo tocando a mesma nota?",["A altura","O timbre","O ritmo","A duração"],1,"Timbre é a “cor” do som: é o que permite reconhecer qual instrumento está tocando."],
    ["fi-ar-03","Arte","fi","2º ano","EF15AR01","Pintura, escultura e desenho são formas de:",["Artes visuais","Dança","Teatro","Música"],0,"São linguagens das artes visuais, apreciadas principalmente pelo olhar."],
    ["fi-ar-04","Arte","fi","5º ano","EF15AR25","Valorizar o patrimônio cultural de um lugar significa:",["Esconder as festas e obras antigas","Conhecer, respeitar e ajudar a preservar suas artes, festas e histórias","Trocar tudo por coisas novas","Guardar tudo só para si"],1,"Patrimônio cultural se preserva conhecendo, respeitando e transmitindo às próximas gerações."],
    // ---------- Fundamental II · Língua Portuguesa ----------
    ["fii-lp-01","Língua Portuguesa","fii","7º ano","EF67LP05","Num artigo de opinião, a tese é:",["O título do texto","A posição defendida pelo autor","Um exemplo qualquer","A última frase, sempre"],1,"A tese é o ponto de vista que o autor defende ao longo do texto, sustentado por argumentos."],
    ["fii-lp-02","Língua Portuguesa","fii","8º ano","EF69LP06","“Que maravilha: o ônibus quebrou bem no dia da prova!” Nessa frase, há principalmente:",["Elogio sincero","Ironia","Comparação","Exagero numérico"],1,"O falante diz o contrário do que sente: é ironia, recurso que produz efeito de crítica ou humor."],
    ["fii-lp-03","Língua Portuguesa","fii","9º ano","EF89LP03","Duas notícias sobre o mesmo fato podem apresentar posicionamentos diferentes porque:",["Uma delas é sempre falsa","Cada veículo seleciona fatos, palavras e fontes conforme sua linha editorial","Notícia não tem autor","O fato muda de um jornal para outro"],1,"A seleção de informações e de palavras revela posicionamento; comparar fontes ajuda a ler criticamente."],
    ["fii-lp-04","Língua Portuguesa","fii","7º ano","EF67LP17","Em “Ele tem um coração de pedra”, a expressão está em sentido:",["Literal, de pedra de verdade","Figurado, indicando frieza e insensibilidade","Técnico, de medicina","Antigo, sem uso hoje"],1,"É linguagem conotativa/figurada: “coração de pedra” significa pessoa insensível."],
    ["fii-lp-05","Língua Portuguesa","fii","8º ano","EF69LP14","“Ana chegou cedo. Ela trouxe os livros.” A palavra “Ela” serve para:",["Começar um assunto novo","Retomar “Ana”, evitando repetição e ligando as frases","Indicar dúvida","Substituir os livros"],1,"Pronomes retomam termos já citados e garantem coesão, a ligação entre as partes do texto."],
    ["fii-lp-06","Língua Portuguesa","fii","9º ano","EF89LP32","Qual palavra está grafada corretamente?",["Excessão","Exceção","Eceção","Exessão"],1,"“Exceção” se escreve com “xc” e “ç”."],
    ["fii-lp-07","Língua Portuguesa","fii","6º ano","EF67LP33","Em qual frase a vírgula está usada para separar o vocativo (quem é chamado)?",["Comprei pão, leite e queijo.","Maria, venha cá um instante.","Ontem, fomos ao parque.","Ele correu, mas não alcançou."],1,"“Maria” é a pessoa chamada (vocativo) e vem separada por vírgula."],
    ["fii-lp-08","Língua Portuguesa","fii","8º ano","EF69LP18","Numa charge, o desenho e o texto curto funcionam:",["Separados, sem relação","Juntos: um completa e reforça o sentido do outro","O desenho é só enfeite","O texto anula o desenho"],1,"Em textos multissemióticos, imagem e palavra constroem o sentido em conjunto."],
    ["fii-lp-09","Língua Portuguesa","fii","9º ano","EF89LP05","Uma propaganda mostra uma família sorrindo num carro novo, sem falar de preço nem de consumo. O efeito principal buscado é:",["Informar dados técnicos","Associar o produto a felicidade e sucesso","Explicar como o carro funciona","Comparar marcas"],1,"A imagem vende uma emoção associada ao produto, não informações técnicas sobre ele."],
    ["fii-lp-10","Língua Portuguesa","fii","7º ano","EF67LP28","A crônica é um gênero que, em geral:",["Conta fatos do cotidiano com linguagem leve e olhar pessoal","Apresenta apenas dados científicos","É escrita só em versos","Serve para dar ordens"],0,"A crônica parte de cenas do dia a dia e as comenta com humor, crítica ou lirismo."],
    // ---------- Fundamental II · Matemática ----------
    ["fii-mat-01","Matemática","fii","6º ano","EF06MA07","Qual fração é maior: 3/5 ou 2/3?",["3/5","2/3","São iguais","Não dá para comparar"],1,"Com denominador 15: 3/5 = 9/15 e 2/3 = 10/15. Logo, 2/3 é maior."],
    ["fii-mat-02","Matemática","fii","7º ano","EF07MA02","Quanto é 15% de R$ 200?",["R$ 15","R$ 30","R$ 45","R$ 115"],1,"15% de 200 = 0,15 × 200 = 30 reais."],
    ["fii-mat-03","Matemática","fii","7º ano","EF07MA04","De madrugada fez −5 °C e, ao meio-dia, a temperatura subiu 8 graus. Qual foi a temperatura ao meio-dia?",["−13 °C","−3 °C","3 °C","13 °C"],2,"−5 + 8 = 3 °C. Na reta numérica, partir do −5 e andar 8 para a direita chega ao 3."],
    ["fii-mat-04","Matemática","fii","8º ano","EF08MA06","Se x = 4, qual é o valor de 2x + 3?",["9","11","14","24"],1,"Substituindo: 2 × 4 + 3 = 8 + 3 = 11."],
    ["fii-mat-05","Matemática","fii","9º ano","EF09MA06","Numa corrida de táxi, o preço depende da distância percorrida. Nessa relação, a distância é:",["A variável dependente","A variável independente, pois o preço varia em função dela","Uma constante","O resultado final"],1,"O preço (dependente) muda conforme a distância (independente): preço é função da distância."],
    ["fii-mat-06","Matemática","fii","6º ano","EF06MA13","Uma camisa de R$ 80 está com 25% de desconto. Qual é o preço final?",["R$ 20","R$ 55","R$ 60","R$ 75"],2,"O desconto é 25% de 80 = 20. Preço final: 80 − 20 = 60 reais."],
    ["fii-mat-07","Matemática","fii","8º ano","EF08MA17","Um triângulo retângulo tem catetos de 6 cm e 8 cm. A hipotenusa mede:",["10 cm","12 cm","14 cm","48 cm"],0,"Pelo teorema de Pitágoras: 6² + 8² = 36 + 64 = 100, e √100 = 10 cm."],
    ["fii-mat-08","Matemática","fii","7º ano","EF07MA17","3 torneiras iguais enchem uma caixa em 12 horas. Com 4 torneiras iguais, o tempo será de:",["16 horas","12 horas","9 horas","6 horas"],2,"É proporção inversa: mais torneiras, menos tempo. 3 × 12 = 36; 36 ÷ 4 = 9 horas."],
    ["fii-mat-09","Matemática","fii","9º ano","EF09MA05","Um produto de R$ 100 sobe 10% e depois cai 10%. O preço final é:",["R$ 100","R$ 99","R$ 101","R$ 90"],1,"Sobe para 110; a queda de 10% é sobre 110, ou seja, 11. Preço final: 110 − 11 = 99. Percentuais sucessivos não se anulam."],
    ["fii-mat-10","Matemática","fii","6º ano","EF06MA30","Ao lançar um dado comum, qual é a probabilidade de sair um número par?",["1/6","1/3","1/2","2/3"],2,"Os pares são 2, 4 e 6: 3 casos favoráveis em 6 possíveis, ou seja, 3/6 = 1/2."],
    ["fii-mat-11","Matemática","fii","8º ano","EF08MA25","As notas de um aluno foram 6, 8, 7 e 9. A média é:",["7,0","7,5","8,0","30"],1,"Soma das notas: 6 + 8 + 7 + 9 = 30. Média: 30 ÷ 4 = 7,5."],
    ["fii-mat-12","Matemática","fii","9º ano","EF09MA12","Num mapa de escala 1:50.000, uma distância de 4 cm corresponde, na realidade, a:",["200 m","2 km","20 km","200 km"],1,"4 cm × 50.000 = 200.000 cm = 2.000 m = 2 km."],
    // ---------- Fundamental II · Ciências ----------
    ["fii-ci-01","Ciências","fii","6º ano","EF06CI05","A menor unidade estrutural e funcional dos seres vivos é:",["O tecido","A célula","O órgão","O sistema"],1,"Todos os seres vivos são formados por células, onde ocorrem as funções vitais."],
    ["fii-ci-02","Ciências","fii","6º ano","EF06CI01","Água misturada com óleo forma uma mistura:",["Homogênea, de uma fase só","Heterogênea, pois dá para ver fases separadas","Pura","Gasosa"],1,"Água e óleo não se misturam: veem-se duas fases, logo a mistura é heterogênea."],
    ["fii-ci-03","Ciências","fii","7º ano","EF07CI02","Qual afirmação está correta?",["Calor e temperatura são a mesma coisa","Temperatura mede o grau de agitação das partículas; calor é energia transferida entre corpos","Um corpo “tem calor” guardado","Sensação térmica é medida em litros"],1,"Calor é energia em trânsito, do corpo mais quente para o mais frio; temperatura indica agitação das partículas."],
    ["fii-ci-04","Ciências","fii","7º ano","EF07CI07","O Cerrado brasileiro é caracterizado, principalmente, por:",["Floresta densa e sempre úmida","Vegetação de árvores baixas e retorcidas, com estações seca e chuvosa bem marcadas","Gelo durante todo o ano","Apenas areia e cactos"],1,"O Cerrado tem clima tropical com seca definida e vegetação adaptada ao fogo e à pouca água no solo superficial."],
    ["fii-ci-05","Ciências","fii","8º ano","EF08CI04","Um chuveiro de 4.000 W usado 1 hora por dia consome, em 30 dias:",["40 kWh","120 kWh","400 kWh","4.000 kWh"],1,"4.000 W = 4 kW. Em 30 horas de uso: 4 × 30 = 120 kWh."],
    ["fii-ci-06","Ciências","fii","8º ano","EF08CI07","A polinização é importante para muitas plantas porque:",["Produz folhas novas","Permite a formação de sementes e frutos","Faz a planta crescer mais rápido","Protege do sol"],1,"Com a chegada do pólen à flor, ocorre a fecundação e formam-se sementes e frutos."],
    ["fii-ci-07","Ciências","fii","9º ano","EF09CI09","Nos estudos de Mendel com ervilhas, ele concluiu que as características são transmitidas:",["Pelo sangue apenas","Por fatores hereditários passados dos pais aos filhos","Pelo ambiente, somente","Ao acaso, sem padrão"],1,"Mendel mostrou padrões regulares de herança, base do que hoje chamamos de genes."],
    ["fii-ci-08","Ciências","fii","9º ano","EF09CI14","O movimento da Terra responsável pelas estações do ano é:",["A rotação","A translação, combinada à inclinação do eixo terrestre","O movimento da Lua","A maré"],1,"A translação ao redor do Sol, com o eixo inclinado, muda a incidência de luz em cada hemisfério ao longo do ano."],
    // ---------- Fundamental II · História ----------
    ["fii-hi-01","História","fii","6º ano","EF06HI12","Na democracia da Atenas antiga, quem podia votar?",["Todas as pessoas","Apenas cidadãos homens livres atenienses; mulheres, escravizados e estrangeiros ficavam de fora","Apenas mulheres","Apenas escravizados"],1,"A democracia ateniense era direta, mas excludente: só cidadãos homens livres participavam."],
    ["fii-hi-02","História","fii","7º ano","EF07HI09","Um impacto da conquista europeia da América para os povos indígenas foi:",["Aumento imediato da população indígena","Morte em massa por doenças, guerras e trabalho forçado","Fim de todas as guerras","Troca igualitária de terras"],1,"Doenças trazidas da Europa, violência e exploração dizimaram grande parte das populações originárias."],
    ["fii-hi-03","História","fii","8º ano","EF08HI01","O Iluminismo defendia, principalmente:",["O poder absoluto dos reis","A razão, a ciência e os direitos naturais das pessoas","A proibição de livros","O retorno ao feudalismo"],1,"Pensadores iluministas criticaram o absolutismo e defenderam razão, liberdade e direitos."],
    ["fii-hi-04","História","fii","9º ano","EF09HI01","A Proclamação da República no Brasil ocorreu em:",["1822","1888","1889","1930"],2,"Em 15 de novembro de 1889 foi proclamada a República, encerrando o período monárquico."],
    ["fii-hi-05","História","fii","7º ano","EF07HI03","Reinos africanos como o Mali ficaram conhecidos, entre outros motivos, por:",["Não terem comércio","Controlarem rotas de ouro e sal e centros de estudo como Tombuctu","Serem colônias europeias desde sempre","Não terem cidades"],1,"O Mali prosperou com o comércio transaariano de ouro e sal; Tombuctu foi centro comercial e intelectual."],
    ["fii-hi-06","História","fii","9º ano","EF09HI03","Após a abolição da escravatura em 1888, a população negra no Brasil:",["Recebeu terras e escolas do governo","Ficou sem políticas de integração, enfrentando exclusão do trabalho e da educação","Passou a governar o país","Deixou o Brasil em massa"],1,"A abolição não veio acompanhada de reparação: sem terra, escola ou emprego garantidos, a exclusão continuou."],
    // ---------- Fundamental II · Geografia ----------
    ["fii-ge-01","Geografia","fii","6º ano","EF06GE04","No ciclo da água, a formação das nuvens corresponde à:",["Evaporação","Condensação do vapor de água","Infiltração","Precipitação"],1,"O vapor sobe, esfria e se condensa em gotículas, formando as nuvens."],
    ["fii-ge-02","Geografia","fii","6º ano","EF06GE03","A rotação da Terra dura aproximadamente:",["365 dias","24 horas","30 dias","12 horas"],1,"A Terra gira em torno do próprio eixo em cerca de 24 horas, gerando dia e noite."],
    ["fii-ge-03","Geografia","fii","7º ano","EF07GE04","A população brasileira está mais concentrada:",["No interior da Amazônia","Perto do litoral e nas grandes cidades do Sudeste e Sul","Igualmente por todo o território","Apenas no Centro-Oeste"],1,"A ocupação histórica a partir do litoral e a industrialização concentraram população no litoral e no Sudeste/Sul."],
    ["fii-ge-04","Geografia","fii","8º ano","EF08GE01","Segundo os estudos científicos, a espécie humana surgiu:",["Na Europa","Na África, de onde se dispersou pelo planeta","Na América","Na Ásia Central"],1,"Fósseis e estudos genéticos indicam origem africana e dispersão posterior para os outros continentes."],
    ["fii-ge-05","Geografia","fii","9º ano","EF09GE03","Um motivo comum das migrações atuais é:",["Busca por trabalho e melhores condições de vida","Fuga do inverno em todos os casos","Turismo permanente","Nenhum motivo identificável"],0,"Trabalho, renda, segurança e reunificação familiar estão entre as principais causas migratórias."],
    ["fii-ge-06","Geografia","fii","7º ano","EF07GE06","O consumo exagerado de produtos descartáveis gera, principalmente:",["Menos lixo","Mais resíduos, uso de recursos naturais e poluição","Florestas maiores","Rios mais limpos"],1,"Produzir, transportar e descartar em excesso pressiona recursos naturais e aumenta resíduos e poluição."],
    // ---------- Fundamental II · Língua Inglesa ----------
    ["fii-li-01","Língua Inglesa","fii","6º ano","EF06LI08","Leia: “My garden is small. There are red flowers and a big tree. I water the plants every morning.” O texto fala, principalmente, de:",["Uma escola","Um jardim","Um cachorro","Uma viagem"],1,"“Garden” é jardim; o texto descreve flores, árvore e o cuidado com as plantas."],
    ["fii-li-02","Língua Inglesa","fii","7º ano","EF07LI18","Complete: “Yesterday, she ___ to school by bus.”",["go","goes","went","going"],2,"“Yesterday” indica passado; o passado de “go” é “went”."],
    ["fii-li-03","Língua Inglesa","fii","8º ano","EF08LI09","Leia o aviso: “Library open Monday to Friday, 8 a.m. to 6 p.m.” A biblioteca fecha às:",["8 da manhã","6 da tarde","Meio-dia","10 da noite"],1,"“6 p.m.” significa 6 horas da tarde (18h)."],
    // ---------- Fundamental II · Arte ----------
    ["fii-ar-01","Arte","fii","7º ano","EF69AR01","Ao analisar uma pintura, além do tema, é importante observar:",["Apenas o tamanho da moldura","Cores, composição, técnica e contexto em que foi produzida","Somente o preço","O nome do museu"],1,"Analisar arte envolve elementos visuais, técnica e contexto histórico-cultural da obra."],
    ["fii-ar-02","Arte","fii","6º ano","EF69AR17","Na música, a intensidade de um som indica se ele é:",["Agudo ou grave","Forte ou fraco","Longo ou curto","Rápido ou lento"],1,"Intensidade é o volume (forte/fraco); altura é agudo/grave; duração é longo/curto."],
    ["fii-ar-03","Arte","fii","9º ano","EF69AR08","Numa exposição, o curador é o profissional que:",["Pinta todas as obras","Seleciona e organiza as obras e o sentido da mostra","Vende os ingressos","Limpa a galeria"],1,"A curadoria escolhe obras e constrói o percurso e a narrativa da exposição."],
    // ---------- Ensino Médio · Língua Portuguesa ----------
    ["em-lp-01","Língua Portuguesa","em","3ª série","EM13LP05","Num texto dissertativo-argumentativo, um argumento é forte quando:",["Repete a tese com outras palavras","Apresenta uma razão sustentada por evidência ou repertório pertinente","Usa muitas palavras difíceis","Apela apenas para a emoção do leitor","Cita qualquer autor famoso, mesmo sem relação com o tema"],1,"Argumento forte = razão + sustentação. Repertório só pontua quando é pertinente e costurado ao tema."],
    ["em-lp-02","Língua Portuguesa","em","2ª série","EM13LP02","Quando um texto faz referência a outro texto conhecido do leitor, ocorre:",["Plágio, sempre","Intertextualidade","Coesão referencial","Variação linguística","Ambiguidade"],1,"Intertextualidade é o diálogo entre textos: citação, paródia, alusão, releitura."],
    ["em-lp-03","Língua Portuguesa","em","1ª série","EM13LP06","Trocar “o político declarou” por “o político admitiu” muda o sentido porque “admitiu” sugere:",["Neutralidade total","Que ele reconheceu algo que preferia esconder","Que ele falou em outro idioma","Que a fala foi escrita","Que ele negou tudo"],1,"A escolha lexical carrega posicionamento: “admitir” pressupõe resistência ou culpa reconhecida."],
    ["em-lp-04","Língua Portuguesa","em","3ª série","EM13LP15","Na revisão de uma redação, o procedimento mais produtivo é:",["Reescrever tudo do zero sem reler","Reler verificando tese, progressão dos parágrafos, coesão e norma-padrão, ajustando o necessário","Trocar todas as palavras por sinônimos raros","Apagar a conclusão","Aumentar o número de linhas a qualquer custo"],1,"Revisar é conferir o projeto do texto e a língua, corrigindo com critério — não enfeitar."],
    ["em-lp-05","Língua Portuguesa","em","2ª série","EM13LGG502","Diante de uma notícia viral sem autor nem fonte, a atitude crítica é:",["Compartilhar rápido para alertar","Verificar origem, data, outras fontes e se há evidências antes de compartilhar","Acreditar se tiver muitas curtidas","Acreditar se confirmar o que já penso","Ignorar qualquer notícia"],1,"Checagem de fonte, data e corroboração é o básico da leitura crítica em ambiente digital."],
    ["em-lp-06","Língua Portuguesa","em","3ª série","EM13LP08","Assinale a frase de acordo com a norma-padrão:",["Fazem dois anos que ele saiu.","Faz dois anos que ele saiu.","Houveram muitos problemas.","Existia muitos alunos na sala.","Chegaram o professor e os alunos atrasado."],1,"O verbo “fazer” indicando tempo decorrido é impessoal: “faz dois anos”. “Haver” existencial também é impessoal (“houve problemas”)."],
    ["em-lp-07","Língua Portuguesa","em","1ª série","EM13LP03","Dois textos sobre o mesmo tema podem divergir principalmente porque:",["Um deles não tem tema","Adotam pontos de vista e seleções de argumentos diferentes","Textos não transmitem opinião","O tema muda sozinho","Um é sempre mais longo"],1,"Mesmo tema, olhares distintos: a divergência está no posicionamento e nos argumentos escolhidos."],
    ["em-lp-08","Língua Portuguesa","em","2ª série","EM13LGG203","Ler um romance do século XIX hoje exige considerar que:",["A língua e os costumes da época eram outros, o que afeta a interpretação","O texto foi escrito para leitores atuais","Obras antigas não têm relação com o presente","Só importa a opinião do professor","O autor pensava exatamente como nós"],0,"Contexto histórico, língua e valores da época fazem parte da leitura literária."],
    // ---------- Ensino Médio · Matemática ----------
    ["em-mat-01","Matemática","em","1ª série","EM13MAT101","Um capital de R$ 1.000 aplicado a juros simples de 2% ao mês rende, em 3 meses, um montante de:",["R$ 1.020","R$ 1.060","R$ 1.061,21","R$ 1.200","R$ 1.600"],1,"Juros simples: 2% de 1.000 = 20 por mês; em 3 meses, 60. Montante: 1.060 reais."],
    ["em-mat-02","Matemática","em","2ª série","EM13MAT207","Na progressão aritmética 3, 7, 11, 15, …, o 10º termo é:",["35","39","43","47","51"],1,"Razão 4. a₁₀ = 3 + 9 × 4 = 39."],
    ["em-mat-03","Matemática","em","2ª série","EM13MAT208","Na progressão geométrica 2, 6, 18, …, o 5º termo é:",["54","108","162","324","486"],2,"Razão 3. Termos: 2, 6, 18, 54, 162."],
    ["em-mat-04","Matemática","em","1ª série","EM13MAT107","Se f(x) = 2x + 5, então f(4) vale:",["11","13","18","20","45"],1,"Substitua x por 4 na lei da função: f(4) = 2 × 4 + 5 = 8 + 5 = 13."],
    ["em-mat-05","Matemática","em","3ª série","EM13MAT209","Uma urna tem 3 bolas vermelhas e 2 azuis. Sorteando uma ao acaso, a probabilidade de ser vermelha é:",["1/5","2/5","3/5","3/2","1/2"],2,"Casos favoráveis: 3; casos possíveis: 5. Probabilidade = 3/5."],
    ["em-mat-06","Matemática","em","3ª série","EM13MAT102","Os dados 2, 4, 4, 6, 9 têm mediana igual a:",["2","4","5","6","9"],1,"Ordenados, o valor central (3º de 5) é 4. A média seria 5 — não confunda as medidas."],
    ["em-mat-07","Matemática","em","1ª série","EM13MAT104","Um preço passou de R$ 80 para R$ 100. O aumento percentual foi de:",["20%","25%","80%","100%","125%"],1,"Aumento de 20 sobre a base 80: 20/80 = 0,25 = 25%."],
    ["em-mat-08","Matemática","em","2ª série","EM13MAT309","Uma caixa em forma de paralelepípedo mede 3 cm × 4 cm × 5 cm. Seu volume é:",["12 cm³","35 cm³","47 cm³","60 cm³","120 cm³"],3,"Volume = comprimento × largura × altura = 3 × 4 × 5 = 60 cm³."],
    ["em-mat-09","Matemática","em","3ª série","EM13MAT306","A altura da maré num porto se repete a cada 12 horas, subindo e descendo regularmente. Esse fenômeno é bem modelado por uma função:",["Afim crescente","Trigonométrica (seno ou cosseno), por ser periódico","Constante","Quadrática com uma única parábola infinita","Exponencial"],1,"Fenômenos periódicos são modelados por seno/cosseno; o período aqui é de 12 horas."],
    ["em-mat-10","Matemática","em","1ª série","EM13MAT103","O número 0,00045 em notação científica é:",["4,5 × 10⁻³","4,5 × 10⁻⁴","45 × 10⁻⁵","0,45 × 10⁻³","4,5 × 10⁴"],1,"Deslocando a vírgula 4 casas para a direita: 4,5 × 10⁻⁴."],
    // ---------- Ensino Médio · Biologia ----------
    ["em-bio-01","Biologia","em","1ª série","EM13CNT101","Na fotossíntese, a energia luminosa é convertida, principalmente, em:",["Energia térmica apenas","Energia química armazenada em moléculas de glicose","Energia elétrica","Som","Energia nuclear"],1,"A planta transforma luz em energia química (glicose), que alimenta ela e, indiretamente, os demais seres vivos."],
    ["em-bio-02","Biologia","em","3ª série","EM13CNT208","Segundo a teoria da evolução por seleção natural, indivíduos com características vantajosas num ambiente tendem a:",["Viver menos","Deixar mais descendentes, transmitindo essas características","Parar de se reproduzir","Mudar de espécie em uma geração","Ser sempre os maiores"],1,"Seleção natural é reprodução diferencial: quem está mais adaptado deixa mais descendentes."],
    ["em-bio-03","Biologia","em","2ª série","EM13CNT206","Preservar a biodiversidade é importante, entre outros motivos, porque:",["Espécies extintas voltam sozinhas","Ecossistemas diversos são mais estáveis e fornecem alimentos, remédios e serviços ambientais","A natureza não afeta a vida humana","Só espécies bonitas importam","Biodiversidade atrapalha a agricultura sempre"],1,"Diversidade biológica sustenta polinização, clima, água, alimentos e medicamentos."],
    ["em-bio-04","Biologia","em","3ª série","EM13CNT205","Um casal em que ambos têm genótipo Aa para uma característica recessiva (aa) tem, a cada filho, probabilidade de criança aa igual a:",["0%","25%","50%","75%","100%"],1,"Cruzamento Aa × Aa gera 1/4 AA, 2/4 Aa e 1/4 aa: 25% de chance de aa."],
    ["em-bio-05","Biologia","em","2ª série","EM13CNT203","Retirar os predadores de topo de um ecossistema tende a:",["Não mudar nada","Desregular populações de presas e afetar todo o equilíbrio do ecossistema","Aumentar a biodiversidade sempre","Fazer as plantas sumirem imediatamente","Parar a fotossíntese"],1,"Predadores controlam populações; sem eles, herbívoros podem explodir e degradar a vegetação."],
    // ---------- Ensino Médio · Química ----------
    ["em-qui-01","Química","em","1ª série","EM13CNT101","Numa reação química em sistema fechado, a massa total dos produtos, comparada à dos reagentes:",["Aumenta sempre","Diminui sempre","Permanece a mesma (conservação da massa)","Depende da cor","Some se houver gás"],2,"Lei de Lavoisier: em sistema fechado, a massa se conserva; átomos se rearranjam."],
    ["em-qui-02","Química","em","2ª série","EM13CNT102","Uma solução com pH = 3 é considerada:",["Neutra","Ácida","Básica","Sem íons","Gasosa"],1,"pH abaixo de 7 indica solução ácida; 7 é neutro e acima de 7, básico."],
    ["em-qui-03","Química","em","1ª série","EM13CNT307","O cloreto de sódio (sal de cozinha) é formado por ligação:",["Covalente apenas","Iônica, entre Na⁺ e Cl⁻","Metálica","De hidrogênio apenas","Nenhuma ligação"],1,"Metal (sódio) doa elétron ao não metal (cloro), formando íons que se atraem: ligação iônica."],
    ["em-qui-04","Química","em","3ª série","EM13CNT102","Para separar água e álcool de uma mistura homogênea, o método adequado é:",["Filtração","Destilação, aproveitando os diferentes pontos de ebulição","Decantação simples","Peneiração","Imantação"],1,"Destilação separa líquidos miscíveis pelos diferentes pontos de ebulição."],
    // ---------- Ensino Médio · Física ----------
    ["em-fis-01","Física","em","1ª série","EM13CNT101","Se a velocidade de um carro dobra, sua energia cinética:",["Dobra","Quadruplica","Fica igual","Cai pela metade","Zera"],1,"Energia cinética depende do quadrado da velocidade (mv²/2): velocidade dobrada, energia quatro vezes maior."],
    ["em-fis-02","Física","em","3ª série","EM13CNT102","Duas lâmpadas ligadas em série: se uma queimar, a outra:",["Brilha mais","Apaga, pois o circuito é interrompido","Continua igual","Explode","Vira bateria"],1,"Em série há um único caminho para a corrente; interrompido ele, tudo apaga."],
    ["em-fis-03","Física","em","2ª série","EM13CNT103","O protetor solar é importante porque a radiação ultravioleta do Sol pode:",["Aquecer apenas","Causar queimaduras e aumentar o risco de câncer de pele","Melhorar a visão sempre","Produzir vitamina em excesso sem risco","Nada fazer à pele"],1,"UV em excesso danifica células da pele; proteção reduz queimadura e risco de câncer."],
    ["em-fis-04","Física","em","1ª série","EM13CNT101","Um ônibus percorre 120 km em 2 horas. Sua velocidade média é:",["40 km/h","60 km/h","120 km/h","240 km/h","30 km/h"],1,"Velocidade média = distância ÷ tempo = 120 ÷ 2 = 60 km/h."],
    // ---------- Ensino Médio · História ----------
    ["em-hi-01","História","em","1ª série","EM13CHS101","Ao comparar duas fontes sobre o mesmo acontecimento, o historiador deve considerar:",["Apenas a mais antiga","Quem produziu cada fonte, quando, com que interesse e para quem","Somente a que confirma sua opinião","O tamanho do documento","A fonte oficial é sempre neutra"],1,"Fonte não é espelho do passado: autoria, contexto e interesse fazem parte da análise."],
    ["em-hi-02","História","em","2ª série","EM13CHS306","A escravidão no Brasil colonial e imperial foi sustentada, entre outros fatores, por:",["Leis que a proibiam desde 1500","Interesses econômicos ligados à produção para exportação e à estrutura de poder da época","Ausência de mão de obra indígena e africana","Decisão dos escravizados","Falta de navios"],1,"A economia exportadora e as elites escravocratas sustentaram o sistema por mais de três séculos."],
    ["em-hi-03","História","em","3ª série","EM13CHS401","A Constituição Federal de 1988 é conhecida como “Constituição Cidadã” porque:",["Reduziu direitos","Ampliou direitos sociais e garantias democráticas após a ditadura","Criou a monarquia","Acabou com as eleições","Foi escrita no período colonial"],1,"Promulgada na redemocratização, ampliou direitos civis, políticos e sociais."],
    ["em-hi-04","História","em","3ª série","EM13CHS602","Durante a ditadura militar brasileira (1964–1985), uma característica do regime foi:",["Liberdade total de imprensa","Censura, perseguição a opositores e eleições indiretas para presidente","Voto direto para presidente em todo o período","Ausência de repressão","Fim das Forças Armadas"],1,"O regime restringiu liberdades, censurou a imprensa e perseguiu opositores."],
    // ---------- Ensino Médio · Geografia ----------
    ["em-ge-01","Geografia","em","2ª série","EM13CHS204","A urbanização acelerada sem planejamento tende a gerar:",["Moradia para todos automaticamente","Ocupações precárias, falta de saneamento e mobilidade difícil","Fim da poluição","Cidades vazias","Rios mais limpos"],1,"Crescimento urbano sem infraestrutura produz periferias precárias e problemas ambientais."],
    ["em-ge-02","Geografia","em","3ª série","EM13CHS304","O desmatamento da Amazônia pode afetar o clima de outras regiões do Brasil porque:",["A floresta não influencia o clima","Reduz a umidade transportada pelos “rios voadores”, diminuindo chuvas no Centro-Sul","Aumenta a neve no Sul","Impede a rotação da Terra","Não tem relação com chuva"],1,"Menos floresta, menos evapotranspiração e menos umidade levada pelos ventos para o Centro-Sul."],
    ["em-ge-03","Geografia","em","1ª série","EM13CHS205","A demarcação de terras indígenas é importante porque:",["Impede qualquer uso da terra","Garante direitos constitucionais e ajuda a preservar culturas e florestas","É apenas um favor do governo","Elimina a presença indígena","Não tem base legal"],1,"É direito constitucional dos povos originários e contribui para conservar biodiversidade."],
    // ---------- Ensino Médio · Filosofia e Sociologia ----------
    ["em-fs-01","Filosofia","em","1ª série","EM13CHS501","Uma questão ética é aquela que pergunta, principalmente:",["Quanto custa um produto","O que é certo ou justo fazer, e por quê","Qual a capital do país","Como funciona um motor","Qual a fórmula da água"],1,"Ética reflete sobre valores, deveres e justiça nas ações humanas."],
    ["em-fs-02","Sociologia","em","2ª série","EM13CHS303","A indústria cultural, conceito da sociologia, refere-se a:",["Fábricas de carros","Produção de cultura em massa para consumo, como filmes, músicas e séries padronizados","Artesanato local apenas","Escolas públicas","Museus gratuitos"],1,"O conceito critica a padronização de bens culturais produzidos para o mercado de massa."]
  ];
  // Embaralha as alternativas de forma determinística (mesma ordem a cada
  // carregamento) para a resposta certa não cair sempre na mesma letra.
  const questoes = Q.map((q, idx) => {
    const ordem = q[6].map((_, i) => i);
    let semente = (idx + 1) * 2654435761 % 4294967296;
    for (let i = ordem.length - 1; i > 0; i--) {
      semente = (semente * 1664525 + 1013904223) % 4294967296;
      const j = semente % (i + 1);
      const tmp = ordem[i]; ordem[i] = ordem[j]; ordem[j] = tmp;
    }
    return {
      id: q[0], materia: q[1], etapa: q[2], ano: q[3], bncc: q[4],
      enunciado: q[5],
      alternativas: ordem.map(i => q[6][i]),
      correta: ordem.indexOf(q[7]),
      gabarito: q[8]
    };
  });

  // Rubricas: niveis do inicial (1) ao avançado (4)
  function R(id, titulo, materia, etapa, criterios) {
    return { id, titulo, materia, etapa, criterios: criterios.map(c => ({ nome: c[0], niveis: c[1] })) };
  }
  const rubricas = [
    R("rub-redacao-enem", "Redação dissertativo-argumentativa (modelo ENEM)", "Língua Portuguesa", "em", [
      ["Tese e projeto de texto", ["Sem posição clara sobre o tema", "Posição presente, mas vaga ou contraditória", "Tese clara com eixos definidos e mantidos", "Tese precisa, eixos bem hierarquizados e projeto perceptível do início ao fim"]],
      ["Argumentação e repertório", ["Opiniões soltas, sem sustentação", "Argumentos genéricos ou repertório decorado sem ligação", "Argumentos sustentados com repertório pertinente", "Argumentação consistente, repertório produtivo e resposta a contra-argumentos"]],
      ["Coesão e progressão", ["Frases soltas, parágrafos desconectados", "Conectivos repetidos ou usados sem função", "Boa ligação entre frases e parágrafos", "Progressão fluida, conectivos variados e retomadas precisas"]],
      ["Proposta de intervenção", ["Ausente ou só “o governo deve resolver”", "Proposta vaga, sem agente ou meio claros", "Agente, ação, meio e finalidade presentes", "Proposta completa e detalhada, respeitando direitos humanos"]],
      ["Norma-padrão", ["Desvios frequentes que prejudicam a leitura", "Desvios recorrentes de concordância, regência ou ortografia", "Poucos desvios, sem prejuízo ao sentido", "Domínio consistente da norma-padrão escrita"]]
    ]),
    R("rub-producao-textual-fi", "Produção de texto — Fundamental I", "Língua Portuguesa", "fi", [
      ["Ideias e organização", ["Frases soltas, sem sequência", "História com começo, mas meio ou fim confusos", "Começo, meio e fim compreensíveis", "Sequência clara, com detalhes que enriquecem a história"]],
      ["Vocabulário", ["Palavras repetidas, repertório muito restrito", "Vocabulário simples, adequado ao tema", "Palavras variadas e precisas", "Escolhas de palavras que criam imagem e efeito"]],
      ["Ortografia e pontuação", ["Escrita ainda pouco legível para o leitor", "Erros frequentes, mas texto compreensível", "Poucos erros; pontuação básica presente", "Ortografia e pontuação adequadas ao ano"]],
      ["Revisão", ["Não relê o que escreveu", "Relê, mas não corrige", "Corrige com ajuda do professor ou colega", "Revisa sozinho e melhora o texto"]]
    ]),
    R("rub-apresentacao-oral", "Apresentação oral / seminário", "Todas as matérias", "fii", [
      ["Conteúdo", ["Informações incorretas ou copiadas sem entender", "Conteúdo parcial, com lacunas importantes", "Conteúdo correto e suficiente", "Conteúdo correto, aprofundado e com exemplos próprios"]],
      ["Organização da fala", ["Sem ordem; difícil acompanhar", "Ordem confusa, sem abertura ou fechamento", "Abertura, desenvolvimento e fechamento claros", "Estrutura clara com transições e retomada da ideia central"]],
      ["Comunicação", ["Lê tudo, voz baixa, sem olhar para a turma", "Lê muito; pouca interação", "Fala com apoio de roteiro e olha para a turma", "Fala com segurança, ritmo adequado e responde perguntas"]],
      ["Uso do tempo e recursos", ["Estoura ou não usa o tempo; recurso atrapalha", "Tempo mal distribuído", "Tempo respeitado; recurso ajuda", "Tempo bem usado; recurso visual claro e bem aproveitado"]]
    ]),
    R("rub-trabalho-em-grupo", "Trabalho em grupo", "Todas as matérias", "fii", [
      ["Participação", ["Não participa ou atrapalha o grupo", "Participa pouco; depende dos colegas", "Participa e cumpre sua parte", "Participa, ajuda colegas e puxa o grupo para a tarefa"]],
      ["Responsabilidade", ["Não entrega sua parte", "Entrega atrasado ou incompleto", "Entrega completo e no prazo", "Entrega com qualidade e antecipa problemas"]],
      ["Escuta e respeito", ["Interrompe e desconsidera colegas", "Ouve pouco; conflitos frequentes", "Ouve e respeita turnos de fala", "Media conflitos e valoriza ideias dos colegas"]],
      ["Produto final", ["Incompleto ou fora do pedido", "Parcial, com erros importantes", "Completo e correto", "Completo, correto e com capricho/criatividade"]]
    ]),
    R("rub-resolucao-problemas", "Resolução de problemas — Matemática", "Matemática", "fii", [
      ["Compreensão do problema", ["Não identifica o que é pedido", "Identifica parte dos dados", "Identifica dados e pergunta corretamente", "Reformula o problema e antecipa o caminho"]],
      ["Estratégia", ["Tentativas ao acaso", "Estratégia inadequada ou incompleta", "Estratégia adequada e completa", "Estratégia eficiente, com alternativa de conferência"]],
      ["Cálculos e registro", ["Cálculos errados e sem registro", "Erros de cálculo; registro confuso", "Cálculos corretos e registro organizado", "Registro claro, com unidades e justificativas"]],
      ["Resposta e interpretação", ["Sem resposta ou resposta sem sentido", "Resposta numérica sem interpretar o contexto", "Resposta correta e interpretada", "Interpreta, confere a plausibilidade e generaliza"]]
    ]),
    R("rub-experimento-ciencias", "Experimento / investigação — Ciências", "Ciências", "fii", [
      ["Hipótese", ["Sem hipótese ou hipótese não testável", "Hipótese vaga", "Hipótese clara e testável", "Hipótese fundamentada, com previsão justificada"]],
      ["Procedimento e variáveis", ["Procedimento confuso; variáveis misturadas", "Procedimento parcial; sem controle", "Procedimento claro, com variável controlada", "Desenho rigoroso, com repetições e controle de confundidores"]],
      ["Registro de dados", ["Sem registro ou registro inventado", "Registro incompleto", "Registro organizado em tabela", "Registro completo, com unidades e observações relevantes"]],
      ["Conclusão", ["Conclusão sem relação com os dados", "Conclusão parcial ou exagerada", "Conclusão apoiada nos dados", "Conclusão crítica, reconhecendo limites do experimento"]]
    ]),
    R("rub-leitura-interpretacao", "Leitura e interpretação de texto", "Língua Portuguesa", "fii", [
      ["Localizar informações", ["Não encontra informações explícitas", "Encontra com ajuda", "Localiza informações explícitas com autonomia", "Localiza e relaciona informações de partes diferentes do texto"]],
      ["Inferir sentidos", ["Lê só o sentido literal", "Infere com dificuldade, sem usar pistas", "Infere usando pistas do texto", "Infere sentidos implícitos e efeitos de linguagem com justificativa"]],
      ["Tema e ideia central", ["Não identifica o assunto", "Assunto genérico ou parcial", "Identifica tema e ideia central", "Sintetiza tema, posição do autor e intenção do texto"]],
      ["Posicionamento crítico", ["Sem opinião ou opinião sem relação com o texto", "Opinião sem justificativa", "Opina justificando com o texto", "Argumenta com o texto e com conhecimento próprio, respeitando outras leituras"]]
    ]),
    R("rub-projeto-arte", "Projeto de Arte", "Arte", "fi", [
      ["Experimentação", ["Não experimenta; copia modelo", "Experimenta pouco, com receio", "Testa materiais e técnicas", "Explora possibilidades e faz escolhas intencionais"]],
      ["Uso dos elementos visuais", ["Uso aleatório de cor, linha e forma", "Uso parcial, sem intenção percebida", "Usa elementos com intenção", "Combina elementos para criar efeito e sentido"]],
      ["Processo e cuidado", ["Abandona no meio; sem cuidado com material", "Conclui com ajuda constante", "Conclui e cuida do material", "Planeja etapas, revisa e finaliza com capricho"]],
      ["Fala sobre a obra", ["Não consegue falar do que fez", "Descreve só o tema", "Explica escolhas principais", "Explica escolhas, dificuldades e o que aprendeu"]]
    ]),
    R("rub-debate-juri", "Debate / júri simulado", "Todas as matérias", "em", [
      ["Argumentos", ["Opinião sem fundamento", "Argumentos fracos ou repetidos", "Argumentos fundamentados no conteúdo", "Argumentos sólidos, com evidências e repertório"]],
      ["Escuta e réplica", ["Não ouve o outro lado", "Ouve, mas não responde ao que foi dito", "Responde aos argumentos contrários", "Antecipa e refuta com respeito e precisão"]],
      ["Respeito às regras", ["Interrompe, ataca pessoas", "Desrespeita tempos e turnos", "Respeita tempos, turnos e colegas", "Ajuda a manter o debate produtivo para todos"]],
      ["Clareza da fala", ["Difícil de entender", "Ideias confusas ou incompletas", "Fala clara e organizada", "Fala clara, convincente e adequada ao público"]]
    ]),
    R("rub-autonomia-participacao", "Autonomia e participação (conselho de classe)", "Todas as matérias", "fi", [
      ["Organização", ["Não traz material nem registra tarefas", "Esquece material e prazos com frequência", "Traz material e cumpre prazos na maioria das vezes", "Organiza-se sozinho e ajuda a turma a se organizar"]],
      ["Participação nas aulas", ["Não participa nem quando chamado", "Participa raramente", "Participa quando chamado e às vezes por iniciativa", "Participa por iniciativa, com contribuições pertinentes"]],
      ["Persistência", ["Desiste na primeira dificuldade", "Desiste sem tentar alternativas", "Tenta de novo com incentivo", "Busca estratégias e pede ajuda de forma produtiva"]],
      ["Convivência", ["Conflitos frequentes; dificuldade com combinados", "Cumpre combinados com lembretes constantes", "Cumpre combinados e convive bem", "Contribui para o clima da turma e resolve conflitos conversando"]]
    ])
  ];

  const recuperacao = [
    {
      id: "rec-plano-paralelo-lp", titulo: "Plano de recuperação paralela — Língua Portuguesa", etapa: "fii",
      texto: "PLANO DE RECUPERAÇÃO PARALELA — LÍNGUA PORTUGUESA\nAluno(a): [nome]  Turma: [turma]  Período: [datas]\n\n1. Dificuldades identificadas: [ex.: localizar informações no texto; inferir sentidos; ortografia de palavras com ç/ss; organizar parágrafos].\n2. Objetivos: ao final do período, o(a) aluno(a) deverá [ex.: localizar informações explícitas e implícitas em textos curtos; produzir texto de 10 a 15 linhas com começo, meio e fim].\n3. Estratégias: leitura diária de textos curtos com perguntas guiadas; reescrita orientada de textos próprios; atendimento em pequenos grupos [dia/horário]; atividades de revisão em sala e para casa.\n4. Acompanhamento: registro semanal de frequência e desempenho; comunicação à família em [data].\n5. Avaliação: [instrumento e data]. Critério: demonstrar os objetivos acima em atividade individual.\n\nProfessor(a): [nome]  Coordenação: [nome]"
    },
    {
      id: "rec-plano-paralelo-mat", titulo: "Plano de recuperação paralela — Matemática", etapa: "fii",
      texto: "PLANO DE RECUPERAÇÃO PARALELA — MATEMÁTICA\nAluno(a): [nome]  Turma: [turma]  Período: [datas]\n\n1. Dificuldades identificadas: [ex.: operações com frações; porcentagem; interpretação de problemas].\n2. Objetivos: [ex.: resolver problemas de porcentagem em situações de compra e desconto; somar e comparar frações com denominadores diferentes].\n3. Estratégias: retomada com material concreto e situações do cotidiano; lista curta de exercícios com correção comentada; monitoria em dupla com colega; atendimento em pequenos grupos [dia/horário].\n4. Acompanhamento: ficha de registro por encontro; comunicação à família em [data].\n5. Avaliação: [instrumento e data], com questões no mesmo nível das atividades de recuperação.\n\nProfessor(a): [nome]  Coordenação: [nome]"
    },
    {
      id: "rec-roteiro-estudos-aluno", titulo: "Roteiro de estudos para o aluno (recuperação)", etapa: "em",
      texto: "ROTEIRO DE ESTUDOS — RECUPERAÇÃO\nAluno(a): [nome]  Disciplina: [disciplina]  Avaliação: [data]\n\nO que estudar (nesta ordem):\n1. [conteúdo 1] — refazer os exercícios [páginas/questões] e anotar dúvidas.\n2. [conteúdo 2] — resumir com suas palavras em meia página.\n3. [conteúdo 3] — resolver a lista de revisão e conferir o gabarito comentado.\n\nComo estudar: sessões de 25 minutos com pausa de 5; celular longe durante a sessão; começar pelo conteúdo mais difícil; escrever à mão os pontos principais.\nOnde tirar dúvidas: [dia, horário e local do atendimento].\nNo dia da avaliação: chegar com antecedência, trazer [material], ler todas as questões antes de começar e reservar 10 minutos finais para revisão.\n\nAssinatura do(a) aluno(a): __________  Responsável: __________"
    },
    {
      id: "rec-comunicado-familia", titulo: "Comunicado à família — recuperação", etapa: "fi",
      texto: "Prezada família de [nome],\n\nEscrevemos para contar que [nome] participará do período de recuperação em [disciplina(s)], entre [data inicial] e [data final], com atendimento às [dias e horários], na escola.\n\nNesse período, vamos retomar os conteúdos em que [nome] apresentou mais dificuldade — [listar de forma breve e respeitosa] — com atividades de revisão e acompanhamento próximo.\n\nComo a família pode ajudar: garantir a presença nos atendimentos, reservar um horário curto e regular para as tarefas em casa e conversar com [nome] sobre o que foi estudado. Não é necessário comprar material algum.\n\nA avaliação de recuperação será em [data]. Estamos à disposição para conversar: [telefone/e-mail da escola ou horário de atendimento].\n\nAtenciosamente,\n[Nome do professor(a)] — [escola]"
    },
    {
      id: "rec-ficha-acompanhamento", titulo: "Ficha de acompanhamento da recuperação", etapa: "fii",
      texto: "FICHA DE ACOMPANHAMENTO — RECUPERAÇÃO\nAluno(a): [nome]  Turma: [turma]  Disciplina: [disciplina]\n\nEncontro 1 — Data: [ ]  Presença: [ ]  Conteúdo retomado: [ ]  Desempenho: [avançou / avançou parcialmente / ainda com dificuldade]  Observação: [ ]\nEncontro 2 — Data: [ ]  Presença: [ ]  Conteúdo retomado: [ ]  Desempenho: [ ]  Observação: [ ]\nEncontro 3 — Data: [ ]  Presença: [ ]  Conteúdo retomado: [ ]  Desempenho: [ ]  Observação: [ ]\nEncontro 4 — Data: [ ]  Presença: [ ]  Conteúdo retomado: [ ]  Desempenho: [ ]  Observação: [ ]\n\nSíntese ao final do período: [o que o aluno já demonstra; o que ainda precisa de apoio no próximo período].\nResultado da avaliação de recuperação: [ ]  Encaminhamentos: [ ]\n\nProfessor(a): [nome]"
    },
    {
      id: "rec-relatorio-pos", titulo: "Relatório pós-recuperação (para conselho)", etapa: "em",
      texto: "RELATÓRIO PÓS-RECUPERAÇÃO\nAluno(a): [nome]  Turma: [turma]  Disciplina: [disciplina]  Período: [datas]\n\nSituação inicial: [dificuldades identificadas e evidências — avaliações, atividades, observação].\nIntervenções realizadas: [atendimentos, estratégias, frequência do aluno].\nAvanços observados: [o que o aluno passou a demonstrar, com exemplos].\nDificuldades persistentes: [o que ainda não foi consolidado].\nResultado: [nota/conceito e instrumento].\nRecomendação para o próximo período: [manter acompanhamento em pequenos grupos / monitoria / nova avaliação diagnóstica em tal data / encaminhamento à coordenação].\n\nProfessor(a): [nome]  Data: [data]"
    }
  ];

  const frases = {
    conselho: [
      "[Nome] avançou em [habilidade] neste período; a evidência está em [atividade/avaliação].",
      "A maior dificuldade de [nome] hoje é [dificuldade específica], principalmente quando [situação].",
      "Quando a tarefa é dividida em etapas menores, [nome] conclui com autonomia.",
      "[Nome] participa bem oralmente; o registro escrito ainda não acompanha o raciocínio.",
      "A frequência irregular tem prejudicado a sequência de aprendizagem de [nome].",
      "[Nome] lê com fluência adequada ao ano e compreende o sentido geral dos textos.",
      "Em Matemática, [nome] domina [conteúdo], mas ainda confunde [conteúdo] em problemas contextualizados.",
      "[Nome] trabalha bem em dupla e ajuda colegas; em grupo grande, dispersa com facilidade.",
      "Houve melhora consistente na organização do material e no cumprimento de prazos.",
      "[Nome] precisa de mais tempo para concluir avaliações; com tempo estendido, o desempenho muda.",
      "A escrita de [nome] avançou em ortografia; o próximo passo é organizar parágrafos.",
      "[Nome] demonstra curiosidade e faz perguntas pertinentes, mas nem sempre registra as respostas.",
      "Em situações de conflito, [nome] tem conseguido conversar em vez de reagir de imediato.",
      "O desempenho de [nome] caiu nas últimas semanas; sugiro conversa com a família para entender o contexto.",
      "[Nome] ainda não consolidou [conteúdo pré-requisito], o que afeta o conteúdo atual.",
      "Com monitoria em pequenos grupos, [nome] apresentou avanço visível em [habilidade].",
      "[Nome] é pontual e assíduo(a); a dificuldade está na compreensão, não no compromisso.",
      "A leitura em voz alta ainda é silabada; recomendo leitura diária de textos curtos.",
      "[Nome] resolve cálculos isolados, mas tem dificuldade de interpretar o enunciado dos problemas.",
      "Na produção de texto, [nome] tem boas ideias; precisa de apoio para revisar e pontuar.",
      "[Nome] se beneficia de exemplos resolvidos antes de tentar sozinho(a).",
      "A participação de [nome] aumentou depois que passou a sentar mais perto do quadro.",
      "[Nome] demonstra autonomia para organizar a própria rotina de estudos.",
      "Sugiro avaliação diagnóstica específica em [área] para planejar a intervenção do próximo período.",
      "[Nome] cumpre combinados quando eles são retomados no início da aula.",
      "O avanço de [nome] em [habilidade] foi o maior da turma neste período.",
      "[Nome] ainda depende de leitura do enunciado pelo professor para iniciar as tarefas.",
      "Em trabalhos em grupo, [nome] assume tarefas, mas precisa aprender a ouvir antes de decidir.",
      "A família tem acompanhado as tarefas, e isso aparece no desempenho de [nome].",
      "[Nome] apresenta dificuldade persistente de atenção em atividades longas; pausas curtas ajudam.",
      "Recomendo manter [nome] em recuperação paralela de [disciplina] no próximo período.",
      "[Nome] já demonstra os pré-requisitos para acompanhar o conteúdo do próximo ano em [disciplina].",
      "A oralidade de [nome] é um ponto forte que pode ser usado para apoiar a escrita.",
      "[Nome] melhorou a convivência; os conflitos diminuíram desde [período].",
      "É importante registrar que [nome] avançou em relação a si mesmo(a), mesmo ainda abaixo da média da turma.",
      "Proponho que a escola converse com a família sobre [tema] antes do próximo conselho."
    ],
    relatorios: [
      "[Nome] demonstrou interesse pelas atividades de [área], participando com perguntas e comentários pertinentes.",
      "Neste período, [nome] avançou na leitura, lendo textos curtos com compreensão do sentido geral.",
      "[Nome] está consolidando a escrita de frases completas, com uso crescente de pontuação.",
      "Em Matemática, [nome] resolve adições e subtrações com autonomia e está avançando em multiplicação.",
      "[Nome] convive bem com os colegas, respeitando combinados e turnos de fala.",
      "Observamos que [nome] se concentra melhor em atividades curtas e com instruções divididas em etapas.",
      "[Nome] apresentou melhora na organização do material e no cuidado com o caderno.",
      "Na produção de textos, [nome] cria histórias com começo, meio e fim e está aprendendo a revisar.",
      "[Nome] demonstra curiosidade científica, fazendo hipóteses e observando com atenção.",
      "Em Arte, [nome] experimenta materiais e cores com intenção e fala sobre suas escolhas.",
      "[Nome] ainda precisa de apoio para [habilidade]; estamos trabalhando isso com atividades de reforço em sala.",
      "A participação de [nome] nas rodas de conversa aumentou, com escuta mais atenta aos colegas.",
      "[Nome] lê em voz alta com fluência crescente e está ampliando o vocabulário.",
      "Em situações de grupo, [nome] colabora e ajuda colegas que têm mais dificuldade.",
      "[Nome] tem demonstrado mais autonomia para iniciar as tarefas sem esperar instrução individual.",
      "Observamos avanço na resolução de problemas: [nome] já explica o caminho usado para chegar à resposta.",
      "[Nome] se expressa bem oralmente e está transferindo essa habilidade para a escrita.",
      "Neste período, [nome] melhorou a pontualidade e a entrega das tarefas de casa.",
      "[Nome] demonstra cuidado com os materiais coletivos e com o espaço da sala.",
      "Em Educação Física, [nome] participa dos jogos respeitando regras e colegas.",
      "[Nome] está aprendendo a lidar com frustrações, pedindo ajuda em vez de desistir da atividade.",
      "A escrita de [nome] avançou em ortografia; seguimos trabalhando a organização em parágrafos.",
      "[Nome] mostra interesse por [tema] e traz contribuições que enriquecem as aulas.",
      "Para o próximo período, nosso foco com [nome] será [habilidade], com atividades específicas em sala.",
      "Contamos com a família para manter a leitura diária de textos curtos em casa, por cerca de 15 minutos.",
      "[Nome] apresentou frequência regular, o que favoreceu seu acompanhamento dos conteúdos.",
      "Observamos que [nome] aprende melhor com exemplos concretos antes das explicações abstratas.",
      "[Nome] já reconhece e nomeia [conteúdo] e está avançando para aplicá-lo em situações novas.",
      "Na convivência, [nome] tem resolvido conflitos conversando, com mediação cada vez menor do adulto.",
      "[Nome] demonstra responsabilidade ao cuidar dos próprios pertences e dos combinados da turma.",
      "Em Ciências, [nome] registra observações com desenhos e frases cada vez mais completas.",
      "[Nome] está ampliando a capacidade de trabalhar em silêncio e com concentração por períodos maiores.",
      "Agradecemos o acompanhamento da família, que se reflete no desempenho e na segurança de [nome].",
      "[Nome] ainda troca algumas letras na escrita, o que é esperado nesta fase; seguimos com atividades de consciência dos sons.",
      "Neste período, [nome] foi protagonista em [atividade], apresentando seu trabalho para a turma.",
      "Seguiremos acompanhando [nome] de perto e compartilharemos novos avanços no próximo relatório."
    ]
  };

  window.PACK_CONTEUDO.avaliacao = { questoes, rubricas, recuperacao, frases };
})();
