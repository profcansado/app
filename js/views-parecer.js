// Conselho e parecer (Igor, 2026-12-27): o professor registra a
// leitura dele de cada estudante numa escala interna de 0 a 10 —
// família e estudante nunca veem a escala — e o app gera o parecer
// do período com base nas habilidades da BNCC da matéria/ano (e nos
// conteúdos reais do Planejamento, quando o ano está montado).
// Variações amplas: nenhuma turma sai com pareceres repetidos.
// Mora em Ferramentas. Dados só neste aparelho, sempre salvos.
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";
  var LS = "pq-pareceres";
  var LS_TURMAS = "pq-turmas";
  var LS_PLANO = "pq-planejamento";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function uid() { return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function lerLS(k, padrao) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : padrao; }
    catch (e) { return padrao; }
  }
  function gravarLS(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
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
  function copiarTexto(texto, botao) {
    function feito() {
      toast("✓ Copiado! Cole onde precisar.");
      if (botao) {
        var original = botao.innerHTML;
        botao.classList.add("parecer-copiado");
        botao.innerHTML = "✓ Copiado!";
        clearTimeout(botao._c);
        botao._c = setTimeout(function () {
          botao.classList.remove("parecer-copiado"); botao.innerHTML = original;
        }, 2600);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText)
      return navigator.clipboard.writeText(texto).then(feito, function () {
        toast("Não consegui copiar sozinho — selecione o texto e copie.");
      });
    toast("Selecione o texto e copie.");
    return Promise.resolve();
  }

  // Baixar = arquivo de texto limpo, sem marca nenhuma: como se o
  // professor tivesse feito tudo (folha neutra vale no download).
  function baixarTexto(nomeArquivo, texto) {
    var blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = nomeArquivo;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast("✓ Baixado! Arquivo limpo, sem marca.");
  }
  function nomeArquivo(texto) {
    return String(texto || "documento").toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "").slice(0, 60) || "documento";
  }

  // ---------- estado: sempre salvo, sem botão salvar ----------
  function registroNovo() {
    var plano = lerLS(LS_PLANO, {});
    return {
      id: uid(), turma: "", materia: plano.materia || "Língua Portuguesa",
      ano: plano.ano || "6º ano",
      // regime da escola vem do Planejamento, quando já escolhido lá
      regime: plano.regime === "trimestre" ? "trimestre" : "bimestre",
      periodo: 0, alunos: [], resumoVariacao: 0, atualizado: Date.now()
    };
  }
  function normalizar(d) {
    var registros = (d && Array.isArray(d.registros) ? d.registros : [])
      .filter(function (r) { return r && r.id; })
      .map(function (r) {
        return {
          id: r.id, turma: String(r.turma || ""), materia: String(r.materia || "Língua Portuguesa"),
          ano: String(r.ano || "6º ano"),
          regime: r.regime === "trimestre" ? "trimestre" : "bimestre",
          periodo: Math.max(0, Math.min(3, Number(r.periodo) || 0)),
          alunos: (Array.isArray(r.alunos) ? r.alunos : [])
            .filter(function (a) { return a && a.id && a.nome; })
            .map(function (a) {
              return {
                id: a.id, nome: String(a.nome),
                nota: Math.max(0, Math.min(10, Number(a.nota) || 0)),
                variacao: Number(a.variacao) || 0,
                textoEditado: typeof a.textoEditado === "string" ? a.textoEditado : "",
                // chips que direcionam o texto (Igor, 16:17)
                direcoes: window.PackParecer
                  ? window.PackParecer.direcoesValidas(a.direcoes) : {},
                focos: window.PackParecer
                  ? window.PackParecer.focosValidos(a.focos) : []
              };
            }),
          resumoVariacao: Number(r.resumoVariacao) || 0,
          atualizado: Number(r.atualizado) || Date.now()
        };
      });
    if (!registros.length) registros = [registroNovo()];
    var atual = registros.some(function (r) { return r.id === (d && d.atual); })
      ? d.atual : registros[0].id;
    return { v: 1, registros: registros, atual: atual };
  }
  function ler() { return normalizar(lerLS(LS, null)); }
  function gravar(d) { return gravarLS(LS, d); }
  function registroAtual(d) {
    return d.registros.find(function (r) { return r.id === d.atual; }) || d.registros[0];
  }
  function nomePeriodo(r) {
    return (r.periodo + 1) + "º " + (r.regime === "trimestre" ? "trimestre" : "bimestre");
  }
  function totalPeriodos(r) { return r.regime === "trimestre" ? 3 : 4; }

  // conteúdos reais do período, quando o Planejamento tem o ano
  // montado (mesmo corte bimestre/trimestre da tela do ano)
  function conteudosDoPeriodo(r) {
    var planos = (window.PACK_PLANEJAMENTO && window.PACK_PLANEJAMENTO.planos) || [];
    var plano = planos.find(function (p) { return p.materia === r.materia && p.ano === r.ano; });
    if (!plano) return [];
    var todos = [];
    plano.blocos.forEach(function (b) { b.conteudos.forEach(function (c) { todos.push(c); }); });
    var n = totalPeriodos(r);
    var porBloco = Math.ceil(todos.length / n);
    return todos.slice(r.periodo * porBloco, (r.periodo + 1) * porBloco)
      .map(function (c) { return { titulo: c.titulo, bncc: c.bncc }; });
  }
  function textoDoAluno(r, a) {
    if (a.textoEditado) return a.textoEditado;
    return window.PackParecer.gerarParecer({
      nome: a.nome, nota: a.nota, materia: r.materia, ano: r.ano,
      periodo: nomePeriodo(r), conteudos: conteudosDoPeriodo(r),
      direcoes: a.direcoes || {}, focos: a.focos || []
    }, a.id + "|" + a.variacao + "|" + r.materia + "|" + nomePeriodo(r) +
      "|" + JSON.stringify(a.direcoes || {}) + "|" + (a.focos || []).join(","));
  }
  function cabecalhoAluno(r, a) {
    return a.nome + (r.turma ? " — " + r.turma : "") + " · " + r.materia +
      " · " + r.ano + " · " + nomePeriodo(r);
  }

  // ---------- chips que direcionam o texto (Igor, 16:17) ----------
  // Toque gira a leitura da dimensão: forte → em desenvolvimento →
  // pede apoio → desmarca. Rápido, sem formulário pesado.
  var CICLO_DIRECAO = ["", "forte", "desenvolvimento", "apoio"];
  function proximoEstado(estado) {
    var i = CICLO_DIRECAO.indexOf(estado || "");
    return CICLO_DIRECAO[(i + 1) % CICLO_DIRECAO.length];
  }
  var SIMBOLO_ESTADO = { forte: "✓", desenvolvimento: "◐", apoio: "!" };
  function chipDimensao(dim, estado, atributo) {
    var P = window.PackParecer;
    var rotuloEstado = estado === "misto" ? "variado na turma"
      : estado ? P.ESTADOS_DIRECAO[estado].toLowerCase() : "";
    return '<button type="button" class="parecer-dim' +
      (estado ? " parecer-dim-" + estado : "") + '" ' + atributo +
      ' data-dim="' + dim.id + '" aria-pressed="' + !!estado + '"' +
      ' aria-label="' + esc(dim.rotulo) + (rotuloEstado ? ": " + rotuloEstado : "") +
      '. Toque para marcar forte, em desenvolvimento ou pede apoio.">' +
      (estado && SIMBOLO_ESTADO[estado]
        ? '<span aria-hidden="true">' + SIMBOLO_ESTADO[estado] + "</span> " : "") +
      esc(dim.rotulo) +
      (rotuloEstado ? ' <small>· ' + esc(rotuloEstado) + "</small>" : "") +
      "</button>";
  }
  function estadoComumTurma(r, dimId) {
    if (!r.alunos.length) return "";
    var primeiro = (r.alunos[0].direcoes || {})[dimId] || "";
    var todosIguais = r.alunos.every(function (a) {
      return ((a.direcoes || {})[dimId] || "") === primeiro;
    });
    return todosIguais ? primeiro : "misto";
  }

  // ---------- tela ----------
  function view() {
    var d = ler();
    var r = registroAtual(d);
    var P = window.PackParecer;
    var turmas = lerLS(LS_TURMAS, []).filter(function (t) { return t && t.nome; });
    var conteudos = conteudosDoPeriodo(r);
    var resumo = P.resumoConselho({
      turma: r.turma, materia: r.materia, ano: r.ano,
      periodo: nomePeriodo(r), conteudos: conteudos
    }, r.alunos, r.resumoVariacao);

    var opcoesRegistro = d.registros.map(function (x) {
      var rotulo = (x.turma || "Turma sem nome") + " · " + x.materia + " · " + nomePeriodo(x);
      return '<option value="' + esc(x.id) + '"' + (x.id === r.id ? " selected" : "") + ">" + esc(rotulo) + "</option>";
    }).join("");
    var chipsPeriodo = "";
    for (var i = 0; i < totalPeriodos(r); i++)
      chipsPeriodo += '<button type="button" class="parecer-chip' + (r.periodo === i ? " ativo" : "") +
        '" data-parecer-periodo="' + i + '" aria-pressed="' + (r.periodo === i) + '">' +
        (i + 1) + "º " + (r.regime === "trimestre" ? "trimestre" : "bimestre") + "</button>";

    var alunosHTML = r.alunos.map(function (a) {
      var f = P.faixa(a.nota);
      return '<article class="parecer-aluno" data-aluno="' + esc(a.id) + '">' +
        '<div class="parecer-aluno-topo"><h3>' + esc(a.nome) + "</h3>" +
        '<span class="parecer-faixa parecer-faixa-' + f + '">' + esc(P.ROTULO_FAIXA[f]) + "</span></div>" +
        '<label class="parecer-nota-rotulo" for="nota-' + esc(a.id) + '">Sua leitura do período ' +
        '<small>(só você vê este número)</small></label>' +
        '<div class="parecer-nota-linha">' +
        '<button type="button" class="parecer-passo" data-parecer-passo="-0.5" aria-label="Diminuir">−</button>' +
        '<input type="range" id="nota-' + esc(a.id) + '" min="0" max="10" step="0.5" value="' + a.nota +
        '" data-parecer-nota aria-label="Leitura de ' + esc(a.nome) + ' de 0 a 10">' +
        '<button type="button" class="parecer-passo" data-parecer-passo="0.5" aria-label="Aumentar">+</button>' +
        '<output class="parecer-nota-num" aria-hidden="true">' + String(a.nota).replace(".", ",") + "</output></div>" +
        '<div class="parecer-direcoes" role="group" aria-label="Direcionar o parecer de ' + esc(a.nome) + '">' +
        '<span class="parecer-direcoes-rotulo">Direcionar o texto <small>toque para marcar: ✓ forte · ◐ em desenvolvimento · ! pede apoio</small></span>' +
        '<div class="parecer-dims">' +
        P.DIMENSOES.map(function (dim) {
          return chipDimensao(dim, (a.direcoes || {})[dim.id] || "", "data-parecer-dim");
        }).join("") + "</div>" +
        '<div class="parecer-focos">' +
        '<span class="parecer-focos-rotulo">Foco do texto:</span>' +
        P.FOCOS.map(function (foco) {
          var ativo = (a.focos || []).indexOf(foco.id) >= 0;
          return '<button type="button" class="parecer-chip parecer-foco' +
            (ativo ? " ativo" : "") + '" data-parecer-foco="' + foco.id +
            '" aria-pressed="' + ativo + '">' + esc(foco.rotulo) + "</button>";
        }).join("") + "</div></div>" +
        '<label class="sr-only" for="texto-' + esc(a.id) + '">Parecer de ' + esc(a.nome) + "</label>" +
        '<textarea class="parecer-texto" id="texto-' + esc(a.id) + '" rows="7" data-parecer-texto>' +
        esc(textoDoAluno(r, a)) + "</textarea>" +
        '<div class="parecer-acoes">' +
        '<button type="button" class="pq-btn pq-btn-verde" data-parecer-copiar>Copiar parecer</button>' +
        '<button type="button" class="pq-btn" data-parecer-baixar>Baixar</button>' +
        '<button type="button" class="pq-btn" data-parecer-variacao>Outra variação</button>' +
        '<button type="button" class="pq-btn parecer-remover" data-parecer-remover>Remover</button>' +
        "</div></article>";
    }).join("");

    return '<div class="pq parecer">' +
      '<div class="pq-cab"><h1>Conselho e <span class="pq-marcado">parecer</span></h1>' +
      "<p>Registre sua leitura de cada estudante e o parecer do período sai pronto, com base nas habilidades da BNCC. " +
      "O número é só seu: família e estudante leem apenas o texto. Tudo salvo neste aparelho.</p></div>" +

      '<section class="parecer-painel" aria-label="Turma e período">' +
      '<div class="parecer-grade">' +
      '<label>Registro<select class="pq-select" id="parecer-registro">' + opcoesRegistro + "</select></label>" +
      '<button type="button" class="pq-btn" id="parecer-novo-registro">+ Nova turma/período</button>' +
      '<label>Turma<input class="pq-select" id="parecer-turma" type="text" maxlength="40" ' +
      'placeholder="Ex.: 7º B" value="' + esc(r.turma) + '" list="parecer-turmas-lista"></label>' +
      '<datalist id="parecer-turmas-lista">' +
      turmas.map(function (t) { return '<option value="' + esc(t.nome) + '">'; }).join("") + "</datalist>" +
      '<label>Matéria<select class="pq-select" id="parecer-materia">' +
      P.MATERIAS.map(function (m) {
        return '<option' + (m === r.materia ? " selected" : "") + ">" + esc(m) + "</option>";
      }).join("") + "</select></label>" +
      '<label>Ano<select class="pq-select" id="parecer-ano">' +
      P.ANOS.map(function (a) {
        return '<option' + (a === r.ano ? " selected" : "") + ">" + esc(a) + "</option>";
      }).join("") + "</select></label>" +
      "</div>" +
      '<div class="parecer-chips" role="group" aria-label="Regime da escola">' +
      '<span class="parecer-chips-rotulo">Sua escola trabalha em:</span>' +
      '<button type="button" class="parecer-chip' + (r.regime === "bimestre" ? " ativo" : "") +
      '" data-parecer-regime="bimestre" aria-pressed="' + (r.regime === "bimestre") + '">Bimestre</button>' +
      '<button type="button" class="parecer-chip' + (r.regime === "trimestre" ? " ativo" : "") +
      '" data-parecer-regime="trimestre" aria-pressed="' + (r.regime === "trimestre") + '">Trimestre</button>' +
      "</div>" +
      '<div class="parecer-chips" role="group" aria-label="Período">' + chipsPeriodo + "</div>" +
      (conteudos.length
        ? '<p class="parecer-conteudos">Conteúdos deste período no Planejamento: ' +
          esc(conteudos.map(function (c) { return c.titulo; }).join(" · ")) + "</p>"
        : '<p class="parecer-conteudos">Parecer com base nas habilidades da BNCC de ' + esc(r.materia) + ".</p>") +
      "</section>" +

      '<section class="parecer-painel" aria-label="Adicionar estudante">' +
      '<form id="parecer-add" class="parecer-add">' +
      '<label class="parecer-add-nome">Nome do estudante' +
      '<input class="pq-select" id="parecer-nome" type="text" maxlength="80" placeholder="Nome e sobrenome" autocomplete="off"></label>' +
      '<label>Sua leitura (0 a 10)<input class="pq-select parecer-add-nota" id="parecer-nota-inicial" ' +
      'type="number" min="0" max="10" step="0.5" value="7"></label>' +
      '<button type="submit" class="pq-btn pq-btn-verde">Adicionar e gerar parecer</button>' +
      "</form>" +
      '<p class="parecer-dica">Um por um, rápido: nome, sua leitura, Enter. O parecer nasce na hora e você ajusta deslizando.</p>' +
      "</section>" +

      (r.alunos.length
        ? '<div class="parecer-barra">' +
          '<button type="button" class="pq-btn pq-btn-verde" id="parecer-copiar-todos">Copiar todos os pareceres</button>' +
          '<button type="button" class="pq-btn" id="parecer-baixar-todos">Baixar todos</button>' +
          '<button type="button" class="pq-btn" id="parecer-imprimir">Imprimir folha neutra</button>' +
          "</div>" +
          '<details class="parecer-painel parecer-turma-toda">' +
          "<summary>Direcionar a turma toda de uma vez</summary>" +
          '<p class="parecer-dica">Toque numa dimensão para marcar a turma inteira ' +
          "(✓ forte · ◐ em desenvolvimento · ! pede apoio). Depois ajuste cada estudante no cartão dele.</p>" +
          '<div class="parecer-dims">' +
          P.DIMENSOES.map(function (dim) {
            return chipDimensao(dim, estadoComumTurma(r, dim.id), "data-parecer-dim-turma");
          }).join("") + "</div></details>" +
          '<section class="parecer-lista" aria-label="Pareceres da turma">' + alunosHTML + "</section>" +
          '<section class="parecer-painel parecer-conselho" aria-label="Resumo para o conselho de classe">' +
          "<h2>Resumo para o conselho de classe</h2>" +
          "<p>Documento interno da equipe — este pode mostrar os números.</p>" +
          '<textarea class="parecer-texto" id="parecer-resumo" rows="8" readonly>' + esc(resumo) + "</textarea>" +
          '<div class="parecer-acoes">' +
          '<button type="button" class="pq-btn" id="parecer-gerar-resumo">Gerar novo</button>' +
          '<button type="button" class="pq-btn pq-btn-verde" id="parecer-copiar-resumo">Copiar resumo do conselho</button>' +
          '<button type="button" class="pq-btn" id="parecer-baixar-resumo">Baixar</button></div>' +
          "</section>"
        : '<section class="parecer-vazio"><h2>Nenhum estudante ainda</h2>' +
          "<p>Adicione o primeiro nome acima. Cada parecer sai diferente, mesmo para leituras iguais.</p></section>") +

      // folha neutra de impressão: sem marca, sem escala
      '<div class="parecer-folha" aria-hidden="true">' +
      r.alunos.map(function (a) {
        return '<section class="parecer-folha-item"><h2>Parecer — ' + esc(cabecalhoAluno(r, a)) + "</h2>" +
          textoDoAluno(r, a).split("\n\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
          "</section>";
      }).join("") +
      "</div></div>";
  }

  function bind() {
    var raiz = document.querySelector(".parecer");
    if (!raiz) return;
    function atualizar(mutacao, redesenhar) {
      var d = ler(); var r = registroAtual(d);
      mutacao(d, r); r.atualizado = Date.now(); gravar(d);
      if (redesenhar !== false) {
        var main = raiz.parentElement;
        main.innerHTML = view(); bind();
      }
      return d;
    }
    var selRegistro = document.getElementById("parecer-registro");
    if (selRegistro) selRegistro.addEventListener("change", function () {
      atualizar(function (d) { d.atual = selRegistro.value; });
    });
    var btnNovo = document.getElementById("parecer-novo-registro");
    if (btnNovo) btnNovo.addEventListener("click", function () {
      atualizar(function (d, r) {
        var novo = registroNovo();
        novo.materia = r.materia; novo.ano = r.ano; novo.regime = r.regime;
        d.registros.unshift(novo); d.atual = novo.id;
      });
      var nome = document.getElementById("parecer-turma");
      if (nome) nome.focus();
    });
    [["parecer-turma", "turma"], ["parecer-materia", "materia"], ["parecer-ano", "ano"]]
      .forEach(function (par) {
        var el = document.getElementById(par[0]);
        if (!el) return;
        el.addEventListener("change", function () {
          atualizar(function (d, r) {
            r[par[1]] = el.value.trim();
            // mudou matéria/ano: pareceres gerados se refazem sozinhos;
            // texto editado na mão fica como o professor deixou
          });
        });
      });
    raiz.querySelectorAll("[data-parecer-regime]").forEach(function (b) {
      b.addEventListener("click", function () {
        atualizar(function (d, r) {
          r.regime = b.getAttribute("data-parecer-regime");
          if (r.periodo >= totalPeriodos(r)) r.periodo = totalPeriodos(r) - 1;
        });
      });
    });
    raiz.querySelectorAll("[data-parecer-periodo]").forEach(function (b) {
      b.addEventListener("click", function () {
        atualizar(function (d, r) { r.periodo = Number(b.getAttribute("data-parecer-periodo")); });
      });
    });
    // turma toda de uma vez; ajuste individual fica no cartão
    raiz.querySelectorAll("[data-parecer-dim-turma]").forEach(function (b) {
      b.addEventListener("click", function () {
        var dimId = b.getAttribute("data-dim");
        atualizar(function (d, r) {
          var comum = estadoComumTurma(r, dimId);
          var proximo = proximoEstado(comum === "misto" ? "" : comum);
          r.alunos.forEach(function (a) {
            a.direcoes = a.direcoes || {};
            if (proximo) a.direcoes[dimId] = proximo;
            else delete a.direcoes[dimId];
            a.textoEditado = "";
          });
        });
        // reabrir o painel para seguir marcando sem caçar o botão
        var painel = document.querySelector(".parecer-turma-toda");
        if (painel) painel.open = true;
      });
    });
    var form = document.getElementById("parecer-add");
    if (form) form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nomeEl = document.getElementById("parecer-nome");
      var notaEl = document.getElementById("parecer-nota-inicial");
      var nome = nomeEl.value.trim();
      if (!nome) { nomeEl.focus(); return; }
      var nota = Math.max(0, Math.min(10, Number(notaEl.value) || 0));
      atualizar(function (d, r) {
        r.alunos.push({ id: uid(), nome: nome, nota: nota, variacao: 0,
          textoEditado: "", direcoes: {}, focos: [] });
      });
      var novoNome = document.getElementById("parecer-nome");
      if (novoNome) novoNome.focus();
    });

    raiz.querySelectorAll(".parecer-aluno").forEach(function (card) {
      var id = card.getAttribute("data-aluno");
      var range = card.querySelector("[data-parecer-nota]");
      var saida = card.querySelector(".parecer-nota-num");
      var texto = card.querySelector("[data-parecer-texto]");
      function aplicarNota(valor, redesenhar) {
        atualizar(function (d, r) {
          var a = r.alunos.find(function (x) { return x.id === id; });
          if (a) { a.nota = Math.max(0, Math.min(10, valor)); a.textoEditado = ""; }
        }, redesenhar);
      }
      if (range) {
        range.addEventListener("input", function () {
          if (saida) saida.textContent = String(range.value).replace(".", ",");
        });
        range.addEventListener("change", function () { aplicarNota(Number(range.value)); });
      }
      card.querySelectorAll("[data-parecer-passo]").forEach(function (b) {
        b.addEventListener("click", function () {
          aplicarNota((Number(range.value) || 0) + Number(b.getAttribute("data-parecer-passo")));
        });
      });
      // chips socioemocionais: toque gira forte → desenvolvimento → apoio
      card.querySelectorAll("[data-parecer-dim]").forEach(function (b) {
        b.addEventListener("click", function () {
          var dimId = b.getAttribute("data-dim");
          atualizar(function (d, r) {
            var a = r.alunos.find(function (x) { return x.id === id; });
            if (!a) return;
            a.direcoes = a.direcoes || {};
            var proximo = proximoEstado(a.direcoes[dimId] || "");
            if (proximo) a.direcoes[dimId] = proximo;
            else delete a.direcoes[dimId];
            a.textoEditado = "";
          });
        });
      });
      card.querySelectorAll("[data-parecer-foco]").forEach(function (b) {
        b.addEventListener("click", function () {
          var focoId = b.getAttribute("data-parecer-foco");
          atualizar(function (d, r) {
            var a = r.alunos.find(function (x) { return x.id === id; });
            if (!a) return;
            a.focos = a.focos || [];
            var i = a.focos.indexOf(focoId);
            if (i >= 0) a.focos.splice(i, 1); else a.focos.push(focoId);
            a.textoEditado = "";
          });
        });
      });
      if (texto) texto.addEventListener("input", function () {
        // editar na mão trava o texto: regenerar só pelo botão
        var d = ler(); var r = registroAtual(d);
        var a = r.alunos.find(function (x) { return x.id === id; });
        if (a) { a.textoEditado = texto.value; gravar(d); }
      });
      var btnVar = card.querySelector("[data-parecer-variacao]");
      if (btnVar) btnVar.addEventListener("click", function () {
        atualizar(function (d, r) {
          var a = r.alunos.find(function (x) { return x.id === id; });
          if (a) { a.variacao += 1; a.textoEditado = ""; }
        });
      });
      var btnCopiar = card.querySelector("[data-parecer-copiar]");
      if (btnCopiar) btnCopiar.addEventListener("click", function () {
        var d = ler(); var r = registroAtual(d);
        var a = r.alunos.find(function (x) { return x.id === id; });
        if (a) copiarTexto(cabecalhoAluno(r, a) + "\n\n" + textoDoAluno(r, a), btnCopiar);
      });
      var btnBaixar = card.querySelector("[data-parecer-baixar]");
      if (btnBaixar) btnBaixar.addEventListener("click", function () {
        var d = ler(); var r = registroAtual(d);
        var a = r.alunos.find(function (x) { return x.id === id; });
        if (a) baixarTexto("parecer-" + nomeArquivo(a.nome) + ".txt",
          cabecalhoAluno(r, a) + "\n\n" + textoDoAluno(r, a) + "\n");
      });
      var btnRemover = card.querySelector("[data-parecer-remover]");
      if (btnRemover) btnRemover.addEventListener("click", function () {
        if (btnRemover.dataset.confirmando) {
          atualizar(function (d, r) {
            r.alunos = r.alunos.filter(function (x) { return x.id !== id; });
          });
        } else {
          btnRemover.dataset.confirmando = "1";
          btnRemover.textContent = "Confirmar remoção?";
          setTimeout(function () {
            delete btnRemover.dataset.confirmando;
            btnRemover.textContent = "Remover";
          }, 3000);
        }
      });
    });

    var btnTodos = document.getElementById("parecer-copiar-todos");
    if (btnTodos) btnTodos.addEventListener("click", function () {
      var d = ler(); var r = registroAtual(d);
      var tudo = r.alunos.map(function (a) {
        return cabecalhoAluno(r, a) + "\n\n" + textoDoAluno(r, a);
      }).join("\n\n———\n\n");
      copiarTexto(tudo, btnTodos);
    });
    var btnBaixarTodos = document.getElementById("parecer-baixar-todos");
    if (btnBaixarTodos) btnBaixarTodos.addEventListener("click", function () {
      var d = ler(); var r = registroAtual(d);
      var tudo = r.alunos.map(function (a) {
        return cabecalhoAluno(r, a) + "\n\n" + textoDoAluno(r, a);
      }).join("\n\n———\n\n");
      baixarTexto("pareceres-" + nomeArquivo((r.turma || r.materia) + "-" + nomePeriodo(r)) + ".txt", tudo + "\n");
    });
    var btnGerarResumo = document.getElementById("parecer-gerar-resumo");
    if (btnGerarResumo) btnGerarResumo.addEventListener("click", function () {
      atualizar(function (d, r) { r.resumoVariacao = (Number(r.resumoVariacao) || 0) + 1; });
      var el = document.getElementById("parecer-resumo");
      if (el) el.scrollIntoView({ block: "center" });
    });
    var btnBaixarResumo = document.getElementById("parecer-baixar-resumo");
    if (btnBaixarResumo) btnBaixarResumo.addEventListener("click", function () {
      var el = document.getElementById("parecer-resumo");
      var d = ler(); var r = registroAtual(d);
      if (el) baixarTexto("conselho-" + nomeArquivo((r.turma || r.materia) + "-" + nomePeriodo(r)) + ".txt", el.value + "\n");
    });
    var btnResumo = document.getElementById("parecer-copiar-resumo");
    if (btnResumo) btnResumo.addEventListener("click", function () {
      var el = document.getElementById("parecer-resumo");
      if (el) copiarTexto(el.value, btnResumo);
    });
    var btnImprimir = document.getElementById("parecer-imprimir");
    if (btnImprimir) btnImprimir.addEventListener("click", function () {
      var tituloAntes = document.title;
      document.title = "Pareceres";
      document.body.classList.add("pq-imprimindo-parecer");
      var limpa = function () {
        document.body.classList.remove("pq-imprimindo-parecer");
        document.title = tituloAntes;
        window.removeEventListener("afterprint", limpa);
      };
      window.addEventListener("afterprint", limpa);
      window.print();
      setTimeout(limpa, 1500);
    });
  }

  window.PACK_VIEWS.parecer = { view: view, bind: bind };
  window.PackParecerView = {
    LS: LS, ler: ler, gravar: gravar, normalizar: normalizar,
    registroAtual: registroAtual, nomePeriodo: nomePeriodo,
    conteudosDoPeriodo: conteudosDoPeriodo, textoDoAluno: textoDoAluno,
    proximoEstado: proximoEstado, estadoComumTurma: estadoComumTurma
  };
})();
