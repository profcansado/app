// Sequências prontas — views (lista + detalhe)
// Rotas do coordenador: #/sequencias e #/sequencia/<id>?aula=n
// Reusa somente classes CSS existentes; nenhum CSS novo.
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";
  const ETAPA = { fi: "Fundamental I", fii: "Fundamental II", em: "Ensino Médio" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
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
    const h1 = document.querySelector(".pq-folha h1");
    if (h1) document.title = h1.textContent.trim();
    document.body.classList.add("pq-imprimindo");
    const limpa = () => { document.body.classList.remove("pq-imprimindo"); document.title = tituloAntes; window.removeEventListener("afterprint", limpa); };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 1500);
  }
  function sequencias() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.sequencias) || [];
  }
  function dinamicaPorId(id) {
    const lista = (window.PACK_PARQUE && window.PACK_PARQUE.dinamicas) || [];
    return lista.find(d => d.id === id);
  }
  function textoPorId(id) {
    const lista = (window.PACK_PARQUE && window.PACK_PARQUE.textos) || [];
    return lista.find(t => t.id === id);
  }
  function autorReal(tex) {
    return tex && !/Professor Cansado/.test(tex.autor || "");
  }
  function minutos(seq) {
    return seq.aulas.reduce((s, a) => s + (parseInt(a.duracao, 10) || 0), 0);
  }
  function tagsSeq(seq) {
    return `<div class="pq-tags">
      <span class="pq-tag pq-tag-azul">${esc(seq.materia)}</span>
      <span class="pq-tag pq-tag-rosa">${esc(ETAPA[seq.etapa] || seq.etapa)} · ${esc(seq.anos)}</span>
      <span class="pq-tag pq-tag-amarelo">${seq.aulas.length} aulas · ${minutos(seq)} min</span>
    </div>`;
  }

  function viewLista(query) {
    const todas = sequencias();
    const etapa = query.get("etapa") || "";
    const materia = query.get("materia") || "";
    const filtra = (e, m) => todas.filter(s => (!e || s.etapa === e) && (!m || s.materia === m));
    const lista = filtra(etapa, materia);
    const materias = [...new Set(todas.map(s => s.materia))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    const grupo = (rotulo, campo, atual, opcoes) => `
      <div class="pq-filtros"><span class="pq-rotulo">${rotulo}</span>
        <button class="pq-chip" data-sq-filtro="${campo}:" aria-pressed="${!atual}">Todas</button>
        ${opcoes.map(([v, r]) => {
          const n = campo === "etapa" ? filtra(v, materia).length : filtra(etapa, v).length;
          return `<button class="pq-chip" data-sq-filtro="${campo}:${esc(v)}" aria-pressed="${atual === v}" ${n === 0 && atual !== v ? 'disabled title="Sem resultado com o outro filtro"' : ""}>${esc(r)} <small>(${n})</small></button>`;
        }).join("")}
      </div>`;
    return `<div class="pq">
      <div class="pq-cab"><h1>Sequências prontas</h1>
      <p>A semana encadeada, sem montar do zero: sequências ligando dinâmicas e textos que você já tem no app. Abra, siga aula a aula e imprima o plano completo.</p></div>
      ${grupo("Etapa", "etapa", etapa, [["fi", "Fund. I"], ["fii", "Fund. II"], ["em", "Médio"]])}
      ${grupo("Matéria", "materia", materia, materias.map(m => [m, m]))}
      <p class="pq-contagem">${lista.length} de ${todas.length} sequência(s)${(etapa || materia) ? ` para esse filtro <a class="pq-btn pq-btn-sm" href="#/sequencias" style="margin-left:6px">Limpar filtros</a>` : ""}</p>
      ${lista.length ? `<div class="pq-grade">${lista.map(seq => `
        <article class="pq-card">
          ${tagsSeq(seq)}
          <h3>${esc(seq.titulo)}</h3>
          <p>${esc(seq.chamada)}</p>
          <p><b>Objetivo:</b> ${esc(seq.objetivo)}</p>
          <p><b>Aulas:</b> ${seq.aulas.map(a => esc(a.titulo)).join(" → ")}</p>
          <p><a class="pq-btn pq-btn-sm pq-btn-vermelho" href="#/sequencia/${esc(seq.id)}">Abrir sequência</a></p>
        </article>`).join("")}</div>`
      : `<div class="pq-vazio"><b>Nenhuma sequência com essa combinação ainda.</b><br>Tire um dos filtros ou veja todas.<br><br><a class="pq-btn pq-btn-vermelho" href="#/sequencias">Ver as ${todas.length} sequências</a></div>`}
    </div>`;
  }

  function planoTexto(seq) {
    const linhas = [
      "SEQUÊNCIA: " + seq.titulo,
      seq.materia + " · " + (ETAPA[seq.etapa] || seq.etapa) + " · " + seq.anos,
      "Objetivo: " + seq.objetivo, ""
    ];
    seq.aulas.forEach((a, i) => {
      const din = dinamicaPorId(a.dinamicaId);
      const tex = a.textoId ? textoPorId(a.textoId) : null;
      linhas.push("AULA " + (i + 1) + " — " + a.titulo + " (" + a.duracao + ")");
      linhas.push("Abertura: " + a.abertura);
      if (din) linhas.push("Dinâmica: " + din.titulo + " (" + din.tempoMin + " min)");
      if (tex) linhas.push("Texto: " + tex.titulo + (autorReal(tex) ? " — " + tex.autor : ""));
      linhas.push("Atividade: " + a.atividade);
      linhas.push("Fechamento: " + a.fechamento);
      linhas.push("Materiais: " + a.materiais);
      linhas.push("Diário: " + a.diario, "");
    });
    return linhas.join("\n");
  }

  function folhaSeq(seq) {
    return `<article class="pq-folha" aria-label="Plano imprimível da sequência ${esc(seq.titulo)}">
      <div class="pq-folha-topo">
        <div><b>Plano de sequência</b><br><small>${esc(seq.materia)}</small></div>
        <span class="pq-tag pq-tag-amarelo">${esc(ETAPA[seq.etapa] || seq.etapa)} · ${esc(seq.anos)}</span>
      </div>
      <h1>${esc(seq.titulo)}</h1>
      <p><b>Objetivo:</b> ${esc(seq.objetivo)}</p>
      <div class="pq-folha-corpo pq-corpo-html">${seq.aulas.map((a, i) => {
        const din = dinamicaPorId(a.dinamicaId);
        const tex = a.textoId ? textoPorId(a.textoId) : null;
        return `<h2>Aula ${i + 1} — ${esc(a.titulo)} (${esc(a.duracao)})</h2>
        <p><b>Abertura:</b> ${esc(a.abertura)}</p>
        ${din ? `<p><b>Dinâmica:</b> ${esc(din.titulo)} (${din.tempoMin} min · ${esc(din.materiais)})</p>` : ""}
        ${tex ? `<p><b>Texto:</b> “${esc(tex.titulo)}”${autorReal(tex) ? ", de " + esc(tex.autor) : ""} (texto de 1 página)</p>` : ""}
        <p><b>Atividade:</b> ${esc(a.atividade)}</p>
        <p><b>Fechamento:</b> ${esc(a.fechamento)}</p>
        <p><b>Materiais:</b> ${esc(a.materiais)}</p>`;
      }).join("")}</div>
      <div class="pq-folha-atividade">
        <h2>Textos para o diário de classe</h2>
        <ol>${seq.aulas.map(a => `<li>${esc(a.diario)}</li>`).join("")}</ol>
      </div>
      <div class="pq-folha-rodape"><span>${seq.aulas.length} aulas · ${minutos(seq)} min no total</span></div>
    </article>`;
  }

  function viewDetalhe(query, id) {
    const seq = sequencias().find(s => s.id === id);
    if (!seq) {
      return `<div class="pq"><div class="pq-vazio"><b>Sequência não encontrada.</b><br><br><a class="pq-btn pq-btn-vermelho" href="#/sequencias">Ver todas as sequências</a></div></div>`;
    }
    let n = parseInt(query.get("aula"), 10);
    if (!n || n < 1) n = 1;
    if (n > seq.aulas.length) n = seq.aulas.length;
    const aula = seq.aulas[n - 1];
    const din = dinamicaPorId(aula.dinamicaId);
    const tex = aula.textoId ? textoPorId(aula.textoId) : null;
    return `<div class="pq">
      <div class="pq-nao-imprime">
        <div class="pq-cab"><h1>${esc(seq.titulo)}</h1><p>${esc(seq.chamada)}</p></div>
        ${tagsSeq(seq)}
        <p><b>Objetivo:</b> ${esc(seq.objetivo)}</p>
        <div class="pq-filtros"><span class="pq-rotulo">Aulas</span>
          ${seq.aulas.map((a, i) => `<a class="pq-chip" href="#/sequencia/${esc(seq.id)}?aula=${i + 1}" aria-pressed="${i + 1 === n}">Aula ${i + 1} · ${esc(a.titulo)}</a>`).join("")}
        </div>
        <article class="pq-card">
          <div class="pq-tags">
            <span class="pq-tag pq-tag-azul">Aula ${n} de ${seq.aulas.length}</span>
            <span class="pq-tag pq-tag-amarelo">${esc(aula.duracao)}</span>
            <span class="pq-tag">${esc(aula.materiais)}</span>
          </div>
          <h3>${esc(aula.titulo)}</h3>
          <p><b>Abertura:</b> ${esc(aula.abertura)}</p>
          ${din ? `<p><b>Dinâmica:</b> <a href="#/dinamicas?destaque=${esc(din.id)}">${esc(din.titulo)}</a> (${din.tempoMin} min) — ${esc(din.resumo)}</p>` : ""}
          ${tex ? `<p><b>Texto da Biblioteca Viva:</b> <a href="#/texto/${esc(tex.id)}">“${esc(tex.titulo)}”</a>, de ${esc(tex.autor)} — ${esc(tex.chamada)}</p>` : ""}
          <p><b>Atividade:</b> ${esc(aula.atividade)}</p>
          <p><b>Fechamento:</b> ${esc(aula.fechamento)}</p>
          <p><b>Diário:</b> ${esc(aula.diario)}</p>
          <p>
            <button class="pq-btn pq-btn-sm pq-btn-amarelo" data-sq-copy="${esc(aula.diario)}" data-sq-msg="Texto do diário copiado! ✓">Copiar diário desta aula</button>
            ${din ? `<a class="pq-btn pq-btn-sm" href="#/dinamicas?destaque=${esc(din.id)}" style="margin-left:6px">Ver a dinâmica</a>` : ""}
            ${tex ? `<a class="pq-btn pq-btn-sm" href="#/texto/${esc(tex.id)}" style="margin-left:6px">Imprimir o texto</a>` : ""}
          </p>
          <p>
            ${n > 1 ? `<a class="pq-btn pq-btn-sm" href="#/sequencia/${esc(seq.id)}?aula=${n - 1}">← Aula ${n - 1}</a>` : ""}
            ${n < seq.aulas.length ? `<a class="pq-btn pq-btn-sm pq-btn-vermelho" href="#/sequencia/${esc(seq.id)}?aula=${n + 1}" style="margin-left:6px">Aula ${n + 1} →</a>` : `<span class="pq-tag pq-tag-rosa" style="margin-left:6px">Sequência completa ✓</span>`}
          </p>
        </article>
        <p class="pq-contagem">Plano completo da sequência, pronto para imprimir ou colar no seu planejamento:
          <button class="pq-btn pq-btn-sm pq-btn-vermelho" data-sq-print style="margin-left:10px">Imprimir plano da sequência</button>
          <button class="pq-btn pq-btn-sm pq-btn-amarelo" data-sq-copia-plano="${esc(seq.id)}" style="margin-left:6px">Copiar plano em texto</button>
          <a class="pq-btn pq-btn-sm" href="#/sequencias" style="margin-left:6px">Voltar às sequências</a>
        </p>
      </div>
      ${folhaSeq(seq)}
    </div>`;
  }

  function bind(query, arg) {
    const atual = {};
    ["etapa", "materia"].forEach(k => { const v = query.get(k); if (v) atual[k] = v; });
    document.querySelectorAll("[data-sq-filtro]").forEach(b => {
      if (b._sqBound) return; b._sqBound = true;
      b.addEventListener("click", () => {
        const bruto = b.getAttribute("data-sq-filtro");
        const i = bruto.indexOf(":");
        const campo = bruto.slice(0, i), valor = bruto.slice(i + 1);
        if (valor) atual[campo] = valor; else delete atual[campo];
        const qs = new URLSearchParams(atual).toString();
        location.hash = "#/sequencias" + (qs ? "?" + qs : "");
      });
    });
    document.querySelectorAll("[data-sq-copy]").forEach(b => {
      if (b._sqBound) return; b._sqBound = true;
      b.addEventListener("click", () => copyText(b.getAttribute("data-sq-copy"), b.getAttribute("data-sq-msg")));
    });
    document.querySelectorAll("[data-sq-copia-plano]").forEach(b => {
      if (b._sqBound) return; b._sqBound = true;
      b.addEventListener("click", () => {
        const seq = sequencias().find(s => s.id === b.getAttribute("data-sq-copia-plano"));
        if (seq) copyText(planoTexto(seq), "Plano da sequência copiado! ✓");
      });
    });
    document.querySelectorAll("[data-sq-print]").forEach(b => {
      if (b._sqBound) return; b._sqBound = true;
      b.addEventListener("click", imprimir);
    });
  }

  window.PACK_VIEWS.sequencias = {
    view(query, arg) {
      const id = arg || query.get("id") || "";
      return id ? viewDetalhe(query, id) : viewLista(query);
    },
    bind
  };
})();
