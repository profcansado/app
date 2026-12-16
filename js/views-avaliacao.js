// Avaliação — views (questões, rubricas, recuperação e frases)
// Rota do coordenador: #/avaliacao?aba=questoes|rubricas|recuperacao|frases
// Reusa somente classes CSS existentes; nenhum CSS novo.
// Estado da montagem: localStorage "pq-avaliacao-montada" ({ids, titulo}).
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";
  const ETAPA = { fi: "Fundamental I", fii: "Fundamental II", em: "Ensino Médio" };
  const LS = "pq-avaliacao-montada";
  const LETRAS = "ABCDE";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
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
  function imprimir(ocultarId) {
    const alvo = ocultarId ? document.getElementById(ocultarId) : null;
    if (alvo) alvo.style.display = "none";
    const tituloAntes = document.title;
    const folha = document.querySelector(".pq-folha h1, .pq-folha-topo b");
    if (folha) document.title = folha.textContent.trim();
    document.body.classList.add("pq-imprimindo");
    const limpa = () => {
      document.body.classList.remove("pq-imprimindo");
      document.title = tituloAntes;
      if (alvo) alvo.style.display = "";
      window.removeEventListener("afterprint", limpa);
    };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 1500);
  }
  function dados() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.avaliacao) ||
      { questoes: [], rubricas: [], recuperacao: [], frases: { conselho: [], relatorios: [] } };
  }
  function montada() {
    try {
      const v = JSON.parse(localStorage.getItem(LS) || "null");
      if (Array.isArray(v)) return { ids: v, titulo: "" };
      if (v && Array.isArray(v.ids)) return { ids: v.ids, titulo: v.titulo || "" };
    } catch (e) { /* sem localStorage: monta só em memória nesta tela */ }
    return { ids: [], titulo: "" };
  }
  function salvaMontada(m) {
    try { localStorage.setItem(LS, JSON.stringify(m)); } catch (e) { /* ignora */ }
  }
  function questoesMontadas() {
    const todas = dados().questoes;
    return montada().ids.map(id => todas.find(q => q.id === id)).filter(Boolean);
  }

  function abas(aba) {
    const itens = [["questoes", "Questões"], ["rubricas", "Rubricas"], ["recuperacao", "Recuperação"], ["frases", "Frases prontas"]];
    return `<div class="pq-filtros"><span class="pq-rotulo">Avaliação</span>
      ${itens.map(([id, rotulo]) => `<a class="pq-chip" href="#/avaliacao?aba=${id}" aria-pressed="${aba === id}">${rotulo}</a>`).join("")}
    </div>`;
  }
  function cabecalho(aba, texto) {
    const d = dados();
    return `<div class="pq-cab"><h1>Avaliação sem sofrimento</h1><p>${texto}</p></div>
      ${abas(aba)}
      <p class="pq-contagem">${d.questoes.length} questões com gabarito comentado · ${d.rubricas.length} rubricas · ${d.recuperacao.length} modelos de recuperação · ${d.frases.conselho.length + d.frases.relatorios.length} frases prontas</p>`;
  }

  // ---------- Questões ----------
  function filtrarQuestoes(f) {
    return dados().questoes.filter(q =>
      (!f.materia || q.materia === f.materia) &&
      (!f.etapa || q.etapa === f.etapa) &&
      (!f.ano || q.ano === f.ano));
  }
  function folhaQuestoes() {
    const m = montada();
    const qs = questoesMontadas();
    if (!qs.length) return "";
    const titulo = m.titulo || "Avaliação";
    return `<article class="pq-folha" id="av-folha-questoes" aria-label="Folha da avaliação montada">
      <div class="pq-folha-topo">
        <div><b>${esc(titulo)}</b><br><small>Avaliação</small></div>
        <span class="pq-tag pq-tag-amarelo">${qs.length} questão(ões)</span>
      </div>
      <p>Nome: ________________________________________ Turma: __________ Data: ____/____/________</p>
      <div class="pq-folha-corpo pq-corpo-html">
        ${qs.map((q, i) => `<div class="x-question">
          <p><b>${i + 1}.</b> ${esc(q.enunciado)}</p>
          <div class="x-options">${q.alternativas.map((a, j) =>
            `<span class="x-option"><b>${LETRAS[j]})</b> ${esc(a)}</span>`).join("")}</div>
        </div>`).join("")}
      </div>
      <div class="pq-folha-rodape"><span>Boa prova!</span></div>
    </article>
    <article class="pq-folha" id="av-folha-gabarito" style="margin-top:24px" aria-label="Gabarito comentado da avaliação montada">
      <div class="pq-folha-topo">
        <div><b>Gabarito comentado</b><br><small>${esc(titulo)} · uso do professor</small></div>
        <span class="pq-tag pq-tag-rosa">Não entregar ao aluno</span>
      </div>
      <div class="pq-folha-corpo pq-corpo-html">
        ${qs.map((q, i) => `<p><b>${i + 1}. ${LETRAS[q.correta]})</b> ${esc(q.alternativas[q.correta])}<br>
          <small>${esc(q.materia)} · ${esc(ETAPA[q.etapa] || q.etapa)} · ${esc(q.ano)} · BNCC ${esc(q.bncc)}</small><br>
          ${esc(q.gabarito)}</p>`).join("")}
      </div>
      <div class="pq-folha-rodape"><span>Gabarito que ensina: use para corrigir com a turma</span></div>
    </article>`;
  }
  function painelMontada() {
    const m = montada();
    const qs = questoesMontadas();
    return `<div class="card" id="av-painel-montada">
      <h3>Sua avaliação montada: <span id="av-montada-contagem">${qs.length}</span> questão(ões)</h3>
      ${qs.length ? `<p>${qs.map((q, i) => `${i + 1}. ${esc(q.materia)} (${esc(q.ano)})`).join(" · ")}</p>` :
        `<p>Nenhuma questão selecionada ainda. Toque em “Adicionar” nas questões abaixo e monte a prova do seu jeito — fica salva neste aparelho.</p>`}
      <form class="pq-busca" id="av-titulo-form">
        <input type="text" id="av-titulo" placeholder="Título da avaliação (ex.: Prova de Matemática — 2º bimestre)" value="${esc(m.titulo)}" aria-label="Título da avaliação">
        <button type="submit">Usar título</button>
      </form>
      <p>
        <button class="pq-btn pq-btn-sm pq-btn-vermelho" data-av-print="tudo" ${qs.length ? "" : "disabled"}>Imprimir questões + gabarito</button>
        <button class="pq-btn pq-btn-sm" data-av-print="questoes" style="margin-left:6px" ${qs.length ? "" : "disabled"}>Só as questões</button>
        <button class="pq-btn pq-btn-sm" data-av-print="gabarito" style="margin-left:6px" ${qs.length ? "" : "disabled"}>Só o gabarito</button>
        <button class="pq-btn pq-btn-sm pq-btn-amarelo" data-av-limpar style="margin-left:6px" ${qs.length ? "" : "disabled"}>Limpar montagem</button>
      </p>
    </div>`;
  }
  function viewQuestoes(query) {
    const f = {
      materia: query.get("materia") || "",
      etapa: query.get("etapa") || "",
      ano: query.get("ano") || ""
    };
    const todas = dados().questoes;
    const lista = filtrarQuestoes(f);
    const materias = [...new Set(todas.map(q => q.materia))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    const anos = [...new Set(filtrarQuestoes({ materia: f.materia, etapa: f.etapa, ano: "" }).map(q => q.ano))];
    const ids = montada().ids;
    const chipEtapa = (v, r) => {
      const n = filtrarQuestoes({ materia: f.materia, etapa: v, ano: f.ano }).length;
      return `<button class="pq-chip" data-av-filtro="etapa:${v}" aria-pressed="${f.etapa === v}" ${n === 0 && f.etapa !== v ? 'disabled title="Sem resultado com os outros filtros"' : ""}>${r} <small>(${n})</small></button>`;
    };
    return `<div class="pq">
      <div class="pq-nao-imprime">
        ${cabecalho("questoes", "Filtre por matéria, etapa e ano, adicione as questões e imprima a folha da prova com o gabarito comentado separado.")}
        ${painelMontada()}
        <div class="pq-filtros"><span class="pq-rotulo">Etapa</span>
          <button class="pq-chip" data-av-filtro="etapa:" aria-pressed="${!f.etapa}">Todas</button>
          ${chipEtapa("fi", "Fund. I")}${chipEtapa("fii", "Fund. II")}${chipEtapa("em", "Médio")}
        </div>
        <div class="pq-filtros"><span class="pq-rotulo">Matéria e ano</span>
          <select class="pq-select" data-av-select="materia" aria-label="Filtrar por matéria">
            <option value="">Todas as matérias (${todas.length})</option>
            ${materias.map(m => `<option value="${esc(m)}" ${f.materia === m ? "selected" : ""}>${esc(m)} (${todas.filter(q => q.materia === m).length})</option>`).join("")}
          </select>
          <select class="pq-select" data-av-select="ano" aria-label="Filtrar por ano ou série">
            <option value="">Todos os anos</option>
            ${anos.map(a => `<option value="${esc(a)}" ${f.ano === a ? "selected" : ""}>${esc(a)} (${filtrarQuestoes({ materia: f.materia, etapa: f.etapa, ano: a }).length})</option>`).join("")}
          </select>
          ${(f.materia || f.etapa || f.ano) ? `<a class="pq-btn pq-btn-sm" href="#/avaliacao?aba=questoes">Limpar filtros</a>` : ""}
        </div>
        <p class="pq-contagem">${lista.length} de ${todas.length} questão(ões)
          <button class="pq-btn pq-btn-sm pq-btn-amarelo" data-av-add-filtradas="${esc(lista.map(q => q.id).join(","))}" style="margin-left:10px" ${lista.length ? "" : "disabled"}>Adicionar todas as ${lista.length} filtradas</button>
        </p>
        ${lista.length ? lista.map(q => {
          const dentro = ids.includes(q.id);
          return `<article class="x-question">
            <div class="pq-tags">
              <span class="pq-tag pq-tag-azul">${esc(q.materia)}</span>
              <span class="pq-tag pq-tag-rosa">${esc(ETAPA[q.etapa] || q.etapa)} · ${esc(q.ano)}</span>
              <span class="pq-tag pq-tag-amarelo">BNCC ${esc(q.bncc)}</span>
            </div>
            <p>${esc(q.enunciado)}</p>
            <div class="x-options">${q.alternativas.map((a, j) =>
              `<span class="x-option"><b>${LETRAS[j]})</b> ${esc(a)}</span>`).join("")}</div>
            <div class="quiz-feedback show"><b>Gabarito: ${LETRAS[q.correta]})</b> ${esc(q.gabarito)}</div>
            <p><button class="pq-btn pq-btn-sm ${dentro ? "pq-btn-amarelo" : "pq-btn-vermelho"}" data-av-toggle="${esc(q.id)}" aria-pressed="${dentro}">${dentro ? "Na avaliação ✓ (tocar para tirar)" : "Adicionar à avaliação"}</button></p>
          </article>`;
        }).join("")
        : `<div class="pq-vazio"><b>Nenhuma questão com essa combinação ainda.</b><br>Tire um dos filtros ou veja o banco inteiro.<br><br><a class="pq-btn pq-btn-vermelho" href="#/avaliacao?aba=questoes">Ver as ${todas.length} questões</a></div>`}
      </div>
      <div id="av-folhas">${folhaQuestoes()}</div>
    </div>`;
  }

  // ---------- Rubricas ----------
  function rubricaTexto(r) {
    const linhas = ["RUBRICA: " + r.titulo, r.materia + " · " + (ETAPA[r.etapa] || r.etapa), ""];
    r.criterios.forEach(c => {
      linhas.push(c.nome.toUpperCase());
      c.niveis.forEach((n, i) => linhas.push("  Nível " + (i + 1) + ": " + n));
      linhas.push("");
    });
    return linhas.join("\n");
  }
  function viewRubricas(query) {
    const d = dados();
    const sel = d.rubricas.find(r => r.id === query.get("rubrica"));
    if (!sel) {
      return `<div class="pq"><div class="pq-nao-imprime">
        ${cabecalho("rubricas", "Critérios claros em 4 níveis, para avaliar sem achismo e mostrar ao aluno onde ele está e qual é o próximo passo.")}
        <div class="pq-grade">${d.rubricas.map(r => `
          <article class="pq-card">
            <div class="pq-tags">
              <span class="pq-tag pq-tag-azul">${esc(r.materia)}</span>
              <span class="pq-tag pq-tag-rosa">${esc(ETAPA[r.etapa] || r.etapa)}</span>
              <span class="pq-tag pq-tag-amarelo">${r.criterios.length} critérios</span>
            </div>
            <h3>${esc(r.titulo)}</h3>
            <p>${r.criterios.map(c => esc(c.nome)).join(" · ")}</p>
            <p><a class="pq-btn pq-btn-sm pq-btn-vermelho" href="#/avaliacao?aba=rubricas&rubrica=${esc(r.id)}">Ver, imprimir e copiar</a></p>
          </article>`).join("")}</div>
      </div></div>`;
    }
    return `<div class="pq">
      <div class="pq-nao-imprime">
        ${cabecalho("rubricas", "Rubrica selecionada: imprima para usar na correção ou copie o texto para o seu planejamento.")}
        <p>
          <button class="pq-btn pq-btn-sm pq-btn-vermelho" data-av-print-rubrica>Imprimir rubrica</button>
          <button class="pq-btn pq-btn-sm pq-btn-amarelo" data-av-copy-rubrica="${esc(sel.id)}" style="margin-left:6px">Copiar rubrica em texto</button>
          <a class="pq-btn pq-btn-sm" href="#/avaliacao?aba=rubricas" style="margin-left:6px">Voltar às rubricas</a>
        </p>
        ${sel.criterios.map(c => `<article class="pq-card">
          <h3>${esc(c.nome)}</h3>
          <ol>${c.niveis.map((n, i) => `<li><b>Nível ${i + 1}:</b> ${esc(n)}</li>`).join("")}</ol>
        </article>`).join("")}
      </div>
      <article class="pq-folha" aria-label="Rubrica imprimível: ${esc(sel.titulo)}">
        <div class="pq-folha-topo">
          <div><b>Rubrica de avaliação</b><br><small>${esc(sel.materia)}</small></div>
          <span class="pq-tag pq-tag-amarelo">${esc(ETAPA[sel.etapa] || sel.etapa)}</span>
        </div>
        <h1>${esc(sel.titulo)}</h1>
        <p>Aluno(a): ________________________________________ Turma: __________ Data: ____/____/________</p>
        <div class="pq-folha-corpo pq-corpo-html">
          ${sel.criterios.map(c => `<h2>${esc(c.nome)}</h2>
            <ol>${c.niveis.map((n, i) => `<li><b>Nível ${i + 1}:</b> ${esc(n)}</li>`).join("")}</ol>`).join("")}
        </div>
        <div class="pq-folha-atividade"><h2>Devolutiva</h2>
          <p>Um ponto forte: _______________________________________________________________</p>
          <p>Próximo passo: _______________________________________________________________</p>
        </div>
        <div class="pq-folha-rodape"><span>Nível 1 = inicial · Nível 4 = avançado</span></div>
      </article>
    </div>`;
  }

  // ---------- Recuperação ----------
  function viewRecuperacao(query) {
    const d = dados();
    const etapa = query.get("etapa") || "";
    const lista = d.recuperacao.filter(r => !etapa || r.etapa === etapa);
    const chip = (v, r) => {
      const n = d.recuperacao.filter(x => x.etapa === v).length;
      return `<button class="pq-chip" data-av-filtro="etapa:${v}" aria-pressed="${etapa === v}">${r} <small>(${n})</small></button>`;
    };
    return `<div class="pq"><div class="pq-nao-imprime">
      ${cabecalho("recuperacao", "Modelos prontos para copiar, trocar os trechos entre colchetes e usar: plano paralelo, roteiro do aluno, comunicado à família e relatórios.")}
      <div class="pq-filtros"><span class="pq-rotulo">Etapa</span>
        <button class="pq-chip" data-av-filtro="etapa:" aria-pressed="${!etapa}">Todas</button>
        ${chip("fi", "Fund. I")}${chip("fii", "Fund. II")}${chip("em", "Médio")}
      </div>
      <p class="pq-contagem">${lista.length} de ${d.recuperacao.length} modelo(s) — você pode editar o texto na caixa antes de copiar.</p>
      ${lista.length ? lista.map(r => `<article class="pq-card">
        <div class="pq-tags">
          <span class="pq-tag pq-tag-rosa">${esc(ETAPA[r.etapa] || r.etapa)}</span>
          <span class="pq-tag pq-tag-amarelo">Modelo copiável</span>
        </div>
        <h3>${esc(r.titulo)}</h3>
        <textarea class="pq-textarea" id="av-rec-${esc(r.id)}" rows="12" aria-label="Texto do modelo ${esc(r.titulo)}">${esc(r.texto)}</textarea>
        <p><button class="pq-btn pq-btn-sm pq-btn-vermelho" data-av-copy-textarea="av-rec-${esc(r.id)}">Copiar modelo</button></p>
      </article>`).join("")
      : `<div class="pq-vazio"><b>Nenhum modelo nessa etapa.</b><br><br><a class="pq-btn pq-btn-vermelho" href="#/avaliacao?aba=recuperacao">Ver todos os modelos</a></div>`}
    </div></div>`;
  }

  // ---------- Frases ----------
  function viewFrases(query) {
    const d = dados();
    const q = query.get("q") || "";
    const termo = norm(q).trim();
    const filtra = arr => termo ? arr.filter(f => norm(f).includes(termo)) : arr;
    const conselho = filtra(d.frases.conselho);
    const relatorios = filtra(d.frases.relatorios);
    const bloco = (titulo, arr, total) => `
      <h2>${titulo} <small>(${arr.length} de ${total})</small></h2>
      ${arr.length ? `<div class="pq-grade">${arr.map(f => `<article class="pq-card">
          <p>${esc(f)}</p>
          <p><button class="pq-btn pq-btn-sm pq-btn-amarelo" data-av-copy="${esc(f)}">Copiar frase</button></p>
        </article>`).join("")}</div>`
      : `<div class="pq-vazio">Nenhuma frase com “${esc(q)}” aqui. Tente outra palavra.</div>`}`;
    return `<div class="pq"><div class="pq-nao-imprime">
      ${cabecalho("frases", "Frases respeitosas e baseadas em evidência para conselho de classe e relatórios. Busque por palavra e copie com um clique; troque [nome] e os trechos entre colchetes.")}
      <form class="pq-busca" id="av-frases-busca">
        <input type="search" id="av-frases-q" placeholder="Buscar frase (ex.: leitura, autonomia, família)" value="${esc(q)}" aria-label="Buscar nas frases prontas">
        <button type="submit">Buscar</button>
      </form>
      ${q ? `<p class="pq-contagem">Busca por “${esc(q)}” <a class="pq-btn pq-btn-sm" href="#/avaliacao?aba=frases" style="margin-left:6px">Limpar busca</a></p>` : ""}
      ${bloco("Para o conselho de classe", conselho, d.frases.conselho.length)}
      ${bloco("Para relatórios e devolutivas à família", relatorios, d.frases.relatorios.length)}
    </div></div>`;
  }

  // ---------- Bind ----------
  function atualizaMontadaNaTela() {
    const folhas = document.getElementById("av-folhas");
    if (folhas) folhas.innerHTML = folhaQuestoes();
    const painel = document.getElementById("av-painel-montada");
    if (painel) {
      const tmp = document.createElement("div");
      tmp.innerHTML = painelMontada();
      painel.replaceWith(tmp.firstElementChild);
    }
    bindMontada(document);
    const ids = montada().ids;
    document.querySelectorAll("[data-av-toggle]").forEach(b => {
      const dentro = ids.includes(b.getAttribute("data-av-toggle"));
      b.setAttribute("aria-pressed", dentro);
      b.textContent = dentro ? "Na avaliação ✓ (tocar para tirar)" : "Adicionar à avaliação";
      b.className = "pq-btn pq-btn-sm " + (dentro ? "pq-btn-amarelo" : "pq-btn-vermelho");
    });
  }
  function bindMontada(raiz) {
    (raiz || document).querySelectorAll("[data-av-print]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => {
        const tipo = b.getAttribute("data-av-print");
        if (!questoesMontadas().length) { toast("Adicione pelo menos uma questão primeiro."); return; }
        if (tipo === "questoes") imprimir("av-folha-gabarito");
        else if (tipo === "gabarito") imprimir("av-folha-questoes");
        else imprimir(null);
      });
    });
    (raiz || document).querySelectorAll("[data-av-limpar]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => {
        const m = montada(); m.ids = []; salvaMontada(m);
        atualizaMontadaNaTela();
        toast("Montagem limpa. Comece de novo quando quiser.");
      });
    });
    const form = document.getElementById("av-titulo-form");
    if (form && !form._avBound) {
      form._avBound = true;
      form.addEventListener("submit", e => {
        e.preventDefault();
        const m = montada();
        m.titulo = document.getElementById("av-titulo").value.trim();
        salvaMontada(m);
        atualizaMontadaNaTela();
        toast(m.titulo ? "Título aplicado à folha. ✓" : "Título removido.");
      });
    }
  }
  function bind(query, arg) {
    const aba = query.get("aba") || "questoes";
    // filtros por chip (etapa) preservando os demais parâmetros da aba
    document.querySelectorAll("[data-av-filtro]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => {
        const bruto = b.getAttribute("data-av-filtro");
        const i = bruto.indexOf(":");
        const campo = bruto.slice(0, i), valor = bruto.slice(i + 1);
        const params = new URLSearchParams();
        params.set("aba", aba);
        ["materia", "etapa", "ano"].forEach(k => {
          const v = k === campo ? valor : (query.get(k) || "");
          if (v) params.set(k, v);
        });
        location.hash = "#/avaliacao?" + params.toString();
      });
    });
    document.querySelectorAll("[data-av-select]").forEach(sel => {
      if (sel._avBound) return; sel._avBound = true;
      sel.addEventListener("change", () => {
        const campo = sel.getAttribute("data-av-select");
        const params = new URLSearchParams();
        params.set("aba", "questoes");
        ["materia", "etapa", "ano"].forEach(k => {
          let v = k === campo ? sel.value : (query.get(k) || "");
          if (campo === "materia" && k === "ano") v = ""; // anos mudam com a matéria
          if (v) params.set(k, v);
        });
        location.hash = "#/avaliacao?" + params.toString();
      });
    });
    document.querySelectorAll("[data-av-toggle]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-av-toggle");
        const m = montada();
        if (m.ids.includes(id)) m.ids = m.ids.filter(x => x !== id);
        else m.ids.push(id);
        salvaMontada(m);
        atualizaMontadaNaTela();
        toast(m.ids.includes(id)
          ? "Questão adicionada (" + m.ids.length + " na avaliação). ✓"
          : "Questão retirada (" + m.ids.length + " na avaliação).");
      });
    });
    document.querySelectorAll("[data-av-add-filtradas]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => {
        const novos = b.getAttribute("data-av-add-filtradas").split(",").filter(Boolean);
        const m = montada();
        novos.forEach(id => { if (!m.ids.includes(id)) m.ids.push(id); });
        salvaMontada(m);
        atualizaMontadaNaTela();
        toast(m.ids.length + " questão(ões) na avaliação. ✓");
      });
    });
    document.querySelectorAll("[data-av-copy]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => copyText(b.getAttribute("data-av-copy"), "Frase copiada! ✓"));
    });
    document.querySelectorAll("[data-av-copy-textarea]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => {
        const ta = document.getElementById(b.getAttribute("data-av-copy-textarea"));
        if (ta) copyText(ta.value, "Modelo copiado! Troque os trechos entre colchetes. ✓");
      });
    });
    document.querySelectorAll("[data-av-copy-rubrica]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => {
        const r = dados().rubricas.find(x => x.id === b.getAttribute("data-av-copy-rubrica"));
        if (r) copyText(rubricaTexto(r), "Rubrica copiada! ✓");
      });
    });
    document.querySelectorAll("[data-av-print-rubrica]").forEach(b => {
      if (b._avBound) return; b._avBound = true;
      b.addEventListener("click", () => imprimir(null));
    });
    const busca = document.getElementById("av-frases-busca");
    if (busca && !busca._avBound) {
      busca._avBound = true;
      busca.addEventListener("submit", e => {
        e.preventDefault();
        const v = document.getElementById("av-frases-q").value.trim();
        location.hash = "#/avaliacao?aba=frases" + (v ? "&q=" + encodeURIComponent(v) : "");
      });
    }
    bindMontada(document);
  }

  window.PACK_VIEWS.avaliacao = {
    view(query, arg) {
      const aba = query.get("aba") || arg || "questoes";
      if (aba === "rubricas") return viewRubricas(query);
      if (aba === "recuperacao") return viewRecuperacao(query);
      if (aba === "frases") return viewFrases(query);
      return viewQuestoes(query);
    },
    bind
  };
})();
