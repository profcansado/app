// App Professor Cansado — Gestão de turma (rota #/gestao, filtro ?situacao=)
// Reusa somente classes CSS existentes; nenhum estilo novo.
(function () {
  "use strict";
  window.PACK_VIEWS = window.PACK_VIEWS || {};

  const SITUACOES = [
    ["conflito", "Conflito e briga"],
    ["celular", "Celular"],
    ["indisciplina", "Indisciplina"],
    ["agitada", "Turma agitada"],
    ["quieta", "Turma quieta"],
    ["nao-faz", "Não faz a atividade"],
    ["pais", "Família e pais"],
    ["combinados", "Combinados"],
    ["transicao", "Transições"],
    ["avaliacao", "Avaliação e prova"]
  ];
  const ETAPA = { fi: "Fundamental I", fii: "Fundamental II", em: "Ensino Médio" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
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
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); }
    catch (e) { toast("Não consegui copiar — selecione o texto manualmente."); }
    document.body.removeChild(ta);
  }
  function qget(query, chave) {
    if (!query) return "";
    if (typeof query.get === "function") return query.get(chave) || "";
    return query[chave] || "";
  }
  function dados() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.gestao) || [];
  }
  function rotuloSituacao(id) {
    const s = SITUACOES.find(x => x[0] === id);
    return s ? s[1] : id;
  }
  function textoRoteiro(r) {
    return r.titulo + " (" + rotuloSituacao(r.situacao) + ")\n" + r.resumo +
      "\n\nO QUE DIZER:\n" + r.dizer.map(f => "• " + f).join("\n") +
      "\n\nO QUE FAZER:\n" + r.fazer.map((p, i) => (i + 1) + ". " + p).join("\n") +
      "\n\nO QUE EVITAR:\n" + r.evitar.map(f => "• " + f).join("\n") +
      "\n\nFECHAMENTO: " + r.fechamento +
      "\n\nPARA O DIÁRIO: " + r.diario;
  }
  function cardRoteiro(r) {
    return `<article class="pq-card" id="gestao-${esc(r.id)}">
      <div class="pq-tags">
        <span class="pq-tag pq-tag-azul">${esc(rotuloSituacao(r.situacao))}</span>
        <span class="pq-tag pq-tag-rosa">${r.etapas.map(e => ETAPA[e] || e).join(" · ")}</span>
      </div>
      <h3>${esc(r.titulo)}</h3>
      <p>${esc(r.resumo)}</p>
      <details>
        <summary>Roteiro completo: dizer, fazer, evitar</summary>
        <p class="pq-rotulo" style="margin-top:12px">O que dizer (frase pronta)</p>
        <ul>${r.dizer.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        <p class="pq-rotulo" style="margin-top:12px">O que fazer</p>
        <ol>${r.fazer.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
        <p class="pq-rotulo" style="margin-top:12px">O que evitar</p>
        <ul>${r.evitar.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        <p><b>Fechamento:</b> ${esc(r.fechamento)}</p>
        <p><b>Para o diário:</b> ${esc(r.diario)}</p>
      </details>
      <div class="pq-nao-imprime" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button type="button" class="pq-btn pq-btn-sm pq-btn-amarelo" data-gestao-copiar="${esc(r.id)}">Copiar roteiro</button>
        <button type="button" class="pq-btn pq-btn-sm" data-gestao-diario="${esc(r.id)}">Copiar diário</button>
        <button type="button" class="pq-btn pq-btn-sm" data-gestao-imprimir="${esc(r.id)}">Imprimir este</button>
      </div>
    </article>`;
  }

  function view(query) {
    const todos = dados();
    const situacao = qget(query, "situacao");
    const valida = SITUACOES.some(s => s[0] === situacao);
    const lista = valida ? todos.filter(r => r.situacao === situacao) : todos;
    if (!todos.length) {
      return `<div class="pq"><div class="pq-vazio"><b>Roteiros de gestão ainda não carregados.</b><br>Recarregue a página em instantes.</div></div>`;
    }
    return `<div class="pq">
      <div class="pq-cab pq-nao-imprime">
        <h1>Gestão de turma</h1>
        <p>${todos.length} roteiros práticos para as situações que travam a aula: o que dizer, o que fazer e o que evitar — sem sermão e sem expor aluno.</p>
      </div>
      <div class="pq-filtros pq-nao-imprime"><span class="pq-rotulo">Situação</span>
        <a class="pq-chip" href="#/gestao" aria-pressed="${!valida}">Todas <small>(${todos.length})</small></a>
        ${SITUACOES.map(([id, rotulo]) => {
          const n = todos.filter(r => r.situacao === id).length;
          return `<a class="pq-chip" href="#/gestao?situacao=${id}" aria-pressed="${situacao === id}">${rotulo} <small>(${n})</small></a>`;
        }).join("")}
      </div>
      <p class="pq-contagem pq-nao-imprime">${lista.length} de ${todos.length} roteiro(s)${valida ? " em “" + esc(rotuloSituacao(situacao)) + "”" : " — escolha uma situação para filtrar"}
        <button type="button" class="pq-btn pq-btn-sm pq-btn-vermelho" id="gestao-imprimir-todos" style="margin-left:10px">Imprimir os roteiros mostrados</button>
      </p>
      ${lista.length
        ? `<div class="pq-grade">${lista.map(cardRoteiro).join("")}</div>`
        : `<div class="pq-vazio"><b>Nenhum roteiro nessa situação ainda.</b><br><br><a class="pq-btn pq-btn-amarelo" href="#/gestao">Ver todos os ${todos.length} roteiros</a></div>`}
    </div>`;
  }

  function imprimir(apenasId) {
    const cards = Array.from(document.querySelectorAll(".pq-card[id^='gestao-']"));
    const escondidos = [];
    cards.forEach(c => {
      const det = c.querySelector("details");
      if (det) det.open = true;
      if (apenasId && c.id !== "gestao-" + apenasId) {
        escondidos.push([c, c.style.display]);
        c.style.display = "none";
      }
    });
    const tituloAntes = document.title;
    const card = apenasId ? document.getElementById("gestao-" + apenasId) : null;
    document.title = card ? card.querySelector("h3").textContent.trim() : "Gestão de turma";
    document.body.classList.add("pq-imprimindo");
    const limpa = () => {
      document.body.classList.remove("pq-imprimindo");
      document.title = tituloAntes;
      escondidos.forEach(([c, d]) => { c.style.display = d; });
      window.removeEventListener("afterprint", limpa);
    };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 1500);
  }

  function bind() {
    const porId = id => dados().find(r => r.id === id);
    document.querySelectorAll("[data-gestao-copiar]").forEach(b => {
      if (b._gestaoBound) return; b._gestaoBound = true;
      b.addEventListener("click", () => {
        const r = porId(b.getAttribute("data-gestao-copiar"));
        if (r) copyText(textoRoteiro(r), "Roteiro copiado! ✓");
      });
    });
    document.querySelectorAll("[data-gestao-diario]").forEach(b => {
      if (b._gestaoBound) return; b._gestaoBound = true;
      b.addEventListener("click", () => {
        const r = porId(b.getAttribute("data-gestao-diario"));
        if (r) copyText(r.diario, "Texto do diário copiado! ✓");
      });
    });
    document.querySelectorAll("[data-gestao-imprimir]").forEach(b => {
      if (b._gestaoBound) return; b._gestaoBound = true;
      b.addEventListener("click", () => imprimir(b.getAttribute("data-gestao-imprimir")));
    });
    const todos = document.getElementById("gestao-imprimir-todos");
    if (todos && !todos._gestaoBound) {
      todos._gestaoBound = true;
      todos.addEventListener("click", () => imprimir(null));
    }
  }

  window.PACK_VIEWS.gestao = { view, bind };
})();
