// Plano de aula completo — monta o período semana a semana a partir do acervo
// real do app (planejamentos do volume + dinâmicas/textos/sequências da
// matéria). Sem IA, sem backend: só PACK_DATA/PACK_PARQUE/PACK_CONTEUDO e
// localStorage neste aparelho.
// Rota do coordenador: #/plano-bimestre (query opcional:
// ?materia=<slug>&nivel=<fi|fii|em>&ano=<6o>&bimestre=<1..4>)
// view() devolve o conteúdo que o roteador coloca dentro de <main class="wrap">.
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";

  var LS_KEY = "pack-plano-bimestre-v1";
  var ETAPA = { fi: "Fundamental I", fii: "Fundamental II", em: "Ensino Médio" };
  var ORDEM_NIVEL = { fi: 0, fii: 1, em: 2 };
  var TIPO_ROTULO = {
    planejamento: "Planejamento", dinamica: "Dinâmica",
    texto: "Texto", sequencia: "Sequência"
  };
  var TIPO_TAG = {
    planejamento: "pq-tag-azul", dinamica: "pq-tag-verde",
    texto: "pq-tag-rosa", sequencia: "pq-tag-amarelo"
  };
  // Nomes da matéria como aparecem nos outros acervos (dinâmicas chamam
  // Língua Inglesa só de "Inglês"). Só equivalência de nome, nada inventado.
  var ALIAS_MATERIA = {
    "lingua-inglesa": ["Língua Inglesa", "Inglês"]
  };

  // ---------------- utilidades ----------------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function clamp(n, min, max, padrao) {
    n = parseInt(n, 10);
    if (!isFinite(n)) return padrao;
    return Math.max(min, Math.min(max, n));
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function toast(msg) {
    if (typeof document === "undefined") return;
    var t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div"); t.className = "toast";
      t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function copyText(text, msg) {
    var done = function () { toast(msg || "Copiado! Cole onde quiser. ✓"); };
    var fallback = function () {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { toast("Não consegui copiar — selecione o texto manualmente."); }
      document.body.removeChild(ta);
    };
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();
  }

  // Baixar: arquivo limpo, sem marca — como se o professor tivesse feito.
  function baixarTexto(nomeArquivo, texto) {
    var blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = nomeArquivo;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast("Baixado! Arquivo limpo, sem marca. ✓");
  }
  function nomeArquivo(texto) {
    return String(texto || "plano").toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "").slice(0, 60) || "plano";
  }
  function turmasSalvas() {
    try {
      var lista = JSON.parse(localStorage.getItem("pq-turmas") || "[]");
      return Array.isArray(lista) ? lista.filter(function (t) { return t && t.nome; }) : [];
    } catch (e) { return []; }
  }

  // ---------------- dados do acervo ----------------
  function manifest() {
    return (window.PACK_DATA && window.PACK_DATA.manifest) || { levels: [], volumes: [] };
  }
  function dinamicas() { return (window.PACK_PARQUE && window.PACK_PARQUE.dinamicas) || []; }
  function textos() { return (window.PACK_PARQUE && window.PACK_PARQUE.textos) || []; }
  function sequencias() { return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.sequencias) || []; }

  // Só combinações matéria+ano que existem de verdade no manifest.
  function combinacoes(man) {
    man = man || manifest();
    var rotuloNivel = {}, ordemAno = {};
    (man.levels || []).forEach(function (l) {
      rotuloNivel[l.id] = l.label;
      (l.years || []).forEach(function (y, i) { ordemAno[l.id + "|" + y.id] = i; });
    });
    return (man.volumes || []).map(function (v) {
      return {
        volId: v.id, nivel: v.level, nivelLabel: rotuloNivel[v.level] || ETAPA[v.level] || v.level,
        ano: v.year, anoLabel: v.yearLabel, materia: v.subject, materiaSlug: v.subjectSlug,
        totalAulas: (v.lessons || []).length,
        _ordem: (ORDEM_NIVEL[v.level] == null ? 9 : ORDEM_NIVEL[v.level]) * 100 +
          (ordemAno[v.level + "|" + v.year] || 0)
      };
    }).sort(function (a, b) {
      return a.materia.localeCompare(b.materia, "pt-BR") || a._ordem - b._ordem;
    });
  }
  function comboPor(combos, materiaSlug, nivel, ano) {
    return combos.find(function (c) {
      return c.materiaSlug === materiaSlug && c.nivel === nivel && c.ano === ano;
    }) || null;
  }
  function volumeDe(combo, man) {
    man = man || manifest();
    return (man.volumes || []).find(function (v) { return v.id === combo.volId; }) || null;
  }
  function nomesMateria(combo) {
    return ALIAS_MATERIA[combo.materiaSlug] || [combo.materia];
  }
  // Dinâmicas escrevem "1ª série EM"; textos, "1ª série". Aceita as duas.
  function variantesAno(combo) { return [combo.anoLabel, combo.anoLabel + " EM"]; }
  function anoCombina(anos, combo) {
    if (!anos || !anos.length) return null; // sem ano declarado: decide pela etapa
    var vars = variantesAno(combo);
    return anos.some(function (a) { return vars.indexOf(a) >= 0; });
  }

  // BNCC do planejamento só se o índice de busca estiver carregado e o
  // código estiver escrito nele. Sem índice, nada de código: a tela diz
  // "BNCC no planejamento". Nunca inventa.
  function bnccDoPlanejamento(volId, n) {
    var idx = window.PACK_DATA && window.PACK_DATA.searchIndex;
    if (!idx || !idx.length) return [];
    var reg = idx.find(function (r) { return r.vol === volId && Number(r.n) === Number(n); });
    if (!reg || !reg.text) return [];
    var achados = String(reg.text).match(/\b(?:EF\d{2}[A-Z]{2,3}\d{2}|EM13[A-Z]{3}\d{3})\b/gi) || [];
    var vistos = {}, codigos = [];
    achados.forEach(function (c) {
      var cod = c.toUpperCase();
      if (!vistos[cod]) { vistos[cod] = 1; codigos.push(cod); }
    });
    return codigos.slice(0, 4);
  }

  // ---------------- itens do plano ----------------
  function itemPlanejamento(vol, indice) {
    var n = indice + 1;
    return {
      uid: "planejamento:" + vol.id + ":" + n, tipo: "planejamento",
      refId: vol.id, n: n, titulo: vol.lessons[indice],
      bncc: bnccDoPlanejamento(vol.id, n), complemento: false,
      href: "#/aula/" + vol.id + "/" + n
    };
  }
  function itemDinamica(d) {
    return {
      uid: "dinamica:" + d.id, tipo: "dinamica", refId: d.id, titulo: d.titulo,
      bncc: Array.isArray(d.bncc) ? d.bncc.slice() : [], complemento: true,
      meta: d.tempoMin ? d.tempoMin + " min" : "",
      href: "#/dinamicas?destaque=" + d.id
    };
  }
  function itemTexto(t) {
    return {
      uid: "texto:" + t.id, tipo: "texto", refId: t.id, titulo: t.titulo,
      bncc: [], complemento: true,
      meta: t.autor || "", href: "#/texto/" + t.id
    };
  }
  function itemSequencia(s) {
    return {
      uid: "sequencia:" + s.id, tipo: "sequencia", refId: s.id, titulo: s.titulo,
      bncc: [], complemento: true,
      meta: (s.aulas ? s.aulas.length + " aulas" : "") + (s.anos ? " · " + s.anos : ""),
      href: "#/sequencia/" + s.id
    };
  }

  // Complementos honestos: só dinâmica/texto/sequência DA matéria (e do
  // ano/etapa quando o acervo declara). Dinâmica genérica sem matéria
  // não entra disfarçada de conteúdo da disciplina.
  function complementosPara(combo) {
    var nomes = nomesMateria(combo);
    var dins = dinamicas().filter(function (d) {
      if (!d.materias || !d.materias.some(function (m) { return nomes.indexOf(m) >= 0; })) return false;
      var porAno = anoCombina(d.anos, combo);
      return porAno === null ? (d.etapas || []).indexOf(combo.nivel) >= 0 : porAno;
    }).map(itemDinamica);
    var texs = textos().filter(function (t) {
      if (nomes.indexOf(t.materia) < 0) return false;
      if ((t.etapas || []).indexOf(combo.nivel) < 0) return false;
      var porAno = anoCombina(t.anos, combo);
      return porAno === null ? true : porAno;
    }).map(itemTexto);
    var seqs = sequencias().filter(function (s) {
      return nomes.indexOf(s.materia) >= 0 && s.etapa === combo.nivel;
    }).map(itemSequencia);
    return dins.concat(texs, seqs);
  }

  // Alternativas para trocar/adicionar: o que sobrou do volume + os
  // complementos da matéria, sem repetir o que já está no plano.
  function alternativasPara(plano, combo, man) {
    var vol = volumeDe(combo, man);
    var noPlano = {};
    (plano ? plano.itens : []).forEach(function (i) { noPlano[i.uid] = 1; });
    var planos = vol ? vol.lessons.map(function (_, i) { return itemPlanejamento(vol, i); }) : [];
    return planos.concat(complementosPara(combo)).filter(function (i) { return !noPlano[i.uid]; });
  }

  // ---------------- montagem ----------------
  function montarPlano(combo, opcoes, man) {
    opcoes = opcoes || {};
    var semanas = clamp(opcoes.semanas, 1, 20, 10);
    var aulasSemana = clamp(opcoes.aulasSemana, 1, 10, 2);
    var bimestre = clamp(opcoes.bimestre, 1, 4, 1);
    var vol = volumeDe(combo, man);
    var total = semanas * aulasSemana;
    var doVolume = vol ? vol.lessons.map(function (_, i) { return itemPlanejamento(vol, i); }) : [];
    var itens, fora = 0, faltaram = 0;
    if (doVolume.length >= total) {
      itens = doVolume.slice(0, total);
      fora = doVolume.length - total;
    } else {
      itens = doVolume.slice();
      var complementos = complementosPara(combo);
      for (var i = 0; i < complementos.length && itens.length < total; i++) {
        itens.push(complementos[i]);
      }
      faltaram = total - itens.length; // acervo da matéria acabou: diz, não repete
    }
    return {
      v: 1, materiaSlug: combo.materiaSlug, materia: combo.materia,
      nivel: combo.nivel, nivelLabel: combo.nivelLabel,
      ano: combo.ano, anoLabel: combo.anoLabel, volId: combo.volId,
      bimestre: bimestre, semanas: semanas, aulasSemana: aulasSemana,
      turma: String(opcoes.turma || "").trim(),
      itens: itens, foraDoVolume: fora, faltaramNaMontagem: faltaram,
      totalVolume: doVolume.length,
      atualizadoEm: new Date().toISOString()
    };
  }

  function agruparSemanas(plano) {
    var porSemana = Math.max(1, plano.aulasSemana || 1);
    var necessarias = Math.ceil(plano.itens.length / porSemana);
    var totalSemanas = Math.max(plano.semanas || 1, necessarias);
    var grupos = [];
    for (var s = 1; s <= totalSemanas; s++) {
      var itens = [];
      plano.itens.forEach(function (item, indice) {
        if (Math.floor(indice / porSemana) + 1 === s) itens.push({ item: item, indice: indice });
      });
      grupos.push({ semana: s, itens: itens });
    }
    return grupos;
  }

  // ---------------- edição (funções puras sobre o plano) ----------------
  function removerItem(plano, uid) {
    var p = clone(plano);
    p.itens = p.itens.filter(function (i) { return i.uid !== uid; });
    return p;
  }
  function moverItem(plano, uid, direcao) {
    var p = clone(plano);
    var i = p.itens.findIndex(function (x) { return x.uid === uid; });
    var j = i + (direcao < 0 ? -1 : 1);
    if (i < 0 || j < 0 || j >= p.itens.length) return p;
    var tmp = p.itens[i]; p.itens[i] = p.itens[j]; p.itens[j] = tmp;
    return p;
  }
  function trocarItem(plano, uid, novoItem) {
    var p = clone(plano);
    var i = p.itens.findIndex(function (x) { return x.uid === uid; });
    if (i < 0 || !novoItem) return p;
    var j = p.itens.findIndex(function (x) { return x.uid === novoItem.uid; });
    if (j >= 0 && j !== i) { // já estava no plano: troca de lugar, sem duplicar
      var tmp = p.itens[i]; p.itens[i] = p.itens[j]; p.itens[j] = tmp;
    } else {
      p.itens[i] = clone(novoItem);
    }
    return p;
  }
  function adicionarItem(plano, novoItem, indice) {
    var p = clone(plano);
    if (!novoItem || p.itens.some(function (x) { return x.uid === novoItem.uid; })) return p;
    var pos = indice == null ? p.itens.length : clamp(indice, 0, p.itens.length, p.itens.length);
    p.itens.splice(pos, 0, clone(novoItem));
    return p;
  }

  // ---------------- salvar neste aparelho ----------------
  function chavePlano(materiaSlug, nivel, ano, bimestre) {
    return [materiaSlug, nivel, ano, bimestre].join("|");
  }
  function chaveDoPlano(plano) {
    return chavePlano(plano.materiaSlug, plano.nivel, plano.ano, plano.bimestre);
  }
  function storagePadrao() {
    try { return window.localStorage || null; } catch (e) { return null; }
  }
  function carregarPlanos(storage) {
    storage = storage || storagePadrao();
    if (!storage) return {};
    try {
      var bruto = storage.getItem(LS_KEY);
      var dados = bruto ? JSON.parse(bruto) : null;
      return (dados && dados.planos) || {};
    } catch (e) { return {}; }
  }
  function gravarPlanos(storage, planos) {
    storage = storage || storagePadrao();
    if (!storage) return false;
    try { storage.setItem(LS_KEY, JSON.stringify({ v: 1, planos: planos })); return true; }
    catch (e) { return false; }
  }
  function salvarPlano(plano, storage) {
    var planos = carregarPlanos(storage);
    var copia = clone(plano);
    copia.atualizadoEm = new Date().toISOString();
    planos[chaveDoPlano(copia)] = copia;
    return gravarPlanos(storage, planos) ? copia : null;
  }
  function excluirPlanoSalvo(chave, storage) {
    var planos = carregarPlanos(storage);
    delete planos[chave];
    return gravarPlanos(storage, planos);
  }

  // ---------------- textos de saída ----------------
  function bnccTexto(item) {
    if (item.bncc && item.bncc.length) return item.bncc.join(", ");
    return item.tipo === "planejamento" ? "BNCC no planejamento" : "";
  }
  function resumoTexto(plano) {
    var linhas = [
      "PLANO DE AULA COMPLETO — " + plano.materia + " · " + plano.anoLabel +
        " (" + plano.nivelLabel + ") · " + plano.bimestre + "º bimestre",
      plano.semanas + " semanas · " + plano.aulasSemana + " aula(s) por semana · " +
        plano.itens.length + " aula(s) no plano"
    ];
    if (plano.turma) linhas.push("Turma: " + plano.turma);
    linhas.push("");
    agruparSemanas(plano).forEach(function (grupo) {
      linhas.push("SEMANA " + grupo.semana);
      if (!grupo.itens.length) linhas.push("  (sem aula — adicionar do acervo)");
      grupo.itens.forEach(function (ref, i) {
        var bncc = bnccTexto(ref.item);
        linhas.push("  " + (i + 1) + ". [" + TIPO_ROTULO[ref.item.tipo] + "] " + ref.item.titulo +
          (bncc ? " (" + bncc + ")" : "") +
          (ref.item.complemento ? " — complemento do acervo" : ""));
      });
      linhas.push("");
    });
    return linhas.join("\n");
  }

  function folhaHTML(plano) {
    var linhas = agruparSemanas(plano).map(function (grupo) {
      if (!grupo.itens.length) {
        return "<tr><td class=\"pb-folha-semana\">Semana " + grupo.semana + "</td>" +
          "<td class=\"pb-folha-vazia\">—</td><td>—</td><td>—</td><td class=\"pb-folha-feito\">☐</td></tr>";
      }
      return grupo.itens.map(function (ref, i) {
        var bncc = bnccTexto(ref.item);
        return "<tr>" +
          (i === 0 ? "<td class=\"pb-folha-semana\" rowspan=\"" + grupo.itens.length + "\">Semana " + grupo.semana + "</td>" : "") +
          "<td><b>" + esc(ref.item.titulo) + "</b>" +
            (ref.item.complemento ? " <small>(complemento do acervo)</small>" : "") + "</td>" +
          "<td>" + esc(TIPO_ROTULO[ref.item.tipo]) + "</td>" +
          "<td>" + (bncc ? esc(bncc) : "—") + "</td>" +
          "<td class=\"pb-folha-feito\">☐</td></tr>";
      }).join("");
    }).join("");
    return "<article class=\"pb-folha\" aria-label=\"Folha A4 do plano de aula completo\">" +
      "<header class=\"pb-folha-cab\">" +
        "<div><p class=\"pb-folha-kicker\">Plano de aula completo</p>" +
        "<h1>" + esc(plano.materia) + " · " + esc(plano.anoLabel) + "</h1>" +
        "<p class=\"pb-folha-sub\">" + esc(plano.nivelLabel) + " · " + plano.bimestre + "º bimestre · " +
          plano.semanas + " semanas · " + plano.aulasSemana + " aula(s) por semana</p></div>" +
        "<p class=\"pb-folha-turma\">Turma: <span>" + esc(plano.turma || "____________") + "</span></p>" +
      "</header>" +
      "<table class=\"pb-folha-tabela\"><thead><tr>" +
        "<th scope=\"col\">Semana</th><th scope=\"col\">Aula</th><th scope=\"col\">Tipo</th>" +
        "<th scope=\"col\">BNCC</th><th scope=\"col\">Feito</th>" +
      "</tr></thead><tbody>" + linhas + "</tbody></table>" +
      "<footer class=\"pb-folha-rodape\">" +
      "Marque ☐ conforme aplicar cada aula.</footer></article>";
  }

  // ---------------- estado da tela ----------------
  var estado = {
    form: null, plano: null, aviso: "",
    trocandoUid: null, adicionandoSemana: null,
    confirmarSubstituir: false, excluindoChave: null,
    ultimaQuery: null, altMap: {}
  };

  function formPadrao(combos) {
    var preferido = comboPor(combos, "matematica", "fii", "6o") || combos[0];
    return {
      materiaSlug: preferido.materiaSlug, nivel: preferido.nivel, ano: preferido.ano,
      bimestre: 1, semanas: 10, aulasSemana: 2, turma: ""
    };
  }
  function aplicarQuery(query, combos) {
    var chaveQuery = query ? query.toString() : "";
    if (!estado.form) estado.form = formPadrao(combos);
    if (chaveQuery === estado.ultimaQuery) return;
    estado.ultimaQuery = chaveQuery;
    if (!query) return;
    var materia = query.get("materia"), nivel = query.get("nivel"), ano = query.get("ano");
    if (materia || nivel || ano) {
      var combo = comboPor(combos, materia || estado.form.materiaSlug,
        nivel || estado.form.nivel, ano || estado.form.ano) ||
        combos.find(function (c) { return c.materiaSlug === materia; });
      if (combo) {
        estado.form.materiaSlug = combo.materiaSlug;
        estado.form.nivel = combo.nivel; estado.form.ano = combo.ano;
      } else {
        estado.aviso = "Essa combinação de matéria e ano não existe no acervo — deixei uma que existe para você ajustar.";
      }
    }
    if (query.get("bimestre")) estado.form.bimestre = clamp(query.get("bimestre"), 1, 4, 1);
    if (query.get("semanas")) estado.form.semanas = clamp(query.get("semanas"), 1, 20, 10);
    if (query.get("aulas")) estado.form.aulasSemana = clamp(query.get("aulas"), 1, 10, 2);
    // Link direto para um plano já salvo: abre o salvo em vez de tela vazia.
    var salvo = carregarPlanos()[chavePlano(estado.form.materiaSlug, estado.form.nivel,
      estado.form.ano, estado.form.bimestre)];
    if (salvo && (materia || nivel || ano || query.get("bimestre"))) {
      estado.plano = salvo;
      estado.form.turma = salvo.turma || "";
      estado.form.semanas = salvo.semanas; estado.form.aulasSemana = salvo.aulasSemana;
    }
  }

  // ---------------- HTML da tela ----------------
  function opcoesAlternativas(alternativas) {
    var grupos = [
      ["planejamento", "Planejamentos do volume"], ["dinamica", "Dinâmicas da matéria"],
      ["texto", "Textos da matéria"], ["sequencia", "Sequências da matéria"]
    ];
    return grupos.map(function (g) {
      var itens = alternativas.filter(function (i) { return i.tipo === g[0]; });
      if (!itens.length) return "";
      return "<optgroup label=\"" + g[1] + "\">" + itens.map(function (i) {
        return "<option value=\"" + esc(i.uid) + "\">" + esc(i.titulo) +
          (i.meta ? " (" + esc(i.meta) + ")" : "") + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
  }

  function itemHTML(ref, total) {
    var item = ref.item, indice = ref.indice;
    var bncc = bnccTexto(item);
    var trocando = estado.trocandoUid === item.uid;
    return "<li class=\"pb-item\">" +
      "<div class=\"pb-item-corpo\">" +
        "<div class=\"pq-tags\">" +
          "<span class=\"pq-tag " + TIPO_TAG[item.tipo] + "\">" + TIPO_ROTULO[item.tipo] + "</span>" +
          (item.complemento ? "<span class=\"pq-tag\">complemento do acervo</span>" : "") +
          (bncc ? "<span class=\"pq-tag\">" + esc(bncc) + "</span>" : "") +
          (item.meta ? "<span class=\"pq-tag\">" + esc(item.meta) + "</span>" : "") +
        "</div>" +
        "<a class=\"pb-item-titulo\" href=\"" + esc(item.href) + "\">" + esc(item.titulo) + "</a>" +
      "</div>" +
      "<div class=\"pb-item-acoes\" role=\"group\" aria-label=\"Editar: " + esc(item.titulo) + "\">" +
        "<button type=\"button\" class=\"pq-btn pq-btn-sm pb-btn-icone\" data-pb-acao=\"subir\" data-uid=\"" + esc(item.uid) + "\"" +
          (indice === 0 ? " disabled" : "") + " aria-label=\"Mover para cima: " + esc(item.titulo) + "\">↑</button>" +
        "<button type=\"button\" class=\"pq-btn pq-btn-sm pb-btn-icone\" data-pb-acao=\"descer\" data-uid=\"" + esc(item.uid) + "\"" +
          (indice === total - 1 ? " disabled" : "") + " aria-label=\"Mover para baixo: " + esc(item.titulo) + "\">↓</button>" +
        "<button type=\"button\" class=\"pq-btn pq-btn-sm\" data-pb-acao=\"trocar-abrir\" data-uid=\"" + esc(item.uid) + "\"" +
          " aria-expanded=\"" + trocando + "\">Trocar</button>" +
        "<button type=\"button\" class=\"pq-btn pq-btn-sm\" data-pb-acao=\"remover\" data-uid=\"" + esc(item.uid) + "\"" +
          " aria-label=\"Remover do plano: " + esc(item.titulo) + "\">Remover</button>" +
      "</div>" +
      (trocando ? "<div class=\"pb-trocar\">" +
        "<label for=\"pb-trocar-select\">Trocar por outra opção do acervo (" +
          esc(estado.plano.materia) + " · " + esc(estado.plano.anoLabel) + ")</label>" +
        "<select id=\"pb-trocar-select\" class=\"pq-select pb-select\" data-pb-trocar-select=\"" + esc(item.uid) + "\">" +
          "<option value=\"\">Escolha a substituta…</option>" +
          opcoesAlternativas(estado._alternativas || []) +
        "</select>" +
        "<button type=\"button\" class=\"pq-btn pq-btn-sm\" data-pb-acao=\"trocar-cancelar\">Cancelar</button>" +
      "</div>" : "") +
    "</li>";
  }

  function planoHTML() {
    var plano = estado.plano;
    if (!plano) {
      return "<div class=\"pq-vazio pb-vazio-inicial\"><b>Seu bimestre ainda não foi montado.</b><br>" +
        "Escolha a matéria e o ano acima e toque em “Montar meu plano”. O app distribui os " +
        "planejamentos reais do volume pelas semanas — e você troca, remove e reordena do seu jeito.</div>";
    }
    var combo = comboPor(combinacoes(), plano.materiaSlug, plano.nivel, plano.ano) ||
      { materiaSlug: plano.materiaSlug, materia: plano.materia, nivel: plano.nivel,
        ano: plano.ano, anoLabel: plano.anoLabel, volId: plano.volId };
    estado._alternativas = alternativasPara(plano, combo);
    estado.altMap = {};
    estado._alternativas.forEach(function (i) { estado.altMap[i.uid] = i; });

    var complementos = plano.itens.filter(function (i) { return i.complemento; }).length;
    var avisos = [];
    if (plano.foraDoVolume > 0) {
      avisos.push("Na montagem, " + plano.foraDoVolume + " planejamento(s) do volume ficaram de fora " +
        "(o volume tem " + plano.totalVolume + "). Dá para trazer qualquer um em Trocar ou Adicionar.");
    }
    if (complementos > 0) {
      avisos.push(complementos + " aula(s) são complemento do acervo (dinâmica, texto ou sequência da matéria), " +
        "porque os planejamentos do volume não cobriam todas as semanas pedidas.");
    }
    if (plano.faltaramNaMontagem > 0 && plano.itens.length < plano.semanas * plano.aulasSemana) {
      avisos.push("O acervo de " + plano.materia + " para o " + plano.anoLabel + " acabou antes de fechar " +
        "as " + plano.semanas + " semanas — faltaram " + plano.faltaramNaMontagem + " aula(s). " +
        "Reduza as semanas ou complete com o que você já tem na escola; o app não repete aula para fingir que fechou.");
    }

    var semanasHTML = agruparSemanas(plano).map(function (grupo) {
      var adicionando = estado.adicionandoSemana === grupo.semana;
      return "<section class=\"pb-semana\" aria-label=\"Semana " + grupo.semana + "\">" +
        "<h3 class=\"pb-semana-titulo\"><span class=\"pb-semana-num\">" + grupo.semana + "</span> Semana " + grupo.semana + "</h3>" +
        (grupo.itens.length
          ? "<ol class=\"pb-itens\">" + grupo.itens.map(function (ref) {
              return itemHTML(ref, plano.itens.length);
            }).join("") + "</ol>"
          : "<p class=\"pb-semana-vazia\">Sem aula nesta semana ainda.</p>") +
        (adicionando
          ? "<div class=\"pb-trocar\">" +
              "<label for=\"pb-adicionar-select\">Adicionar do acervo na semana " + grupo.semana + "</label>" +
              "<select id=\"pb-adicionar-select\" class=\"pq-select pb-select\" data-pb-adicionar-select=\"" + grupo.semana + "\">" +
                "<option value=\"\">Escolha uma opção…</option>" +
                opcoesAlternativas(estado._alternativas) +
              "</select>" +
              "<button type=\"button\" class=\"pq-btn pq-btn-sm\" data-pb-acao=\"adicionar-cancelar\">Cancelar</button>" +
            "</div>"
          : "<button type=\"button\" class=\"pq-btn pq-btn-sm pb-adicionar\" data-pb-acao=\"adicionar-abrir\" " +
              "data-semana=\"" + grupo.semana + "\"" +
              (estado._alternativas.length ? "" : " disabled title=\"Nada sobrando no acervo desta matéria e ano\"") +
              ">+ Adicionar do acervo nesta semana</button>") +
      "</section>";
    }).join("");

    return "<section class=\"pb-plano\" aria-label=\"Plano montado\">" +
      "<div class=\"pb-plano-cab\">" +
        "<h2>" + esc(plano.materia) + " · " + esc(plano.anoLabel) + " · " + plano.bimestre + "º bimestre</h2>" +
        "<p class=\"pq-contagem\">" + plano.itens.length + " aula(s) em " + plano.semanas + " semanas · " +
          plano.aulasSemana + " por semana" + (plano.turma ? " · Turma " + esc(plano.turma) : "") +
          " · salvo automaticamente neste aparelho</p>" +
        avisos.map(function (a) { return "<p class=\"pb-nota\">" + esc(a) + "</p>"; }).join("") +
        "<div class=\"pq-acoes pb-acoes-plano\">" +
          "<button type=\"button\" class=\"pq-btn pq-btn-sm pq-btn-verde\" data-pb-acao=\"salvar\">Salvar no aparelho</button>" +
          "<button type=\"button\" class=\"pq-btn pq-btn-sm pq-btn-vermelho\" data-pb-acao=\"imprimir\">Imprimir folha A4</button>" +
          "<button type=\"button\" class=\"pq-btn pq-btn-sm pq-btn-amarelo\" data-pb-acao=\"copiar\">Copiar resumo em texto</button>" +
          "<button type=\"button\" class=\"pq-btn pq-btn-sm\" data-pb-acao=\"baixar\">Baixar</button>" +
        "</div>" +
      "</div>" + semanasHTML + "</section>";
  }

  function salvosHTML() {
    var planos = carregarPlanos();
    var chaves = Object.keys(planos).sort(function (a, b) {
      return String(planos[b].atualizadoEm || "").localeCompare(String(planos[a].atualizadoEm || ""));
    });
    if (!chaves.length) return "";
    return "<section class=\"pq-painel pb-salvos\" aria-label=\"Planos salvos neste aparelho\">" +
      "<h2>Planos salvos neste aparelho</h2>" +
      "<p class=\"pq-painel-sub\">Guardados só aqui, no seu navegador. Toque para reabrir e continuar editando.</p>" +
      "<ul class=\"pb-salvos-lista\">" + chaves.map(function (chave) {
        var p = planos[chave];
        var aberto = estado.plano && chaveDoPlano(estado.plano) === chave;
        var excluindo = estado.excluindoChave === chave;
        return "<li class=\"pb-salvo\">" +
          "<div><b>" + esc(p.materia) + " · " + esc(p.anoLabel) + " · " + p.bimestre + "º bimestre</b>" +
          "<span>" + p.itens.length + " aula(s) · " + p.semanas + " semanas" +
            (p.turma ? " · Turma " + esc(p.turma) : "") + (aberto ? " · aberto agora" : "") + "</span></div>" +
          "<div class=\"pb-salvo-acoes\">" +
            "<button type=\"button\" class=\"pq-btn pq-btn-sm" + (aberto ? "" : " pq-btn-vermelho") +
              "\" data-pb-acao=\"abrir-salvo\" data-chave=\"" + esc(chave) + "\">" +
              (aberto ? "Aberto" : "Abrir") + "</button>" +
            "<button type=\"button\" class=\"pq-btn pq-btn-sm\" data-pb-acao=\"excluir-salvo\" data-chave=\"" +
              esc(chave) + "\" aria-label=\"Excluir plano salvo de " + esc(p.materia) + " " + esc(p.anoLabel) + "\">" +
              (excluindo ? "Confirmar exclusão" : "Excluir") + "</button>" +
          "</div></li>";
      }).join("") + "</ul></section>";
  }

  function conteudoHTML() {
    var combos = combinacoes();
    if (!combos.length) {
      return "<div class=\"pq-nao-imprime\"><div class=\"pq-cab\"><h1>Plano de aula <span class=\"pq-marcado\">completo</span></h1></div>" +
        "<div class=\"pq-vazio\"><b>Não consegui carregar o acervo de planejamentos.</b><br>" +
        "Confira a conexão e recarregue a página — sem o acervo, não monto plano inventado.</div></div>";
    }
    if (!estado.form) estado.form = formPadrao(combos);
    var form = estado.form;
    var combo = comboPor(combos, form.materiaSlug, form.nivel, form.ano) || combos[0];
    var materias = [];
    combos.forEach(function (c) {
      if (!materias.some(function (m) { return m.slug === c.materiaSlug; })) {
        materias.push({ slug: c.materiaSlug, nome: c.materia });
      }
    });
    var anosDaMateria = combos.filter(function (c) { return c.materiaSlug === form.materiaSlug; });
    var salvoDaCombinacao = carregarPlanos()[chavePlano(form.materiaSlug, form.nivel, form.ano, form.bimestre)];
    var planoAbertoEhEste = estado.plano && chaveDoPlano(estado.plano) ===
      chavePlano(form.materiaSlug, form.nivel, form.ano, form.bimestre);

    return "<div class=\"pq-nao-imprime\">" +
      "<div class=\"pq-cab\"><h1>Plano de aula <span class=\"pq-marcado\">completo</span></h1>" +
      "<p>Escolha a matéria e o ano: o app distribui os planejamentos reais do volume pelas semanas " +
      "do bimestre, completa com dinâmicas e textos da matéria se faltar aula, e você ajusta tudo " +
      "antes de imprimir. Sem inventar conteúdo — só o acervo que você já tem.</p></div>" +
      (estado.aviso ? "<p class=\"pb-aviso\" role=\"status\">" + esc(estado.aviso) + "</p>" : "") +
      "<section class=\"pq-painel pb-form-painel\" aria-label=\"Montar o plano de aula completo\">" +
        "<h2>Montar o plano</h2>" +
        "<p class=\"pq-painel-sub\">Só aparecem combinações de matéria e ano que existem no acervo.</p>" +
        "<div class=\"pb-form\">" +
          "<label for=\"pb-materia\">Matéria" +
            "<select id=\"pb-materia\" class=\"pq-select pb-select\" data-pb-campo=\"materiaSlug\">" +
              materias.map(function (m) {
                return "<option value=\"" + esc(m.slug) + "\"" +
                  (m.slug === form.materiaSlug ? " selected" : "") + ">" + esc(m.nome) + "</option>";
              }).join("") + "</select></label>" +
          "<label for=\"pb-ano\">Ano / etapa" +
            "<select id=\"pb-ano\" class=\"pq-select pb-select\" data-pb-campo=\"ano\">" +
              anosDaMateria.map(function (c) {
                var valor = c.nivel + "|" + c.ano;
                var etapaCurta = { fi: "Fund. I", fii: "Fund. II", em: "Médio" }[c.nivel] || c.nivelLabel;
                return "<option value=\"" + esc(valor) + "\"" +
                  (c.nivel === form.nivel && c.ano === form.ano ? " selected" : "") + ">" +
                  esc(c.anoLabel) + " · " + esc(etapaCurta) + "</option>";
              }).join("") + "</select></label>" +
          "<label for=\"pb-bimestre\">Bimestre" +
            "<select id=\"pb-bimestre\" class=\"pq-select pb-select\" data-pb-campo=\"bimestre\">" +
              [1, 2, 3, 4].map(function (b) {
                return "<option value=\"" + b + "\"" + (b === form.bimestre ? " selected" : "") +
                  ">" + b + "º bimestre</option>";
              }).join("") + "</select></label>" +
          "<label for=\"pb-semanas\">Semanas" +
            "<input id=\"pb-semanas\" class=\"pq-select pb-select\" type=\"number\" min=\"1\" max=\"20\" " +
              "inputmode=\"numeric\" data-pb-campo=\"semanas\" value=\"" + form.semanas + "\"></label>" +
          "<label for=\"pb-aulas\">Aulas por semana" +
            "<input id=\"pb-aulas\" class=\"pq-select pb-select\" type=\"number\" min=\"1\" max=\"10\" " +
              "inputmode=\"numeric\" data-pb-campo=\"aulasSemana\" value=\"" + form.aulasSemana + "\"></label>" +
          "<label for=\"pb-turma\">Turma (opcional)" +
            "<input id=\"pb-turma\" class=\"pq-select pb-select\" type=\"text\" maxlength=\"30\" " +
              "list=\"pb-turmas-lista\" placeholder=\"Ex.: 6º B\" data-pb-campo=\"turma\" value=\"" + esc(form.turma) + "\">" +
            "<datalist id=\"pb-turmas-lista\">" +
              turmasSalvas().map(function (t) { return "<option value=\"" + esc(t.nome) + "\">"; }).join("") +
            "</datalist></label>" +
        "</div>" +
        "<p class=\"pb-nota\" id=\"pb-pedido\">Volume de " + esc(combo.materia) + " · " + esc(combo.anoLabel) + ": " +
          combo.totalAulas + " planejamentos. Seu pedido: " + form.semanas + " semanas × " +
          form.aulasSemana + " aula(s) = " + (form.semanas * form.aulasSemana) + " aulas.</p>" +
        (salvoDaCombinacao && !planoAbertoEhEste
          ? "<p class=\"pb-nota\">Você já tem um plano salvo para essa combinação (" +
              salvoDaCombinacao.itens.length + " aulas). " +
              "<button type=\"button\" class=\"pq-btn pq-btn-sm\" data-pb-acao=\"abrir-salvo\" data-chave=\"" +
              esc(chavePlano(form.materiaSlug, form.nivel, form.ano, form.bimestre)) +
              "\">Abrir o plano salvo</button></p>"
          : "") +
        (estado.confirmarSubstituir
          ? "<p class=\"pb-aviso\" role=\"alert\">Montar de novo substitui o plano salvo dessa combinação " +
              "(suas edições nele se perdem). " +
              "<button type=\"button\" class=\"pq-btn pq-btn-sm pq-btn-vermelho\" data-pb-acao=\"confirmar-montar\">" +
              "Substituir e montar</button> " +
              "<button type=\"button\" class=\"pq-btn pq-btn-sm\" data-pb-acao=\"cancelar-montar\">Manter o salvo</button></p>"
          : "<p class=\"pb-montar-linha\"><button type=\"button\" class=\"pq-btn pq-btn-vermelho\" " +
              "data-pb-acao=\"montar\">Montar meu plano</button></p>") +
      "</section>" +
      salvosHTML() +
      planoHTML() +
    "</div>" +
    (estado.plano ? "<div id=\"pb-folha-wrap\">" + folhaHTML(estado.plano) + "</div>" : "");
  }

  function view(query) {
    var combos = combinacoes();
    if (combos.length) aplicarQuery(query || new URLSearchParams(), combos);
    return "<div class=\"pq pb\" id=\"pb-raiz\">" + conteudoHTML() + "</div>";
  }

  // ---------------- interação ----------------
  function rerender(focoSeletor) {
    var raiz = document.getElementById("pb-raiz");
    if (!raiz) return;
    raiz.innerHTML = conteudoHTML();
    if (focoSeletor) {
      var alvo = raiz.querySelector(focoSeletor);
      if (alvo && !alvo.disabled) alvo.focus();
    }
  }
  function persistir(avisar) {
    if (!estado.plano) return;
    var salvo = salvarPlano(estado.plano);
    if (salvo) estado.plano = salvo;
    if (avisar) {
      toast(salvo ? "Plano salvo neste aparelho ✓" :
        "Não consegui salvar neste aparelho (armazenamento cheio ou bloqueado).");
    }
  }
  function aplicarEdicao(novoPlano, focoSeletor) {
    estado.plano = novoPlano;
    persistir(false);
    rerender(focoSeletor);
  }
  function montarAgora() {
    var combos = combinacoes();
    var form = estado.form;
    var combo = comboPor(combos, form.materiaSlug, form.nivel, form.ano);
    if (!combo) {
      estado.aviso = "Essa matéria não tem volume nesse ano no acervo. Escolha outra combinação acima.";
      rerender(); return;
    }
    estado.plano = montarPlano(combo, form);
    estado.trocandoUid = null; estado.adicionandoSemana = null;
    estado.confirmarSubstituir = false; estado.aviso = "";
    persistir(false);
    rerender();
    toast("Plano montado: " + estado.plano.itens.length + " aula(s) em " +
      estado.plano.semanas + " semanas ✓");
    var cab = document.querySelector(".pb-plano-cab h2");
    if (cab) cab.scrollIntoView({ block: "start" });
  }
  function imprimir() {
    if (!estado.plano) return;
    persistir(false);
    var wrap = document.getElementById("pb-folha-wrap");
    if (wrap) wrap.innerHTML = folhaHTML(estado.plano);
    var tituloAntes = document.title;
    document.title = "Plano de aula completo — " + estado.plano.materia + " · " + estado.plano.anoLabel;
    document.body.classList.add("pq-imprimindo");
    var limpa = function () {
      document.body.classList.remove("pq-imprimindo");
      document.title = tituloAntes;
      window.removeEventListener("afterprint", limpa);
    };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 60000); // rede de segurança, igual ao mapa da sala
  }

  function bind(query) {
    var raiz = document.getElementById("pb-raiz");
    if (!raiz || raiz.dataset.pbBound) return;
    raiz.dataset.pbBound = "1";

    raiz.addEventListener("change", function (e) {
      var campo = e.target.getAttribute && e.target.getAttribute("data-pb-campo");
      if (campo) {
        var form = estado.form;
        estado.confirmarSubstituir = false;
        if (campo === "materiaSlug") {
          form.materiaSlug = e.target.value;
          var primeiro = combinacoes().find(function (c) { return c.materiaSlug === form.materiaSlug; });
          if (primeiro) { form.nivel = primeiro.nivel; form.ano = primeiro.ano; }
          rerender("#pb-materia");
        } else if (campo === "ano") {
          var partes = e.target.value.split("|");
          form.nivel = partes[0]; form.ano = partes[1];
          rerender("#pb-ano");
        } else if (campo === "bimestre") {
          form.bimestre = clamp(e.target.value, 1, 4, 1);
          rerender("#pb-bimestre");
        }
        return;
      }
      var trocarUid = e.target.getAttribute && e.target.getAttribute("data-pb-trocar-select");
      if (trocarUid && e.target.value && estado.plano) {
        var novo = estado.altMap[e.target.value];
        estado.trocandoUid = null;
        if (novo) {
          aplicarEdicao(trocarItem(estado.plano, trocarUid, novo),
            "[data-pb-acao=\"trocar-abrir\"][data-uid=\"" + novo.uid + "\"]");
          toast("Aula trocada ✓");
        }
        return;
      }
      var semana = e.target.getAttribute && e.target.getAttribute("data-pb-adicionar-select");
      if (semana && e.target.value && estado.plano) {
        var item = estado.altMap[e.target.value];
        var indice = Math.min(estado.plano.itens.length,
          Number(semana) * estado.plano.aulasSemana);
        estado.adicionandoSemana = null;
        if (item) {
          aplicarEdicao(adicionarItem(estado.plano, item, indice),
            "[data-pb-acao=\"adicionar-abrir\"][data-semana=\"" + semana + "\"]");
          toast("Aula adicionada na semana " + semana + " ✓");
        }
      }
    });

    raiz.addEventListener("input", function (e) {
      var campo = e.target.getAttribute && e.target.getAttribute("data-pb-campo");
      if (!campo || !estado.form) return;
      if (campo === "semanas" || campo === "aulasSemana") {
        if (campo === "semanas") estado.form.semanas = clamp(e.target.value, 1, 20, 10);
        else estado.form.aulasSemana = clamp(e.target.value, 1, 10, 2);
        var nota = document.getElementById("pb-pedido");
        var combo = comboPor(combinacoes(), estado.form.materiaSlug, estado.form.nivel, estado.form.ano);
        if (nota && combo) {
          nota.textContent = "Volume de " + combo.materia + " · " + combo.anoLabel + ": " +
            combo.totalAulas + " planejamentos. Seu pedido: " + estado.form.semanas +
            " semanas × " + estado.form.aulasSemana + " aula(s) = " +
            (estado.form.semanas * estado.form.aulasSemana) + " aulas.";
        }
      }
      else if (campo === "turma") {
        estado.form.turma = e.target.value;
        if (estado.plano && chaveDoPlano(estado.plano) === chavePlano(estado.form.materiaSlug,
            estado.form.nivel, estado.form.ano, estado.form.bimestre)) {
          estado.plano.turma = e.target.value.trim();
          persistir(false); // sem rerender: não rouba o foco de quem digita
        }
      }
    });

    raiz.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-pb-acao]");
      if (!btn || btn.disabled) return;
      var acao = btn.getAttribute("data-pb-acao");
      var uid = btn.getAttribute("data-uid");
      var chave = btn.getAttribute("data-chave");
      if (acao === "montar") {
        var form = estado.form;
        var existeSalvo = !!carregarPlanos()[chavePlano(form.materiaSlug, form.nivel, form.ano, form.bimestre)];
        var abertoEhEste = estado.plano && chaveDoPlano(estado.plano) ===
          chavePlano(form.materiaSlug, form.nivel, form.ano, form.bimestre);
        if (existeSalvo && !abertoEhEste) { estado.confirmarSubstituir = true; rerender(); }
        else if (existeSalvo && abertoEhEste && estado.plano.itens.length) {
          estado.confirmarSubstituir = true; rerender();
        } else montarAgora();
      } else if (acao === "confirmar-montar") montarAgora();
      else if (acao === "cancelar-montar") { estado.confirmarSubstituir = false; rerender(); }
      else if (acao === "abrir-salvo") {
        var salvo = carregarPlanos()[chave];
        if (salvo) {
          estado.plano = salvo;
          estado.form = {
            materiaSlug: salvo.materiaSlug, nivel: salvo.nivel, ano: salvo.ano,
            bimestre: salvo.bimestre, semanas: salvo.semanas,
            aulasSemana: salvo.aulasSemana, turma: salvo.turma || ""
          };
          estado.trocandoUid = null; estado.adicionandoSemana = null;
          estado.confirmarSubstituir = false; estado.aviso = "";
          rerender();
          var cab = document.querySelector(".pb-plano-cab h2");
          if (cab) cab.scrollIntoView({ block: "start" });
        }
      } else if (acao === "excluir-salvo") {
        if (estado.excluindoChave !== chave) { estado.excluindoChave = chave; rerender(); return; }
        estado.excluindoChave = null;
        excluirPlanoSalvo(chave);
        if (estado.plano && chaveDoPlano(estado.plano) === chave) estado.plano = null;
        rerender();
        toast("Plano salvo excluído deste aparelho.");
      } else if (!estado.plano) return;
      else if (acao === "salvar") { persistir(true); rerender(); }
      else if (acao === "imprimir") imprimir();
      else if (acao === "copiar") copyText(resumoTexto(estado.plano), "Resumo do plano copiado! ✓");
      else if (acao === "baixar") baixarTexto(
        "plano-de-aula-completo-" + nomeArquivo(estado.plano.materia + "-" + estado.plano.anoLabel +
          "-" + estado.plano.bimestre + "o-bimestre" + (estado.plano.turma ? "-" + estado.plano.turma : "")) + ".txt",
        resumoTexto(estado.plano) + "\n");
      else if (acao === "remover") {
        aplicarEdicao(removerItem(estado.plano, uid));
        toast("Aula removida do plano.");
      } else if (acao === "subir" || acao === "descer") {
        aplicarEdicao(moverItem(estado.plano, uid, acao === "subir" ? -1 : 1),
          "[data-pb-acao=\"" + acao + "\"][data-uid=\"" + uid + "\"]");
      } else if (acao === "trocar-abrir") {
        estado.trocandoUid = estado.trocandoUid === uid ? null : uid;
        estado.adicionandoSemana = null;
        rerender(estado.trocandoUid ? "#pb-trocar-select" : null);
      } else if (acao === "trocar-cancelar") { estado.trocandoUid = null; rerender(); }
      else if (acao === "adicionar-abrir") {
        estado.adicionandoSemana = Number(btn.getAttribute("data-semana"));
        estado.trocandoUid = null;
        rerender("#pb-adicionar-select");
      } else if (acao === "adicionar-cancelar") { estado.adicionandoSemana = null; rerender(); }
    });
  }

  window.PACK_VIEWS.planoBimestre = {
    view: view,
    bind: bind,
    _internos: {
      combinacoes: combinacoes, comboPor: comboPor, complementosPara: complementosPara,
      alternativasPara: alternativasPara, montarPlano: montarPlano,
      agruparSemanas: agruparSemanas, removerItem: removerItem, moverItem: moverItem,
      trocarItem: trocarItem, adicionarItem: adicionarItem,
      bnccDoPlanejamento: bnccDoPlanejamento,
      chavePlano: chavePlano, chaveDoPlano: chaveDoPlano,
      carregarPlanos: carregarPlanos, salvarPlano: salvarPlano,
      excluirPlanoSalvo: excluirPlanoSalvo,
      resumoTexto: resumoTexto, folhaHTML: folhaHTML, LS_KEY: LS_KEY,
      _estado: estado,
      _reset: function () {
        estado.form = null; estado.plano = null; estado.aviso = "";
        estado.trocandoUid = null; estado.adicionandoSemana = null;
        estado.confirmarSubstituir = false; estado.excluindoChave = null;
        estado.ultimaQuery = null; estado.altMap = {};
      }
    }
  };
})();
