// App Professor Cansado — Diário pronto em um toque (item 5, lista 2026-12-23)
// Módulo NOVO e isolado (previa-lista/busca-dor). Ver RELATORIO.md.
//
// Auditoria resumida: o botão "Copiar diário" JÁ existe na aula do Pack,
// dinâmica, texto, sequência (aula), coleção e gestão. O que falta é o
// texto copiado juntar BNCC + objetivo onde o dado real existe — hoje só
// a aula do Pack faz isso (e ainda copia o cabeçalho "Como registrar no
// diário / Pronto para copiar..." junto). Dinâmica copia 1 frase sem BNCC
// (apesar de 160/316 terem BNCC via conteudo-dinamicas-meta.js), coleção
// copia sem objetivos/BNCC, texto não tem campo BNCC (não inventar),
// sequência não tem "copiar todos os diários".
//
// Regra dura: código BNCC só entra se vier do dado real e casar o formato
// oficial (EFxxXXnn / EM13XXXnnn). Sem dado = sem linha de BNCC.
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.DiarioPronto = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var RE_BNCC = /^(EF\d{2}[A-Z]{2}\d{2}|EM13[A-Z]{2,3}\d{2,3})$/;
  function codigosBncc(v) {
    // array de códigos (dinâmica) ou prosa com códigos dentro (coleção:
    // "Competências gerais 1, 2 e 9; ... EM13CHS101 (comparar fontes...)")
    var texto = Array.isArray(v) ? v.join(" ") : String(v || "");
    var achados = texto.toUpperCase().match(/\b(EF\d{2}[A-Z]{2}\d{2}|EM13[A-Z]{2,3}\d{2,3})\b/g) || [];
    return achados.filter(function (c, i) { return RE_BNCC.test(c) && achados.indexOf(c) === i; });
  }
  function limpo(s) { return String(s || "").replace(/\s+\n/g, "\n").trim(); }

  // Aula do Pack: lesson.diary já traz objetivo+BNCC, mas com cabeçalho de
  // instrução. Remove só o cabeçalho conhecido; o resto é o dado real.
  function diarioAula(lesson) {
    var d = limpo(lesson && lesson.diary);
    if (!d) return "";
    d = d.replace(/^Como registrar no di[áa]rio\s*/i, "")
         .replace(/^Pronto para copiar\.[^\n]*\n+/i, "");
    return limpo(d);
  }

  // Dinâmica: diario (frase real) + objetivo da categoria + BNCC real se houver.
  var OBJETIVO_ROTULO = { abertura: "Abertura", revisao: "Revisão", foco: "Foco",
    energia: "Energia", colaboracao: "Colaboração", avaliacao: "Avaliação",
    fechamento: "Fechamento", criatividade: "Criatividade" };
  function diarioDinamica(d) {
    if (!d || !d.diario) return "";
    var linhas = [limpo(d.diario)];
    var obj = OBJETIVO_ROTULO[d.objetivo];
    if (obj) linhas.push("Dinâmica: " + (d.titulo || "") + " (" + obj.toLowerCase() + ", " + d.tempoMin + " min).");
    var bncc = codigosBncc(d.bncc);
    if (bncc.length) linhas.push("Habilidades BNCC trabalhadas: " + bncc.join(", ") + ".");
    return linhas.join("\n");
  }

  // Texto da Biblioteca: sem campo BNCC/objetivo no acervo — monta só com
  // dado real (título, autor, matéria, diario). Nunca inventa código.
  function diarioTexto(t) {
    if (!t || !t.diario) return "";
    var cab = "Leitura: " + (t.titulo || "") + (t.autor ? " (" + t.autor + ")" : "")
      + (t.materia ? " — " + t.materia : "") + ".";
    return cab + "\n" + limpo(t.diario);
  }

  // Coleção: plano tem objetivos[] e bncc (string) reais.
  function diarioColecao(p) {
    if (!p || !p.diario) return "";
    var linhas = [limpo(p.diario)];
    var objs = (p.objetivos || []).filter(Boolean);
    if (objs.length) linhas.push("Objetivos: " + objs.join(" "));
    var bncc = codigosBncc(p.bncc);
    if (bncc.length) linhas.push("Habilidades BNCC trabalhadas: " + bncc.join(", ") + ".");
    return linhas.join("\n");
  }

  // Sequência: objetivo geral real; aulas sem BNCC próprio. "Copiar todos"
  // é o buraco atual (a lista de diários na tela não tem botão).
  function diarioSequenciaAula(seq, aula) {
    if (!aula || !aula.diario) return "";
    var linhas = [limpo(aula.diario)];
    if (seq && seq.objetivo) linhas.push("Objetivo da sequência: " + limpo(seq.objetivo));
    return linhas.join("\n");
  }
  function diarioSequenciaTodos(seq) {
    if (!seq || !(seq.aulas || []).length) return "";
    var partes = [seq.titulo + (seq.materia ? " — " + seq.materia : "")
      + (seq.anos ? " (" + seq.anos + ")" : "")];
    if (seq.objetivo) partes.push("Objetivo: " + limpo(seq.objetivo));
    seq.aulas.forEach(function (a, i) {
      partes.push("Aula " + (i + 1) + " — " + a.titulo + "\n" + limpo(a.diario));
    });
    return partes.join("\n\n");
  }

  // Gestão: diario é registro de ocorrência; BNCC não cabe. Só limpa.
  function diarioGestao(r) { return limpo(r && r.diario); }

  // Botão no mesmo padrão visual dos existentes (pq-btn amarelo). O texto
  // vai no atributo, como data-pq-copy já faz no parque — sem registro global.
  function botaoHTML(texto, rotulo) {
    if (!texto) return "";
    return '<button type="button" class="pq-btn pq-btn-sm pq-btn-amarelo" data-diario-pronto="'
      + esc(texto) + '" data-diario-msg="Diário copiado — BNCC e objetivo juntos. ✓">'
      + esc(rotulo || "Copiar diário") + "</button>";
  }
  function bind(raiz, copiar) {
    var doc = raiz || (typeof document !== "undefined" ? document : null);
    if (!doc || !doc.querySelectorAll) return 0;
    var n = 0;
    doc.querySelectorAll("[data-diario-pronto]").forEach(function (b) {
      if (b._diarioPronto) return; b._diarioPronto = true; n++;
      b.addEventListener("click", function () {
        var texto = b.getAttribute("data-diario-pronto");
        var msg = b.getAttribute("data-diario-msg") || "Diário copiado! ✓";
        if (copiar) return copiar(texto, msg);
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(texto).catch(function () { fallback(texto); });
        else fallback(texto);
      });
    });
    return n;
  }
  function fallback(texto) {
    var ta = document.createElement("textarea");
    ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) { /* usuário copia manual */ }
    document.body.removeChild(ta);
  }

  return { diarioAula: diarioAula, diarioDinamica: diarioDinamica,
    diarioTexto: diarioTexto, diarioColecao: diarioColecao,
    diarioSequenciaAula: diarioSequenciaAula,
    diarioSequenciaTodos: diarioSequenciaTodos, diarioGestao: diarioGestao,
    botaoHTML: botaoHTML, bind: bind, _codigosBncc: codigosBncc };
});
