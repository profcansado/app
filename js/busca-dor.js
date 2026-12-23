// App Professor Cansado — Busca que entende a dor (item 2, lista 2026-12-23)
// Módulo NOVO e isolado (previa-lista/busca-dor). Na integração vai para
// js/busca-dor.js e entra na viewBusca de js/app.js — ver RELATORIO.md.
//
// Por que existe: a busca atual (viewBusca + PackParque.buscarParque) exige
// TODAS as palavras digitadas (score/pontua retornam -1 se um termo falta).
// "turma agitada depois do recreio" zera, mesmo com 76 dinâmicas "agitada"
// e 61 "pos-recreio" no acervo. Este módulo lê a frase como dor, devolve a
// intenção + ações prontas (rotas que já existem) e NÃO mexe no resultado
// normal: tema puro ("fração", "fotossíntese", "EF06MA") retorna null e a
// busca de hoje segue intacta.
//
// Função pura e testável em Node: interpretarDor(texto) -> objeto | null.
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.BuscaDor = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---- extrações laterais: etapa, tempo, matéria (quando a frase entrega) ----
  function extraiEtapa(t) {
    var m = t.match(/\b([1-9])\s*(o|º)?\s*ano\b/);
    if (m) { var n = Number(m[1]); return n <= 5 ? "fi" : "fii"; }
    if (/\b([1-3])\s*(a|ª)?\s*serie\b/.test(t) || /\bensino medio\b|\bmedio\b/.test(t)) return "em";
    if (/\bfundamental (i|1|um)\b|\banos iniciais\b/.test(t)) return "fi";
    if (/\bfundamental (ii|2|dois)\b|\banos finais\b/.test(t)) return "fii";
    return null;
  }
  function extraiTempo(t) {
    var m = t.match(/\b(\d{1,3})\s*(min|minutos?)\b/);
    if (m) return Number(m[1]);
    if (/\bmeia hora\b/.test(t)) return 30;
    if (/\baula inteira\b|\b50 minutos\b/.test(t)) return 50;
    return null;
  }
  var MATERIAS = [
    ["matematica", "Matemática"], ["portugues", "Língua Portuguesa"],
    ["historia", "História"], ["geografia", "Geografia"], ["ciencias", "Ciências"],
    ["biologia", "Biologia"], ["fisica", "Física"], ["quimica", "Química"],
    ["filosofia", "Filosofia"], ["sociologia", "Sociologia"], ["arte", "Arte"],
    ["ingles", "Língua Inglesa"], ["educacao fisica", "Educação Física"]
  ];
  function extraiMateria(t) {
    for (var i = 0; i < MATERIAS.length; i++)
      if (new RegExp("\\b" + MATERIAS[i][0] + "\\b").test(t)) return MATERIAS[i][1];
    return null;
  }

  // ---- dicionário dor -> intenção ----
  // situacao: id real de SITUACOES em js/parque.js (dinâmicas)
  // gestao:   id real de SITUACOES em js/views-gestao.js (roteiros)
  // objetivo: id real de OBJETIVO em js/parque.js
  // padroes:  [regex sobre texto normalizado, peso]
  var INTENCOES = [
    { id: "pos-recreio", titulo: "Pra turma agitada depois do recreio:",
      situacao: "pos-recreio", gestao: "transicao", energia: "baixa",
      padroes: [[/\bdepois do recreio\b|\bpos recreio\b|\bvoltou do recreio\b|\bvolta do recreio\b/, 10],
                [/\brecreio\b/, 6]] },
    { id: "agitada", titulo: "Pra baixar a energia da turma agora:",
      situacao: "agitada", gestao: "agitada", energia: "baixa",
      padroes: [[/\bturma agitada\b|\bagitad[ao]s?\b|\bmuita energia\b|\bnao param\b|\bnao para quiet/, 8],
                [/\bbarulho\b|\bgritaria\b|\bconversa paralela\b|\bnao calam\b|\bnao escutam\b|\bninguem escuta\b/, 7],
                [/\bbagunca\b|\bzoeira\b|\bcaos\b|\bfora de controle\b/, 7]] },
    { id: "celular", titulo: "Celular na sala: o que fazer sem virar guerra:",
      gestao: "celular",
      padroes: [[/\bcelular\b|\bfone de ouvido\b|\bfilmando\b|\btiktok\b|\bfree fire\b|\bjoguinho\b/, 10]] },
    { id: "prova-amanha", titulo: "Prova chegando e sem tempo de preparar:",
      situacao: null, gestao: "avaliacao", objetivo: "revisao", colecao: "revisao-sem-prova",
      padroes: [[/\bprova amanha\b|\bprova (semana que vem|sexta|segunda|terca|quarta|quinta)\b/, 10],
                [/\brevisao (pra|para) prova\b|\brevisar (pra|para) (a )?prova\b|\bvespera de prova\b/, 9],
                [/\bpanico (antes|da) prova\b|\bmedo da prova\b/, 8]] },
    { id: "sobrou-tempo", titulo: "Sobrou tempo? Fecha a aula sem encher linguiça:",
      situacao: "sobrou-tempo", objetivo: "fechamento",
      padroes: [[/\bsobrou tempo\b|\bsobraram\b|\bterminou (a aula|cedo)\b|\bacabou (a aula|cedo)\b/, 10],
                [/\bdez minutos\b|\b10 minutos\b|\bcinco minutos\b|\b5 minutos\b|\bultimos minutos\b/, 7],
                [/\bpara preencher\b|\bpra preencher\b|\bmatar tempo\b/, 8]] },
    { id: "terminou-antes", titulo: "Aluno terminou antes e já vai atrapalhar:",
      situacao: "terminou-antes", gestao: "nao-faz",
      padroes: [[/\bterminou antes\b|\btermina antes\b|\bacabou antes\b|\bterminou rapido\b|\bja terminou\b/, 10],
                [/\baluno (rapido|adiantado)\b/, 6]] },
    { id: "nao-le", titulo: "Aluno que não lê / não quer ler:",
      gestao: "quieta", busca: "leitura", biblioteca: true,
      padroes: [[/\bnao le\b|\bnao sabe ler\b|\bdificuldade (de|na) leitura\b|\bnao quer ler\b/, 10],
                [/\bler em voz alta\b|\bmedo de ler\b|\bvergonha de ler\b/, 9],
                [/\balfabetiza/, 7]] },
    { id: "nao-faz", titulo: "Aluno que não faz nada:",
      gestao: "nao-faz", situacao: "turma-quieta",
      padroes: [[/\bnao faz nada\b|\bnao faz a atividade\b|\bnao quer fazer\b|\brecusou\b|\bnao vou fazer\b/, 10],
                [/\bpreguica\b|\bdesmotivad/, 6], [/\bcopia (tudo|do colega)\b|\bcolando\b/, 7]] },
    { id: "turma-quieta", titulo: "Turma quieta demais, ninguém participa:",
      situacao: "turma-quieta", gestao: "quieta", objetivo: "energia",
      padroes: [[/\bquieta demais\b|\bninguem participa\b|\bninguem responde\b|\bapatica\b|\bsem participacao\b/, 10],
                [/\bturma (morta|parada|calada)\b|\bsono\b|\bcansada\b|\bpos almoco\b|\bdepois do almoco\b/, 7]] },
    { id: "comeco-aula", titulo: "Começo de aula: prender a atenção nos primeiros minutos:",
      situacao: "comeco-aula", objetivo: "abertura", gestao: "combinados",
      padroes: [[/\bcomeco de aula\b|\binicio de aula\b|\bprimeira aula\b|\bprimeiro dia\b|\bprimeira semana\b/, 9],
                [/\bquebra gelo\b|\bacolhimento\b|\bcombinados\b/, 8]] },
    { id: "sexta-ultima", titulo: "Sexta, última aula: sobreviver com dignidade:",
      situacao: "sexta-ultima", gestao: "agitada",
      padroes: [[/\bsexta\b.*\bultima\b|\bultima aula\b|\bsexta feira\b/, 9]] },
    { id: "sem-material", titulo: "Sem material nenhum? Só você e a turma:",
      situacao: "sem-material", material: "nenhum",
      padroes: [[/\bsem material\b|\bnao tenho material\b|\bsem imprimir\b|\bsem xerox\b|\bsem impressora\b/, 10],
                [/\bsem internet\b|\bsem projetor\b|\bquadro (quebrou|apagado)\b/, 7]] },
    { id: "sem-preparo", titulo: "Sem preparo e a aula é agora:",
      situacao: "sem-material", material: "nenhum", busca: "",
      padroes: [[/\bsem tempo\b|\bnao preparei\b|\bsem preparo\b|\bsubstitut/, 9],
                [/\baula agora\b|\bentrar (na|em) sala\b|\bdaqui a pouco\b|\bimprovis/, 8],
                [/\bnao sei o que (dar|fazer)\b|\bo que (eu )?(dou|faco) hoje\b/, 9]] },
    { id: "conflito", titulo: "Conflito na sala: primeiro esfria, depois conversa:",
      gestao: "conflito",
      padroes: [[/\bbriga\b|\bbrigando\b|\bapelido\b|\bprovocacao\b|\bbullying\b|\bexclui\b|\bchorando\b|\bchoro\b/, 10],
                [/\bdesrespeito\b|\bxingou\b|\bameac/, 8]] },
    { id: "pais", titulo: "Família e reunião de pais:",
      gestao: "pais",
      padroes: [[/\breuniao de pais\b|\bpai (questiona|reclamou|bravo)\b|\bmae (reclamou|brava)\b|\bfamilia nao aparece\b/, 10]] },
    { id: "diario", titulo: "Diário atrasado? Texto pronto pra copiar:",
      busca: "", diario: true,
      padroes: [[/\bdiario (atrasado|de classe)?\b|\bregistro no diario\b|\bo que escrever no diario\b/, 9]] },
    { id: "enem", titulo: "ENEM sem montar simulado na mão:",
      enem: true,
      padroes: [[/\benem\b|\bsimulado\b|\bredacao (do|enem)\b/, 9]] }
  ];

  function hrefDinamicas(it, ctx) {
    var p = new URLSearchParams();
    if (it.situacao) p.set("situacao", it.situacao);
    if (it.objetivo && !it.situacao) p.set("objetivo", it.objetivo);
    if (it.colecao) p.set("colecao", it.colecao);
    if (it.material) p.set("material", it.material);
    if (ctx.etapa) p.set("etapa", ctx.etapa);
    if (ctx.tempo && ctx.tempo <= 50) p.set("tempo", ctx.tempo <= 10 ? "10" : ctx.tempo <= 20 ? "20" : "50");
    if (ctx.materia) p.set("materia", ctx.materia);
    var qs = p.toString();
    return "#/dinamicas" + (qs ? "?" + qs : "");
  }

  function montarAcoes(it, ctx) {
    var acoes = [];
    if (it.situacao || it.objetivo || it.colecao || it.material)
      acoes.push({ rotulo: "Dinâmicas pra essa situação", href: hrefDinamicas(it, ctx),
        descricao: "Filtradas pela situação" + (ctx.etapa ? " e pela etapa" : "") + ", das mais rápidas pras mais longas." });
    if (it.gestao)
      acoes.push({ rotulo: "Roteiro: o que dizer e fazer", href: "#/gestao?situacao=" + it.gestao,
        descricao: "Frase pronta, passo a passo e texto pro diário." });
    if (it.biblioteca)
      acoes.push({ rotulo: "Texto pronto pra imprimir (A4)", href: "#/biblioteca",
        descricao: "Folha neutra, 1 página, com atividade no fim." });
    if (it.enem)
      acoes.push({ rotulo: "Simulado ENEM de 1 folha", href: "#/enem",
        descricao: "Escolhe a matéria, imprime e aplica. Gabarito só na tela." });
    if (it.diario)
      acoes.push({ rotulo: "Abrir uma aula e copiar o diário", href: "#/materias",
        descricao: "Toda aula do Pack já vem com objetivo, BNCC e diário pra copiar." });
    if (typeof it.busca === "string" && it.busca)
      acoes.push({ rotulo: "Buscar “" + it.busca + "” no app", href: "#/busca?q=" + encodeURIComponent(it.busca),
        descricao: "Planejamentos, dinâmicas e textos juntos." });
    if (it.id === "sem-preparo")
      acoes.push({ rotulo: "Aula pronta da sua matéria e ano", href: "#/materias",
        descricao: "Abre, lê o passo a passo e entra na sala." });
    if (it.id === "prova-amanha")
      acoes.push({ rotulo: "Avaliação sem sofrimento", href: "#/avaliacao",
        descricao: "Questões e rubricas prontas pra montar a prova." });
    return acoes.slice(0, 3);
  }

  // interpretarDor(texto) -> null (busca normal) | {
  //   intencao, titulo, situacao, gestao, objetivo, etapa, tempo, materia,
  //   confianca: "alta"|"media", acoes: [{rotulo, href, descricao}] }
  function interpretarDor(texto) {
    var t = norm(texto);
    if (!t || t.length < 3) return null;
    // código BNCC ou tema curto sem dor: não intercepta a busca normal
    if (/^(ef|em)\d{2}[a-z]{2}\d{2,3}$/.test(t.replace(/\s/g, ""))) return null;

    var melhor = null, melhorPts = 0, segundoPts = 0;
    INTENCOES.forEach(function (it) {
      var pts = 0;
      it.padroes.forEach(function (par) { if (par[0].test(t)) pts += par[1]; });
      if (pts > melhorPts) { segundoPts = melhorPts; melhorPts = pts; melhor = it; }
      else if (pts > segundoPts) segundoPts = pts;
    });
    if (!melhor || melhorPts < 6) return null;

    var ctx = { etapa: extraiEtapa(t), tempo: extraiTempo(t), materia: extraiMateria(t) };
    // "sobraram 10 minutos" também é tempo; "prova amanhã sem tempo" não vira relógio
    if (melhor.id === "sobrou-tempo" && !ctx.tempo) ctx.tempo = 10;
    return {
      intencao: melhor.id, titulo: melhor.titulo,
      situacao: melhor.situacao || null, gestao: melhor.gestao || null,
      objetivo: melhor.objetivo || null,
      etapa: ctx.etapa, tempo: ctx.tempo, materia: ctx.materia,
      confianca: melhorPts >= 9 && melhorPts > segundoPts ? "alta" : "media",
      acoes: montarAcoes(melhor, ctx)
    };
  }

  // Card de resposta direta pro topo da tela de busca. Reusa classes pq-*
  // existentes; o CSS novo mínimo está em busca-dor.css (só .dor-card*).
  function cardHTML(resultado) {
    if (!resultado || !resultado.acoes.length) return "";
    return '<section class="dor-card" aria-label="Resposta direta para a sua situação">'
      + '<p class="dor-card-rotulo">Entendi a situação</p>'
      + "<h2>" + esc(resultado.titulo) + "</h2>"
      + '<div class="dor-card-acoes">'
      + resultado.acoes.map(function (a) {
          return '<a class="dor-acao" href="' + esc(a.href) + '"><b>' + esc(a.rotulo)
            + "</b><small>" + esc(a.descricao) + "</small></a>";
        }).join("")
      + "</div>"
      + '<p class="dor-card-pe">Não era isso? O resultado completo da busca continua logo abaixo.</p>'
      + "</section>";
  }

  // Chips de dor pra tela de busca vazia (ao lado de "Comece por aqui").
  var SUGESTOES_DOR = [
    "turma agitada depois do recreio", "prova amanhã sem tempo",
    "aluno que não lê", "sobrou tempo", "celular na sala",
    "sem material nenhum", "sexta, última aula", "aluno terminou antes"
  ];
  function sugestoesHTML() {
    return '<p class="pq-rotulo" style="margin-top:22px">Ou diga a situação, do seu jeito</p>'
      + '<div class="pq-situacoes">' + SUGESTOES_DOR.map(function (x) {
          return '<a class="pq-chip" href="#/busca?q=' + encodeURIComponent(x) + '">' + esc(x) + "</a>";
        }).join("") + "</div>";
  }

  return { interpretarDor: interpretarDor, cardHTML: cardHTML,
           sugestoesHTML: sugestoesHTML, SUGESTOES_DOR: SUGESTOES_DOR, _norm: norm };
});
