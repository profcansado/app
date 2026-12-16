// Coleções especiais de planos — views (coleção + plano)
// Rotas: #/colecao/<id> e #/colecao/<id>/<planoId>
// Cards na página de Matérias (área 05 Formação e Cultura, Gestalt).
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";
  // Identidade visual de cada coleção (mesma do card em Matérias).
  const IDENTIDADE = {
    "historia-cultura-afro-brasileira": ["#6D28D9", "#FFFFFF"],
    "cultura-indigena": ["#0277BD", "#FFFFFF"],
    "educacao-financeira": ["#FF922B", "#17203A"],
    "educacao-midiatica-ia": ["#00B8D4", "#17203A"],
    "educacao-climatica": ["#1FA855", "#17203A"],
    "saude-mental-convivencia": ["#FFB020", "#17203A"],
    "pensamento-computacional": ["#3949AB", "#FFFFFF"]
  };
  const SERIES = ["1ª série", "2ª série", "3ª série"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  function colecoes() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.colecoes) || [];
  }
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div"); t.className = "toast";
      t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2400);
  }
  function copyText(text, msg) {
    const done = () => toast(msg || "Copiado! Cole onde quiser. ✓");
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { toast("Não consegui copiar — selecione o texto manualmente."); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();
  }
  function imprimir() {
    const tituloAntes = document.title;
    const h1 = document.querySelector(".col-folha h1");
    if (h1) document.title = h1.textContent.trim();
    document.body.classList.add("pq-imprimindo");
    const limpa = () => { document.body.classList.remove("pq-imprimindo"); document.title = tituloAntes; window.removeEventListener("afterprint", limpa); };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 1500);
  }
  function lista(arr) {
    return `<ul class="col-lista">${(arr || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  }
  function passos(arr) {
    return `<ol class="col-lista col-passos">${(arr || []).map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
  }

  function viewColecao(col, query) {
    const [fundo, texto] = IDENTIDADE[col.id] || ["#2456E6", "#FFFFFF"];
    const serieSel = query.get("serie") || "";
    const grupos = SERIES.map(serie => ({
      serie,
      planos: col.planos.filter(p => p.serie === serie)
    })).filter(g => g.planos.length && (!serieSel || g.serie === serieSel));
    return `<div class="pq col">
      <div class="crumbs"><a href="#/">Início</a> › <a href="#/materias">Aulas</a> › ${esc(col.nome)}</div>
      <header class="col-cab" style="--col-fundo:${fundo};--col-texto:${texto}">
        <span class="col-etiqueta">${esc(col.etiqueta)}</span>
        <h1>${esc(col.nome)}</h1>
        <p>${esc(col.descricao)}</p>
        <p class="col-cab-meta">${col.planos.length} planos de aula completos · Ensino Médio · pensamento crítico</p>
      </header>
      <div class="pq-filtros" role="group" aria-label="Filtrar planos por série">
        <a class="pq-chip" href="#/colecao/${esc(col.id)}" aria-pressed="${!serieSel}">Todas as séries</a>
        ${SERIES.map(s => `<a class="pq-chip" href="#/colecao/${esc(col.id)}?serie=${encodeURIComponent(s)}" aria-pressed="${serieSel === s}">${s}</a>`).join("")}
      </div>
      ${grupos.map(g => `<section aria-label="Planos da ${esc(g.serie)}">
        <h2 class="section-title">${esc(g.serie)} do Ensino Médio</h2>
        <div class="col-grade">${g.planos.map((p, i) => `
          <article class="pq-card col-plano-card">
            <div class="pq-tags">
              <span class="pq-tag pq-tag-amarelo">${esc(p.serie)}</span>
              <span class="pq-tag">${esc(p.duracao)}</span>
            </div>
            <h3>${esc(p.titulo)}</h3>
            <p class="col-pergunta">“${esc(p.pergunta)}”</p>
            <p><a class="pq-btn pq-btn-sm pq-btn-vermelho" href="#/colecao/${esc(col.id)}/${esc(p.id)}">Abrir plano completo</a></p>
          </article>`).join("")}
        </div>
      </section>`).join("")}
      <p class="pq-contagem"><a class="pq-btn pq-btn-sm" href="#/materias">← Voltar às matérias</a></p>
    </div>`;
  }

  function planoTexto(col, p) {
    return [
      "PLANO DE AULA — " + p.titulo,
      col.nome + " · " + p.serie + " do Ensino Médio · " + p.duracao,
      "Pergunta provocadora: " + p.pergunta, "",
      "Objetivos:", ...(p.objetivos || []).map(o => "- " + o), "",
      "BNCC: " + p.bncc,
      "Transversalidade: " + p.transversalidade, "",
      "Abertura: " + p.abertura, "",
      "Desenvolvimento:", ...(p.desenvolvimento || []).map((d, i) => (i + 1) + ". " + d), "",
      "Atividade central: " + p.atividade, "",
      "Avaliação: " + p.avaliacao, "",
      "Adaptação/inclusão: " + p.adaptacao, "",
      "Fechamento: " + p.fechamento, "",
      "Diário de classe: " + p.diario, "",
      "Referências:", ...(p.referencias || []).map(r => "- " + r)
    ].join("\n");
  }

  function folhaPlano(col, p) {
    return `<article class="pq-folha col-folha" aria-label="Plano imprimível: ${esc(p.titulo)}">
      <div class="pq-folha-topo">
        <div><b>${esc(col.nome)}</b><br><small>Plano de aula</small></div>
        <span class="pq-tag pq-tag-amarelo">${esc(p.serie)} · EM</span>
      </div>
      <h1>${esc(p.titulo)}</h1>
      <p class="pq-folha-autor">${esc(p.duracao)} · ${esc(col.etiqueta)}</p>
      <div class="col-folha-corpo">
        <p><b>Pergunta provocadora:</b> ${esc(p.pergunta)}</p>
        <h2>Objetivos</h2>${lista(p.objetivos)}
        <p><b>BNCC:</b> ${esc(p.bncc)}</p>
        <p><b>Transversalidade:</b> ${esc(p.transversalidade)}</p>
        <h2>Abertura</h2><p>${esc(p.abertura)}</p>
        <h2>Desenvolvimento</h2>${passos(p.desenvolvimento)}
        <h2>Atividade central</h2><p>${esc(p.atividade)}</p>
        <h2>Avaliação</h2><p>${esc(p.avaliacao)}</p>
        <h2>Adaptação e inclusão</h2><p>${esc(p.adaptacao)}</p>
        <h2>Fechamento</h2><p>${esc(p.fechamento)}</p>
        <h2>Diário de classe</h2><p>${esc(p.diario)}</p>
        <h2>Referências</h2>${lista(p.referencias)}
      </div>
      <div class="pq-folha-rodape"><span>${esc(col.nome)}</span><span>${esc(p.serie)} · Ensino Médio</span></div>
    </article>`;
  }

  function viewPlano(col, p) {
    const idx = col.planos.indexOf(p);
    const ant = col.planos[idx - 1], prox = col.planos[idx + 1];
    const [fundo, texto] = IDENTIDADE[col.id] || ["#2456E6", "#FFFFFF"];
    return `<div class="pq col">
      <div class="pq-nao-imprime">
        <div class="crumbs"><a href="#/">Início</a> › <a href="#/materias">Aulas</a> › <a href="#/colecao/${esc(col.id)}">${esc(col.nome)}</a> › Plano</div>
        <header class="col-cab col-cab-plano" style="--col-fundo:${fundo};--col-texto:${texto}">
          <span class="col-etiqueta">${esc(col.etiqueta)} · ${esc(p.serie)}</span>
          <h1>${esc(p.titulo)}</h1>
          <p class="col-cab-pergunta">“${esc(p.pergunta)}”</p>
          <p class="col-cab-meta">${esc(p.duracao)} · plano ${idx + 1} de ${col.planos.length} da coleção</p>
        </header>
        <div class="col-acoes">
          <button class="pq-btn pq-btn-vermelho" data-col-print>Imprimir plano (A4)</button>
          <button class="pq-btn pq-btn-amarelo" data-col-copia="${esc(col.id)}:${esc(p.id)}">Copiar plano em texto</button>
          <button class="pq-btn" data-col-copy-diario="${esc(p.diario)}">Copiar diário</button>
        </div>
        <article class="col-leitor">
          <h2>Objetivos</h2>${lista(p.objetivos)}
          <p><b>BNCC:</b> ${esc(p.bncc)}</p>
          <p><b>Transversalidade:</b> ${esc(p.transversalidade)}</p>
          <h2>Abertura</h2><p>${esc(p.abertura)}</p>
          <h2>Desenvolvimento</h2>${passos(p.desenvolvimento)}
          <h2>Atividade central</h2><p>${esc(p.atividade)}</p>
          <h2>Avaliação</h2><p>${esc(p.avaliacao)}</p>
          <h2>Adaptação e inclusão</h2><p>${esc(p.adaptacao)}</p>
          <h2>Fechamento</h2><p>${esc(p.fechamento)}</p>
          <h2>Diário de classe</h2><p>${esc(p.diario)}</p>
          <h2>Referências</h2>${lista(p.referencias)}
        </article>
        <p class="col-nav">
          ${ant ? `<a class="pq-btn pq-btn-sm" href="#/colecao/${esc(col.id)}/${esc(ant.id)}">← ${esc(ant.titulo)}</a>` : ""}
          <a class="pq-btn pq-btn-sm" href="#/colecao/${esc(col.id)}">Todos os planos</a>
          ${prox ? `<a class="pq-btn pq-btn-sm pq-btn-vermelho" href="#/colecao/${esc(col.id)}/${esc(prox.id)}">${esc(prox.titulo)} →</a>` : ""}
        </p>
      </div>
      ${folhaPlano(col, p)}
    </div>`;
  }

  function bind() {
    document.querySelectorAll("[data-col-print]").forEach(b => {
      if (b._colBound) return; b._colBound = true;
      b.addEventListener("click", imprimir);
    });
    document.querySelectorAll("[data-col-copia]").forEach(b => {
      if (b._colBound) return; b._colBound = true;
      b.addEventListener("click", () => {
        const [cid, pid] = b.getAttribute("data-col-copia").split(":");
        const col = colecoes().find(c => c.id === cid);
        const p = col && col.planos.find(x => x.id === pid);
        if (col && p) copyText(planoTexto(col, p), "Plano copiado! ✓");
      });
    });
    document.querySelectorAll("[data-col-copy-diario]").forEach(b => {
      if (b._colBound) return; b._colBound = true;
      b.addEventListener("click", () =>
        copyText(b.getAttribute("data-col-copy-diario"), "Texto do diário copiado! ✓"));
    });
  }

  window.PACK_VIEWS.colecoes = {
    view(query, colecaoId, planoId) {
      const col = colecoes().find(c => c.id === colecaoId);
      if (!col) {
        return `<div class="pq"><div class="pq-vazio"><b>Coleção não encontrada.</b><br><br><a class="pq-btn pq-btn-vermelho" href="#/materias">Ver as matérias</a></div></div>`;
      }
      if (planoId) {
        const p = col.planos.find(x => x.id === planoId);
        if (p) return viewPlano(col, p);
      }
      return viewColecao(col, query);
    },
    bind
  };
})();
