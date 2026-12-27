// Bloco de notas (Igor, 2026-12-27): galeria de blocos como o
// Procreate — capas em grade, tocar abre, botão grande de novo
// bloco — e tudo SEMPRE salvo sozinho neste aparelho, sem botão
// salvar e sem perder nada. Cada bloco tem suas páginas; cor por
// turma (mesmas cores do Meu horário) ou cor escolhida na mão.
// Mora em Ferramentas, com atalho de lápis no topo: um toque e o
// professor já está anotando. Dados só neste aparelho.
// Na primeira abertura a galeria já nasce com 5 blocos em branco
// de títulos sugestivos (Igor, 2026-12-27) + botão de novo bloco:
// nada de estado vazio. Excluiu, não renasce.
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";
  var LS = "pq-blocos-notas";
  var LS_TURMAS = "pq-turmas";
  var CORES = {
    azul: "#1649C8", vermelho: "#E63B2E", amarelo: "#FFC400",
    verde: "#159A6C", rosa: "#FF8FA3", roxo: "#7C3AED"
  };
  var ORDEM_CORES = ["azul", "vermelho", "amarelo", "verde", "rosa", "roxo"];
  // mesma ordem de cor por turma do Meu horário (semana.js)
  var CORES_TURMA = ["azul", "vermelho", "amarelo", "verde", "rosa"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function agora() { return Date.now(); }
  function uid() {
    return "n" + agora().toString(36) + Math.random().toString(36).slice(2, 8);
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

  // blocos que já vêm na galeria, em branco, só com título sugestivo
  // (Igor, 2026-12-27: títulos para incentivar o uso; o uso real dele
  // é anotar em sala onde parou com cada turma — "7B paramos na
  // leitura da página 48" — para lembrar na próxima aula)
  var SUGESTIVOS = [
    { titulo: "Onde parei", cor: "roxo",
      dica: "Onde parou com cada turma: “7B, leitura da página 48”." },
    { titulo: "Lembretes", cor: "amarelo",
      dica: "O que não pode esquecer: prazos, recados, entregas." },
    { titulo: "Tarefas", cor: "verde",
      dica: "O que precisa ser feito, em lista, um item por linha." },
    { titulo: "Ideias de aula", cor: "rosa",
      dica: "Ideias para aulas futuras, antes que escapem." },
    { titulo: "Anotações", cor: "azul",
      dica: "Anotações soltas do dia a dia, sem cerimônia." }
  ];

  // ---------- dados: sempre salvos, sem botão salvar ----------
  function paginaNova() {
    return { id: uid(), titulo: "", texto: "", criado: agora(), atualizado: agora() };
  }
  function blocoNovo() {
    var p = paginaNova();
    return {
      id: uid(), titulo: "", cor: "amarelo", turmaId: "",
      criado: agora(), atualizado: agora(),
      paginas: [p], paginaAtual: p.id
    };
  }
  function blocosSugeridos() {
    var t = agora();
    return SUGESTIVOS.map(function (sug, i) {
      var p = paginaNova();
      return {
        id: uid(), titulo: sug.titulo, cor: sug.cor, turmaId: "",
        dica: sug.dica,
        // ordem da prateleira: Onde parei primeiro
        criado: t - i * 1000, atualizado: t - i * 1000,
        paginas: [p], paginaAtual: p.id
      };
    });
  }
  function normalizar(d) {
    var blocos = Array.isArray(d) ? d : (d && Array.isArray(d.blocos) ? d.blocos : []);
    return {
      v: 1,
      semeado: !!(d && d.semeado),
      blocos: blocos.filter(function (b) { return b && b.id; }).map(function (b) {
        var paginas = (Array.isArray(b.paginas) && b.paginas.length ? b.paginas : [paginaNova()])
          .filter(function (p) { return p && p.id; })
          .map(function (p) {
            return {
              id: String(p.id), titulo: String(p.titulo || ""),
              texto: String(p.texto || ""),
              criado: p.criado || b.criado || agora(),
              atualizado: p.atualizado || b.atualizado || agora()
            };
          });
        if (!paginas.length) paginas = [paginaNova()];
        return {
          id: String(b.id), titulo: String(b.titulo || ""),
          dica: String(b.dica || ""),
          cor: CORES[b.cor] ? b.cor : "amarelo",
          turmaId: String(b.turmaId || ""),
          criado: b.criado || agora(), atualizado: b.atualizado || b.criado || agora(),
          paginas: paginas,
          paginaAtual: paginas.some(function (p) { return p.id === b.paginaAtual; })
            ? b.paginaAtual : paginas[0].id
        };
      })
    };
  }
  function ler() {
    var bruto = null;
    try { bruto = localStorage.getItem(LS); } catch (e) {}
    if (bruto != null) {
      try { return normalizar(JSON.parse(bruto)); }
      catch (e) { /* dado corrompido: recomeça semeado, sem travar */ }
    }
    // primeira abertura: nasce com os 5 blocos sugestivos em branco
    var dados = { v: 1, semeado: true, blocos: blocosSugeridos() };
    gravar(dados);
    return dados;
  }
  function gravar(dados) {
    try { localStorage.setItem(LS, JSON.stringify(dados)); return true; }
    catch (e) { return false; }
  }
  function turmas() {
    try {
      var v = JSON.parse(localStorage.getItem(LS_TURMAS) || "[]");
      return Array.isArray(v) ? v.filter(function (t) { return t && t.id && t.nome; }) : [];
    } catch (e) { return []; }
  }
  function corDaTurma(lista, turma) {
    var i = lista.findIndex(function (t) { return t.id === turma.id; });
    return CORES_TURMA[(i < 0 ? 0 : i) % CORES_TURMA.length];
  }
  function blocoVazio(b) {
    return !String(b.titulo || "").trim() &&
      b.paginas.every(function (p) {
        return !String(p.titulo || "").trim() && !String(p.texto || "").trim();
      });
  }
  function tituloDoBloco(b) {
    if (String(b.titulo || "").trim()) return b.titulo.trim();
    var p = b.paginas.find(function (x) { return String(x.titulo || "").trim(); });
    if (p) return p.titulo.trim();
    var comTexto = b.paginas.find(function (x) { return String(x.texto || "").trim(); });
    if (comTexto) return comTexto.texto.trim().split("\n")[0].slice(0, 60);
    return "Bloco sem título";
  }
  function previaDoBloco(b) {
    var textos = b.paginas.map(function (p) { return String(p.texto || "").trim(); })
      .filter(Boolean);
    return textos.length ? textos.join("\n") : "";
  }
  function quando(ts) {
    var d = new Date(ts), hoje = new Date();
    var mesmoDia = d.toDateString() === hoje.toDateString();
    var ontem = new Date(hoje.getTime() - 864e5).toDateString() === d.toDateString();
    var hora = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    if (mesmoDia) return "hoje, " + hora;
    if (ontem) return "ontem, " + hora;
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }) + ", " + hora;
  }

  // estado vivo do editor aberto (salva a cada tecla, com respiro)
  var dados = null;
  var salvarTimer = null;
  var focarEditor = false;
  function garantirDados() { if (!dados) dados = ler(); return dados; }
  function marcarSalvo(ok) {
    if (typeof document === "undefined") return;
    var el = document.getElementById("notas-salvo");
    if (!el) return;
    if (ok) {
      el.textContent = "✓ Salvo neste aparelho · " +
        new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
      el.classList.remove("notas-salvo-erro");
    } else {
      el.textContent = "Não consegui salvar — o aparelho pode estar cheio.";
      el.classList.add("notas-salvo-erro");
    }
  }
  function salvarAgora() {
    clearTimeout(salvarTimer); salvarTimer = null;
    if (dados) marcarSalvo(gravar(dados));
  }
  function salvarLogo() {
    var el = typeof document !== "undefined" && document.getElementById("notas-salvo");
    if (el) el.textContent = "Salvando…";
    clearTimeout(salvarTimer);
    salvarTimer = setTimeout(salvarAgora, 250);
  }
  // fechar a aba / trocar de app não perde nada: grava na hora
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("beforeunload", salvarAgora);
    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden") salvarAgora();
      });
    }
  }

  function rerender() { window.dispatchEvent(new HashChangeEvent("hashchange")); }

  // ---------- atalho no topo: um toque e está anotando ----------
  // (Igor, 2026-12-27 15:22: a faixa amarela na home saiu — "talvez
  // tenha que encontrar um lugar melhor pra ele". Lugar escolhido:
  // ícone de lápis no topo, ao lado do modo noturno, de qualquer
  // tela; home limpa. Meus blocos seguem em Ferramentas e no Mais.)
  function atalhoHTML() {
    return '<a class="btn-notas" href="#/notas/novo" ' +
      'aria-label="Anotar agora — bloco de notas" ' +
      'title="Anotar agora — bloco de notas">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></a>';
  }

  // ---------- galeria (tipo Procreate) ----------
  function capaHTML(b, listaTurmas) {
    var turma = listaTurmas.find(function (t) { return t.id === b.turmaId; });
    var previa = previaDoBloco(b);
    var busca = norm(tituloDoBloco(b) + " " + previa + " " + (turma ? turma.nome : ""));
    return '<a class="notas-capa notas-cor-' + b.cor + '" href="#/notas/' + esc(b.id) + '"' +
      ' data-notas-busca="' + esc(busca) + '"' +
      ' aria-label="Abrir bloco ' + esc(tituloDoBloco(b)) + '">' +
      '<span class="notas-capa-lombo" aria-hidden="true"></span>' +
      '<span class="notas-capa-corpo">' +
      "<b>" + esc(tituloDoBloco(b)) + "</b>" +
      (previa
        ? '<span class="notas-capa-previa">' + esc(previa.slice(0, 220)) + "</span>"
        : '<span class="notas-capa-previa notas-capa-vazia">' +
          esc(b.dica || "Página em branco, esperando a primeira anotação.") + "</span>") +
      "</span>" +
      '<span class="notas-capa-pe">' +
      (turma ? '<span class="notas-capa-turma">' + esc(turma.nome) + "</span>" : "<span></span>") +
      "<small>" + esc(quando(b.atualizado)) + " · " +
      b.paginas.length + (b.paginas.length === 1 ? " página" : " páginas") + "</small>" +
      "</span></a>";
  }
  function viewGaleria() {
    dados = ler();
    // bloco criado e abandonado em branco não vira lixo na galeria
    var antes = dados.blocos.length;
    dados.blocos = dados.blocos.filter(function (b) { return !blocoVazio(b); });
    if (dados.blocos.length !== antes) gravar(dados);
    var listaTurmas = turmas();
    var ordenados = dados.blocos.slice()
      .sort(function (a, b) { return b.atualizado - a.atualizado; });
    return '<div class="pq notas" id="notas-raiz">' +
      '<div class="pq-cab"><h1>Bloco de <span class="pq-marcado">notas</span></h1>' +
      "<p>Seus blocos, como cadernos na prateleira: toque numa capa e continue de onde parou. " +
      "<b>Tudo fica salvo sozinho</b> neste aparelho — sem botão salvar, sem perder nada.</p></div>" +
      '<div class="notas-galeria-topo">' +
      '<a class="notas-novo-btn" href="#/notas/novo"><span aria-hidden="true">+</span> Novo bloco</a>' +
      (ordenados.length
        ? '<label class="notas-busca"><span class="sr-only">Buscar nos blocos</span>' +
          '<input type="search" id="notas-busca" placeholder="Buscar nos blocos…" autocomplete="off"></label>'
        : "") +
      "</div>" +
      (ordenados.length
        ? '<div class="notas-grade" id="notas-grade">' +
          ordenados.map(function (b) { return capaHTML(b, listaTurmas); }).join("") +
          "</div>" +
          '<p class="notas-sem-resultado" id="notas-sem-resultado" hidden>Nenhum bloco com essa palavra. Tente outra — ou crie um novo.</p>'
        : '<div class="notas-vazio">' +
          '<span class="notas-vazio-icone" aria-hidden="true">✎</span>' +
          "<h2>Nenhum bloco por aqui</h2>" +
          "<p>Um bloco para cada turma, reunião ou ideia solta. Você escreve, o app guarda.</p>" +
          '<a class="notas-novo-btn notas-novo-grande" href="#/notas/novo"><span aria-hidden="true">+</span> Criar um bloco</a>' +
          "</div>") +
      "</div>";
  }

  // ---------- editor do bloco ----------
  function folhaHTML(b, turma) {
    var paginas = b.paginas.filter(function (p) {
      return String(p.titulo || "").trim() || String(p.texto || "").trim();
    });
    if (!paginas.length) paginas = [b.paginas[0]];
    return '<article class="notas-folha" aria-hidden="true">' +
      "<h1>" + esc(tituloDoBloco(b)) + "</h1>" +
      '<p class="notas-folha-meta">' +
      esc([turma ? turma.nome : "", new Date(b.atualizado).toLocaleDateString("pt-BR")]
        .filter(Boolean).join(" · ")) + "</p>" +
      paginas.map(function (p) {
        return (String(p.titulo || "").trim() ? "<h2>" + esc(p.titulo.trim()) + "</h2>" : "") +
          '<div class="notas-folha-texto">' + esc(p.texto || "") + "</div>";
      }).join("") +
      "</article>";
  }
  function viewEditor(b) {
    var listaTurmas = turmas();
    var turma = listaTurmas.find(function (t) { return t.id === b.turmaId; });
    var pagina = b.paginas.find(function (p) { return p.id === b.paginaAtual; }) || b.paginas[0];
    var palavras = String(pagina.texto || "").trim()
      ? String(pagina.texto).trim().split(/\s+/).length : 0;
    return '<div class="pq notas" id="notas-raiz" data-bloco-id="' + esc(b.id) + '">' +
      '<div class="notas-tela">' +
      '<div class="notas-editor-topo">' +
      '<a class="notas-voltar" href="#/notas">‹ Meus blocos</a>' +
      '<span class="notas-salvo" id="notas-salvo" role="status">✓ Salvo neste aparelho</span>' +
      "</div>" +
      '<div class="notas-editor notas-cor-' + b.cor + '">' +
      '<span class="notas-editor-lombo" aria-hidden="true"></span>' +
      '<label class="sr-only" for="notas-titulo">Título do bloco</label>' +
      '<input class="notas-titulo" id="notas-titulo" type="text" value="' + esc(b.titulo) + '"' +
      ' placeholder="Título do bloco" autocomplete="off">' +
      '<div class="notas-meta-linha">' +
      '<div class="notas-turmas" role="group" aria-label="Turma do bloco">' +
      '<button type="button" class="notas-chip' + (!b.turmaId ? " notas-chip-ativa" : "") +
      '" data-notas-turma="">Sem turma</button>' +
      listaTurmas.map(function (t) {
        return '<button type="button" class="notas-chip notas-chip-' + corDaTurma(listaTurmas, t) +
          (b.turmaId === t.id ? " notas-chip-ativa" : "") +
          '" data-notas-turma="' + esc(t.id) + '">' + esc(t.nome) + "</button>";
      }).join("") +
      "</div>" +
      '<div class="notas-cores" role="group" aria-label="Cor da capa">' +
      ORDEM_CORES.map(function (c) {
        return '<button type="button" class="notas-cor-bola notas-cor-' + c +
          (b.cor === c ? " notas-cor-ativa" : "") +
          '" data-notas-cor="' + c + '" aria-label="Capa ' + c + '"' +
          ' aria-pressed="' + (b.cor === c) + '"></button>';
      }).join("") +
      "</div></div>" +
      '<nav class="notas-paginas" aria-label="Páginas do bloco">' +
      b.paginas.map(function (p, i) {
        var rotulo = String(p.titulo || "").trim() || ("Página " + (i + 1));
        return '<button type="button" class="notas-pagina-aba' +
          (p.id === pagina.id ? " notas-pagina-ativa" : "") +
          '" data-notas-pagina="' + esc(p.id) + '">' + esc(rotulo) + "</button>";
      }).join("") +
      '<button type="button" class="notas-pagina-nova" id="notas-pagina-nova">+ Nova página</button>' +
      "</nav>" +
      '<label class="sr-only" for="notas-pagina-titulo">Título da página (opcional)</label>' +
      '<input class="notas-pagina-titulo" id="notas-pagina-titulo" type="text" value="' +
      esc(pagina.titulo) + '" placeholder="Título da página (se quiser)" autocomplete="off">' +
      '<label class="sr-only" for="notas-texto">Sua anotação</label>' +
      '<textarea class="notas-texto" id="notas-texto" rows="12"' +
      ' placeholder="' + esc(b.dica ? b.dica + " Escreva aqui… fica salvo sozinho."
        : "Escreva aqui… fica salvo sozinho.") + '">' +
      esc(pagina.texto) + "</textarea>" +
      '<div class="notas-editor-pe">' +
      '<span class="notas-palavras" id="notas-palavras">' +
      (palavras ? palavras + (palavras === 1 ? " palavra" : " palavras") : "") + "</span>" +
      '<span class="notas-inserir">' +
      '<button type="button" class="notas-mini" data-notas-inserir="tarefa">☑ Tarefa</button>' +
      '<button type="button" class="notas-mini" data-notas-inserir="item">• Item</button>' +
      "</span></div>" +
      "</div>" +
      '<div class="notas-acoes">' +
      '<button type="button" class="pq-btn pq-btn-azul" id="notas-copiar">Copiar bloco</button>' +
      '<button type="button" class="pq-btn" id="notas-imprimir">Imprimir folha</button>' +
      (b.paginas.length > 1
        ? '<button type="button" class="pq-btn notas-perigo" id="notas-excluir-pagina">Excluir página</button>'
        : "") +
      '<button type="button" class="pq-btn notas-perigo" id="notas-excluir-bloco">Excluir bloco</button>' +
      "</div>" +
      '<p class="notas-dica">Sem botão salvar de propósito: escreveu, guardou. ' +
      "As anotações moram neste aparelho — trocou de celular, elas não vão junto.</p>" +
      "</div>" +
      folhaHTML(b, turma) +
      "</div>";
  }

  function view(query, id) {
    if (id === "novo") {
      dados = ler();
      // toque duplo no atalho não cria dois blocos em branco
      var recente = dados.blocos.slice()
        .sort(function (a, b) { return b.atualizado - a.atualizado; })[0];
      var b;
      if (recente && blocoVazio(recente) && agora() - recente.atualizado < 10 * 60 * 1000) {
        b = recente;
      } else {
        b = blocoNovo();
        dados.blocos.push(b);
        gravar(dados);
      }
      focarEditor = true;
      try {
        history.replaceState(null, "", location.pathname + location.search + "#/notas/" + b.id);
      } catch (e) {}
      return viewEditor(b);
    }
    if (id) {
      dados = ler();
      var bloco = dados.blocos.find(function (x) { return x.id === id; });
      if (bloco) return viewEditor(bloco);
    }
    return viewGaleria();
  }

  function bind(query, id) {
    var raiz = document.getElementById("notas-raiz");
    if (!raiz) return;
    garantirDados();

    // busca na galeria
    var busca = document.getElementById("notas-busca");
    if (busca) {
      busca.addEventListener("input", function () {
        var q = norm(busca.value.trim());
        var visiveis = 0;
        raiz.querySelectorAll("[data-notas-busca]").forEach(function (capa) {
          var mostra = !q || capa.getAttribute("data-notas-busca").indexOf(q) >= 0;
          capa.hidden = !mostra;
          if (mostra) visiveis++;
        });
        var vazio = document.getElementById("notas-sem-resultado");
        if (vazio) vazio.hidden = visiveis > 0;
      });
      return;
    }

    var blocoId = raiz.getAttribute("data-bloco-id");
    var bloco = dados.blocos.find(function (x) { return x.id === blocoId; });
    if (!bloco) return;
    var pagina = bloco.paginas.find(function (p) { return p.id === bloco.paginaAtual; }) ||
      bloco.paginas[0];

    function tocou() {
      bloco.atualizado = agora();
      pagina.atualizado = agora();
      salvarLogo();
    }
    var titulo = document.getElementById("notas-titulo");
    if (titulo) titulo.addEventListener("input", function () {
      bloco.titulo = titulo.value; tocou();
    });
    var paginaTitulo = document.getElementById("notas-pagina-titulo");
    if (paginaTitulo) paginaTitulo.addEventListener("input", function () {
      pagina.titulo = paginaTitulo.value; tocou();
    });
    var texto = document.getElementById("notas-texto");
    function crescer() {
      if (!texto) return;
      texto.style.height = "auto";
      texto.style.height = Math.max(320, texto.scrollHeight) + "px";
    }
    if (texto) {
      crescer();
      texto.addEventListener("input", function () {
        pagina.texto = texto.value;
        var n = texto.value.trim() ? texto.value.trim().split(/\s+/).length : 0;
        var el = document.getElementById("notas-palavras");
        if (el) el.textContent = n ? n + (n === 1 ? " palavra" : " palavras") : "";
        crescer(); tocou();
      });
      if (focarEditor) {
        focarEditor = false;
        setTimeout(function () { texto.focus(); }, 60);
      }
    }

    raiz.querySelectorAll("[data-notas-turma]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        bloco.turmaId = btn.getAttribute("data-notas-turma") || "";
        var t = turmas().find(function (x) { return x.id === bloco.turmaId; });
        if (t) bloco.cor = corDaTurma(turmas(), t); // cor da turma, igual ao horário
        bloco.atualizado = agora(); salvarAgora(); rerender();
      });
    });
    raiz.querySelectorAll("[data-notas-cor]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        bloco.cor = btn.getAttribute("data-notas-cor");
        bloco.atualizado = agora(); salvarAgora(); rerender();
      });
    });
    raiz.querySelectorAll("[data-notas-pagina]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        salvarAgora();
        bloco.paginaAtual = btn.getAttribute("data-notas-pagina");
        gravar(dados); rerender();
      });
    });
    var novaPagina = document.getElementById("notas-pagina-nova");
    if (novaPagina) novaPagina.addEventListener("click", function () {
      var p = paginaNova();
      bloco.paginas.push(p);
      bloco.paginaAtual = p.id;
      bloco.atualizado = agora();
      salvarAgora();
      focarEditor = true;
      rerender();
    });
    raiz.querySelectorAll("[data-notas-inserir]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!texto) return;
        var marca = btn.getAttribute("data-notas-inserir") === "tarefa" ? "☐ " : "• ";
        var ini = texto.selectionStart || texto.value.length;
        var antes = texto.value.slice(0, ini);
        var prefixo = antes && !antes.endsWith("\n") ? "\n" : "";
        texto.value = antes + prefixo + marca + texto.value.slice(ini);
        pagina.texto = texto.value;
        texto.focus();
        var pos = ini + prefixo.length + marca.length;
        texto.setSelectionRange(pos, pos);
        crescer(); tocou();
      });
    });

    var copiar = document.getElementById("notas-copiar");
    if (copiar) copiar.addEventListener("click", function () {
      salvarAgora();
      var t = turmas().find(function (x) { return x.id === bloco.turmaId; });
      var partes = [tituloDoBloco(bloco)];
      if (t) partes.push(t.nome);
      bloco.paginas.forEach(function (p) {
        if (String(p.titulo || "").trim()) partes.push("\n" + p.titulo.trim());
        if (String(p.texto || "").trim()) partes.push(p.texto.trim());
      });
      var conteudo = partes.join("\n");
      function feito() { toast("Bloco copiado! Cole onde quiser. ✓"); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(conteudo).then(feito).catch(function () {
          toast("Não consegui copiar — selecione o texto manualmente.");
        });
      } else {
        toast("Não consegui copiar — selecione o texto manualmente.");
      }
    });
    var imprimir = document.getElementById("notas-imprimir");
    if (imprimir) imprimir.addEventListener("click", function () {
      salvarAgora();
      var antes = document.title;
      document.title = tituloDoBloco(bloco);
      document.body.classList.add("notas-imprimindo");
      var limpa = function () {
        document.body.classList.remove("notas-imprimindo");
        document.title = antes;
        window.removeEventListener("afterprint", limpa);
      };
      window.addEventListener("afterprint", limpa);
      window.print();
      setTimeout(limpa, 60000);
    });

    // excluir pede confirmação no próprio botão (nada some num toque errado)
    function doisToques(el, rotulo, acao) {
      if (!el) return;
      var armado = false, timer = null;
      el.addEventListener("click", function () {
        if (!armado) {
          armado = true;
          el.textContent = rotulo;
          el.classList.add("notas-perigo-armado");
          timer = setTimeout(function () {
            armado = false;
            el.classList.remove("notas-perigo-armado");
            el.textContent = el.getAttribute("data-rotulo") || el.textContent;
          }, 3500);
          return;
        }
        clearTimeout(timer);
        acao();
      });
      el.setAttribute("data-rotulo", el.textContent);
    }
    doisToques(document.getElementById("notas-excluir-pagina"),
      "Confirmar: excluir esta página?", function () {
        bloco.paginas = bloco.paginas.filter(function (p) { return p.id !== pagina.id; });
        bloco.paginaAtual = bloco.paginas[0].id;
        bloco.atualizado = agora();
        salvarAgora(); rerender();
        toast("Página excluída.");
      });
    doisToques(document.getElementById("notas-excluir-bloco"),
      "Confirmar: excluir o bloco inteiro?", function () {
        dados.blocos = dados.blocos.filter(function (x) { return x.id !== bloco.id; });
        gravar(dados);
        location.hash = "#/notas";
        toast("Bloco excluído.");
      });
  }

  window.PACK_VIEWS.notas = { view: view, bind: bind };
  window.PackNotas = {
    atalhoHTML: atalhoHTML,
    // lógica pura, testável
    ler: ler, gravar: gravar, normalizar: normalizar,
    blocoNovo: blocoNovo, paginaNova: paginaNova,
    SUGESTIVOS: SUGESTIVOS, blocosSugeridos: blocosSugeridos,
    blocoVazio: blocoVazio, tituloDoBloco: tituloDoBloco,
    previaDoBloco: previaDoBloco, corDaTurma: corDaTurma,
    LS: LS
  };
})();
