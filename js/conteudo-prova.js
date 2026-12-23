// Prova — App Professor Cansado
// Complemento de conteudo-avaliacao.js (carregar DEPOIS dele):
// 1) adiciona questões novas nas matérias/etapas com cobertura fraca ou ausente;
// 2) enriquece TODAS as questões com conteudo (tema) e habilidade (o que avalia),
//    derivando os campos das questões antigas por regras de palavra-chave.
// Não altera enunciado, alternativas nem correta das questões existentes.
window.PACK_CONTEUDO = window.PACK_CONTEUDO || {};
(function () {
  "use strict";
  var avaliacao = window.PACK_CONTEUDO.avaliacao;
  if (!avaliacao || !Array.isArray(avaliacao.questoes)) return;

  // [id, materia, etapa, ano, bncc, conteudo, habilidade, enunciado,
  //  alternativas[4], correta(0-3), gabarito comentado]
  var NOVAS = [
    // ---------- Educação Física · Fundamental I ----------
    ["pv-ef-fi-01", "Educação Física", "fi", "2º ano", "EF12EF01", "Jogos e brincadeiras", "Reconhecer a importância das regras combinadas no jogo",
      "No pega-pega, a turma combinou que quem for tocado vira o pegador. Durante a brincadeira, um colega foi tocado, mas disse que não valia e continuou correndo. O que a turma deve fazer?",
      ["Excluir o colega da brincadeira para sempre", "Lembrar a regra combinada e seguir o jogo com ele como pegador", "Mudar a regra no meio, sem avisar ninguém", "Parar de brincar porque jogo não tem regra"], 1,
      "Jogo funciona com regra combinada por todos: vale para todos do mesmo jeito. Lembrar o combinado resolve sem excluir ninguém."],
    ["pv-ef-fi-02", "Educação Física", "fi", "3º ano", "EF35EF09", "Esportes de invasão", "Identificar o objetivo de um esporte de invasão",
      "No futsal, cada time tenta levar a bola até o gol do outro time, enquanto defende o seu próprio gol. Por isso, o futsal é um esporte de:",
      ["Rede, como o vôlei", "Marca, como a corrida de velocidade", "Invasão, porque um time invade o espaço do outro para marcar", "Precisão, como o boliche"], 2,
      "Nos esportes de invasão (futsal, handebol, basquete), um time entra no campo do adversário para marcar gol ou cesta, e ao mesmo tempo protege o seu lado."],
    ["pv-ef-fi-03", "Educação Física", "fi", "4º ano", "EF35EF07", "Danças populares", "Relacionar uma dança popular à festa e à cultura de um povo",
      "Na festa junina da escola, os alunos dançaram quadrilha, com passos marcados pelo marcador e roupas típicas. A quadrilha é um exemplo de:",
      ["Dança popular ligada a uma festa tradicional", "Esporte de competição com medalhas", "Luta de origem oriental", "Ginástica feita com aparelhos"], 0,
      "A quadrilha é dança popular: nasceu nas festas do povo, passa de geração em geração e carrega a cultura da festa junina."],
    ["pv-ef-fi-04", "Educação Física", "fi", "5º ano", "", "Atividade física e saúde", "Reconhecer cuidados com o corpo durante a atividade física",
      "Num dia de muito calor, a turma vai jogar queimada no pátio. Qual cuidado é o mais importante durante a atividade?",
      ["Jogar sem parar até ninguém aguentar mais", "Beber água nos intervalos e descansar à sombra quando cansar", "Usar roupa pesada para suar mais", "Não comer nada antes nem depois do jogo"], 1,
      "Com calor, o corpo perde água pelo suor. Beber água e fazer pausas evita tontura e mal-estar; atividade boa é a que cuida do corpo, não a que esgota."],

    // ---------- Educação Física · Fundamental II ----------
    ["pv-ef-fii-01", "Educação Física", "fii", "6º ano", "EF67EF01", "Classificação dos esportes", "Classificar esportes pela lógica de invasão, rede ou marca",
      "Handebol, basquete e futsal têm em comum o fato de um time tentar marcar no espaço defendido pelo adversário. Já no vôlei, os times ficam separados por uma rede e não invadem o lado um do outro. Essa diferença mostra que:",
      ["Todos os esportes têm a mesma lógica", "Handebol, basquete e futsal são de invasão; o vôlei é de rede", "O vôlei é esporte de invasão e os outros são de rede", "Só existe esporte de verdade quando há contato físico"], 1,
      "Classificar pela lógica ajuda a entender o jogo: invasão é entrar no espaço adversário para marcar; rede é enviar a bola por cima da rede sem invadir o outro lado."],
    ["pv-ef-fii-02", "Educação Física", "fii", "7º ano", "EF67EF05", "Ginástica de condicionamento físico", "Interpretar a resposta do corpo ao esforço físico",
      "Antes de correr, o coração de Lucas batia cerca de 70 vezes por minuto. Depois de 5 minutos de corrida, passou a bater bem mais rápido e a respiração acelerou. Isso acontece porque:",
      ["O corpo está doente e precisa parar para sempre", "Os músculos em esforço precisam de mais oxigênio, e o coração bombeia mais sangue", "Correr diminui a necessidade de oxigênio do corpo", "A respiração acelera só por nervosismo"], 1,
      "Em esforço, o músculo consome mais oxigênio e energia. Coração e respiração aceleram para entregar esse oxigênio — é a resposta normal do corpo ao exercício."],
    ["pv-ef-fii-03", "Educação Física", "fii", "8º ano", "EF89EF06", "Exercício físico e saúde", "Argumentar sobre os benefícios da prática regular de exercício",
      "Uma pesquisa com adolescentes mostrou que quem pratica atividade física regularmente dorme melhor, tem mais disposição para estudar e adoece menos. A conclusão mais adequada é que:",
      ["Exercício só serve para quem quer ser atleta profissional", "A prática regular de exercício traz benefícios para o corpo e para a mente", "Dormir bem não tem relação com saúde", "Quem estuda não tem tempo nem deve se exercitar"], 1,
      "Exercício regular não é só para atletas: melhora sono, disposição, concentração e a saúde como um todo, em qualquer idade."],
    ["pv-ef-fii-04", "Educação Física", "fii", "9º ano", "EF89EF14", "Preconceito e estereótipos no esporte", "Identificar e questionar estereótipos nas práticas corporais",
      "Durante a aula, um aluno disse: “Futebol não é coisa de menina”. A professora parou o jogo para conversar com a turma. A atitude dela se justifica porque a fala do aluno:",
      ["É uma regra oficial do futebol", "Reproduz um estereótipo que limita a participação das meninas", "Mostra conhecimento sobre a história do esporte", "Protege as meninas de se machucarem"], 1,
      "Dizer que um esporte “não é para menina” (ou para menino) é estereótipo: uma ideia pronta que exclui. Prática corporal é direito de todos, e a aula é lugar de questionar isso."],

    // ---------- Educação Física · Ensino Médio ----------
    ["pv-ef-em-01", "Educação Física", "em", "1ª série", "", "Ética e fair play no esporte", "Avaliar uma conduta esportiva à luz da ética e do fair play",
      "Um atleta sabe que usar uma substância proibida melhora seu desempenho e que dificilmente será descoberto no exame antidoping. Do ponto de vista da ética esportiva, o problema central dessa conduta é:",
      ["O custo alto da substância", "Obter vantagem desleal, rompendo a igualdade de condições da disputa", "O risco de a torcida descobrir", "A substância não funcionar em todos os atletas"], 1,
      "Doping fere o fair play porque quebra a igualdade da disputa: o resultado deixa de medir preparo e talento e passa a medir quem trapaceou melhor."],
    ["pv-ef-em-02", "Educação Física", "em", "2ª série", "", "Sedentarismo e saúde coletiva", "Relacionar sedentarismo a problemas de saúde e a políticas públicas",
      "Em muitas cidades, faltam praças seguras, ciclovias e quadras públicas, e a população se movimenta cada vez menos no dia a dia. Nesse cenário, combater o sedentarismo depende também de:",
      ["Apenas da força de vontade de cada pessoa", "Políticas públicas que criem espaços e condições para a prática corporal", "Proibir o uso de carros e ônibus", "Campanhas que culpem quem não se exercita"], 1,
      "Movimentar-se não é só escolha individual: sem espaço seguro e acessível, a prática fica difícil. Saúde coletiva pede ambiente que favoreça o movimento."],
    ["pv-ef-em-03", "Educação Física", "em", "3ª série", "", "Esporte, mídia e mercado", "Analisar a influência da mídia e do mercado sobre o esporte",
      "Uma final de campeonato foi marcada para as 21h30 de uma quarta-feira, horário ruim para o torcedor ir ao estádio, mas ideal para a audiência da TV. Esse fato ilustra que, no esporte espetáculo:",
      ["O torcedor presente é sempre a prioridade", "Interesses de mídia e patrocinadores influenciam decisões do esporte", "Horário de jogo é definido apenas pelos atletas", "A televisão não tem relação com o esporte profissional"], 1,
      "No esporte espetáculo, TV e patrocínio movem muito dinheiro e passam a influenciar calendário, horário e até regras — o jogo vira também produto de mídia."],
    ["pv-ef-em-04", "Educação Física", "em", "1ª série", "", "Inclusão e esporte adaptado", "Reconhecer o esporte adaptado como prática de inclusão e alto rendimento",
      "Nos Jogos Paralímpicos, atletas com deficiência competem em alto nível, com regras e equipamentos adaptados a cada modalidade. A existência do esporte paralímpico mostra que:",
      ["Pessoas com deficiência devem praticar esporte separadas da sociedade", "Com adaptações e acessibilidade, a prática esportiva de alto rendimento é para todos", "O esporte adaptado é apenas uma atividade de recreação", "A deficiência impede qualquer desempenho esportivo"], 1,
      "Adaptação de regra e equipamento não diminui o esporte: amplia quem pode competir. O paralímpico é alto rendimento e, ao mesmo tempo, inclusão."],

    // ---------- Língua Inglesa · Fundamental I ----------
    ["pv-li-fi-01", "Língua Inglesa", "fi", "3º ano", "", "Colors and animals (cores e animais)", "Compreender vocabulário de cores e animais em frase simples",
      "Leia: “The cat is black and white. It sleeps on the chair.” De que cores é o gato?",
      ["Marrom e cinza", "Preto e branco", "Laranja e branco", "Preto e marrom"], 1,
      "Black é preto e white é branco. Cat é gato e chair é cadeira: o gato preto e branco dorme na cadeira."],
    ["pv-li-fi-02", "Língua Inglesa", "fi", "4º ano", "", "Numbers and family (números e família)", "Compreender números e palavras de família em frase simples",
      "Leia: “I have two brothers and one sister.” Quantos irmãos e irmãs a pessoa tem, no total?",
      ["Dois", "Quatro", "Três", "Um"], 2,
      "Two brothers são dois irmãos e one sister é uma irmã: 2 + 1 = 3. Brother é irmão e sister é irmã."],
    ["pv-li-fi-03", "Língua Inglesa", "fi", "3º ano", "", "Classroom instructions (comandos da sala de aula)", "Compreender um comando simples de sala de aula",
      "A professora diz: “Open your book, please.” O que os alunos devem fazer?",
      ["Fechar o caderno", "Abrir o livro", "Guardar a mochila", "Levantar da cadeira"], 1,
      "Open é abrir e book é livro. Please é “por favor”, usado para pedir com educação."],
    ["pv-li-fi-04", "Língua Inglesa", "fi", "5º ano", "", "Weather and feelings (clima e sentimentos)", "Compreender descrição simples de clima e sentimento",
      "Leia: “Today is sunny and warm. Ana is happy because she can play outside.” Por que Ana está feliz?",
      ["Porque está chovendo", "Porque pode brincar lá fora, num dia de sol", "Porque vai ficar em casa o dia todo", "Porque está frio e ela gosta de frio"], 1,
      "Sunny é ensolarado, warm é quente/agradável, happy é feliz e play outside é brincar lá fora. O because (porque) liga o motivo à felicidade."],

    // ---------- Língua Inglesa · Ensino Médio ----------
    ["pv-li-em-01", "Língua Inglesa", "em", "1ª série", "", "Reading comprehension (compreensão de leitura)", "Inferir a ideia central de um texto curto em inglês",
      "Leia: “Every Saturday, volunteers open the neighborhood library. Children read stories, teenagers study for exams, and older people learn to use computers. The library is small, but it brings the whole community together.” A ideia central do texto é que a biblioteca:",
      ["É grande e moderna", "Une a comunidade, atendendo pessoas de todas as idades", "Serve apenas para crianças", "Funciona todos os dias da semana"], 1,
      "O texto lista crianças, adolescentes e idosos usando a biblioteca e fecha com “brings the whole community together”: ela une a comunidade inteira."],
    ["pv-li-em-02", "Língua Inglesa", "em", "2ª série", "", "False friends (falsos cognatos)", "Reconhecer o sentido de um falso cognato pelo contexto",
      "Na frase “Actually, I don't live in São Paulo anymore; I moved last year”, a palavra actually significa:",
      ["Atualmente", "Na verdade", "Finalmente", "Provavelmente"], 1,
      "Actually é falso cognato: não é “atualmente” (currently), e sim “na verdade”. O contexto confirma: a pessoa corrige uma informação e diz que se mudou."],
    ["pv-li-em-03", "Língua Inglesa", "em", "2ª série", "", "Present perfect (since/for)", "Interpretar o present perfect com since indicando duração até o presente",
      "Na frase “She has lived in Erechim since 2020”, entende-se que ela:",
      ["Morou em Erechim só em 2020", "Mora em Erechim desde 2020 e continua morando", "Vai se mudar para Erechim em 2020", "Morou em Erechim antes de 2020 e saiu"], 1,
      "Has lived + since 2020 indica uma situação que começou em 2020 e continua até hoje. Since marca o ponto de início; for marcaria a duração."],
    ["pv-li-em-04", "Língua Inglesa", "em", "3ª série", "", "Reading an announcement (leitura de anúncio)", "Localizar informações e inferir condições em um anúncio em inglês",
      "Leia o anúncio: “Free photography workshop for high school students. Saturday, 9 a.m.–12 p.m., at the Cultural Center. Bring your own camera or phone. Places are limited, so register by Friday.” Para participar, o estudante precisa:",
      ["Pagar a inscrição até sexta-feira", "Levar câmera ou celular e se inscrever até sexta-feira", "Chegar às 12h no Centro Cultural", "Ser fotógrafo profissional"], 1,
      "Free é gratuito; bring your own camera or phone pede levar o equipamento; register by Friday é inscrever-se até sexta, pois as vagas (places) são limitadas."],

    // ---------- Espanhol · Fundamental II ----------
    ["pv-es-fii-01", "Espanhol", "fii", "6º ano", "", "Saludos (saudações)", "Compreender uma saudação e sua resposta em espanhol",
      "Leia o diálogo: “— Buenos días, ¿cómo estás? — Muy bien, gracias. ¿Y tú?” A segunda pessoa responde que está:",
      ["Com pressa", "Muito bem", "Cansada", "Com fome"], 1,
      "¿Cómo estás? pergunta “como você está?” e muy bien significa “muito bem”. Gracias é “obrigado/a”."],
    ["pv-es-fii-02", "Espanhol", "fii", "7º ano", "", "Falsos amigos (falsos cognatos)", "Reconhecer o sentido de um falso cognato em espanhol",
      "Na frase “Mi madre trabaja en una oficina en el centro de la ciudad”, a palavra oficina significa:",
      ["Oficina mecânica", "Escritório", "Loja", "Escola"], 1,
      "Oficina em espanhol é escritório — falso amigo do português. Oficina mecânica, em espanhol, é taller."],
    ["pv-es-fii-03", "Espanhol", "fii", "8º ano", "", "Lectura de avisos (leitura de avisos)", "Localizar dias e horários em um aviso em espanhol",
      "Leia o aviso: “Biblioteca municipal: abierta de lunes a viernes, de 8 a 18 horas. Sábados y domingos, cerrada.” A biblioteca funciona:",
      ["Todos os dias, das 8h às 18h", "De segunda a sexta, das 8h às 18h", "Só nos fins de semana", "De segunda a sábado, até as 18h"], 1,
      "De lunes a viernes é de segunda a sexta; sábados y domingos, cerrada avisa que no fim de semana ela fecha."],

    // ---------- Espanhol · Ensino Médio ----------
    ["pv-es-em-01", "Espanhol", "em", "1ª série", "", "Comprensión lectora (compreensão de leitura)", "Inferir a ideia central de um texto curto em espanhol",
      "Leia: “Cada año, millones de toneladas de plástico llegan a los océanos. Muchos animales marinos confunden los plásticos con comida y mueren. Reducir el uso de bolsas y botellas desechables es una forma sencilla de proteger el mar.” O texto defende, principalmente, que:",
      ["Os oceanos são grandes demais para serem poluídos", "Reduzir plásticos descartáveis ajuda a proteger os animais marinhos", "As bolsas plásticas são o único problema do mar", "Os animais marinhos se alimentam de plástico"], 1,
      "O texto mostra o problema (plástico no oceano mata animais) e aponta a saída: reduzir descartáveis (desechables) protege o mar."],
    ["pv-es-em-02", "Espanhol", "em", "2ª série", "", "Conectores (conectivos)", "Interpretar a relação de concessão expressa por aunque",
      "Na frase “Aunque llovía mucho, los estudiantes fueron a la escuela”, a palavra aunque expressa uma ideia de:",
      ["Causa: foram porque chovia", "Concessão: foram apesar da chuva forte", "Condição: só iriam se chovesse", "Tempo: foram depois da chuva"], 1,
      "Aunque equivale a “embora/apesar de”: marca um obstáculo (chuva forte) que não impediu a ação. É relação de concessão."],
    ["pv-es-em-03", "Espanhol", "em", "2ª série", "", "Variación lingüística (variação linguística)", "Reconhecer a variação regional do espanhol como legítima",
      "Na Espanha se diz ordenador e coche; em grande parte da América Latina, computadora e carro. Isso mostra que o espanhol:",
      ["Está errado na América Latina", "Varia conforme a região, e todas as formas são legítimas", "Só deve ser falado como na Espanha", "É uma língua sem regras"], 1,
      "Toda língua viva varia por região. Ordenador/computadora e coche/carro são formas corretas em seus lugares: variação não é erro."],
    ["pv-es-em-04", "Espanhol", "em", "3ª série", "", "Por y para (preposições)", "Distinguir o uso de para indicando destinatário/finalidade",
      "Na frase “Este regalo es para ti, porque mañana es tu cumpleaños”, a preposição para indica:",
      ["O lugar onde o presente foi comprado", "A pessoa a quem o presente se destina", "O preço do presente", "O tempo que falta para o aniversário"], 1,
      "Para + pessoa indica destinatário: o presente é para você. Regalo é presente e cumpleaños é aniversário."],

    // ---------- Arte · Ensino Médio ----------
    ["pv-ar-em-01", "Arte", "em", "2ª série", "", "Modernismo brasileiro", "Relacionar a Semana de Arte Moderna de 1922 à ruptura com o academicismo",
      "A Semana de Arte Moderna, realizada em São Paulo em 1922, ficou conhecida por apresentar obras que rompiam com os padrões acadêmicos da época e buscavam uma arte com identidade brasileira. O episódio é importante porque:",
      ["Proibiu a arte estrangeira no Brasil", "Abriu caminho para a renovação da arte e da literatura brasileiras", "Criou a primeira escola de arte do país", "Encerrou a produção artística no Brasil"], 1,
      "A Semana de 1922 questionou o modelo acadêmico europeu e defendeu uma criação moderna e brasileira, influenciando arte e literatura por décadas."],
    ["pv-ar-em-02", "Arte", "em", "1ª série", "", "Leitura de imagem", "Analisar como cor e composição produzem sentido numa imagem",
      "Num cartaz sobre a seca, o artista usa quase só tons de amarelo e marrom, com um céu enorme e vazio ocupando a maior parte da imagem e uma figura humana bem pequena no canto. Essas escolhas visuais servem, principalmente, para:",
      ["Deixar o cartaz mais alegre e festivo", "Transmitir sensação de calor, vazio e fragilidade humana diante da paisagem", "Mostrar que o artista não sabe desenhar pessoas", "Esconder o tema do cartaz"], 1,
      "Cor e composição também comunicam: tons secos, céu imenso e figura pequena criam a sensação de aridez e de pequenez humana — sentido construído visualmente."],
    ["pv-ar-em-03", "Arte", "em", "3ª série", "", "Arte e tecnologia", "Analisar como a reprodução técnica transforma o acesso e o valor da obra",
      "Com a fotografia, o cinema e, hoje, a internet, uma obra de arte pode ser vista por milhões de pessoas sem que elas estejam diante do original. Uma consequência importante dessa reprodução é que:",
      ["A arte deixou de existir", "O acesso à arte se amplia, mas muda a relação do público com a obra única", "Só o original tem qualquer valor cultural", "Museus se tornaram proibidos"], 1,
      "A reprodução democratiza o acesso, mas transforma a experiência: ver a imagem na tela não é o mesmo que estar diante da obra original, com seu tamanho, textura e lugar."],
    ["pv-ar-em-04", "Arte", "em", "2ª série", "", "Arte urbana e espaço público", "Debater a arte urbana e sua relação com a cidade e o espaço público",
      "Grafites coloridos cobrem muros de muitas cidades e, em vários lugares, passaram a ser reconhecidos como arte e até protegidos como patrimônio. Esse reconhecimento indica que:",
      ["Toda pintura em muro é automaticamente vandalismo", "A cidade também é espaço de expressão artística e de debate sobre o que é arte", "Arte só existe dentro de museus", "O grafite não tem relação com a cultura urbana"], 1,
      "O grafite mostra a arte ocupando a rua e provocando a pergunta “o que é arte?”. Reconhecê-lo como expressão cultural muda a relação da cidade com seus muros."],

    // ---------- Filosofia · Ensino Médio ----------
    ["pv-fi-em-01", "Filosofia", "em", "2ª série", "", "Ética kantiana", "Aplicar a ideia de tratar as pessoas como fins, e não como meios",
      "Para Kant, devemos tratar cada pessoa sempre como um fim em si mesma, nunca apenas como meio para nossos objetivos. Um exemplo de conduta contrária a esse princípio seria:",
      ["Pedir ajuda a um colega explicando o motivo", "Mentir para um amigo só para conseguir um favor dele", "Contratar alguém pagando um salário justo", "Estudar para passar no vestibular"], 1,
      "Mentir para usar o amigo como instrumento trata a pessoa apenas como meio. Para Kant, isso fere a dignidade humana, que não tem preço."],
    ["pv-fi-em-02", "Filosofia", "em", "1ª série", "", "Alegoria da caverna (Platão)", "Interpretar a alegoria da caverna como crítica às aparências",
      "Na alegoria da caverna, de Platão, prisioneiros acorrentados veem apenas sombras projetadas na parede e as tomam pela realidade. A alegoria serve, principalmente, para criticar:",
      ["Quem estuda filosofia", "A confusão entre aparência e conhecimento verdadeiro", "O uso de cavernas como moradia", "A arte de projetar sombras"], 1,
      "As sombras são as aparências tomadas como verdade. Sair da caverna simboliza o esforço de conhecer a realidade além do que parece ser."],
    ["pv-fi-em-03", "Filosofia", "em", "3ª série", "", "Liberdade e responsabilidade", "Relacionar liberdade de escolha e responsabilidade pelas consequências",
      "Um estudante diz: “Eu sou livre, então posso faltar a todas as aulas”. Do ponto de vista filosófico, o problema desse raciocínio é que ele separa a liberdade de:",
      ["Qualquer regra da escola", "A responsabilidade pelas consequências das próprias escolhas", "A opinião dos colegas", "A necessidade de dormir bem"], 1,
      "Liberdade não é ausência de consequência: escolher é também responder pelo que a escolha produz. Sem responsabilidade, liberdade vira só impulso."],
    ["pv-fi-em-04", "Filosofia", "em", "2ª série", "", "Lógica e falácias", "Identificar uma falácia ad hominem num debate",
      "Num debate sobre transporte público, um participante responde ao argumento do outro dizendo: “Você nem anda de ônibus, então sua opinião não vale nada”. Esse tipo de resposta é uma falácia porque:",
      ["Apresenta dados demais", "Ataca a pessoa em vez de responder ao argumento dela", "Usa palavras difíceis", "Concorda com o adversário"], 1,
      "É a falácia ad hominem: desqualifica quem fala em vez de examinar o que foi dito. Um argumento vale por suas razões, não por quem o apresenta."],

    // ---------- Sociologia · Ensino Médio ----------
    ["pv-so-em-01", "Sociologia", "em", "1ª série", "", "Fato social (Durkheim)", "Aplicar o conceito de fato social a um exemplo cotidiano",
      "Para Durkheim, fato social é uma maneira de agir, pensar e sentir que existe fora do indivíduo e exerce pressão sobre ele, como as regras de trânsito ou a língua que falamos. Um exemplo de fato social é:",
      ["O gosto pessoal de alguém por um sabor de sorvete", "A obrigação de parar no sinal vermelho", "Um sonho que uma pessoa teve à noite", "A cor preferida de uma criança"], 1,
      "A regra de trânsito já existia antes de cada motorista, vale para todos e pune quem desobedece: é exterior e coercitiva, marcas do fato social."],
    ["pv-so-em-02", "Sociologia", "em", "2ª série", "", "Alienação do trabalho (Marx)", "Interpretar o conceito marxista de alienação do trabalho",
      "Para Marx, o trabalhador se aliena quando produz algo que não lhe pertence, sem controlar o processo nem reconhecer-se no resultado do próprio trabalho. Um exemplo disso é o operário que:",
      ["Cultiva a própria horta e consome o que planta", "Passa o dia apertando um único parafuso numa fábrica, sem saber o que está sendo montado", "Trabalha em casa no seu próprio negócio", "Escolhe livremente o que produzir e para quem vender"], 1,
      "Trabalho fragmentado, sem controle sobre o processo e sem relação com o produto final: o trabalhador estranha o que ele mesmo produz. Isso é alienação."],
    ["pv-so-em-03", "Sociologia", "em", "2ª série", "", "Burocracia e racionalização (Weber)", "Caracterizar a burocracia moderna segundo Weber",
      "Segundo Weber, a burocracia moderna se caracteriza por regras escritas, cargos com funções definidas e decisões tomadas com base em critérios impessoais, e não em favores pessoais. Um exemplo dessa lógica é:",
      ["Um funcionário que atende primeiro os amigos", "Um concurso público com edital, prova e classificação por nota", "Um chefe que decide tudo por simpatia", "Uma fila em que passa quem gritar mais alto"], 1,
      "Edital, prova e classificação por critério objetivo expressam a impessoalidade burocrática: vale a regra escrita, não a relação pessoal."],
    ["pv-so-em-04", "Sociologia", "em", "3ª série", "", "Etnocentrismo e relativismo cultural", "Distinguir etnocentrismo de uma postura de respeito à diversidade cultural",
      "Ao visitar uma comunidade indígena, um turista afirma que os costumes locais são “atrasados” porque são diferentes dos da cidade dele. Essa atitude é um exemplo de:",
      ["Relativismo cultural", "Etnocentrismo: julgar outra cultura pelos padrões da própria", "Multiculturalismo", "Pesquisa científica neutra"], 1,
      "Etnocentrismo é tomar a própria cultura como medida de todas as outras. Compreender um costume exige entendê-lo no contexto de quem o vive."],

    // ---------- Geografia · Ensino Médio ----------
    ["pv-ge-em-01", "Geografia", "em", "2ª série", "", "Efeito estufa e mudanças climáticas", "Explicar o papel dos gases de efeito estufa no aquecimento global",
      "A queima de combustíveis fósseis (petróleo, carvão, gás) aumenta a concentração de gases como o CO₂ na atmosfera. O principal efeito desse aumento é:",
      ["Resfriar o planeta, porque o CO₂ bloqueia o Sol", "Intensificar o efeito estufa e elevar a temperatura média da Terra", "Aumentar a camada de ozônio", "Fazer chover sempre no mesmo lugar"], 1,
      "Os gases de efeito estufa retêm parte do calor que a Terra devolveria ao espaço. Com mais CO₂, mais calor fica retido e a temperatura média sobe."],
    ["pv-ge-em-02", "Geografia", "em", "3ª série", "", "Globalização e produção", "Analisar a fragmentação internacional da produção na globalização",
      "Um celular vendido no Brasil pode ter sido projetado nos Estados Unidos, com peças fabricadas em vários países da Ásia e montagem final em outro país. Esse processo é característico da globalização porque mostra:",
      ["Cada país produzindo tudo sozinho", "A produção fragmentada entre países, ligados por comércio e tecnologia", "O fim do comércio internacional", "A volta do trabalho artesanal"], 1,
      "Na globalização, as etapas da produção se espalham pelo mundo buscando custos e condições favoráveis, e os países ficam ligados em cadeias globais."],

    // ---------- Química · Ensino Médio ----------
    ["pv-qui-em-01", "Química", "em", "1ª série", "", "Concentração de soluções", "Calcular a concentração comum de uma solução",
      "Dissolvem-se 20 g de sal em água até completar 500 mL de solução. A concentração comum dessa solução é de:",
      ["10 g/L", "20 g/L", "40 g/L", "0,04 g/L"], 2,
      "Concentração = massa/volume. 500 mL = 0,5 L; 20 g ÷ 0,5 L = 40 g/L. Atenção à conversão de mL para litro."],
    ["pv-qui-em-02", "Química", "em", "3ª série", "", "Combustão", "Identificar os produtos da combustão completa de um hidrocarboneto",
      "Na combustão completa do metano (CH₄), gás usado como combustível, os produtos formados são:",
      ["Carbono (fuligem) e água", "Dióxido de carbono (CO₂) e água", "Monóxido de carbono (CO) e hidrogênio", "Oxigênio e água"], 1,
      "Combustão completa de hidrocarboneto, com oxigênio suficiente, gera CO₂ e H₂O. Com pouco oxigênio, forma-se também CO, gás tóxico."],

    // ---------- Física · Ensino Médio ----------
    ["pv-fis-em-01", "Física", "em", "1ª série", "", "Leis de Newton (ação e reação)", "Aplicar a terceira lei de Newton a uma situação cotidiana",
      "Ao caminhar, empurramos o chão para trás com os pés e o corpo se move para a frente. Isso acontece porque:",
      ["O chão não exerce força nenhuma", "Para toda ação existe uma reação de mesma intensidade e sentido contrário: o chão empurra o pé para a frente", "A gravidade empurra o corpo para a frente", "O atrito impede qualquer movimento"], 1,
      "É a terceira lei de Newton: o pé empurra o chão para trás (ação) e o chão empurra o pé para a frente (reação). É essa reação que nos faz andar."],
    ["pv-fis-em-02", "Física", "em", "2ª série", "", "Ondas (frequência e comprimento de onda)", "Calcular a frequência de uma onda a partir de velocidade e comprimento de onda",
      "Uma onda se propaga a 340 m/s e tem comprimento de onda de 1,7 m. Sua frequência é de:",
      ["578 Hz", "200 Hz", "100 Hz", "20 Hz"], 1,
      "Vale v = λ × f, logo f = v/λ = 340 ÷ 1,7 = 200 Hz. Frequência é quantas oscilações passam por segundo."],

    // ---------- Biologia · Ensino Médio ----------
    ["pv-bio-em-01", "Biologia", "em", "2ª série", "", "Vacinas e sistema imunológico", "Explicar como a vacina prepara o sistema imunológico",
      "Ao tomar uma vacina, a pessoa recebe o agente causador da doença morto, enfraquecido ou apenas partes dele. A proteção acontece porque o corpo:",
      ["Fica imune a todas as doenças para sempre", "Produz defesas e guarda memória imunológica contra aquele agente", "Passa a não precisar mais de alimentação saudável", "Elimina todos os microrganismos do ambiente"], 1,
      "A vacina “treina” o sistema imunológico sem causar a doença: se o agente real aparecer, a resposta de defesa é rápida e forte graças à memória imunológica."],
    ["pv-bio-em-02", "Biologia", "em", "3ª série", "", "DNA, RNA e síntese de proteínas", "Relacionar DNA, RNA mensageiro e produção de proteínas",
      "Na célula, a informação para produzir uma proteína está guardada no DNA, dentro do núcleo. Para essa informação chegar aos ribossomos, onde a proteína é montada, ela é copiada para uma molécula de:",
      ["Glicose", "RNA mensageiro", "Lipídio", "Água"], 1,
      "O DNA é transcrito em RNA mensageiro, que sai do núcleo e leva a “receita” ao ribossomo, onde os aminoácidos são montados na ordem certa."],

    // ---------- História · Ensino Médio ----------
    ["pv-hi-em-01", "História", "em", "3ª série", "", "Era Vargas e direitos trabalhistas", "Relacionar a Era Vargas à criação de direitos trabalhistas no Brasil",
      "Durante a Era Vargas (1930–1945), foram criados o Ministério do Trabalho, a carteira de trabalho e, em 1943, a CLT, que reuniu leis como férias remuneradas e jornada de 8 horas. Essas medidas mostram que o governo Vargas:",
      ["Ignorou completamente os trabalhadores", "Regulou as relações de trabalho, ao mesmo tempo em que buscava controlar os sindicatos", "Acabou com todas as indústrias do país", "Proibiu o trabalho nas cidades"], 1,
      "Vargas concedeu direitos trabalhistas reais, mas também atrelou os sindicatos ao Estado: proteção e controle caminharam juntos no trabalhismo."],
    ["pv-hi-em-02", "História", "em", "3ª série", "", "Descolonização da África e da Ásia", "Contextualizar a independência de países africanos e asiáticos no século XX",
      "Após a Segunda Guerra Mundial, dezenas de países da África e da Ásia conquistaram a independência em relação às potências europeias, como a Índia (1947) e Angola e Moçambique (1975). Esse processo, chamado descolonização, foi impulsionado, entre outros fatores, por:",
      ["O fortalecimento dos impérios coloniais europeus", "Movimentos de libertação nacional e o enfraquecimento das potências europeias após a guerra", "A decisão dos colonizadores de abandonar as colônias sem resistência", "A ausência de populações nas colônias"], 1,
      "A guerra enfraqueceu a Europa e os povos colonizados organizaram movimentos de libertação: a combinação dos dois fatores desmontou os impérios coloniais."]
  ];

  var idsExistentes = {};
  avaliacao.questoes.forEach(function (q) { idsExistentes[q.id] = true; });
  var base = avaliacao.questoes.length;
  NOVAS.forEach(function (t, idx) {
    if (idsExistentes[t[0]]) return;
    // Mesmo embaralhamento determinístico de conteudo-avaliacao.js, para a
    // resposta certa não cair sempre na mesma letra.
    var ordem = t[8].map(function (_, i) { return i; });
    var semente = ((base + idx + 1) * 2654435761) % 4294967296;
    for (var i = ordem.length - 1; i > 0; i--) {
      semente = (semente * 1664525 + 1013904223) % 4294967296;
      var j = semente % (i + 1);
      var tmp = ordem[i]; ordem[i] = ordem[j]; ordem[j] = tmp;
    }
    avaliacao.questoes.push({
      id: t[0], materia: t[1], etapa: t[2], ano: t[3], bncc: t[4],
      conteudo: t[5], habilidade: t[6], enunciado: t[7],
      alternativas: ordem.map(function (i) { return t[8][i]; }),
      correta: ordem.indexOf(t[9]), gabarito: t[10]
    });
    idsExistentes[t[0]] = true;
  });

  // ---------- Enriquecimento das questões existentes ----------
  // Regras por matéria: [regex sobre texto normalizado (sem acentos, minúsculo),
  // conteudo, habilidade]. A primeira regra que casa vence; por isso as mais
  // específicas vêm antes das genéricas.
  var REGRAS = {
    "Língua Portuguesa": [
      [/paragrafo novo/, "Estrutura do parágrafo", "Reconhecer a função do parágrafo na organização do texto"],
      [/cronica/, "Crônica", "Reconhecer características do gênero crônica"],
      [/versos|tema do poema/, "Poema e linguagem poética", "Identificar o tema de um poema a partir de seus versos"],
      [/ingredientes|modo de preparo/, "Gêneros textuais (receita)", "Reconhecer um gênero textual por suas marcas típicas"],
      [/artigo de opiniao/, "Artigo de opinião", "Identificar a tese defendida num artigo de opinião"],
      [/charge/, "Charge e linguagem visual", "Interpretar a crítica de uma charge pela relação entre desenho e texto"],
      [/propaganda/, "Propaganda e persuasão", "Analisar o efeito persuasivo de uma propaganda"],
      [/noticia viral|sem autor nem fonte/, "Leitura crítica e checagem de fontes", "Adotar atitude crítica diante de informação sem fonte"],
      [/duas noticias|posicionamentos diferentes/, "Posicionamento em textos jornalísticos", "Comparar posicionamentos sobre um mesmo fato"],
      [/dois textos.*divergir|divergir principalmente/, "Comparação de textos", "Explicar por que textos sobre o mesmo tema podem divergir"],
      [/intertextualidade|referencia a outro texto/, "Intertextualidade", "Reconhecer a referência a outro texto e seu efeito de sentido"],
      [/revisao de uma redacao|revisao/, "Revisão textual", "Aplicar procedimentos produtivos de revisão de texto"],
      [/norma-padrao|norma padrao/, "Norma-padrão", "Reconhecer a frase de acordo com a norma-padrão"],
      [/argumento e forte|dissertativo-argumentativo/, "Argumentação", "Avaliar a força de um argumento num texto dissertativo"],
      [/admitiu|declarou/, "Escolha vocabular e sentido", "Perceber como a troca de uma palavra muda o sentido"],
      [/romance do seculo/, "Literatura e contexto histórico", "Ler obra de outra época considerando seu contexto"],
      [/vocativo|virgula/, "Pontuação (vírgula)", "Identificar o uso da vírgula para separar o vocativo"],
      [/grafada corretamente|escrita corretamente|ortografia/, "Ortografia", "Reconhecer a grafia correta das palavras"],
      [/coracao de pedra|sentido figurado/, "Sentido figurado", "Distinguir sentido literal e figurado de uma expressão"],
      [/que maravilha.*onibus quebrou|ironia/, "Ironia", "Reconhecer o efeito de ironia numa frase"],
      [/palavra .ela. serve/, "Coesão e referenciação", "Identificar a função de um pronome na coesão do texto"],
      [/banco da praca|palavra "banco"/, "Polissemia", "Determinar o sentido de uma palavra pelo contexto"],
      [/casinha/, "Diminutivo e efeito de sentido", "Interpretar o efeito de sentido do diminutivo"],
      [/ideia central/, "Ideia central", "Identificar a ideia central de um texto"],
      [/podemos concluir|ceu escureceu/, "Inferência", "Deduzir informação implícita a partir de pistas do texto"],
      [/onde marina guardou|informacao explicita/, "Informação explícita", "Localizar informação explícita num texto curto"],
      [/faz uma pergunta/, "Tipos de frase", "Reconhecer a frase interrogativa"]
    ],
    "Matemática": [
      [/mare|funcao trigonometrica|seno|cosseno/, "Funções trigonométricas", "Reconhecer fenômeno periódico modelado por função trigonométrica"],
      [/notacao cientifica/, "Notação científica", "Escrever um número em notação científica"],
      [/progressao aritmetica/, "Progressão aritmética", "Determinar um termo de uma progressão aritmética"],
      [/progressao geometrica/, "Progressão geométrica", "Determinar um termo de uma progressão geométrica"],
      [/juros simples|montante/, "Juros simples", "Calcular o montante em juros simples"],
      [/f\(x\)/, "Função afim", "Calcular o valor de uma função para um dado x"],
      [/mediana/, "Mediana", "Determinar a mediana de um conjunto de dados"],
      [/media/, "Média aritmética", "Calcular a média aritmética de valores"],
      [/probabilidade/, "Probabilidade", "Calcular a probabilidade de um evento simples"],
      [/escala 1:/, "Escala", "Converter distância do mapa para a realidade usando a escala"],
      [/hipotenusa|triangulo retangulo/, "Teorema de Pitágoras", "Aplicar o teorema de Pitágoras num triângulo retângulo"],
      [/torneiras/, "Proporcionalidade inversa", "Resolver problema de grandezas inversamente proporcionais"],
      [/desconto/, "Porcentagem (desconto)", "Calcular o preço final após um desconto percentual"],
      [/sobe 10% e depois cai|aumento percentual|% de/, "Porcentagem", "Calcular porcentagens e variações percentuais"],
      [/temperatura|graus/, "Números inteiros", "Operar com números negativos numa situação de temperatura"],
      [/se x =|valor de 2x/, "Expressões algébricas", "Calcular o valor numérico de uma expressão algébrica"],
      [/preco depende da distancia|variavel/, "Variáveis e dependência", "Identificar a variável independente numa relação"],
      [/fracao.*equivalente|equivalente a/, "Frações equivalentes", "Reconhecer frações equivalentes"],
      [/fracao e maior|qual fracao/, "Comparação de frações", "Comparar frações para determinar a maior"],
      [/pizza|fracao da/, "Frações (parte do todo)", "Interpretar fração como parte do todo"],
      [/de 20 balas|2\/5 de/, "Fração de uma quantidade", "Calcular a fração de uma quantidade"],
      [/perimetro/, "Perímetro", "Calcular o perímetro de uma figura plana"],
      [/volume|paralelepipedo/, "Volume", "Calcular o volume de um paralelepípedo"],
      [/troco|caderno custa/, "Sistema monetário", "Resolver problema com dinheiro e troco"],
      [/pesquisa.*preferem|quantos alunos a mais/, "Leitura de dados", "Comparar quantidades apresentadas numa pesquisa"],
      [/divididas igualmente|dividir/, "Divisão", "Resolver problema de divisão em partes iguais"],
      [/caixas com .* lapis|ao todo/, "Multiplicação", "Resolver problema de multiplicação como soma de parcelas iguais"],
      [/cadernos custam|mesmo preco/, "Proporcionalidade direta", "Resolver problema de proporcionalidade direta"],
      [/25 x 16|de cabeca/, "Estratégias de cálculo mental", "Usar estratégia de decomposição para multiplicar de cabeça"],
      [/maior numero/, "Valor posicional", "Comparar números naturais pelo valor posicional"],
      [/duas turmas juntas|alunos ha nas/, "Adição", "Resolver problema de adição com quantidades do cotidiano"]
    ],
    "Ciências": [
      [/calor e temperatura|agitacao das particulas/, "Calor e temperatura", "Distinguir calor de temperatura"],
      [/menor unidade.*seres vivos|celula/, "Célula", "Identificar a célula como unidade estrutural dos seres vivos"],
      [/agua misturada com oleo|mistura/, "Misturas", "Classificar uma mistura como homogênea ou heterogênea"],
      [/cerrado/, "Biomas brasileiros (Cerrado)", "Caracterizar o Cerrado brasileiro"],
      [/chuveiro.*w|consumo de energia/, "Energia elétrica e consumo", "Calcular o consumo de energia de um aparelho"],
      [/polinizacao/, "Polinização", "Explicar a importância da polinização para as plantas"],
      [/mendel|ervilhas/, "Hereditariedade (Mendel)", "Compreender a transmissão de características segundo Mendel"],
      [/estacoes do ano|translacao/, "Movimentos da Terra", "Relacionar a translação da Terra às estações do ano"],
      [/morcego|mamifero/, "Classificação dos animais", "Classificar um animal por suas características"],
      [/cadeia capim|produtor/, "Cadeia alimentar", "Identificar o produtor numa cadeia alimentar"],
      [/roupa molhada seca|evaporacao/, "Estados físicos da água", "Explicar a evaporação no cotidiano"],
      [/panela que vai ao fogo|material mais adequado/, "Propriedades dos materiais", "Escolher material adequado por suas propriedades"],
      [/dia e a noite/, "Movimentos da Terra", "Explicar o dia e a noite pela rotação da Terra"],
      [/coracao/, "Sistema cardiovascular", "Identificar a função do coração"],
      [/planta crescer|vaso/, "Necessidades das plantas", "Reconhecer condições para o crescimento de uma planta"],
      [/cuidar da agua/, "Uso consciente da água", "Reconhecer atitudes de cuidado com a água"]
    ],
    "História": [
      [/atenas|democracia.*antiga/, "Democracia ateniense", "Identificar quem participava da democracia na Atenas antiga"],
      [/conquista europeia da america|povos indigenas/, "Conquista da América", "Analisar impactos da conquista europeia para os povos indígenas"],
      [/iluminismo/, "Iluminismo", "Identificar ideias centrais do Iluminismo"],
      [/proclamacao da republica/, "Proclamação da República", "Situar no tempo a Proclamação da República no Brasil"],
      [/reinos africanos|mali/, "Reinos africanos", "Reconhecer a importância histórica de reinos africanos como o Mali"],
      [/abolicao da escravatura|1888/, "Abolição e pós-abolição", "Analisar a situação da população negra após a abolição"],
      [/duas fontes|comparar.*fontes/, "Fontes históricas", "Comparar fontes sobre um mesmo acontecimento com olhar crítico"],
      [/escravidao no brasil colonial/, "Escravidão no Brasil", "Explicar fatores que sustentaram a escravidão no Brasil"],
      [/constituicao federal de 1988|constituicao cidada/, "Constituição de 1988", "Explicar por que a Constituição de 1988 é chamada de cidadã"],
      [/ditadura militar/, "Ditadura militar brasileira", "Caracterizar o regime militar brasileiro (1964–1985)"],
      [/populacao brasileira se formou/, "Formação do povo brasileiro", "Identificar os povos que formaram a população brasileira"],
      [/festa popular|patrimonio/, "Patrimônio cultural", "Reconhecer uma festa popular como patrimônio cultural"],
      [/fotografia antiga/, "Fontes históricas", "Usar uma fotografia antiga como fonte sobre o passado"],
      [/direito garantido as criancas/, "Direitos das crianças", "Reconhecer direitos garantidos às crianças no Brasil"],
      [/espacos de convivencia/, "Comunidade e convivência", "Identificar espaços de convivência da comunidade"]
    ],
    "Geografia": [
      [/urbanizacao acelerada/, "Urbanização", "Analisar problemas da urbanização sem planejamento"],
      [/desmatamento da amazonia/, "Amazônia e clima", "Relacionar o desmatamento da Amazônia ao clima de outras regiões"],
      [/terras indigenas/, "Terras indígenas", "Explicar a importância da demarcação de terras indígenas"],
      [/ciclo da agua|formacao das nuvens/, "Ciclo da água", "Identificar etapas do ciclo da água"],
      [/rotacao da terra dura/, "Movimentos da Terra", "Identificar a duração da rotação da Terra"],
      [/populacao brasileira esta mais concentrada/, "Distribuição da população", "Localizar onde a população brasileira se concentra"],
      [/especie humana surgiu/, "Origem da espécie humana", "Localizar a origem da espécie humana segundo a ciência"],
      [/migracoes atuais/, "Migrações", "Identificar motivos das migrações atuais"],
      [/produtos descartaveis/, "Consumo e resíduos", "Analisar efeitos do consumo exagerado de descartáveis"],
      [/legenda serve/, "Leitura de mapas", "Explicar a função da legenda num mapa"],
      [/rio da cidade encheu/, "Chuvas e rios", "Relacionar chuvas fortes à cheia de um rio"],
      [/lixo no corrego/, "Poluição e ambiente urbano", "Identificar consequências de jogar lixo num córrego"],
      [/transportar muita carga|meio adequado/, "Meios de transporte", "Escolher meio de transporte adequado à carga e à distância"],
      [/ponto de referencia/, "Localização e referência", "Usar pontos de referência para localizar um lugar"]
    ],
    "Arte": [
      [/elementos das artes visuais/, "Elementos das artes visuais", "Identificar elementos constitutivos das artes visuais"],
      [/violao.*flauta|mesma nota/, "Timbre", "Distinguir o timbre de instrumentos diferentes"],
      [/pintura, escultura e desenho/, "Linguagens artísticas", "Reconhecer pintura, escultura e desenho como artes visuais"],
      [/patrimonio cultural de um lugar/, "Patrimônio cultural", "Compreender o que significa valorizar o patrimônio cultural"],
      [/analisar uma pintura/, "Análise de obra de arte", "Observar elementos de uma pintura além do tema"],
      [/intensidade de um som/, "Intensidade sonora", "Identificar a intensidade como qualidade do som"],
      [/curador/, "Exposição e curadoria", "Identificar o papel do curador numa exposição"]
    ],
    "Língua Inglesa": [
      [/my garden|red flowers/, "Reading comprehension (leitura)", "Compreender a ideia principal de um texto curto em inglês"],
      [/yesterday, she/, "Simple past (passado simples)", "Completar frase no passado simples com o verbo adequado"],
      [/library open|aviso/, "Reading signs (leitura de avisos)", "Localizar horário em um aviso em inglês"]
    ],
    "Biologia": [
      [/predadores de topo/, "Relações ecológicas", "Prever efeitos da retirada de predadores de topo de um ecossistema"],
      [/na fotossintese/, "Fotossíntese", "Explicar a conversão de energia na fotossíntese"],
      [/selecao natural|evolucao/, "Evolução e seleção natural", "Explicar a seleção natural de características vantajosas"],
      [/biodiversidade/, "Biodiversidade", "Argumentar sobre a importância de preservar a biodiversidade"],
      [/genotipo aa|probabilidade de crianca/, "Genética (cruzamentos)", "Calcular a probabilidade de um genótipo num cruzamento"]
    ],
    "Química": [
      [/massa total dos produtos|sistema fechado/, "Conservação da massa", "Aplicar a conservação da massa numa reação química"],
      [/ph = 3|ph/, "pH e acidez", "Classificar uma solução pelo valor de pH"],
      [/cloreto de sodio|ligacao/, "Ligações químicas", "Identificar o tipo de ligação num composto iônico"],
      [/separar agua e alcool|mistura homogenea/, "Separação de misturas", "Escolher método de separação para mistura homogênea"]
    ],
    "Física": [
      [/energia cinetica|velocidade.*dobra/, "Energia cinética", "Relacionar velocidade e energia cinética"],
      [/lampadas ligadas em serie|circuito/, "Circuitos elétricos", "Prever o comportamento de lâmpadas em série"],
      [/radiacao ultravioleta|protetor solar/, "Radiação ultravioleta", "Explicar riscos da radiação ultravioleta e a função do protetor solar"],
      [/velocidade media|percorre 120 km/, "Velocidade média", "Calcular a velocidade média de um deslocamento"]
    ],
    "Filosofia": [
      [/questao etica/, "Ética", "Reconhecer o que caracteriza uma questão ética"]
    ],
    "Sociologia": [
      [/industria cultural/, "Indústria cultural", "Explicar o conceito de indústria cultural"]
    ]
  };

  var FALLBACK = {
    "Língua Portuguesa": ["Leitura e interpretação", "Interpretar texto e reconhecer efeitos de sentido da linguagem"],
    "Matemática": ["Resolução de problemas", "Interpretar a situação e aplicar o conceito matemático adequado"],
    "Ciências": ["Ciências da natureza", "Relacionar fenômenos naturais a explicações científicas"],
    "História": ["História e sociedade", "Interpretar processos históricos e suas permanências e mudanças"],
    "Geografia": ["Espaço geográfico", "Analisar relações entre sociedade, natureza e espaço"],
    "Arte": ["Arte e cultura", "Apreciar e analisar manifestações artísticas e culturais"],
    "Educação Física": ["Práticas corporais", "Compreender práticas corporais, saúde e cultura do movimento"],
    "Língua Inglesa": ["English reading (leitura em inglês)", "Compreender textos curtos em língua inglesa"],
    "Espanhol": ["Lectura en español (leitura em espanhol)", "Compreender textos curtos em língua espanhola"],
    "Biologia": ["Biologia geral", "Relacionar estruturas e processos dos seres vivos"],
    "Química": ["Química geral", "Interpretar fenômenos e transformações da matéria"],
    "Física": ["Física geral", "Aplicar conceitos físicos a situações do cotidiano"],
    "Filosofia": ["Filosofia e reflexão", "Refletir criticamente sobre questões humanas fundamentais"],
    "Sociologia": ["Sociologia e sociedade", "Analisar fenômenos sociais com conceitos sociológicos"]
  };

  function normalizar(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  avaliacao.questoes.forEach(function (q) {
    if (q.conteudo && q.habilidade) return;
    var texto = normalizar(q.enunciado + " " + (q.alternativas || []).join(" "));
    var regras = REGRAS[q.materia] || [];
    var achado = null;
    for (var i = 0; i < regras.length; i++) {
      if (regras[i][0].test(texto)) { achado = regras[i]; break; }
    }
    if (!achado) {
      var fb = FALLBACK[q.materia] || ["Conteúdo geral", "Aplicar o conceito estudado à situação proposta"];
      achado = [null, fb[0], fb[1]];
    }
    if (!q.conteudo) q.conteudo = achado[1];
    if (!q.habilidade) q.habilidade = achado[2];
  });
})();
