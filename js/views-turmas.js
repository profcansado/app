// App Professor Cansado — Minhas turmas, coleções próprias e exportar aula.
// Rota #/turmas (integrada pelo coordenador via window.PACK_VIEWS.turmas).
// Só classes CSS já existentes; nenhum CSS novo. Chaves novas deste módulo:
// "pq-turmas" e "pq-colecoes". Favoritos/recentes existentes são só lidos
// ("pq-favoritos" / "pq-recentes", itens {tipo, id}) — nunca alterados.
(function () {
  "use strict";
  window.PACK_VIEWS = window.PACK_VIEWS || {};

  const LS_TURMAS = "pq-turmas";
  const LS_COLECOES = "pq-colecoes";
  const LS_FAV = "pq-favoritos";
  const LS_REC = "pq-recentes";
  const ETAPA = { fi: "Fundamental I", fii: "Fundamental II", em: "Ensino Médio" };
  const TIPO_ROTULO = {
    dinamica: "Dinâmica", texto: "Texto A4", sequencia: "Sequência",
    questao: "Questão", avaliacao: "Avaliação", rubrica: "Rubrica",
    gestao: "Gestão", enem: "ENEM"
  };

  // Estado só de tela (nada disso vai para o localStorage).
  let ultimaQuery = null;
  let ultimoArg = null;
  let editandoTurmaId = null;
  let ultimaFolhaTexto = "";

  // ---------- helpers próprios (mesmo padrão de parque.js) ----------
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
  function lsGet(k) {
    try { const v = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch (e) { toast("Não consegui salvar neste aparelho (armazenamento cheio ou bloqueado)."); return false; }
  }
  function uid(prefixo) {
    return prefixo + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  }
  function qget(query, nome) {
    if (!query) return "";
    if (typeof query.get === "function") return query.get(nome) || "";
    return query[nome] || "";
  }
  // Determinístico por data + turma: a recomendação do dia é a mesma o dia
  // inteiro para aquela turma, e muda de turma para turma e de dia para dia.
  function hashTexto(s) {
    let h = 2166136261;
    const str = String(s || "");
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h);
  }
  function chaveHoje() {
    const d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function dataHoje() {
    try { return new Date().toLocaleDateString("pt-BR"); } catch (e) { return chaveHoje(); }
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  // ---------- dados do acervo (leitura, com fallback gracioso) ----------
  function parque() { return window.PACK_PARQUE || {}; }
  function dinamicas() { return Array.isArray(parque().dinamicas) ? parque().dinamicas : []; }
  function textos() { return Array.isArray(parque().textos) ? parque().textos : []; }
  function materiasSugeridas() {
    const base = ["Arte", "Língua Portuguesa", "Matemática", "Ciências", "Biologia",
      "Geografia", "História", "Língua Inglesa", "Química", "Física", "Sociologia",
      "Filosofia", "Educação Física", "Ensino Religioso", "Projeto de Vida"];
    const doAcervo = textos().map(t => t.materia).filter(Boolean);
    return [...new Set(base.concat(doAcervo))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }
  // Resolve um item {tipo,id} para título/link/resumo/diário. Dinâmica e
  // texto vêm do parque; outros tipos (sequência, avaliação, gestão, ENEM)
  // são procurados nos globais PACK_* das áreas novas, se já existirem.
  function buscarGenerico(id) {
    const vistos = new Set();
    function anda(valor, profundidade) {
      if (!valor || typeof valor !== "object" || profundidade > 3 || vistos.has(valor)) return null;
      vistos.add(valor);
      if (Array.isArray(valor)) {
        for (const item of valor) {
          if (item && typeof item === "object" && item.id === id) return item;
        }
        for (const item of valor) { const r = anda(item, profundidade + 1); if (r) return r; }
        return null;
      }
      for (const k of Object.keys(valor)) { const r = anda(valor[k], profundidade + 1); if (r) return r; }
      return null;
    }
    for (const nome of Object.keys(window)) {
      if (nome.indexOf("PACK_") !== 0 || nome === "PACK_PARQUE" || nome === "PACK_VIEWS") continue;
      const r = anda(window[nome], 0);
      if (r) return r;
    }
    return null;
  }
  function linkDoItem(tipo, id) {
    if (tipo === "dinamica") return "#/dinamicas?destaque=" + encodeURIComponent(id);
    if (tipo === "texto") return "#/texto/" + encodeURIComponent(id);
    if (tipo === "sequencia") return "#/sequencias?destaque=" + encodeURIComponent(id);
    if (tipo === "questao" || tipo === "avaliacao" || tipo === "rubrica") return "#/avaliacao";
    if (tipo === "gestao") return "#/gestao";
    if (tipo === "enem") return "#/enem";
    return "";
  }
  function resolverItem(item) {
    const tipo = (item && item.tipo) || "";
    const id = (item && item.id) || "";
    let dado = null;
    if (tipo === "dinamica") dado = dinamicas().find(d => d.id === id) || null;
    else if (tipo === "texto") dado = textos().find(t => t.id === id) || null;
    else dado = buscarGenerico(id);
    if (!dado) {
      return { tipo, id, dado: null, titulo: id || "(item sem identificação)",
        resumo: "", diario: "", detalhe: "", link: linkDoItem(tipo, id), resolvido: false };
    }
    const detalhe = tipo === "dinamica"
      ? [dado.tempoMin ? dado.tempoMin + " min" : "", dado.materiais ? "materiais: " + dado.materiais : ""].filter(Boolean).join(" · ")
      : tipo === "texto"
        ? [dado.autor, dado.materia].filter(Boolean).join(" · ")
        : [dado.materia, dado.etapa ? ETAPA[dado.etapa] || dado.etapa : ""].filter(Boolean).join(" · ");
    return {
      tipo, id, dado, resolvido: true,
      titulo: dado.titulo || dado.nome || dado.title || id,
      resumo: dado.resumo || dado.chamada || dado.descricao || dado.objetivo || "",
      diario: dado.diario || "",
      detalhe, link: linkDoItem(tipo, id)
    };
  }
  // Favoritos + recentes existentes, sem repetir, com a origem de cada um.
  function itensSalvos() {
    const vistos = new Set();
    const saida = [];
    [["favorito", lsGet(LS_FAV)], ["recente", lsGet(LS_REC)]].forEach(([origem, lista]) => {
      lista.forEach(x => {
        if (!x || !x.tipo || !x.id) return;
        const chave = x.tipo + ":" + x.id;
        if (vistos.has(chave)) return;
        vistos.add(chave);
        saida.push({ tipo: x.tipo, id: x.id, origem });
      });
    });
    return saida;
  }

  // ---------- turmas e coleções (chaves novas) ----------
  function turmas() { return lsGet(LS_TURMAS).filter(t => t && t.id && t.nome); }
  function colecoes() {
    return lsGet(LS_COLECOES).filter(c => c && c.id && c.nome)
      .map(c => Object.assign({}, c, { itens: Array.isArray(c.itens) ? c.itens : [] }));
  }
  function recomendacaoDoDia(turma) {
    const etapa = turma.etapa || "";
    let dins = dinamicas().filter(d => !etapa || (d.etapas || []).includes(etapa));
    if (!dins.length) dins = dinamicas().slice();
    let texs = textos().filter(t =>
      (!etapa || (t.etapas || []).includes(etapa)) &&
      (!turma.materia || norm(t.materia) === norm(turma.materia)));
    if (!texs.length) texs = textos().filter(t => !etapa || (t.etapas || []).includes(etapa));
    if (!texs.length) texs = textos().slice();
    const semente = chaveHoje() + "|" + turma.id + "|" + turma.nome + "|" + etapa;
    return {
      dinamica: dins.length ? dins[hashTexto(semente + "|dinamica") % dins.length] : null,
      texto: texs.length ? texs[hashTexto(semente + "|texto") % texs.length] : null
    };
  }

  // ---------- folha imprimível / exportar (impressão é o PDF) ----------
  function textoDoPlano(titulo, turma, itens) {
    const linhas = [titulo, dataHoje()];
    if (turma) {
      linhas.push("Turma: " + turma.nome +
        (turma.ano ? " (" + turma.ano + ")" : "") +
        " · " + (ETAPA[turma.etapa] || turma.etapa || "") +
        (turma.materia ? " · " + turma.materia : ""));
    }
    linhas.push("");
    itens.forEach((item, i) => {
      const r = resolverItem(item);
      linhas.push((i + 1) + ". [" + (TIPO_ROTULO[r.tipo] || r.tipo || "Item") + "] " + r.titulo +
        (r.detalhe ? " (" + r.detalhe + ")" : ""));
      if (r.resumo) linhas.push("   " + r.resumo);
      if (r.diario) linhas.push("   Diário: " + r.diario);
      if (!r.resolvido) linhas.push("   (item salvo, mas não encontrado no acervo atual)");
    });
    return linhas.join("\n");
  }
  function gerarFolha(titulo, turma, itens) {
    const alvo = document.getElementById("pq-folha-exportacao");
    if (!alvo) return false;
    ultimaFolhaTexto = textoDoPlano(titulo, turma, itens);
    alvo.innerHTML = `
      <div class="pq-filtros pq-nao-imprime">
        <span class="pq-rotulo">Folha gerada</span>
        <button type="button" class="pq-btn pq-btn-vermelho" id="pq-folha-imprimir">Imprimir / salvar PDF</button>
        <button type="button" class="pq-btn pq-btn-amarelo" id="pq-folha-copiar">Copiar em texto</button>
        <button type="button" class="pq-btn" id="pq-folha-fechar">Fechar folha</button>
      </div>
      <article class="card" aria-label="Folha imprimível: ${esc(titulo)}">
        <p class="pq-rotulo">Plano de aula · ${esc(dataHoje())}</p>
        <h3>${esc(titulo)}</h3>
        ${turma ? `<div class="pq-tags">
          <span class="pq-tag pq-tag-azul">${esc(turma.nome)}${turma.ano ? " · " + esc(turma.ano) : ""}</span>
          <span class="pq-tag pq-tag-amarelo">${esc(ETAPA[turma.etapa] || turma.etapa || "")}</span>
          ${turma.materia ? `<span class="pq-tag pq-tag-rosa">${esc(turma.materia)}</span>` : ""}
        </div>` : ""}
        ${itens.length ? `<ol>${itens.map(item => {
          const r = resolverItem(item);
          return `<li>
            <p><b>${esc(r.titulo)}</b>
            <span class="pq-tag pq-tag-azul">${esc(TIPO_ROTULO[r.tipo] || r.tipo || "Item")}</span>
            ${r.detalhe ? `<span class="pq-tag pq-tag-amarelo">${esc(r.detalhe)}</span>` : ""}</p>
            ${r.resumo ? `<p>${esc(r.resumo)}</p>` : ""}
            ${r.diario ? `<p><b>Diário:</b> ${esc(r.diario)}</p>` : ""}
            ${r.resolvido ? "" : `<p>Item salvo, mas não encontrado no acervo atual — confira se ele ainda existe neste acervo.</p>`}
          </li>`;
        }).join("")}</ol>`
        : `<p>Nenhum item nesta folha ainda — adicione itens à coleção e gere de novo.</p>`}
        <p class="pq-contagem pq-nao-imprime">Para guardar em PDF, use “Imprimir / salvar PDF” e escolha “Salvar como PDF”.</p>
      </article>`;
    const imprimir = document.getElementById("pq-folha-imprimir");
    if (imprimir) imprimir.addEventListener("click", imprimirFolha);
    const copiar = document.getElementById("pq-folha-copiar");
    if (copiar) copiar.addEventListener("click", () => copyText(ultimaFolhaTexto, "Plano copiado em texto! ✓"));
    const fechar = document.getElementById("pq-folha-fechar");
    if (fechar) fechar.addEventListener("click", () => { alvo.innerHTML = ""; ultimaFolhaTexto = ""; });
    alvo.scrollIntoView({ block: "start" });
    return true;
  }
  function imprimirFolha() {
    const tituloAntes = document.title;
    const h3 = document.querySelector("#pq-folha-exportacao article h3");
    if (h3) document.title = h3.textContent.trim();
    document.body.classList.add("pq-imprimindo");
    const limpa = () => {
      document.body.classList.remove("pq-imprimindo");
      document.title = tituloAntes;
      window.removeEventListener("afterprint", limpa);
    };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 1500);
  }

  // ---------- HTML das seções ----------
  function miniItem(item, origem) {
    const r = resolverItem(item);
    const rotulo = (TIPO_ROTULO[r.tipo] || r.tipo || "Item") + (origem ? " · " + origem : "");
    const dentro = `<span class="pq-tag ${r.tipo === "texto" ? "pq-tag-amarelo" : "pq-tag-rosa"}">${esc(rotulo)}</span>
      <b>${esc(r.titulo)}</b>${r.detalhe ? `<small>${esc(r.detalhe)}</small>` : ""}`;
    return r.link
      ? `<a class="pq-mini" href="${esc(r.link)}">${dentro}</a>`
      : `<span class="pq-mini">${dentro}</span>`;
  }
  function cardTurma(turma) {
    const rec = recomendacaoDoDia(turma);
    const materiaQs = turma.materia ? "materia=" + encodeURIComponent(turma.materia) + "&" : "";
    return `<article class="pq-card" aria-label="Turma ${esc(turma.nome)}">
      <div class="pq-tags">
        <span class="pq-tag pq-tag-azul">${esc(ETAPA[turma.etapa] || turma.etapa || "Etapa não informada")}</span>
        ${turma.materia ? `<span class="pq-tag pq-tag-amarelo">${esc(turma.materia)}</span>` : ""}
        ${turma.ano ? `<span class="pq-tag pq-tag-rosa">${esc(turma.ano)}</span>` : ""}
      </div>
      <h3>${esc(turma.nome)}</h3>
      ${(Array.isArray(turma.horarios) && turma.horarios.length)
        ? `<p class="pq-rotulo">Na sua semana: ${turma.horarios.slice().sort((x, y) => x.dia - y.dia || String(x.hora).localeCompare(String(y.hora))).map(h => ["", "seg", "ter", "qua", "qui", "sex", "sáb"][h.dia] + " " + esc(h.hora)).join(" · ")}</p>`
        : `<p class="pq-rotulo">Sem horário na grade — <a href="#/semana">colocar na sua semana</a></p>`}
      <p class="pq-rotulo">Atalhos desta turma</p>
      <div class="pq-filtros">
        <a class="pq-btn" href="#/dinamicas?etapa=${esc(turma.etapa || "")}">Dinâmicas da etapa</a>
        <a class="pq-btn" href="#/biblioteca?${materiaQs}etapa=${esc(turma.etapa || "")}">Textos da matéria</a>
        <a class="pq-btn" href="#/sequencias?etapa=${esc(turma.etapa || "")}">Sequências</a>
        <a class="pq-btn" href="#/avaliacao">Avaliação</a>
        <a class="pq-btn" href="#/gestao">Gestão</a>
        ${turma.materia ? `<a class="pq-btn" href="#/busca?q=${encodeURIComponent(turma.materia)}">Planejamentos de ${esc(turma.materia)}</a>` : ""}
      </div>
      <p class="pq-rotulo">Recomendação de hoje para esta turma</p>
      ${(rec.dinamica || rec.texto)
        ? `<div class="pq-minis">
            ${rec.dinamica ? miniItem({ tipo: "dinamica", id: rec.dinamica.id }) : ""}
            ${rec.texto ? miniItem({ tipo: "texto", id: rec.texto.id }) : ""}
          </div>`
        : `<p>O acervo de dinâmicas e textos ainda não carregou nesta tela — abra Dinâmicas ou a Biblioteca Viva e volte aqui.</p>`}
      <div class="pq-filtros">
        <button type="button" class="pq-btn pq-btn-vermelho" data-turma-exportar="${esc(turma.id)}">Exportar aula de hoje</button>
        <button type="button" class="pq-btn" data-turma-editar="${esc(turma.id)}" aria-pressed="${editandoTurmaId === turma.id}">Editar</button>
        <button type="button" class="pq-btn" data-turma-excluir="${esc(turma.id)}">Excluir turma</button>
      </div>
    </article>`;
  }
  function secaoTurmas() {
    const lista = turmas();
    const editando = lista.find(t => t.id === editandoTurmaId) || null;
    return `<section aria-label="Minhas turmas">
      <div class="pq-cab"><h1>Minhas turmas</h1>
      <p>Cadastre suas turmas uma vez: o app passa a abrir dinâmicas, textos e sequências já filtrados para cada uma — e sugere a ideia do dia para ela. Tudo fica salvo neste aparelho.</p></div>
      <form id="pq-form-turma" class="card">
        <p class="pq-rotulo">${editando ? "Editando turma" : "Nova turma"}</p>
        <div class="pq-form-linha">
          <label for="pq-turma-nome">Nome da turma
            <input class="pq-select" id="pq-turma-nome" name="nome" type="text" required maxlength="60"
              placeholder="Ex.: 7º B da manhã" value="${editando ? esc(editando.nome) : ""}"></label>
          <label for="pq-turma-etapa">Etapa
            <select class="pq-select" id="pq-turma-etapa" name="etapa" required>
              ${Object.keys(ETAPA).map(e =>
                `<option value="${e}"${editando && editando.etapa === e ? " selected" : ""}>${ETAPA[e]}</option>`).join("")}
            </select></label>
          <label for="pq-turma-materia">Matéria
            <input class="pq-select" id="pq-turma-materia" name="materia" type="text" maxlength="60"
              list="pq-materias-sugeridas" placeholder="Ex.: Arte" value="${editando ? esc(editando.materia || "") : ""}"></label>
          <label for="pq-turma-ano">Ano / série
            <input class="pq-select" id="pq-turma-ano" name="ano" type="text" maxlength="30"
              placeholder="Ex.: 7º ano" value="${editando ? esc(editando.ano || "") : ""}"></label>
        </div>
        <datalist id="pq-materias-sugeridas">${materiasSugeridas().map(m => `<option value="${esc(m)}"></option>`).join("")}</datalist>
        <div class="pq-filtros">
          <button type="submit" class="pq-btn pq-btn-vermelho">${editando ? "Salvar alterações" : "Adicionar turma"}</button>
          ${editando ? `<button type="button" class="pq-btn" id="pq-turma-cancelar">Cancelar edição</button>` : ""}
        </div>
      </form>
      <p class="pq-contagem">${lista.length} turma(s) cadastrada(s) neste aparelho.</p>
      ${lista.length
        ? `<div class="pq-grade">${lista.map(cardTurma).join("")}</div>`
        : `<div class="pq-vazio"><b>Nenhuma turma cadastrada ainda.</b><br>
           Preencha o formulário acima (nome, etapa, matéria e ano) e toque em “Adicionar turma”.
           Depois, cada turma ganha atalhos filtrados e uma recomendação nova a cada dia.</div>`}
    </section>`;
  }
  function cardColecao(colecao, salvos) {
    const naColecao = new Set(colecao.itens.map(x => x.tipo + ":" + x.id));
    return `<article class="pq-card" aria-label="Coleção ${esc(colecao.nome)}">
      <div class="pq-tags"><span class="pq-tag pq-tag-rosa">Coleção própria</span>
      <span class="pq-tag pq-tag-azul">${colecao.itens.length} item(ns)</span></div>
      <h3>${esc(colecao.nome)}</h3>
      ${colecao.itens.length
        ? `<div class="pq-minis">${colecao.itens.map(item => miniItem(item)).join("")}</div>`
        : `<p>Coleção vazia por enquanto. Abra “Adicionar dos favoritos e recentes” aqui embaixo e toque nos itens que entram nela.</p>`}
      <details>
        <summary>Adicionar dos favoritos e recentes</summary>
        ${salvos.length
          ? `<p>Toque para colocar ou tirar da coleção. Favoritos e recentes vêm das telas de dinâmicas e textos — aqui a gente só organiza.</p>
             <div class="pq-filtros">${salvos.map(item => {
               const dentro = naColecao.has(item.tipo + ":" + item.id);
               const r = resolverItem(item);
               return `<button type="button" class="pq-chip" aria-pressed="${dentro}"
                 data-colecao-alternar="${esc(colecao.id)}" data-item-tipo="${esc(item.tipo)}" data-item-id="${esc(item.id)}"
                 aria-label="${dentro ? "Tirar" : "Adicionar"} “${esc(r.titulo)}” ${dentro ? "da" : "à"} coleção ${esc(colecao.nome)}">
                 ${dentro ? "✓ " : "+ "}${esc(r.titulo)} <small>(${esc(TIPO_ROTULO[item.tipo] || item.tipo)} · ${esc(item.origem)})</small></button>`;
             }).join("")}</div>`
          : `<p>Você ainda não tem favoritos nem itens recentes. Nas telas de dinâmicas e textos, toque em “♡ Salvar” — ou só abra um item — e ele aparece aqui para entrar na coleção.</p>`}
      </details>
      <div class="pq-filtros">
        <button type="button" class="pq-btn pq-btn-vermelho" data-colecao-imprimir="${esc(colecao.id)}">Imprimir / exportar plano</button>
        <button type="button" class="pq-btn pq-btn-amarelo" data-colecao-copiar="${esc(colecao.id)}">Copiar lista em texto</button>
        <button type="button" class="pq-btn" data-colecao-excluir="${esc(colecao.id)}">Excluir coleção</button>
      </div>
    </article>`;
  }
  function secaoColecoes() {
    const lista = colecoes();
    const salvos = itensSalvos();
    return `<section aria-label="Minhas coleções">
      <div class="pq-cab"><h1>Minhas coleções</h1>
      <p>Junte favoritos e itens recentes em coleções suas — “Semana da revisão”, “Aulas de sexta” — e imprima a coleção inteira como plano. As coleções ficam salvas neste aparelho; seus favoritos não são alterados.</p></div>
      <form id="pq-form-colecao" class="pq-busca">
        <input id="pq-colecao-nome" name="nome" type="text" required maxlength="60"
          placeholder="Nome da coleção: ex.: Semana da revisão" aria-label="Nome da nova coleção">
        <button type="submit">Criar coleção</button>
      </form>
      <p class="pq-contagem">${lista.length} coleção(ões) · ${salvos.length} item(ns) em favoritos e recentes para organizar.</p>
      ${lista.length
        ? `<div class="pq-grade">${lista.map(c => cardColecao(c, salvos)).join("")}</div>`
        : `<div class="pq-vazio"><b>Nenhuma coleção ainda.</b><br>
           Dê um nome aqui em cima e toque em “Criar coleção”. Depois adicione itens dos seus
           favoritos e recentes — e imprima tudo como plano quando for aplicar.</div>`}
    </section>`;
  }
  function secaoExportar() {
    const listaColecoes = colecoes();
    const listaTurmas = turmas();
    const salvos = itensSalvos();
    const favs = lsGet(LS_FAV).filter(x => x && x.tipo && x.id);
    const recs = lsGet(LS_REC).filter(x => x && x.tipo && x.id);
    const colecaoPedida = qget(ultimaQuery, "colecao");
    const turmaPedida = qget(ultimaQuery, "turma");
    return `<section aria-label="Exportar aula montada">
      <div class="pq-cab"><h1>Exportar aula montada</h1>
      <p>Escolha uma coleção (ou seus favoritos/recentes), a turma se quiser, e gere uma folha limpa com título, resumo e texto do diário de cada item. Imprimir é o PDF: na janela de impressão, escolha “Salvar como PDF”.</p></div>
      <form id="pq-form-exportar" class="card">
        <div class="pq-form-linha">
          <label for="pq-exportar-fonte">O que entra na folha
            <select class="pq-select" id="pq-exportar-fonte" name="fonte" required>
              ${listaColecoes.map(c =>
                `<option value="colecao:${esc(c.id)}"${colecaoPedida === c.id ? " selected" : ""}>Coleção: ${esc(c.nome)} (${c.itens.length} item(ns))</option>`).join("")}
              <option value="favoritos" ${!listaColecoes.length ? "selected" : ""}>Meus favoritos (${favs.length} item(ns))</option>
              <option value="recentes">Vistos por último (${recs.length} item(ns))</option>
            </select></label>
          <label for="pq-exportar-turma">Turma (opcional)
            <select class="pq-select" id="pq-exportar-turma" name="turma">
              <option value="">Sem turma específica</option>
              ${listaTurmas.map(t =>
                `<option value="${esc(t.id)}"${turmaPedida === t.id ? " selected" : ""}>${esc(t.nome)}${t.ano ? " · " + esc(t.ano) : ""}</option>`).join("")}
            </select></label>
          <label for="pq-exportar-titulo">Título da folha
            <input class="pq-select" id="pq-exportar-titulo" name="titulo" type="text" maxlength="90"
              placeholder="Ex.: Plano de sexta — revisão"></label>
        </div>
        ${salvos.length || listaColecoes.length
          ? `<div class="pq-filtros">
              <button type="submit" class="pq-btn pq-btn-vermelho">Gerar folha e imprimir / PDF</button>
              <button type="button" class="pq-btn pq-btn-amarelo" id="pq-exportar-previa">Só gerar a folha (prévia)</button>
            </div>`
          : `<div class="pq-vazio"><b>Ainda não há o que exportar.</b><br>
             Salve favoritos nas telas de dinâmicas e textos (botão “♡ Salvar”), monte uma coleção
             aqui em cima e volte: a folha sai com resumo e diário de cada item.</div>`}
      </form>
    </section>`;
  }
  function conteudo() {
    return `<div class="pq-nao-imprime">
      ${secaoTurmas()}
      ${secaoColecoes()}
      ${secaoExportar()}
    </div>
    <div id="pq-folha-exportacao"></div>`;
  }
  function rerender(focoId) {
    const raiz = document.getElementById("pq-turmas-raiz");
    if (!raiz) return;
    raiz.innerHTML = conteudo();
    ligar();
    if (focoId) {
      const el = document.getElementById(focoId);
      if (el) el.focus();
    }
  }

  // ---------- ações ----------
  function ligar() {
    const formTurma = document.getElementById("pq-form-turma");
    if (formTurma) formTurma.addEventListener("submit", e => {
      e.preventDefault();
      const nome = document.getElementById("pq-turma-nome").value.trim();
      const etapa = document.getElementById("pq-turma-etapa").value;
      const materia = document.getElementById("pq-turma-materia").value.trim();
      const ano = document.getElementById("pq-turma-ano").value.trim();
      if (!nome) { toast("Dê um nome para a turma."); return; }
      if (!ETAPA[etapa]) { toast("Escolha a etapa da turma."); return; }
      const lista = turmas();
      if (editandoTurmaId) {
        const i = lista.findIndex(t => t.id === editandoTurmaId);
        if (i >= 0) lista[i] = Object.assign({}, lista[i], { nome, etapa, materia, ano });
        editandoTurmaId = null;
        if (lsSet(LS_TURMAS, lista)) toast("Turma atualizada. ✓");
      } else {
        lista.push({ id: uid("turma"), nome, etapa, materia, ano, criadaEm: Date.now() });
        if (lsSet(LS_TURMAS, lista)) toast("Turma adicionada: " + nome + ". ✓");
      }
      rerender("pq-turma-nome");
    });
    const cancelar = document.getElementById("pq-turma-cancelar");
    if (cancelar) cancelar.addEventListener("click", () => { editandoTurmaId = null; rerender("pq-turma-nome"); });

    document.querySelectorAll("[data-turma-editar]").forEach(b => b.addEventListener("click", () => {
      editandoTurmaId = b.getAttribute("data-turma-editar");
      rerender("pq-turma-nome");
      const form = document.getElementById("pq-form-turma");
      if (form) form.scrollIntoView({ block: "center" });
    }));
    document.querySelectorAll("[data-turma-excluir]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-turma-excluir");
      const turma = turmas().find(t => t.id === id);
      if (!turma) return;
      if (!window.confirm("Excluir a turma “" + turma.nome + "”? Favoritos e coleções não são apagados.")) return;
      if (editandoTurmaId === id) editandoTurmaId = null;
      if (lsSet(LS_TURMAS, turmas().filter(t => t.id !== id))) toast("Turma excluída.");
      rerender();
    }));
    document.querySelectorAll("[data-turma-exportar]").forEach(b => b.addEventListener("click", () => {
      const turma = turmas().find(t => t.id === b.getAttribute("data-turma-exportar"));
      if (!turma) return;
      const rec = recomendacaoDoDia(turma);
      const itens = [];
      if (rec.dinamica) itens.push({ tipo: "dinamica", id: rec.dinamica.id });
      if (rec.texto) itens.push({ tipo: "texto", id: rec.texto.id });
      if (!itens.length) { toast("O acervo ainda não carregou — abra Dinâmicas ou a Biblioteca e volte."); return; }
      if (gerarFolha("Aula de hoje — " + turma.nome, turma, itens)) imprimirFolha();
    }));

    const formColecao = document.getElementById("pq-form-colecao");
    if (formColecao) formColecao.addEventListener("submit", e => {
      e.preventDefault();
      const nome = document.getElementById("pq-colecao-nome").value.trim();
      if (!nome) { toast("Dê um nome para a coleção."); return; }
      const lista = colecoes();
      lista.push({ id: uid("colecao"), nome, itens: [], criadaEm: Date.now() });
      if (lsSet(LS_COLECOES, lista)) toast("Coleção criada: " + nome + ". Agora adicione itens nela. ✓");
      rerender("pq-colecao-nome");
    });
    document.querySelectorAll("[data-colecao-alternar]").forEach(b => b.addEventListener("click", () => {
      const colecaoId = b.getAttribute("data-colecao-alternar");
      const item = { tipo: b.getAttribute("data-item-tipo"), id: b.getAttribute("data-item-id") };
      const lista = colecoes();
      const colecao = lista.find(c => c.id === colecaoId);
      if (!colecao) return;
      const tinha = colecao.itens.some(x => x.tipo === item.tipo && x.id === item.id);
      colecao.itens = tinha
        ? colecao.itens.filter(x => !(x.tipo === item.tipo && x.id === item.id))
        : colecao.itens.concat([item]);
      if (lsSet(LS_COLECOES, lista)) {
        toast(tinha ? "Item tirado da coleção." : "Item adicionado à coleção. ✓");
      }
      rerender();
      // Reabre o painel de itens da mesma coleção para continuar organizando.
      document.querySelectorAll("[data-colecao-alternar]").forEach(x => {
        if (x.getAttribute("data-colecao-alternar") === colecaoId) {
          const det = x.closest("details");
          if (det) det.open = true;
        }
      });
    }));
    document.querySelectorAll("[data-colecao-excluir]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-colecao-excluir");
      const colecao = colecoes().find(c => c.id === id);
      if (!colecao) return;
      if (!window.confirm("Excluir a coleção “" + colecao.nome + "”? Os favoritos em si não são apagados.")) return;
      if (lsSet(LS_COLECOES, colecoes().filter(c => c.id !== id))) toast("Coleção excluída.");
      rerender();
    }));
    document.querySelectorAll("[data-colecao-imprimir]").forEach(b => b.addEventListener("click", () => {
      const colecao = colecoes().find(c => c.id === b.getAttribute("data-colecao-imprimir"));
      if (!colecao) return;
      if (!colecao.itens.length) { toast("Coleção vazia — adicione itens antes de imprimir."); return; }
      if (gerarFolha(colecao.nome, null, colecao.itens)) imprimirFolha();
    }));
    document.querySelectorAll("[data-colecao-copiar]").forEach(b => b.addEventListener("click", () => {
      const colecao = colecoes().find(c => c.id === b.getAttribute("data-colecao-copiar"));
      if (!colecao) return;
      if (!colecao.itens.length) { toast("Coleção vazia — adicione itens antes de copiar."); return; }
      copyText(textoDoPlano(colecao.nome, null, colecao.itens), "Lista da coleção copiada! ✓");
    }));

    function exportar(imprimir) {
      const fonte = document.getElementById("pq-exportar-fonte").value;
      const turmaId = document.getElementById("pq-exportar-turma").value;
      const turma = turmas().find(t => t.id === turmaId) || null;
      let itens = [], tituloPadrao = "Plano de aula";
      if (fonte.indexOf("colecao:") === 0) {
        const colecao = colecoes().find(c => c.id === fonte.slice("colecao:".length));
        if (!colecao) { toast("Coleção não encontrada — recarregue a tela."); return; }
        itens = colecao.itens; tituloPadrao = colecao.nome;
      } else if (fonte === "favoritos") {
        itens = lsGet(LS_FAV).filter(x => x && x.tipo && x.id);
        tituloPadrao = "Meus favoritos";
      } else {
        itens = lsGet(LS_REC).filter(x => x && x.tipo && x.id);
        tituloPadrao = "Vistos por último";
      }
      if (!itens.length) { toast("Nada para exportar nessa fonte ainda — salve favoritos ou adicione itens à coleção."); return; }
      const titulo = document.getElementById("pq-exportar-titulo").value.trim() ||
        tituloPadrao + (turma ? " — " + turma.nome : "");
      if (gerarFolha(titulo, turma, itens) && imprimir) imprimirFolha();
    }
    const formExportar = document.getElementById("pq-form-exportar");
    if (formExportar) formExportar.addEventListener("submit", e => { e.preventDefault(); exportar(true); });
    const previa = document.getElementById("pq-exportar-previa");
    if (previa) previa.addEventListener("click", () => exportar(false));
  }

  window.PACK_VIEWS.turmas = {
    view(query, arg) {
      ultimaQuery = query || null;
      ultimoArg = arg || null;
      return `<div class="pq" id="pq-turmas-raiz">${conteudo()}</div>`;
    },
    bind(query, arg) {
      ultimaQuery = query || ultimaQuery;
      ultimoArg = arg || ultimoArg;
      ligar();
    }
  };
})();
