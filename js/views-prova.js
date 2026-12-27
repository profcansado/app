// Prova pronta + Correção rápida (2026-12-23)
// Mora em Ferramentas. Folha no esquema ENEM: neutra, sem marca,
// SEMPRE frente e verso. Gabarito comentado só na tela.
// Banco: PACK_CONTEUDO.avaliacao.questoes (+ conteudo-prova.js).
// Provas geradas e correções ficam no aparelho (localStorage).
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";
  const LETRAS = "ABCDE";
  const ETAPAS = [["fi", "Fundamental I"], ["fii", "Fundamental II"], ["em", "Ensino Médio"]];
  const CORES = ["#E63B2E", "#1649C8", "#159A6C", "#FF8FA3", "#7C3AED", "#F59E0B"];
  const LS_PROVAS = "pq-provas-geradas";
  const LS_CORR = "pq-correcoes";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>\"]/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  function banco() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.avaliacao &&
      window.PACK_CONTEUDO.avaliacao.questoes) || [];
  }
  function lerLS(k, padrao) {
    try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? padrao : v; }
    catch (e) { return padrao; }
  }
  function gravarLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div"); t.className = "toast";
      t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
  }
  // sorteio determinístico: mesma configuração + versão = mesma prova,
  // para a correção bater com a folha impressa.
  function rng(seedStr) {
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h = Math.imul(h ^ (h >>> 15), 2246822519);
      h = Math.imul(h ^ (h >>> 13), 3266489917);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }
  function embaralhar(arr, rand) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- seleção / gerador ----------
  const estado = { etapa: "fii", ano: "", materia: "Matemática", conteudo: "", qtd: 10,
    versoes: true, recuperacao: false, gerada: null };

  function poolBase() {
    return banco().filter(q => q.etapa === estado.etapa &&
      (!estado.materia || q.materia === estado.materia));
  }
  function materiasDaEtapa() {
    return [...new Set(banco().filter(q => q.etapa === estado.etapa).map(q => q.materia))].sort();
  }
  function anosDoFiltro() {
    return [...new Set(poolBase().map(q => q.ano))].sort((a, b) =>
      parseInt(a) - parseInt(b));
  }
  function conteudosDoFiltro() {
    // só vira chip o conteúdo com questões suficientes para uma prova;
    // tema de questão única não polui a tela
    const cont = {};
    poolBase().filter(q => !estado.ano || q.ano === estado.ano)
      .forEach(q => { if (q.conteudo) cont[q.conteudo] = (cont[q.conteudo] || 0) + 1; });
    return Object.keys(cont).filter(c => cont[c] >= 4).sort();
  }
  function poolFinal() {
    // ano é preferência forte, não trava: se o ano escolhido não fecha
    // a prova, completa com os anos vizinhos da mesma matéria/etapa.
    let p = poolBase().filter(q =>
      (!estado.conteudo || q.conteudo === estado.conteudo));
    const doAno = p.filter(q => !estado.ano || q.ano === estado.ano);
    return { doAno, resto: p.filter(q => !doAno.includes(q)) };
  }

  function montarVersao(seed, questoes) {
    const rand = rng(seed);
    return embaralhar(questoes, rand).map(q => {
      const ordem = embaralhar(q.alternativas.map((_, i) => i), rand);
      return {
        id: q.id, materia: q.materia, conteudo: q.conteudo || q.materia,
        habilidade: q.habilidade || "", bncc: q.bncc || "",
        enunciado: q.enunciado, gabarito: q.gabarito,
        alternativas: ordem.map(i => q.alternativas[i]),
        correta: ordem.indexOf(q.correta)
      };
    });
  }

  function gerar() {
    const { doAno, resto } = poolFinal();
    const seedBase = [estado.etapa, estado.materia, estado.ano, estado.conteudo, estado.qtd].join("|");
    const rand = rng(seedBase + "|sorteio");
    const ordenadas = embaralhar(doAno, rand).concat(embaralhar(resto, rand));
    const escolhidas = ordenadas.slice(0, estado.qtd);
    const restantes = ordenadas.slice(estado.qtd);
    const versoes = [{ nome: "A", questoes: montarVersao(seedBase + "|A", escolhidas) }];
    if (estado.versoes) versoes.push({ nome: "B", questoes: montarVersao(seedBase + "|B", escolhidas) });
    if (estado.recuperacao) {
      const rec = restantes.length >= Math.min(5, estado.qtd)
        ? restantes.slice(0, estado.qtd) : escolhidas;
      versoes.push({ nome: "Recuperação", questoes: montarVersao(seedBase + "|R", rec) });
    }
    const prova = {
      id: "prova-" + Date.now().toString(36),
      criadaEm: new Date().toISOString(),
      etapa: estado.etapa, materia: estado.materia, ano: estado.ano,
      conteudo: estado.conteudo, versoes
    };
    const salvas = lerLS(LS_PROVAS, []);
    salvas.unshift(prova);
    gravarLS(LS_PROVAS, salvas.slice(0, 30));
    estado.gerada = prova;
    return prova;
  }

  // frente e verso: reparte por tamanho estimado, questão nunca cortada
  function repartir(questoes) {
    const peso = q => q.enunciado.length + q.alternativas.join("").length;
    const total = questoes.reduce((s, q) => s + peso(q), 0);
    let acc = 0, corte = Math.ceil(questoes.length / 2);
    for (let i = 0; i < questoes.length - 1; i++) {
      acc += peso(questoes[i]);
      if (acc >= total / 2) { corte = i + 1; break; }
    }
    corte = Math.max(1, Math.min(questoes.length - 1, corte));
    return [questoes.slice(0, corte), questoes.slice(corte)];
  }

  function questaoHTML(q, n) {
    return `<article class="prova-questao">
      <p class="prova-q-area">${esc(q.conteudo)}</p>
      <p class="prova-q-enunciado"><b>${n}.</b> ${esc(q.enunciado)}</p>
      <ol class="prova-alternativas">
        ${q.alternativas.map((a, j) => `<li><b>${LETRAS[j]})</b> ${esc(a)}</li>`).join("")}
      </ol>
    </article>`;
  }

  function folhaHTML(prova, versao) {
    const qs = versao.questoes;
    const [frente, verso] = repartir(qs);
    const etapaNome = (ETAPAS.find(e => e[0] === prova.etapa) || [])[1] || "";
    const densa = qs.length > 10 ? " prova-densa" : "";
    const fi = prova.etapa === "fi" ? " prova-fi" : "";
    const titulo = "Prova de " + prova.materia;
    const sub = [prova.ano, etapaNome].filter(Boolean).join(" · ");
    const rascunho = qs.length <= 10
      ? `<div class="prova-rascunho" aria-hidden="true"><b>Rascunho</b>${"<i></i>".repeat(4)}</div>` : "";
    return `
    <p class="prova-lado-rotulo prova-nao-imprime">Frente da folha</p>
    <section class="prova-pagina${densa}${fi}" aria-label="Frente da folha de prova">
      <div class="prova-topo">
        <span class="prova-kicker">${esc(prova.materia)}</span>
        <span class="prova-kicker">${esc(sub)}${versao.nome !== "A" || prova.versoes.length > 1 ? " · Versão " + esc(versao.nome) : ""}</span>
      </div>
      <h1>${esc(titulo)}</h1>
      <div class="prova-nome">
        <span>Nome <i></i></span><span>Turma <i></i></span><span>Data <i></i></span>
      </div>
      <p class="prova-instrucoes">${qs.length} questões de múltipla escolha. Escolha uma alternativa por questão. A prova continua no verso — ao terminar, marque suas respostas no cartão-resposta, no fim do verso.</p>
      <div class="prova-questoes">${frente.map((q, i) => questaoHTML(q, i + 1)).join("")}</div>
      <p class="prova-continue">Continue no verso →</p>
    </section>
    <p class="prova-lado-rotulo prova-nao-imprime">Verso da folha</p>
    <section class="prova-pagina${densa}${fi}" aria-label="Verso da folha de prova">
      <div class="prova-topo">
        <span class="prova-kicker">${esc(prova.materia)} · Verso</span>
        <span class="prova-kicker">${esc(sub)}</span>
      </div>
      <div class="prova-questoes">${verso.map((q, i) => questaoHTML(q, frente.length + i + 1)).join("")}</div>
      ${rascunho}
      <div class="prova-cartao" aria-label="Cartão-resposta">
        <h2>Cartão-resposta</h2>
        <p>Pinte ou marque com X a letra escolhida em cada questão.</p>
        <div class="prova-cartao-grade">
          ${qs.map((q, i) => `<div class="prova-cartao-linha"><b>${i + 1}</b>${q.alternativas.map((a, j) =>
            `<span class="prova-bolha">${LETRAS[j]}</span>`).join("")}</div>`).join("")}
        </div>
      </div>
    </section>`;
  }

  function gabaritoHTML(prova, versao) {
    return `<section class="prova-gabarito prova-nao-imprime" aria-label="Gabarito comentado, só na tela">
      <h2>Gabarito comentado · Versão ${esc(versao.nome)}</h2>
      <p class="prova-sub" style="font-weight:600">Só na sua tela — nunca vai na folha do aluno.</p>
      ${versao.questoes.map((q, i) => `<div class="prova-gab-item">
        <span class="prova-gab-letra">${LETRAS[q.correta]}</span><b>Questão ${i + 1}</b>
        <span class="prova-gab-meta">${esc(q.conteudo)}${q.bncc ? " · " + esc(q.bncc) : ""}</span>
        <p>${esc(q.gabarito)}</p>
      </div>`).join("")}
      <div class="prova-acoes" style="margin-top:16px">
        <a class="prova-btn prova-btn-verde" href="#/correcao?prova=${prova.id}&versao=${encodeURIComponent(versao.nome)}">Corrigir esta prova</a>
      </div>
    </section>`;
  }

  function chipsHTML(grupo, itens, atual) {
    return `<div class="prova-chips" role="group" aria-label="${esc(grupo)}">
      ${itens.map(([valor, rotulo], i) => `<button type="button" class="prova-chip prova-chip-cor"
        style="--chip-cor:${CORES[i % CORES.length]}" data-prova-grupo="${grupo}" data-prova-valor="${esc(valor)}"
        aria-pressed="${String(atual) === String(valor)}">${esc(rotulo)}</button>`).join("")}
    </div>`;
  }

  function viewProva() {
    if (!estado.materia) estado.materia = materiasDaEtapa()[0] || "";
    const { doAno, resto } = poolFinal();
    const disponiveis = doAno.length + resto.length;
    const anos = anosDoFiltro();
    const conteudos = conteudosDoFiltro();
    let resultado = "";
    if (estado.gerada) {
      resultado = origemHTML(estado.gerada) + estado.gerada.versoes.map(v => `
        <div class="prova-painel prova-nao-imprime" style="margin-top:24px">
          <h2>Versão ${esc(v.nome)} pronta</h2>
          <p class="prova-sub">Uma folha A4, frente e verso. Na impressora, escolha “frente e verso” (virar na borda longa).</p>
          <div class="prova-acoes">
            <button type="button" class="prova-btn prova-btn-vermelho" data-prova-imprimir="${esc(v.nome)}">Imprimir frente e verso</button>
            <a class="prova-btn" href="#/correcao?prova=${estado.gerada.id}&versao=${encodeURIComponent(v.nome)}">Corrigir depois</a>
          </div>
        </div>
        <div class="prova-folha-wrap" data-prova-folha="${esc(v.nome)}">${folhaHTML(estado.gerada, v)}</div>
        ${gabaritoHTML(estado.gerada, v)}`).join("");
    }
    return `<div class="pq">
      <div class="pq-cab prova-nao-imprime"><h1>Prova <span class="pq-marcado">pronta</span></h1>
      <p>Escolha ano, matéria e conteúdo. A prova sai em uma folha frente e verso, sem marca, com cartão-resposta — e o gabarito comentado fica só na sua tela.</p></div>
      <section class="prova-painel prova-nao-imprime" aria-label="Montar a prova">
        <div class="prova-grupo"><span>Etapa</span>${chipsHTML("etapa", ETAPAS, estado.etapa)}</div>
        <div class="prova-grupo"><span>Matéria</span>${chipsHTML("materia", materiasDaEtapa().map(m => [m, m]), estado.materia)}</div>
        <div class="prova-grupo"><span>Ano</span>${chipsHTML("ano", [["", "Todos os anos"]].concat(anos.map(a => [a, a])), estado.ano)}</div>
        ${conteudos.length > 1 ? `<div class="prova-grupo"><span>Conteúdo</span>${chipsHTML("conteudo", [["", "Misturar conteúdos"]].concat(conteudos.map(c => [c, c])), estado.conteudo)}</div>` : ""}
        <div class="prova-grupo"><span>Questões</span>${chipsHTML("qtd", [[5, "5"], [10, "10"], [15, "15"], [20, "20"]], estado.qtd)}</div>
        <div class="prova-grupo"><span>Versões</span>
          <div class="prova-chips">
            <button type="button" class="prova-chip" data-prova-toggle="versoes" aria-pressed="${estado.versoes}">Versões A e B</button>
            <button type="button" class="prova-chip" data-prova-toggle="recuperacao" aria-pressed="${estado.recuperacao}">Recuperação</button>
          </div>
        </div>
        ${disponiveis < estado.qtd ? `<p class="prova-aviso">Neste recorte há ${disponiveis} questões no banco — a prova sai com ${disponiveis}. Amplie o ano ou misture os conteúdos para fechar ${estado.qtd}.</p>` : ""}
        <div class="prova-acoes">
          <button type="button" class="prova-btn prova-btn-vermelho" id="prova-gerar" ${disponiveis < 2 ? "disabled" : ""}>Gerar prova frente e verso</button>
        </div>
      </section>
      ${resultado}
    </div>`;
  }

  function imprimirVersao(nome) {
    document.querySelectorAll(".prova-folha-wrap").forEach(el => {
      el.style.display = el.dataset.provaFolha === nome ? "" : "none";
    });
    const tituloAntes = document.title;
    document.title = "Prova de " + (estado.gerada ? estado.gerada.materia : "");
    document.body.classList.add("prova-imprimindo");
    const limpa = () => {
      document.body.classList.remove("prova-imprimindo");
      document.title = tituloAntes;
      document.querySelectorAll(".prova-folha-wrap").forEach(el => { el.style.display = ""; });
      window.removeEventListener("afterprint", limpa);
    };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 1500);
  }

  function bindProva() {
    document.querySelectorAll("[data-prova-grupo]").forEach(b => b.addEventListener("click", () => {
      const g = b.dataset.provaGrupo, v = b.dataset.provaValor;
      if (g === "etapa") { estado.etapa = v; estado.materia = ""; estado.ano = ""; estado.conteudo = ""; }
      else if (g === "materia") { estado.materia = v; estado.ano = ""; estado.conteudo = ""; }
      else if (g === "ano") { estado.ano = v; estado.conteudo = ""; }
      else if (g === "conteudo") estado.conteudo = v;
      else if (g === "qtd") estado.qtd = Number(v);
      estado.gerada = null;
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }));
    document.querySelectorAll("[data-prova-toggle]").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.provaToggle;
      estado[k] = !estado[k];
      b.setAttribute("aria-pressed", String(estado[k]));
    }));
    const gerarBtn = document.getElementById("prova-gerar");
    if (gerarBtn) gerarBtn.addEventListener("click", () => {
      gerar();
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      setTimeout(() => {
        const alvo = document.querySelector(".prova-folha-wrap");
        if (alvo) alvo.scrollIntoView({ behavior: "smooth" });
      }, 60);
    });
    document.querySelectorAll("[data-prova-imprimir]").forEach(b =>
      b.addEventListener("click", () => imprimirVersao(b.dataset.provaImprimir)));
  }

  // ---------- correção rápida ----------
  const corr = { provaId: "", versao: "A", aluno: "", respostas: [] };

  function provasSalvas() { return lerLS(LS_PROVAS, []); }
  function provaAtual() {
    const ps = provasSalvas();
    return ps.find(p => p.id === corr.provaId) || ps[0] || null;
  }
  function versaoAtual(prova) {
    if (!prova) return null;
    return prova.versoes.find(v => v.nome === corr.versao) || prova.versoes[0];
  }
  function correcoesDa(provaId, versao) {
    const todas = lerLS(LS_CORR, {});
    return todas[provaId + "|" + versao] || [];
  }
  function notaDe(respostas, questoes) {
    if (!questoes.length) return 0;
    const acertos = questoes.filter((q, i) => respostas[i] === q.correta).length;
    return Math.round((acertos / questoes.length) * 100) / 10;
  }

  function mapaHTML(prova, versao) {
    const alunos = correcoesDa(prova.id, versao.nome);
    if (!alunos.length) return "";
    const porConteudo = {};
    versao.questoes.forEach((q, i) => {
      const k = q.conteudo;
      porConteudo[k] = porConteudo[k] || { acertos: 0, total: 0 };
      alunos.forEach(a => {
        porConteudo[k].total++;
        if (a.respostas[i] === q.correta) porConteudo[k].acertos++;
      });
    });
    const linhas = Object.entries(porConteudo)
      .map(([conteudo, v]) => ({ conteudo, pct: Math.round(v.acertos / v.total * 100) }))
      .sort((a, b) => a.pct - b.pct);
    const media = Math.round(alunos.reduce((s, a) => s + a.nota, 0) / alunos.length * 10) / 10;
    const pior = linhas[0];
    return `<section class="prova-painel" aria-label="Mapa de erros da turma">
      <h2>Mapa de erros da turma</h2>
      <p class="prova-sub">Média da turma: <b>${String(media).replace(".", ",")}</b> · ${alunos.length} aluno(s) corrigido(s)</p>
      ${linhas.map(l => `<div class="prova-mapa-linha">
        <div class="prova-mapa-rotulo"><span>${esc(l.conteudo)}</span><span>${l.pct}% de acerto</span></div>
        <div class="prova-mapa-barra"><i style="width:${l.pct}%;background:${l.pct >= 70 ? "#159A6C" : l.pct >= 45 ? "#FFC400" : "#E63B2E"}"></i></div>
      </div>`).join("")}
      ${pior && pior.pct < 70 ? `<div class="prova-retomada">A turma tropeçou em <b>${esc(pior.conteudo)}</b>.
        ${prova.origem && prova.origem.tipo === "planejamento"
          ? `<a href="#/planejamento?materia=${encodeURIComponent(prova.origem.materia)}&ano=${encodeURIComponent(prova.origem.ano)}">Retomar no Planejamento →</a> · <a href="#/busca?q=${encodeURIComponent(pior.conteudo)}">aula pronta de retomada →</a>`
          : `<a href="#/busca?q=${encodeURIComponent(pior.conteudo)}">Abrir aula pronta de retomada →</a>`}</div>` : ""}
    </section>`;
  }

  function viewCorrecao(query) {
    if (query && query.get("prova")) corr.provaId = query.get("prova");
    if (query && query.get("versao")) corr.versao = query.get("versao");
    const prova = provaAtual();
    if (!prova) {
      return `<div class="pq"><div class="pq-cab"><h1>Correção <span class="pq-marcado">rápida</span></h1>
        <p>Primeiro gere uma prova — a correção nasce ligada a ela, questão por questão.</p></div>
        <section class="prova-painel"><div class="prova-acoes">
          <a class="prova-btn prova-btn-vermelho" href="#/prova">Montar uma prova</a>
        </div></section></div>`;
    }
    corr.provaId = prova.id;
    const versao = versaoAtual(prova);
    corr.versao = versao.nome;
    if (corr.respostas.length !== versao.questoes.length)
      corr.respostas = versao.questoes.map(() => -1);
    const nota = notaDe(corr.respostas, versao.questoes);
    const respondidas = corr.respostas.filter(r => r >= 0).length;
    const alunos = correcoesDa(prova.id, versao.nome);
    return `<div class="pq">
      <div class="pq-cab"><h1>Correção <span class="pq-marcado">rápida</span></h1>
      <p>Aluno por aluno: toque na letra que ele marcou no cartão-resposta. Verde é acerto, vermelho é erro — e a certa aparece contornada.</p></div>
      <section class="prova-painel" aria-label="Corrigir aluno">
        <div class="prova-corr-topo">
          <label class="prova-campo">Prova
            <select id="corr-prova">${provasSalvas().map(p =>
              `<option value="${p.id}" ${p.id === prova.id ? "selected" : ""}>${esc(p.materia)}${p.ano ? " · " + esc(p.ano) : ""} · ${new Date(p.criadaEm).toLocaleDateString("pt-BR")}</option>`).join("")}
            </select></label>
          <div class="prova-grupo" style="margin:0"><span>Versão</span>
            <div class="prova-chips">${prova.versoes.map(v =>
              `<button type="button" class="prova-chip" data-corr-versao="${esc(v.nome)}" aria-pressed="${v.nome === versao.nome}">${esc(v.nome)}</button>`).join("")}
            </div></div>
          <label class="prova-campo">Nome do aluno
            <input id="corr-aluno" type="text" placeholder="Ex.: Maria Clara" value="${esc(corr.aluno)}" autocomplete="off">
          </label>
          <div class="prova-nota" id="corr-nota">${String(nota).replace(".", ",")}<small>nota · ${respondidas}/${versao.questoes.length}</small></div>
        </div>
        <div class="prova-corr-grade">
          ${versao.questoes.map((q, i) => `<div class="prova-corr-linha">
            <b>${i + 1}</b><span class="prova-corr-conteudo">${esc(q.conteudo)}</span>
            ${q.alternativas.map((a, j) => {
              const marcada = corr.respostas[i] === j;
              const classe = marcada ? (j === q.correta ? " certa-marcada" : " errada-marcada")
                : (corr.respostas[i] >= 0 && j === q.correta ? " certa-contorno" : "");
              return `<button type="button" class="prova-letra${classe}" data-corr-q="${i}" data-corr-letra="${j}"
                aria-label="Questão ${i + 1}, alternativa ${LETRAS[j]}" aria-pressed="${marcada}">${LETRAS[j]}</button>`;
            }).join("")}
          </div>`).join("")}
        </div>
        <div class="prova-acoes">
          <button type="button" class="prova-btn prova-btn-verde" id="corr-salvar">Salvar e corrigir o próximo</button>
          <button type="button" class="prova-btn" id="corr-limpar">Limpar respostas</button>
        </div>
      </section>
      ${alunos.length ? `<section class="prova-painel" aria-label="Alunos corrigidos">
        <h2>Alunos corrigidos</h2>
        <ul class="prova-alunos">${alunos.map((a, i) => `<li><span>${esc(a.nome)}</span>
          <span class="prova-aluno-nota">${String(a.nota).replace(".", ",")}</span>
          <button type="button" class="prova-chip" data-corr-apagar="${i}" aria-label="Apagar correção de ${esc(a.nome)}">Apagar</button></li>`).join("")}
        </ul></section>` : ""}
      ${mapaHTML(prova, versao)}
    </div>`;
  }

  function rerender() { window.dispatchEvent(new HashChangeEvent("hashchange")); }

  function bindCorrecao() {
    const sel = document.getElementById("corr-prova");
    if (sel) sel.addEventListener("change", () => {
      corr.provaId = sel.value; corr.versao = "A"; corr.respostas = []; rerender();
    });
    document.querySelectorAll("[data-corr-versao]").forEach(b => b.addEventListener("click", () => {
      corr.versao = b.dataset.corrVersao; corr.respostas = []; rerender();
    }));
    const nomeInput = document.getElementById("corr-aluno");
    if (nomeInput) nomeInput.addEventListener("input", () => { corr.aluno = nomeInput.value; });
    document.querySelectorAll("[data-corr-q]").forEach(b => b.addEventListener("click", () => {
      const i = Number(b.dataset.corrQ), j = Number(b.dataset.corrLetra);
      corr.respostas[i] = corr.respostas[i] === j ? -1 : j;
      rerender();
    }));
    const limpar = document.getElementById("corr-limpar");
    if (limpar) limpar.addEventListener("click", () => { corr.respostas = []; corr.aluno = ""; rerender(); });
    const salvar = document.getElementById("corr-salvar");
    if (salvar) salvar.addEventListener("click", () => {
      const prova = provaAtual(); const versao = versaoAtual(prova);
      if (!prova || !versao) return;
      const nome = (corr.aluno || "").trim() || "Aluno " + (correcoesDa(prova.id, versao.nome).length + 1);
      const todas = lerLS(LS_CORR, {});
      const chave = prova.id + "|" + versao.nome;
      todas[chave] = todas[chave] || [];
      todas[chave].push({ nome, respostas: corr.respostas.slice(),
        nota: notaDe(corr.respostas, versao.questoes), em: new Date().toISOString() });
      gravarLS(LS_CORR, todas);
      toast("Correção de " + nome + " salva ✓");
      corr.aluno = ""; corr.respostas = [];
      rerender();
      setTimeout(() => { const el = document.getElementById("corr-aluno"); if (el) el.focus(); }, 60);
    });
    document.querySelectorAll("[data-corr-apagar]").forEach(b => b.addEventListener("click", () => {
      const prova = provaAtual(); const versao = versaoAtual(prova);
      const todas = lerLS(LS_CORR, {});
      const chave = prova.id + "|" + versao.nome;
      (todas[chave] || []).splice(Number(b.dataset.corrApagar), 1);
      gravarLS(LS_CORR, todas);
      rerender();
    }));
  }

  // ---------- prova do período (Planejamento) ----------
  // "Até onde você foi?": questões dos conteúdos dados até aqui,
  // completando com a matéria/ano sem narrar o banco na tela.
  function gerarDoPeriodo(cfg) {
    const qtd = cfg.qtd || 10;
    const bnccs = new Set(), temas = new Set();
    (cfg.conteudos || []).forEach(c => {
      (c.bncc || []).forEach(b => bnccs.add(b));
      (c.temas || []).forEach(t => temas.add(t));
    });
    const pool = banco().filter(q => q.etapa === cfg.etapa && q.materia === cfg.materia);
    const pontos = q => (bnccs.has(q.bncc) ? 3 : 0) + (temas.has(q.conteudo) ? 3 : 0) +
      (q.ano === cfg.ano ? 1 : 0);
    const seedBase = ["periodo", cfg.etapa, cfg.materia, cfg.ano, cfg.ate || ""].join("|");
    const rand = rng(seedBase + "|sorteio");
    const ordenadas = embaralhar(pool, rand)
      .sort((a, b) => pontos(b) - pontos(a));
    const escolhidas = ordenadas.slice(0, qtd);
    const restantes = ordenadas.slice(qtd);
    const versoes = [{ nome: "A", questoes: montarVersao(seedBase + "|A", escolhidas) },
      { nome: "B", questoes: montarVersao(seedBase + "|B", escolhidas) }];
    if (restantes.length >= 5)
      versoes.push({ nome: "Recuperação", questoes: montarVersao(seedBase + "|R", restantes.slice(0, qtd)) });
    const prova = {
      id: "prova-" + Date.now().toString(36),
      criadaEm: new Date().toISOString(),
      etapa: cfg.etapa, materia: cfg.materia, ano: cfg.ano,
      conteudo: cfg.rotulo || "Prova do período",
      origem: { tipo: "planejamento", materia: cfg.materia, ano: cfg.ano,
        bloco: cfg.bloco || "", ate: cfg.ate || "",
        conteudos: (cfg.conteudos || []).map(c => c.titulo) },
      versoes
    };
    const salvas = lerLS(LS_PROVAS, []);
    salvas.unshift(prova);
    gravarLS(LS_PROVAS, salvas.slice(0, 30));
    estado.etapa = cfg.etapa; estado.materia = cfg.materia;
    estado.ano = cfg.ano; estado.conteudo = ""; estado.gerada = prova;
    return prova;
  }

  function origemHTML(prova) {
    if (!prova.origem || prova.origem.tipo !== "planejamento") return "";
    const o = prova.origem;
    return `<div class="plano-origem prova-nao-imprime">
      <span class="plano-selo">Prova do período</span>
      <p>${esc(o.materia)} · ${esc(o.ano)}${o.ate ? " — até <b>" + esc(o.ate) + "</b>" : ""}.
      <a href="#/planejamento?materia=${encodeURIComponent(o.materia)}&ano=${encodeURIComponent(o.ano)}">Voltar ao Planejamento →</a></p>
    </div>`;
  }

  window.PACK_VIEWS.prova = { view: viewProva, bind: bindProva };
  window.PACK_VIEWS.correcao = { view: viewCorrecao, bind: bindCorrecao };
  // exposto para testes
  window.PACK_PROVA = { repartir, montarVersao, notaDe, estado, gerarDoPeriodo, folhaHTML, gabaritoHTML, origemHTML, imprimirVersao };
})();
