// Conselho e parecer (Igor, 2026-12-27): o professor registra a
// leitura dele sobre cada estudante numa escala interna de 0 a 10
// e o app gera o parecer descritivo do período. A escala NUNCA
// aparece no texto — família e estudante não sabem dela.
// Parecer descritivo = registro avaliativo qualitativo do
// percurso, avanços e necessidades, além de notas e conceitos.
// Estrutura em 4 partes, 8 a 15 linhas, evidências observáveis,
// sem enrolação: objetivo, profissional, linguagem acessível e
// sensível. 1) Ponto de partida; 2) Avanços observados;
// 3) O que ainda pede apoio; 4) Encaminhamentos.
// Quem mais precisa: Ensino Religioso, Projeto de Vida, matérias
// afins e profissionais da educação especial — cobertos de verdade
// no gerador, não só as matérias do Planejamento. Sem IA: banco
// amplo de frases combináveis por parte e por faixa, para nenhum
// parecer da turma sair igual nem pasteurizado.
window.PackParecer = (function () {
  "use strict";

  function faixa(nota) {
    var n = Number(nota);
    if (!isFinite(n)) return null;
    if (n >= 9) return "destaque";
    if (n >= 7.5) return "consolidado";
    if (n >= 6) return "desenvolvimento";
    if (n >= 4.5) return "atencao";
    return "apoio";
  }
  var ROTULO_FAIXA = {
    destaque: "Destaque no período",
    consolidado: "Aprendizagem consolidada",
    desenvolvimento: "Em desenvolvimento",
    atencao: "Precisa de atenção",
    apoio: "Precisa de apoio próximo"
  };

  // Habilidades/evidências observáveis por matéria, na linguagem da
  // BNCC e do cotidiano da sala. Ensino Religioso, Projeto de Vida
  // e Educação Especial com repertório próprio e amplo.
  var HABILIDADES = {
    "Ensino Religioso": [
      "reconhecer símbolos, narrativas e celebrações de diferentes tradições religiosas com respeito",
      "identificar valores presentes nas histórias trabalhadas, como cuidado, partilha e justiça",
      "escutar colegas de crenças diferentes sem interromper e sem debochar",
      "relacionar atitudes do dia a dia — pedir desculpas, ajudar, perdoar — com os valores estudados",
      "expressar o que pensa sobre temas como vida, morte, natureza e sentido, com palavras próprias",
      "perceber a diversidade religiosa presente na turma, na escola e no bairro",
      "participar de rodas de conversa sobre ética e convivência trazendo exemplos concretos",
      "cuidar de espaços e objetos que têm significado para outras pessoas e culturas"
    ],
    "Projeto de Vida": [
      "nomear qualidades, interesses e limites próprios com honestidade crescente",
      "definir metas curtas de estudo e acompanhar se foram cumpridas",
      "organizar a rotina com horários de estudo, descanso e lazer",
      "tomar decisões considerando consequências para si e para os outros",
      "pesquisar profissões e caminhos de formação ligados aos próprios sonhos",
      "trabalhar em grupo dividindo tarefas e cumprindo a parte combinada",
      "lidar com frustrações e mudar de estratégia sem desistir do objetivo",
      "apresentar planos e ideias para a turma com clareza e segurança crescente"
    ],
    "Educação Especial (AEE)": [
      "comunicar necessidades, escolhas e sentimentos com os recursos que utiliza",
      "participar das atividades da turma com os apoios combinados",
      "realizar tarefas de autonomia — organizar materiais, seguir a rotina, cuidar dos pertences",
      "reconhecer letras, palavras e números em situações reais do dia a dia",
      "resolver situações práticas de quantidade, tempo e dinheiro com apoio concreto",
      "conviver com colegas em jogos e trabalhos em dupla, respeitando combinados",
      "usar o corpo com mais coordenação e segurança nas atividades motoras",
      "manter atenção em atividades curtas e concluir o que começou",
      "pedir ajuda quando precisa, em vez de se afastar da atividade",
      "demonstrar o que aprendeu por desenho, fala, gesto ou escolha entre opções"
    ],
    "Língua Portuguesa": ["ler textos de gêneros variados compreendendo o que está dito e o que está nas entrelinhas", "escrever textos organizados, com começo, meio e fim, adequados a quem vai ler", "revisar a própria escrita cuidando de ortografia, pontuação e concordância", "participar de conversas e debates ouvindo, argumentando e respeitando a vez do outro", "reconhecer como a linguagem muda conforme a situação e a intenção de quem fala ou escreve", "usar a leitura para aprender outros assuntos e formar opinião própria"],
    "Literatura": ["ler obras literárias percebendo tema, narrador, personagens e o efeito das escolhas do autor", "relacionar o texto literário com o contexto histórico e cultural em que foi produzido", "interpretar figuras de linguagem e recursos expressivos da poesia e da prosa", "comparar obras e autores construindo repertório de leitura", "expressar leitura crítica com argumentos apoiados no texto"],
    "Matemática": ["resolver problemas com números e operações escolhendo a estratégia mais adequada", "trabalhar com frações, decimais e porcentagem em situações do dia a dia", "reconhecer padrões, regularidades e relações entre grandezas", "interpretar e construir tabelas e gráficos a partir de dados", "raciocinar sobre formas, medidas, área e volume no espaço", "explicar o caminho usado para resolver, e não só apresentar a resposta"],
    "Ciências": ["observar fenômenos da natureza formulando perguntas e hipóteses", "relacionar seres vivos, ambiente e saúde em explicações com base em evidências", "compreender matéria, energia e transformações no cotidiano", "ler e produzir registros de investigação com tabelas, desenhos e textos curtos", "cuidar do corpo e do ambiente com atitudes sustentadas pelo conhecimento científico"],
    "Biologia": ["explicar o funcionamento dos seres vivos do nível celular ao ecossistema", "relacionar evolução, hereditariedade e diversidade da vida", "interpretar dados e experimentos com olhar científico", "compreender saúde, ambiente e tecnologia nas decisões do dia a dia"],
    "Química": ["compreender a constituição da matéria e suas transformações", "relacionar substâncias, misturas e reações com situações reais", "usar a linguagem química — símbolos, fórmulas e equações — com segurança crescente", "interpretar experimentos e dados quantitativos das transformações químicas"],
    "Física": ["descrever movimentos, forças e energia com modelos e medidas", "relacionar fenômenos físicos com tecnologias do cotidiano", "resolver problemas quantitativos interpretando o significado dos resultados", "ler gráficos e tabelas de grandezas físicas com autonomia"],
    "História": ["compreender processos históricos relacionando passado e presente", "analisar fontes de épocas diferentes percebendo quem fala e com que intenção", "situar acontecimentos no tempo e no espaço com noções de duração, simultaneidade e mudança", "reconhecer a diversidade de povos e culturas na formação do Brasil e do mundo", "argumentar sobre temas históricos com base em evidências"],
    "Geografia": ["ler mapas, imagens e dados para compreender o espaço em que vive", "relacionar natureza, trabalho e modos de vida nos lugares", "compreender cidade, campo, redes e fluxos que organizam o território", "perceber problemas ambientais e sociais propondo leituras fundamentadas", "usar a linguagem cartográfica — escala, legenda, orientação — com autonomia"],
    "Arte": ["criar produções artísticas experimentando materiais, técnicas e linguagens", "apreciar obras de arte percebendo elementos visuais, sonoros e expressivos", "relacionar a arte com culturas, épocas e identidades diferentes", "apresentar e comentar o próprio processo de criação", "trabalhar em grupo em propostas artísticas coletivas"],
    "Educação Física": ["participar de jogos, esportes e práticas corporais com respeito às regras e aos colegas", "compreender o corpo, o movimento e os cuidados com a saúde", "cooperar em equipe assumindo papéis diferentes nas atividades", "reconhecer práticas corporais de culturas diversas", "cuidar da própria segurança e da dos colegas durante as atividades"],
    "Inglês": ["compreender textos curtos em inglês identificando informações principais", "comunicar-se em situações simples do cotidiano usando o repertório aprendido", "reconhecer palavras e estruturas da língua em músicas, placas e mídias", "perceber a presença do inglês no mundo e sua função de língua franca"],
    "Espanhol": ["compreender textos curtos em espanhol identificando informações principais", "comunicar-se em situações simples do cotidiano usando o repertório aprendido", "reconhecer semelhanças e diferenças entre o espanhol e o português", "conhecer culturas dos países de língua espanhola"],
    "Filosofia": ["questionar ideias prontas com argumentos organizados", "relacionar conceitos filosóficos com situações da vida real", "ler textos filosóficos identificando tese e argumentos", "debater com respeito, ouvindo e respondendo ao outro"],
    "Sociologia": ["compreender como a sociedade se organiza e como os indivíduos se relacionam com ela", "analisar fenômenos sociais com conceitos e dados, para além do senso comum", "perceber diversidade cultural, desigualdades e direitos na vida social", "argumentar sobre temas da atualidade com fundamentação"],
    "Tecnologias": ["usar ferramentas digitais para pesquisar, produzir e comunicar", "compreender como funcionam tecnologias do cotidiano", "agir com segurança, ética e responsabilidade no ambiente digital", "resolver problemas com pensamento computacional, passo a passo"]
  };
  // evidências transversais: linguagem, autonomia, corpo e convivência
  var TRANSVERSAIS = [
    "organizar materiais e registros com autonomia crescente",
    "conviver com os colegas respeitando combinados e resolvendo conflitos conversando",
    "expressar ideias e sentimentos com clareza, oralmente e por escrito",
    "persistir diante de tarefas difíceis, revisando a estratégia quando necessário",
    "cuidar do corpo, da higiene e dos espaços compartilhados",
    "participar das atividades coletivas assumindo responsabilidades"
  ];
  var HABILIDADES_GERAIS = TRANSVERSAIS.concat([
    "relacionar o que aprende na escola com situações da vida real",
    "aprender com autonomia crescente, organizando estudos e materiais"
  ]);
  var MATERIAS = ["Ensino Religioso", "Projeto de Vida", "Educação Especial (AEE)"]
    .concat(Object.keys(HABILIDADES).filter(function (m) {
      return ["Ensino Religioso", "Projeto de Vida", "Educação Especial (AEE)"].indexOf(m) < 0;
    })).concat(["Outra matéria"]);
  var ANOS = ["Educação Infantil", "1º ano", "2º ano", "3º ano", "4º ano", "5º ano", "6º ano", "7º ano", "8º ano", "9º ano", "1ª série EM", "2ª série EM", "3ª série EM", "EJA"];

  // ---------- 1) ponto de partida ----------
  var PARTIDA = {
    destaque: [
      "No início do {periodo}, {nome} já demonstrava base sólida em {materia} e autonomia nas atividades propostas.",
      "A avaliação inicial do {periodo} mostrou {nome} com segurança nos conteúdos de {materia} e participando desde as primeiras aulas.",
      "{nome} começou o {periodo} com domínio consistente de {materia} e boa organização dos estudos.",
      "No ponto de partida deste {periodo}, {nome} apresentava repertório amplo em {materia} e facilidade para novos desafios.",
      "Logo nas primeiras semanas, {nome} evidenciou compreensão firme de {materia} e postura madura em sala.",
      "O diagnóstico inicial indicou {nome} acima do esperado para a etapa em {materia}, com leitura e registros cuidadosos.",
      "{nome} iniciou o {periodo} demonstrando autonomia, constância e interesse genuíno por {materia}.",
      "Desde o começo do {periodo}, {nome} se destacou em {materia} pela qualidade das produções e pela participação."
    ],
    consolidado: [
      "No início do {periodo}, {nome} demonstrava base adequada em {materia} e acompanhava as atividades com autonomia crescente.",
      "A avaliação inicial mostrou {nome} com os pré-requisitos de {materia} bem encaminhados.",
      "{nome} começou o {periodo} participando das aulas de {materia} e cumprindo as tarefas com regularidade.",
      "No ponto de partida, {nome} apresentava compreensão satisfatória de {materia}, com pontos a lapidar.",
      "Nas primeiras semanas, {nome} evidenciou segurança nos conteúdos centrais de {materia}.",
      "O diagnóstico inicial indicou {nome} dentro do esperado para a etapa em {materia}.",
      "{nome} iniciou o {periodo} com organização e disposição para enfrentar os conteúdos novos de {materia}.",
      "Desde o começo, {nome} mostrou constância em {materia} e boa relação com colegas e professores."
    ],
    desenvolvimento: [
      "No início do {periodo}, {nome} apresentava base parcial em {materia}, com alguns conteúdos anteriores ainda em construção.",
      "A avaliação inicial mostrou {nome} em processo de consolidação em {materia}, necessitando de retomadas pontuais.",
      "{nome} começou o {periodo} com compreensão do essencial de {materia}, mas com insegurança em tarefas mais longas.",
      "No ponto de partida, {nome} participava das aulas, embora dependesse de apoio para organizar registros e estudos.",
      "Nas primeiras semanas, {nome} evidenciou avanços possíveis em {materia}, com ritmo próprio de aprendizagem.",
      "O diagnóstico inicial indicou {nome} próximo do esperado para a etapa, com lacunas específicas a trabalhar.",
      "{nome} iniciou o {periodo} demonstrando esforço em {materia}, ainda que com oscilações de atenção e entrega.",
      "Desde o começo do {periodo}, {nome} mostrou disposição para aprender {materia}, pedindo ajuda com frequência."
    ],
    atencao: [
      "No início do {periodo}, {nome} já apresentava lacunas importantes em {materia}, que dificultavam acompanhar o ritmo da turma.",
      "A avaliação inicial mostrou {nome} com pré-requisitos frágeis em {materia} e necessidade de acompanhamento próximo.",
      "{nome} começou o {periodo} com dificuldade para compreender as propostas de {materia} e organizar os registros.",
      "No ponto de partida, {nome} demonstrava insegurança em {materia} e evitava participar das atividades orais.",
      "Nas primeiras semanas, ficaram evidentes dificuldades de base em {materia}, somadas a entregas irregulares.",
      "O diagnóstico inicial indicou {nome} abaixo do esperado para a etapa em {materia}, pedindo intervenção planejada.",
      "{nome} iniciou o {periodo} necessitando de mediação frequente para iniciar e concluir as tarefas de {materia}.",
      "Desde o começo, {nome} mostrou esforço intermitente em {materia}, com atenção dispersa nas explicações."
    ],
    apoio: [
      "No início do {periodo}, {nome} apresentava defasagem significativa em {materia}, necessitando de apoio individualizado e contínuo.",
      "A avaliação inicial mostrou {nome} distante dos pré-requisitos de {materia} para a etapa, com necessidade de plano de apoio.",
      "{nome} começou o {periodo} com grande dificuldade para acompanhar as propostas de {materia}, mesmo com mediação.",
      "No ponto de partida, {nome} demonstrava insegurança acentuada e dependência de apoio para tarefas simples da rotina escolar.",
      "Nas primeiras semanas, evidenciaram-se lacunas de base em {materia} e também em autonomia e organização.",
      "O diagnóstico inicial indicou {nome} necessitando de acompanhamento intensivo e de investigação de fatores que interferem na aprendizagem.",
      "{nome} iniciou o {periodo} participando pouco das atividades de {materia} e necessitando de convites constantes para se envolver.",
      "Desde o começo do {periodo}, {nome} requereu atenção individualizada para acessar os conteúdos de {materia}."
    ]
  };

  // ---------- 2) avanços observados ----------
  var AVANCOS = [
    "Ao longo do período, observou-se avanço concreto: {nome} passou a {hab}.",
    "Entre as conquistas do período, destaca-se que {nome} já consegue {hab}.",
    "Nas atividades realizadas, {nome} demonstrou progresso ao {hab}.",
    "É possível evidenciar avanço quando {nome} consegue {hab}, algo que no início exigia muito apoio.",
    "O percurso mostra conquistas reais: {nome} aprendeu a {hab}.",
    "Em diferentes situações de sala, {nome} evidenciou que já sabe {hab}.",
    "Merece registro o avanço de {nome} ao {hab}, percebido nas produções e na participação.",
    "Com o trabalho do período{conteudosFrase}, {nome} desenvolveu a capacidade de {hab}."
  ];
  var AVANCOS2 = [
    "Também se percebe progresso ao {hab2}, com mais segurança do que no início.",
    "Soma-se a isso a evolução ao {hab2}, observada no cotidiano da sala.",
    "Outro avanço evidente é {hab2}, feito com autonomia crescente.",
    "Vale registrar ainda que {nome} passou a {hab2} com regularidade.",
    "Na convivência e na rotina, {nome} avançou ao {hab2}.",
    "Também houve conquista ao {hab2}, importante para as próximas etapas."
  ];

  // ---------- 3) o que ainda pede apoio (metas, sem rótulos) ----------
  var APOIO = {
    destaque: [
      "Como próximo desafio, aprofundar o que já domina, com leituras e problemas mais complexos e registro organizado do raciocínio.",
      "O ponto a lapidar é a revisão final das produções, para que a forma acompanhe a qualidade do conteúdo.",
      "A meta agora é transformar facilidade em profundidade, com estudo autônomo além das tarefas de sala.",
      "Vale incentivar desafios maiores e o compartilhamento de estratégias com os colegas.",
      "Resta cuidar da constância nas semanas mais cheias, mantendo o padrão alcançado.",
      "O próximo passo é ampliar repertório e argumentação, com produções mais autorais."
    ],
    consolidado: [
      "O próximo passo é ganhar ainda mais autonomia na revisão do próprio trabalho antes de entregar.",
      "A meta é manter constância de estudo em casa, principalmente nas semanas de avaliação.",
      "Vale fortalecer a atenção aos detalhes, que por vezes custa o que o conteúdo já garante.",
      "Como desafio, participar ainda mais das discussões, compartilhando o que já sabe.",
      "O cuidado agora é com a organização de materiais e registros, que sustenta o bom desempenho.",
      "A próxima meta é enfrentar com a mesma segurança os conteúdos mais abstratos que virão."
    ],
    desenvolvimento: [
      "Ainda pede apoio a consolidação dos conteúdos trabalhados, com prática curta e frequente em casa.",
      "A meta específica é entregar as tarefas com regularidade e revisar antes de concluir.",
      "Vale fortalecer a atenção durante as explicações e o registro completo no caderno.",
      "O próximo passo é pedir ajuda mais cedo, sem deixar dúvidas acumularem.",
      "Pede apoio a organização da rotina de estudos, com horário fixo, mesmo que breve.",
      "A meta é transformar compreensão em prática constante, com retomadas semanais do que foi estudado."
    ],
    atencao: [
      "Ainda pede apoio a recuperação da base de {materia}, com atividades dirigidas e metas curtas e alcançáveis.",
      "A meta específica é estabelecer rotina diária de estudo, ainda que breve, com acompanhamento da família.",
      "Vale fortalecer frequência, pontualidade e entrega de tarefas, condições para a aprendizagem avançar.",
      "O próximo passo é retomar os conteúdos essenciais em pequenos passos, com verificação frequente da compreensão.",
      "Pede apoio a atenção nas explicações e o registro das atividades, hoje incompletos com frequência.",
      "A meta é recuperar a confiança para participar, começando por tarefas em que {nome} pode ter sucesso."
    ],
    apoio: [
      "Ainda pede apoio intensivo a reconstrução da base, em passos pequenos, com atividades em nível adequado e acompanhamento semanal.",
      "A meta específica é garantir frequência, rotina e participação nas atividades de retomada oferecidas pela escola.",
      "Vale investigar, com a família e a equipe, fatores como visão, audição, sono e bem-estar que podem interferir.",
      "O próximo passo é um plano de apoio individualizado, com metas curtas, registros de avanço e revisão periódica.",
      "Pede apoio o desenvolvimento da autonomia na rotina escolar, com combinados claros e reforço positivo a cada conquista.",
      "A meta é recuperar vínculo e confiança com a aprendizagem, celebrando avanços, por menores que sejam."
    ]
  };

  // ---------- 4) encaminhamentos ----------
  var ENCAMINHAMENTOS = {
    destaque: [
      "Encaminhamentos: manter o incentivo em casa, oferecer desafios e leituras além da escola e seguir acompanhando com o mesmo cuidado.",
      "Combinado com a família: continuar valorizando o esforço e garantir tempo de estudo e de descanso equilibrados.",
      "Para o próximo período, a escola oferecerá aprofundamento; em casa, vale manter a rotina que vem funcionando.",
      "Seguimos em parceria, celebrando o percurso e preparando desafios à altura de {nome}.",
      "Encaminhamento: incentivar autonomia e repertório, sem sobrecarga, preservando o gosto por aprender.",
      "A família pode seguir acompanhando as produções e conversando sobre o que {nome} aprende."
    ],
    consolidado: [
      "Encaminhamentos: manter a rotina de estudos, acompanhar as entregas e valorizar o progresso em casa.",
      "Combinado: escola segue com os conteúdos previstos; família acompanha agenda e caderno semanalmente.",
      "Para o próximo período, manter constância e atenção aos detalhes, com o mesmo apoio da família.",
      "Seguimos em parceria para consolidar ainda mais as aprendizagens de {nome}.",
      "Encaminhamento: incentivar leitura e estudo autônomo, sem perder o equilíbrio com descanso e lazer.",
      "A família pode continuar conversando sobre a escola e reconhecendo o esforço de {nome}."
    ],
    desenvolvimento: [
      "Encaminhamentos: horário fixo e curto de estudo em casa, acompanhamento das tarefas e comunicação frequente com a escola.",
      "Combinado: a escola fará retomadas dos pontos frágeis; a família garante rotina e confere o caderno semanalmente.",
      "Para o próximo período, metas curtas e verificáveis, com reconhecimento de cada avanço de {nome}.",
      "Seguimos acompanhando de perto e contamos com a família para sustentar a constância.",
      "Encaminhamento: reduzir distrações no horário de estudo e valorizar o progresso, sem comparações.",
      "A família pode ajudar perguntando o que foi aprendido no dia e acompanhando as entregas."
    ],
    atencao: [
      "Encaminhamentos: reunião com a família para combinarmos rotina de estudo, acompanhamento das tarefas e metas para o próximo período.",
      "Combinado: escola oferecerá reforço e retomadas; família acompanhará diariamente, mesmo que por poucos minutos.",
      "Para o próximo período, acompanhamento semanal da evolução, com comunicação aberta entre escola e família.",
      "Pedimos presença da família na escola para construirmos juntos as estratégias de apoio a {nome}.",
      "Encaminhamento: cuidar de sono, tempo de tela e organização, fatores que pesam diretamente na aprendizagem.",
      "Seguimos com atenção redobrada e manteremos a família informada dos avanços e das dificuldades."
    ],
    apoio: [
      "Encaminhamentos: reunião urgente com a família e a equipe para construirmos um plano de apoio individualizado, com revisão periódica.",
      "Combinado: escola organizará atividades de retomada em nível adequado; família garantirá frequência, rotina e presença nas conversas.",
      "Para o próximo período, acompanhamento semanal, registros de avanço e ajustes do plano conforme a resposta de {nome}.",
      "Pedimos que a família procure a escola o quanto antes; juntos, definiremos os próximos passos e possíveis encaminhamentos externos.",
      "Encaminhamento: fortalecer vínculo, autonomia e confiança, com metas pequenas e celebração de cada conquista.",
      "Seguimos comprometidos com o percurso de {nome} e precisamos da família como parceira constante nesse cuidado."
    ]
  };


  // ---------- banco ampliado do motor interno ----------
  // Mais fragmentos por parte e faixa, escritos como professor
  // escreve: evidência observável, sem enrolação, sem rótulo.
  var PARTIDA_EXTRA = {
    destaque: [
      "A sondagem do início do {periodo} já mostrava {nome} com repertório acima da média da turma em {materia}.",
      "{nome} chegou ao {periodo} lendo, registrando e argumentando com autonomia em {materia}.",
      "Nas primeiras atividades, {nome} demonstrou domínio dos pré-requisitos e rapidez para relacionar conteúdos novos aos já estudados.",
      "O ponto de partida de {nome} em {materia} era de segurança: compreendia as propostas sem mediação e ajudava colegas."
    ],
    consolidado: [
      "A sondagem inicial indicou {nome} com base firme em {materia} e boa disposição para as atividades.",
      "{nome} chegou ao {periodo} acompanhando as propostas de {materia} e entregando as tarefas no prazo.",
      "Nas primeiras semanas, {nome} demonstrou compreensão adequada e participação regular nas aulas.",
      "O ponto de partida era favorável: {nome} registrava, perguntava e revisava o próprio trabalho."
    ],
    desenvolvimento: [
      "A sondagem inicial mostrou {nome} com base em construção em {materia}, alternando acertos e inseguranças.",
      "{nome} chegou ao {periodo} compreendendo parte das propostas e necessitando de exemplos para começar.",
      "Nas primeiras atividades, {nome} demonstrou esforço, mas registros incompletos e atenção oscilante.",
      "O ponto de partida pedia retomadas pontuais e acompanhamento da organização dos estudos."
    ],
    atencao: [
      "A sondagem inicial já apontava lacunas de base em {materia} e dificuldade para acompanhar as explicações.",
      "{nome} chegou ao {periodo} com entregas irregulares e insegurança diante das tarefas de {materia}.",
      "Nas primeiras semanas, {nome} necessitou de mediação frequente para compreender o que era pedido.",
      "O ponto de partida exigia atenção: pré-requisitos frágeis e pouca autonomia nos registros."
    ],
    apoio: [
      "A sondagem inicial evidenciou defasagem importante em {materia} e necessidade de plano de apoio desde o começo.",
      "{nome} chegou ao {periodo} com grande dificuldade para acessar as propostas, mesmo as mais simples da rotina.",
      "Nas primeiras atividades, {nome} participou pouco e necessitou de apoio individual para iniciar as tarefas.",
      "O ponto de partida era de fragilidade ampla — aprendizagem, autonomia e confiança pediam cuidado conjunto."
    ]
  };
  var AVANCOS_EXTRA = [
    "O avanço aparece nas produções: {nome} já consegue {hab} sem depender de modelo pronto.",
    "Comparando com o início do período, {nome} progrediu ao {hab}, com mais independência.",
    "Nas situações de sala, ficou evidente que {nome} aprendeu a {hab}.",
    "Um ganho importante do período foi {hab}, demonstrado em atividades individuais e coletivas."
  ];
  var AVANCOS2_EXTRA = [
    "Também cresceu ao {hab2}, aspecto que sustenta as próximas aprendizagens.",
    "Na rotina da turma, {nome} passou a {hab2} com mais constância.",
    "Outro ganho percebido é {hab2}, antes feito só com ajuda.",
    "Vale destacar, ainda, o progresso ao {hab2}, reconhecido também pelos colegas."
  ];
  var APOIO_EXTRA = {
    destaque: [
      "Como meta, produzir textos e soluções mais autorais, justificando escolhas e caminhos.",
      "O desafio seguinte é liderar trabalhos em grupo sem deixar de escutar e dividir tarefas.",
      "Vale ampliar repertório cultural e científico, com leituras escolhidas pelo próprio interesse.",
      "A meta é manter excelência com equilíbrio, cuidando também de descanso e convivência."
    ],
    consolidado: [
      "Como meta, revisar produções com critérios combinados antes da entrega final.",
      "O desafio seguinte é sustentar o desempenho nos conteúdos mais exigentes do próximo período.",
      "Vale fortalecer a argumentação oral e escrita, defendendo ideias com exemplos.",
      "A meta é transformar regularidade em autonomia plena de estudo."
    ],
    desenvolvimento: [
      "Como meta, concluir registros em sala e trazer o material completo todos os dias.",
      "O desafio seguinte é revisar a tarefa antes de entregar, conferindo o que foi pedido.",
      "Vale fortalecer a leitura das instruções e o planejamento do tempo de cada atividade.",
      "A meta é manter entregas regulares por várias semanas seguidas, criando hábito."
    ],
    atencao: [
      "Como meta, recuperar os pré-requisitos em atividades curtas, com sucesso frequente para retomar a confiança.",
      "O desafio seguinte é cumprir combinados simples: material, tarefa e atenção nas explicações.",
      "Vale fortalecer a leitura e o registro, bases para acompanhar qualquer matéria.",
      "A meta é participar ao menos uma vez por aula, oralmente ou por escrito, com apoio do professor."
    ],
    apoio: [
      "Como meta, avançar em autonomia na rotina: chegar, organizar materiais e iniciar a atividade com apoio decrescente.",
      "O desafio seguinte é consolidar aprendizagens funcionais, ligadas à vida prática e à participação na turma.",
      "Vale fortalecer comunicação e convivência, com mediação planejada e combinados visuais.",
      "A meta é cumprir o plano de apoio com registros semanais e ajustes sempre que necessário."
    ]
  };
  var ENCAMINHAMENTOS_EXTRA = {
    destaque: [
      "Encaminhamento: oferecer desafios e monitoria entre pares, valorizando o protagonismo de {nome}.",
      "Combinado: família mantém incentivo e escola amplia oportunidades de aprofundamento.",
      "Para o próximo período, metas de aprofundamento e participação em projetos da escola.",
      "Seguimos celebrando e desafiando, em parceria com a família."
    ],
    consolidado: [
      "Encaminhamento: manter rotina e acompanhar produções, reconhecendo o esforço em casa.",
      "Combinado: escola segue o planejamento; família confere agenda e conversa sobre a escola.",
      "Para o próximo período, sustentar constância e enfrentar os novos conteúdos com a mesma segurança.",
      "Seguimos em parceria, com comunicação aberta sempre que necessário."
    ],
    desenvolvimento: [
      "Encaminhamento: rotina curta e diária de estudo, com conferência da família e retorno à escola.",
      "Combinado: retomadas em sala e acompanhamento das entregas em casa, semana a semana.",
      "Para o próximo período, metas pequenas e celebradas, para transformar esforço em hábito.",
      "Seguimos acompanhando e contamos com a família para sustentar a constância."
    ],
    atencao: [
      "Encaminhamento: reunião com a família e plano de recuperação com metas semanais verificáveis.",
      "Combinado: reforço na escola e acompanhamento diário em casa, mesmo que breve.",
      "Para o próximo período, comunicação frequente e ajustes rápidos se a evolução não vier.",
      "Pedimos presença da família na escola para alinharmos estratégias e responsabilidades."
    ],
    apoio: [
      "Encaminhamento: plano de apoio individualizado, com família, equipe escolar e, se indicado, rede de apoio externa.",
      "Combinado: acompanhamento semanal, registros de avanço e revisão do plano com a família.",
      "Para o próximo período, metas funcionais e de autonomia, celebrando cada conquista de {nome}.",
      "Seguimos juntos, com cuidado e constância, pelo percurso de {nome}."
    ]
  };
  ["destaque", "consolidado", "desenvolvimento", "atencao", "apoio"].forEach(function (f) {
    PARTIDA[f] = PARTIDA[f].concat(PARTIDA_EXTRA[f]);
    APOIO[f] = APOIO[f].concat(APOIO_EXTRA[f]);
    ENCAMINHAMENTOS[f] = ENCAMINHAMENTOS[f].concat(ENCAMINHAMENTOS_EXTRA[f]);
  });
  AVANCOS = AVANCOS.concat(AVANCOS_EXTRA);
  AVANCOS2 = AVANCOS2.concat(AVANCOS2_EXTRA);

  // ---------- direções do professor (chips clicáveis) ----------
  // Igor, 2026-12-27 16:17: opções para o professor direcionar o
  // texto clicando — dimensões socioemocionais com leitura simples
  // por toque (forte / em desenvolvimento / pede apoio) e focos do
  // texto. O motor usa os chips para escolher evidências e tom das
  // 4 partes, mantendo escala invisível, variedade e sem rótulos:
  // o texto descreve o que se observa, nunca carimba o estudante.
  var ESTADOS_DIRECAO = {
    forte: "Forte", desenvolvimento: "Em desenvolvimento", apoio: "Pede apoio"
  };
  var DIMENSOES = [
    { id: "convivencia", rotulo: "Convivência",
      forte: [
        "Na convivência, {nome} escuta os colegas, respeita combinados e ajuda a resolver conflitos conversando.",
        "{nome} convive bem com a turma: divide materiais, espera a vez e acolhe quem chega novo.",
        "Merece registro a forma como {nome} se relaciona com o grupo, com respeito e disposição para cooperar."],
      desenvolvimento: [
        "Na convivência, {nome} vem aprendendo a escutar antes de responder e a respeitar os combinados da turma.",
        "{nome} está desenvolvendo a convivência em grupo, participando mais das atividades coletivas do que no início."],
      apoio: [
        "Na convivência, ainda pede apoio aprender a resolver divergências conversando, sem se afastar nem elevar o tom.",
        "A meta na convivência é respeitar combinados e a vez dos colegas, com mediação próxima no começo.",
        "Vale apoiar {nome} nas situações de grupo, combinando antes como participar e como pedir a palavra."] },
    { id: "autonomia", rotulo: "Autonomia",
      forte: [
        "Na autonomia, {nome} organiza materiais, inicia as tarefas sem esperar comando e revisa o que fez.",
        "{nome} demonstra autonomia crescente: planeja o tempo, cuida dos pertences e busca soluções antes de pedir ajuda.",
        "É visível a autonomia de {nome} na rotina — sabe o que fazer, faz e confere o resultado."],
      desenvolvimento: [
        "Na autonomia, {nome} vem ganhando independência: já inicia atividades conhecidas com pouca mediação.",
        "{nome} está desenvolvendo autonomia na organização dos materiais e no cuidado com os registros."],
      apoio: [
        "Na autonomia, ainda pede apoio iniciar e concluir tarefas sem mediação constante, em passos combinados.",
        "A meta na autonomia é organizar materiais e rotina com apoio decrescente, celebrando cada passo dado sozinho.",
        "Vale apoiar {nome} com combinados visuais e tarefas curtas, para construir independência aos poucos."] },
    { id: "participacao", rotulo: "Participação",
      forte: [
        "Na participação, {nome} contribui nas rodas e discussões trazendo exemplos e perguntas pertinentes.",
        "{nome} participa com constância: levanta a mão, compartilha ideias e se envolve nas propostas coletivas.",
        "A participação de {nome} enriquece a turma, com intervenções respeitosas e bem fundamentadas."],
      desenvolvimento: [
        "Na participação, {nome} vem se soltando: já compartilha ideias em duplas e, aos poucos, com a turma toda.",
        "{nome} está desenvolvendo a participação oral, respondendo quando convidado e arriscando mais do que no início."],
      apoio: [
        "Na participação, ainda pede apoio ganhar confiança para falar em grupo, começando por duplas e pequenos grupos.",
        "A meta na participação é contribuir ao menos uma vez por aula, oralmente ou por escrito, com convite acolhedor.",
        "Vale apoiar {nome} com perguntas preparadas e tempo para pensar antes de responder à turma."] },
    { id: "persistencia", rotulo: "Persistência",
      forte: [
        "Na persistência, {nome} não desiste diante do erro: revisa, tenta outro caminho e conclui o que começou.",
        "{nome} demonstra persistência admirável, sustentando o esforço mesmo nas tarefas mais exigentes.",
        "Diante de desafios, {nome} mantém a calma, pede ajuda pontual e segue até terminar."],
      desenvolvimento: [
        "Na persistência, {nome} vem aprendendo a não abandonar a tarefa na primeira dificuldade.",
        "{nome} está desenvolvendo persistência: já revisa respostas e tenta novamente com mais frequência."],
      apoio: [
        "Na persistência, ainda pede apoio sustentar o esforço quando a tarefa aperta, com metas curtas e pausas combinadas.",
        "A meta na persistência é concluir atividades em etapas, reconhecendo cada parte vencida.",
        "Vale apoiar {nome} dividindo tarefas longas em passos pequenos, com retorno frequente sobre o avanço."] },
    { id: "organizacao", rotulo: "Organização",
      forte: [
        "Na organização, {nome} mantém caderno, materiais e prazos em ordem, o que sustenta o bom desempenho.",
        "{nome} é organizado com registros e entregas, e isso aparece na qualidade do que produz.",
        "A organização de {nome} — agenda, materiais, revisão — é um ponto forte do percurso."],
      desenvolvimento: [
        "Na organização, {nome} vem melhorando registros e prazos, com menos esquecimentos do que no início.",
        "{nome} está desenvolvendo organização: já usa a agenda e confere o material com mais regularidade."],
      apoio: [
        "Na organização, ainda pede apoio cuidar de materiais, registros e prazos, com conferência diária combinada.",
        "A meta na organização é trazer o material completo e registrar as tarefas, criando hábito com apoio da família.",
        "Vale apoiar {nome} com uma rotina simples de conferência da mochila e da agenda, sempre no mesmo horário."] },
    { id: "colegas", rotulo: "Relação com colegas",
      forte: [
        "Na relação com os colegas, {nome} é parceiro: ajuda quem tem dificuldade e celebra as conquistas dos outros.",
        "{nome} se relaciona bem com os colegas, sendo procurado para trabalhos em grupo pela postura colaborativa.",
        "Merece registro o cuidado de {nome} com os colegas, incluindo quem costuma ficar de fora."],
      desenvolvimento: [
        "Na relação com os colegas, {nome} vem ampliando o círculo e trabalhando melhor em duplas variadas.",
        "{nome} está desenvolvendo a parceria com colegas, dividindo tarefas com mais equilíbrio."],
      apoio: [
        "Na relação com os colegas, ainda pede apoio ampliar vínculos e trabalhar com duplas diferentes das habituais.",
        "A meta na relação com colegas é participar de trabalhos em grupo cumprindo a parte combinada.",
        "Vale apoiar {nome} em atividades cooperativas planejadas, com papéis claros para cada um."] },
    { id: "expressao", rotulo: "Expressão e criatividade",
      forte: [
        "Na expressão, {nome} cria com originalidade e comunica ideias por fala, escrita, desenho ou corpo com segurança.",
        "{nome} demonstra criatividade nas produções, arriscando soluções próprias e bem justificadas.",
        "A expressividade de {nome} enriquece as aulas: imagina, propõe e sustenta o que cria."],
      desenvolvimento: [
        "Na expressão, {nome} vem arriscando mais nas produções, soltando ideias que antes guardava.",
        "{nome} está desenvolvendo a criatividade, experimentando materiais e formas novas de se expressar."],
      apoio: [
        "Na expressão, ainda pede apoio ganhar confiança para criar e mostrar o que produz, sem medo do julgamento.",
        "A meta na expressão é experimentar linguagens variadas e compartilhar ao menos uma produção por período.",
        "Vale apoiar {nome} valorizando o processo criativo e oferecendo escolhas de como se expressar."] },
    { id: "responsabilidade", rotulo: "Responsabilidade",
      forte: [
        "Na responsabilidade, {nome} cumpre combinados, prazos e tarefas assumidas sem precisar ser cobrado.",
        "{nome} demonstra responsabilidade com a própria aprendizagem e com os compromissos da turma.",
        "É confiável a postura de {nome}: o que combina, cumpre — e avisa quando algo sai do planejado."],
      desenvolvimento: [
        "Na responsabilidade, {nome} vem cumprindo prazos e combinados com mais constância do que no início.",
        "{nome} está desenvolvendo responsabilidade pelas entregas, assumindo as consequências dos esquecimentos."],
      apoio: [
        "Na responsabilidade, ainda pede apoio cumprir prazos e combinados, com acompanhamento próximo e metas semanais.",
        "A meta na responsabilidade é entregar as tarefas no prazo combinado, com conferência da família no começo.",
        "Vale apoiar {nome} com combinados claros e poucos de cada vez, reconhecendo cada cumprimento."] }
  ];
  var FOCOS = [
    { id: "avanco", rotulo: "Destacar avanço" },
    { id: "familia", rotulo: "Pedir apoio da família" },
    { id: "meta", rotulo: "Meta do próximo período" }
  ];
  var FOCO_AVANCO = [
    "Vale destacar, com todas as letras, o quanto {nome} avançou neste período — é um percurso para reconhecer e celebrar.",
    "Se um ponto merece destaque, é o avanço de {nome}: o que hoje faz com segurança, no início pedia muito apoio.",
    "O avanço de {nome} neste período é evidente e merece ser reconhecido pela escola e pela família.",
    "Destaca-se o progresso de {nome}, percebido nas produções, na participação e na confiança com que enfrenta o novo.",
    "Entre tantos registros, fica o principal: {nome} avançou de verdade neste período, passo a passo.",
    "É justo destacar a evolução de {nome}, fruto de esforço próprio e do acompanhamento recebido."
  ];
  var FOCO_FAMILIA = [
    "Encaminhamentos: contamos com a família para acompanhar de perto — conferir agenda e caderno, conversar sobre a escola e manter rotina de estudo e descanso.",
    "Pedimos o apoio da família neste momento: presença nas conversas da escola, acompanhamento das tarefas e incentivo diário fazem diferença real para {nome}.",
    "Combinado com a família: acompanhar entregas e prazos, garantir horário de estudo em casa e nos procurar sempre que algo preocupar.",
    "Para avançarmos juntos, a família pode ajudar conferindo o material, perguntando o que foi aprendido no dia e valorizando cada conquista de {nome}.",
    "Encaminhamento: reunião com a família para alinharmos rotina, acompanhamento e metas — a parceria de casa é decisiva neste percurso.",
    "Contamos com a família como parceira: rotina, presença e incentivo em casa sustentam o que a escola constrói com {nome}."
  ];
  var FOCO_META = [
    "Meta para o próximo período: consolidar o que foi construído e avançar com a mesma constância, em passos combinados.",
    "Para o próximo período, a meta é transformar o avanço de agora em hábito, mantendo rotina e revisão do próprio trabalho.",
    "Meta do próximo período: ganhar ainda mais autonomia e segurança, enfrentando os conteúdos novos com o repertório já construído.",
    "No próximo período, perseguiremos uma meta clara: constância nas entregas e profundidade crescente nas produções.",
    "Meta para o próximo período: seguir avançando no ritmo de {nome}, com metas curtas, verificáveis e celebradas.",
    "Para o próximo período, fica a meta de manter o progresso e cuidar dos pontos que ainda pedem apoio, sem perder a confiança."
  ];

  function direcoesValidas(direcoes) {
    var limpas = {};
    if (!direcoes || typeof direcoes !== "object") return limpas;
    DIMENSOES.forEach(function (dim) {
      var estado = direcoes[dim.id];
      if (ESTADOS_DIRECAO[estado]) limpas[dim.id] = estado;
    });
    return limpas;
  }
  function focosValidos(focos) {
    if (!Array.isArray(focos)) return [];
    return FOCOS.map(function (f) { return f.id; })
      .filter(function (id) { return focos.indexOf(id) >= 0; });
  }

  // ---------- gerador com semente ----------
  function hash(s) {
    var h = 2166136261; s = String(s || "");
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(semente) {
    var a = hash(semente) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function escolher(rand, lista) { return lista[Math.floor(rand() * lista.length)]; }
  function primeiroNome(nome) {
    var p = String(nome || "").trim().split(/\s+/)[0] || "O estudante";
    return p.charAt(0).toUpperCase() + p.slice(1);
  }
  function listar(itens) {
    if (itens.length <= 1) return itens.join("");
    return itens.slice(0, -1).join(", ") + " e " + itens[itens.length - 1];
  }

  // ctx: {nome, nota, materia, ano, periodo, conteudos:[{titulo,bncc}]}
  function gerarParecer(ctx, semente) {
    var f = faixa(ctx.nota);
    if (!f) return "";
    var rand = rng(semente || (ctx.nome + "|" + ctx.materia + "|" + ctx.periodo));
    var nome = primeiroNome(ctx.nome);
    var habs = (HABILIDADES[ctx.materia] || HABILIDADES_GERAIS).slice();
    for (var i = habs.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1)); var tmp = habs[i]; habs[i] = habs[j]; habs[j] = tmp;
    }
    // segunda evidência pode ser transversal (autonomia/convivência/corpo)
    var hab2 = rand() < 0.45 ? escolher(rand, TRANSVERSAIS) : (habs[1] || habs[0]);
    var conteudos = (ctx.conteudos || []).filter(function (c) { return c && c.titulo; });
    var conteudosFrase = "";
    if (conteudos.length) {
      conteudosFrase = " — " + listar(conteudos.slice(0, 4).map(function (c) {
        return c.titulo.toLowerCase() + (c.bncc && c.bncc.length ? " (" + c.bncc.slice(0, 2).join(", ") + ")" : "");
      })) + " —";
    }
    function preencher(t) {
      return t.replace(/\{nome\}/g, nome)
        .replace(/\{materia\}/g, ctx.materia || "a matéria")
        .replace(/\{periodo\}/g, ctx.periodo || "período")
        .replace(/\{conteudosFrase\}/g, conteudosFrase)
        .replace(/\{hab2\}/g, hab2)
        .replace(/\{hab\}/g, habs[0]);
    }
    // 4 partes, 8 a 15 linhas: partida / avanços / apoio / encaminhamentos
    var p1 = preencher(escolher(rand, PARTIDA[f]));
    if (p1.indexOf(ctx.materia) < 0 || p1.indexOf(ctx.periodo) < 0)
      p1 = "Registro de " + ctx.materia + " neste " + ctx.periodo + ". " + p1;
    var avanco = preencher(escolher(rand, AVANCOS));
    if (conteudosFrase && avanco.indexOf(conteudos[0].titulo.toLowerCase()) < 0)
      avanco = "No período, trabalhamos " + conteudosFrase.replace(/^ — | —$/g, "") + ". " + avanco;
    // direções do professor: chips socioemocionais + focos do texto
    var direcoes = direcoesValidas(ctx.direcoes);
    var focos = focosValidos(ctx.focos);
    var marcadas = DIMENSOES.filter(function (dim) { return direcoes[dim.id]; });
    var positivas = marcadas.filter(function (dim) { return direcoes[dim.id] !== "apoio"; });
    var pedemApoio = marcadas.filter(function (dim) { return direcoes[dim.id] === "apoio"; });
    function embaralhar(lista) {
      var copia = lista.slice();
      for (var k = copia.length - 1; k > 0; k--) {
        var m = Math.floor(rand() * (k + 1)); var t = copia[k]; copia[k] = copia[m]; copia[m] = t;
      }
      return copia;
    }
    // parte 2: evidências das dimensões marcadas entram no lugar da
    // evidência genérica — o texto fala do que o professor marcou
    var frasesP2 = [avanco];
    if (positivas.length) {
      // forte primeiro, sem esconder o que está em desenvolvimento
      var ordenadas = embaralhar(positivas).sort(function (a, b) {
        return (direcoes[a.id] === "forte" ? 0 : 1) - (direcoes[b.id] === "forte" ? 0 : 1);
      });
      ordenadas.slice(0, 2).forEach(function (dim) {
        frasesP2.push(preencher(escolher(rand, dim[direcoes[dim.id]])));
      });
    } else {
      frasesP2.push(preencher(escolher(rand, AVANCOS2)));
    }
    if (focos.indexOf("avanco") >= 0)
      frasesP2.push(preencher(escolher(rand, FOCO_AVANCO)));
    var p2 = frasesP2.join(" ");
    // parte 3: dimensões que pedem apoio viram a meta, sem rótulo
    var frasesP3 = [];
    if (pedemApoio.length) {
      embaralhar(pedemApoio).slice(0, 2).forEach(function (dim) {
        frasesP3.push(preencher(escolher(rand, dim.apoio)));
      });
    } else {
      frasesP3.push(preencher(escolher(rand, APOIO[f])));
    }
    if (focos.indexOf("meta") >= 0)
      frasesP3.push(preencher(escolher(rand, FOCO_META)));
    var p3 = frasesP3.join(" ");
    // parte 4: foco família convoca a parceria de casa com todas as letras
    var p4 = focos.indexOf("familia") >= 0
      ? preencher(escolher(rand, FOCO_FAMILIA))
      : preencher(escolher(rand, ENCAMINHAMENTOS[f]));
    return [p1, p2, p3, p4].join("\n\n");
  }

  // Variações do resumo do conselho: "Gerar novo" troca a redação
  // dos encaminhamentos e da leitura da turma, sem mudar os dados.
  var CONSELHO_LEITURA = [
    "Turma com %N estudante(s) registrados; média da leitura do professor: %M.",
    "Foram registrados %N estudante(s) neste período; a média da leitura do professor ficou em %M.",
    "O registro reúne %N estudante(s), com média %M na leitura do professor.",
    "Neste período, %N estudante(s) foram acompanhados; média da leitura do professor: %M."
  ];
  var CONSELHO_CUIDAR = [
    "Encaminhamentos sugeridos: conversa com as famílias de %NOMES; retomada dos conteúdos essenciais em atividades dirigidas; acompanhamento semanal da evolução.",
    "Encaminhamentos sugeridos: chamar as famílias de %NOMES para conversa individual; retomar os conteúdos essenciais em atividades dirigidas; acompanhar a evolução semana a semana.",
    "Encaminhamentos sugeridos: reunião breve com as famílias de %NOMES; plano de retomada dos conteúdos essenciais; registro semanal do progresso para o próximo conselho.",
    "Encaminhamentos sugeridos: contato com as famílias de %NOMES ainda neste período; atividades dirigidas de retomada; observação próxima e devolutiva no próximo conselho."
  ];
  var CONSELHO_MANTER = [
    "Encaminhamentos sugeridos: manter o ritmo, aprofundar desafios para quem já consolidou e seguir observando quem está em desenvolvimento.",
    "Encaminhamentos sugeridos: seguir com o planejamento, oferecer desafios de aprofundamento a quem consolidou e manter a observação de quem está em desenvolvimento.",
    "Encaminhamentos sugeridos: manter as estratégias que funcionaram, ampliar desafios para os consolidados e acompanhar de perto o grupo em desenvolvimento.",
    "Encaminhamentos sugeridos: continuidade do trabalho, aprofundamento para quem já avançou e atenção constante a quem ainda está consolidando."
  ];
  function resumoConselho(ctx, alunos, variacao) {
    var v = Math.abs(Number(variacao) || 0);
    var comNota = (alunos || []).filter(function (a) { return a && a.nome && faixa(a.nota); });
    var linhas = [];
    linhas.push("CONSELHO DE CLASSE — " + (ctx.turma || "Turma") + " · " + ctx.materia +
      (ctx.ano ? " · " + ctx.ano : "") + " · " + ctx.periodo);
    if (ctx.conteudos && ctx.conteudos.length)
      linhas.push("Conteúdos do período: " + ctx.conteudos.map(function (c) {
        return c.titulo + (c.bncc && c.bncc.length ? " (" + c.bncc.join(", ") + ")" : "");
      }).join("; ") + ".");
    if (!comNota.length) { linhas.push("Nenhum estudante com registro neste período ainda."); return linhas.join("\n"); }
    var soma = comNota.reduce(function (s, a) { return s + Number(a.nota); }, 0);
    linhas.push(CONSELHO_LEITURA[v % CONSELHO_LEITURA.length]
      .replace("%N", comNota.length)
      .replace("%M", (soma / comNota.length).toFixed(1).replace(".", ",")));
    ["destaque", "consolidado", "desenvolvimento", "atencao", "apoio"].forEach(function (f) {
      var grupo = comNota.filter(function (a) { return faixa(a.nota) === f; });
      if (grupo.length)
        linhas.push(ROTULO_FAIXA[f] + " (" + grupo.length + "): " +
          grupo.map(function (a) { return a.nome; }).join(", ") + ".");
    });
    // socioemocional marcado nos chips: o conselho enxerga a turma
    var apoioSocio = [], forteSocio = [];
    DIMENSOES.forEach(function (dim) {
      var pedem = comNota.filter(function (a) {
        return direcoesValidas(a.direcoes)[dim.id] === "apoio";
      });
      if (pedem.length) apoioSocio.push(dim.rotulo.toLowerCase() + " (" +
        pedem.map(function (a) { return primeiroNome(a.nome); }).join(", ") + ")");
      var fortes = comNota.filter(function (a) {
        return direcoesValidas(a.direcoes)[dim.id] === "forte";
      });
      if (fortes.length) forteSocio.push(dim.rotulo.toLowerCase() + " (" +
        fortes.map(function (a) { return primeiroNome(a.nome); }).join(", ") + ")");
    });
    if (forteSocio.length)
      linhas.push("Socioemocional, pontos fortes marcados: " + forteSocio.join("; ") + ".");
    if (apoioSocio.length)
      linhas.push("Socioemocional, pede apoio: " + apoioSocio.join("; ") + ".");
    var cuidar = comNota.filter(function (a) { return faixa(a.nota) === "atencao" || faixa(a.nota) === "apoio"; });
    if (cuidar.length)
      linhas.push(CONSELHO_CUIDAR[v % CONSELHO_CUIDAR.length]
        .replace("%NOMES", cuidar.map(function (a) { return primeiroNome(a.nome); }).join(", ")));
    else
      linhas.push(CONSELHO_MANTER[v % CONSELHO_MANTER.length]);
    return linhas.join("\n");
  }

  return {
    faixa: faixa, ROTULO_FAIXA: ROTULO_FAIXA, MATERIAS: MATERIAS, ANOS: ANOS,
    HABILIDADES: HABILIDADES, gerarParecer: gerarParecer, resumoConselho: resumoConselho,
    primeiroNome: primeiroNome,
    DIMENSOES: DIMENSOES, ESTADOS_DIRECAO: ESTADOS_DIRECAO, FOCOS: FOCOS,
    direcoesValidas: direcoesValidas, focosValidos: focosValidos,
    _banco: { PARTIDA: PARTIDA, AVANCOS: AVANCOS, AVANCOS2: AVANCOS2, APOIO: APOIO,
      ENCAMINHAMENTOS: ENCAMINHAMENTOS, FOCO_AVANCO: FOCO_AVANCO,
      FOCO_FAMILIA: FOCO_FAMILIA, FOCO_META: FOCO_META }
  };
})();
