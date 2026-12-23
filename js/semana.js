// App Professor Cansado — Semana do professor na home (2026-12-23).
// A grade vive nas turmas que já existem ("pq-turmas", Minhas Turmas):
// cada turma ganha `horarios: [{dia:1..6, hora:"07:30"}]` (1=segunda).
// Sem grade, a home mostra só um convite leve; com grade, o bloco
// "Hoje" abre a home: aulas do dia em ordem, agora/próxima em destaque,
// cada uma ligando para as aulas prontas da matéria/ano e para a folha
// da Biblioteca. Dados só neste aparelho (localStorage), sem conta nova.
(function () {
  "use strict";
  window.PACK_VIEWS = window.PACK_VIEWS || {};

  const LS_TURMAS = "pq-turmas";
  const LS_CONVITE = "pq-semana-convite-dispensado";
  const DURACAO_MIN = 50; // aula padrão: "agora" vale por 50 min do início
  const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const DIAS_CURTO = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const ETAPA = { fi: "Fundamental I", fii: "Fundamental II", em: "Ensino Médio" };
  const ANOS = {
    fi: ["1º ano", "2º ano", "3º ano", "4º ano", "5º ano"],
    fii: ["6º ano", "7º ano", "8º ano", "9º ano"],
    em: ["1ª série", "2ª série", "3ª série"]
  };
  const MATERIAS = ["Arte", "Biologia", "Ciências", "Cultura Popular", "Educação Física",
    "Ensino Religioso", "Filosofia", "Física", "Geografia", "História", "História da Arte",
    "Língua Inglesa", "Língua Portuguesa", "Matemática", "Projeto de Vida", "Química", "Sociologia"];
  const CORES = ["azul", "vermelho", "amarelo", "verde", "rosa"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function lsGet(k) {
    try { const v = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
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

  // ---------- grade (lógica pura, testável) ----------
  function horariosValidos(turma) {
    return (Array.isArray(turma && turma.horarios) ? turma.horarios : [])
      .filter(h => h && h.dia >= 1 && h.dia <= 6 && /^\d{2}:\d{2}$/.test(h.hora || ""));
  }
  function turmas() { return lsGet(LS_TURMAS).filter(t => t && t.id && t.nome); }
  function temGrade(lista) {
    return (lista || turmas()).some(t => horariosValidos(t).length);
  }
  // Todas as aulas da semana, achatadas: {turma, dia, hora}
  function aulasDaSemana(lista) {
    const saida = [];
    (lista || []).forEach(t => horariosValidos(t).forEach(h =>
      saida.push({ turma: t, dia: h.dia, hora: h.hora })));
    return saida.sort((a, b) => a.dia - b.dia || a.hora.localeCompare(b.hora));
  }
  function aulasDoDia(lista, dia) {
    return aulasDaSemana(lista).filter(a => a.dia === dia);
  }
  function minutos(hora) {
    const p = String(hora).split(":");
    return Number(p[0]) * 60 + Number(p[1]);
  }
  // Estado de cada aula de hoje em relação ao relógio: agora | proxima | foi | depois
  function marcarHoje(aulas, agoraMin) {
    let proximaMarcada = false;
    return aulas.map(a => {
      const ini = minutos(a.hora);
      let estado;
      if (agoraMin >= ini && agoraMin < ini + DURACAO_MIN) estado = "agora";
      else if (agoraMin < ini && !proximaMarcada) { estado = "proxima"; proximaMarcada = true; }
      else if (agoraMin < ini) estado = "depois";
      else estado = "foi";
      return Object.assign({}, a, { estado });
    });
  }
  // Próxima aula a partir de (dia, minutos), virando a semana se preciso.
  function proximaAula(lista, dia, agoraMin) {
    const todas = aulasDaSemana(lista);
    if (!todas.length) return null;
    for (let salto = 0; salto < 8; salto++) {
      const d = (dia + salto) % 7;
      if (d === 0) continue; // domingo não tem aula na grade
      const doDia = todas.filter(a => a.dia === d &&
        (salto > 0 || minutos(a.hora) + DURACAO_MIN > agoraMin));
      if (doDia.length) return Object.assign({}, doDia[0], { daquiDias: salto });
    }
    return null;
  }
  function rotuloQuando(prox) {
    if (!prox) return "";
    if (prox.daquiDias === 0) return "hoje";
    if (prox.daquiDias === 1) return "amanhã";
    return DIAS[prox.dia];
  }

  // Volume do Pack da matéria/ano da turma (para "aula pronta").
  function volumeDaTurma(turma, volumes) {
    if (!turma || !Array.isArray(volumes)) return null;
    const mat = norm(turma.materia), ano = norm(turma.ano);
    return volumes.find(v => norm(v.subject) === mat && ano && norm(v.yearLabel) === ano) ||
      volumes.find(v => norm(v.subject) === mat && turma.etapa && v.level === turma.etapa) ||
      null;
  }
  function linksDaTurma(turma, volumes) {
    const vol = volumeDaTurma(turma, volumes);
    const links = [];
    if (vol) links.push({ href: "#/volume/" + vol.id, rotulo: "Aula pronta →", classe: "pq-btn-azul" });
    else if (turma.materia) links.push({
      href: "#/busca?materia=" + encodeURIComponent(turma.materia),
      rotulo: "Aulas da matéria →", classe: "pq-btn-azul"
    });
    const qs = new URLSearchParams();
    if (turma.materia) qs.set("materia", turma.materia);
    if (turma.etapa) qs.set("etapa", turma.etapa);
    links.push({ href: "#/biblioteca?" + qs.toString(), rotulo: "Folha pra imprimir", classe: "pq-btn-amarelo" });
    return links;
  }

  // ---------- bloco da home ----------
  function conviteHTML() {
    let dispensado = false;
    try { dispensado = localStorage.getItem(LS_CONVITE) === "1"; } catch (e) {}
    if (dispensado) return "";
    return `<section class="semana-convite pq-nao-imprime" aria-label="Monte sua semana">
      <div class="semana-convite-texto">
        <span class="semana-tag">Sua semana</span>
        <h2>O que você dá hoje?</h2>
        <p>Monte sua grade uma vez — turmas, dias e horários — e a home passa a abrir com a sua aula de agora pronta. Fica salvo neste aparelho.</p>
      </div>
      <div class="semana-convite-acoes">
        <a class="pq-btn pq-btn-vermelho" href="#/semana">Montar minha semana</a>
        <button type="button" class="semana-dispensar" id="semana-dispensar">Agora não</button>
      </div>
    </section>`;
  }
  function linhaAula(aula, volumes, destaque) {
    const t = aula.turma;
    const selo = aula.estado === "agora" ? `<span class="semana-selo semana-selo-agora">● Agora</span>`
      : aula.estado === "proxima" ? `<span class="semana-selo semana-selo-proxima">Próxima</span>`
      : aula.estado === "foi" ? `<span class="semana-selo semana-selo-foi">Já foi</span>` : "";
    return `<article class="semana-aula${destaque ? " semana-aula-destaque" : ""}${aula.estado === "foi" ? " semana-aula-foi" : ""}">
      <div class="semana-hora"><b>${esc(aula.hora)}</b>${selo}</div>
      <div class="semana-aula-texto">
        <h3>${esc(t.nome)}</h3>
        <p>${esc([t.materia, t.ano].filter(Boolean).join(" · ") || ETAPA[t.etapa] || "")}</p>
      </div>
      <div class="semana-aula-acoes">
        ${linksDaTurma(t, volumes).map(l =>
          `<a class="pq-btn pq-btn-sm ${l.classe}" href="${esc(l.href)}">${esc(l.rotulo)}</a>`).join("")}
      </div>
    </article>`;
  }
  function faixaSemana(lista, hoje) {
    const dias = [1, 2, 3, 4, 5, 6].map(d => {
      const n = aulasDoDia(lista, d).length;
      return `<span class="semana-dia${d === hoje ? " semana-dia-hoje" : ""}" aria-label="${DIAS[d]}${n ? ": " + n + " aula(s)" : ": sem aula"}">
        <b>${DIAS_CURTO[d]}</b><small>${n ? "●".repeat(Math.min(n, 4)) : "—"}</small></span>`;
    }).join("");
    return `<div class="semana-faixa" aria-label="Sua semana de relance">${dias}</div>`;
  }
  // agora: Date injetável (testes e prévia). volumes: manifesto do Pack.
  function homeHTML(volumes, agora) {
    const lista = turmas();
    if (!temGrade(lista)) return conviteHTML();
    const data = agora || new Date();
    const dia = data.getDay();
    const agoraMin = data.getHours() * 60 + data.getMinutes();
    const hoje = marcarHoje(aulasDoDia(lista, dia), agoraMin);
    const prox = proximaAula(lista, dia, agoraMin);
    let corpo;
    if (dia === 0) {
      corpo = `<p class="semana-recado"><b>Domingo não é dia de planejar aula.</b>
        ${prox ? `A semana começa ${rotuloQuando(prox)} com <b>${esc(prox.turma.nome)}</b> às ${esc(prox.hora)} — e a aula já está pronta aqui quando você voltar.` : ""}</p>`;
    } else if (!hoje.length) {
      corpo = `<p class="semana-recado">Hoje não tem aula na sua grade. 🎉
        ${prox ? `A próxima é ${rotuloQuando(prox)}, <b>${esc(prox.turma.nome)}</b> às ${esc(prox.hora)}.` : ""}</p>`;
    } else {
      const destaque = hoje.find(a => a.estado === "agora") || hoje.find(a => a.estado === "proxima");
      corpo = `<div class="semana-lista">${hoje.map(a =>
        linhaAula(a, volumes, destaque && a === destaque)).join("")}</div>
        ${!destaque && prox ? `<p class="semana-recado">As aulas de hoje já foram. A próxima é ${rotuloQuando(prox)}, <b>${esc(prox.turma.nome)}</b> às ${esc(prox.hora)}.</p>` : ""}`;
    }
    return `<section class="semana-hoje pq-nao-imprime" aria-label="Sua semana">
      <div class="semana-cab">
        <div>
          <span class="semana-tag">Sua semana</span>
          <h2>${dia === 0 ? "Hoje é domingo" : "Hoje, " + DIAS[dia]}</h2>
        </div>
        <a class="pq-btn pq-btn-sm" href="#/semana">Editar grade</a>
      </div>
      ${corpo}
      ${faixaSemana(lista, dia)}
    </section>`;
  }
  function bindHome() {
    const b = document.getElementById("semana-dispensar");
    if (b) b.addEventListener("click", () => {
      try { localStorage.setItem(LS_CONVITE, "1"); } catch (e) {}
      const el = document.querySelector(".semana-convite");
      if (el) el.remove();
      toast("Sem problema — a grade espera em Minhas Turmas quando quiser.");
    });
  }

  // ---------- página #/semana: montar a grade ----------
  let diaEscolhido = {}; // turmaId -> dia selecionado no formulário de horário
  function chipsHorarios(turma) {
    const hs = horariosValidos(turma).slice()
      .sort((a, b) => a.dia - b.dia || a.hora.localeCompare(b.hora));
    if (!hs.length) return `<p class="semana-sem-horario">Sem horário ainda — toque nos dias e no horário aqui embaixo.</p>`;
    return `<div class="semana-chips">${hs.map(h =>
      `<span class="semana-chip"><b>${DIAS_CURTO[h.dia]}</b> ${esc(h.hora)}
        <button type="button" data-semana-tirar="${esc(turma.id)}|${h.dia}|${esc(h.hora)}"
          aria-label="Tirar ${DIAS[h.dia]} às ${esc(h.hora)} de ${esc(turma.nome)}">✕</button></span>`).join("")}</div>`;
  }
  function cardTurmaGrade(turma, i) {
    const dia = diaEscolhido[turma.id] || 1;
    return `<article class="semana-turma semana-turma-${CORES[i % CORES.length]}" aria-label="Grade de ${esc(turma.nome)}">
      <div class="semana-turma-cab">
        <div><h3>${esc(turma.nome)}</h3>
        <p>${esc([turma.materia, turma.ano, ETAPA[turma.etapa]].filter(Boolean).join(" · "))}</p></div>
        <a class="pq-btn pq-btn-sm" href="#/turmas">Editar turma</a>
      </div>
      ${chipsHorarios(turma)}
      <form class="semana-add" data-semana-form="${esc(turma.id)}">
        <div class="semana-dias" role="group" aria-label="Dia da aula">
          ${[1, 2, 3, 4, 5, 6].map(d =>
            `<button type="button" class="semana-dia-btn" data-semana-dia="${esc(turma.id)}|${d}"
              aria-pressed="${d === dia}">${DIAS_CURTO[d]}</button>`).join("")}
        </div>
        <label class="semana-hora-label">Horário
          <input type="time" name="hora" required value="07:30" aria-label="Horário da aula de ${esc(turma.nome)}">
        </label>
        <button type="submit" class="pq-btn pq-btn-vermelho">Adicionar</button>
      </form>
    </article>`;
  }
  function view() {
    const lista = turmas();
    return `<div class="pq semana-pagina">
      <div class="pq-cab"><h1>Sua semana</h1>
      <p>Monte a grade uma vez: suas turmas, os dias e os horários. A home passa a abrir com a aula de hoje pronta — e domingo continua sendo domingo. Tudo fica salvo neste aparelho.</p></div>
      <form id="semana-form-turma" class="card semana-nova">
        <p class="pq-rotulo">Nova turma na grade</p>
        <div class="pq-form-linha">
          <label for="semana-nome">Nome da turma
            <input class="pq-select" id="semana-nome" name="nome" type="text" required maxlength="60" placeholder="Ex.: 7º B"></label>
          <label for="semana-materia">Matéria
            <select class="pq-select" id="semana-materia" name="materia">${MATERIAS.map(m =>
              `<option value="${esc(m)}"${m === "Arte" ? " selected" : ""}>${esc(m)}</option>`).join("")}</select></label>
          <label for="semana-etapa">Etapa
            <select class="pq-select" id="semana-etapa" name="etapa">
              <option value="fi">Fundamental I</option>
              <option value="fii" selected>Fundamental II</option>
              <option value="em">Ensino Médio</option>
            </select></label>
          <label for="semana-ano">Ano / série
            <select class="pq-select" id="semana-ano" name="ano"></select></label>
        </div>
        <div class="pq-filtros">
          <button type="submit" class="pq-btn pq-btn-vermelho">Adicionar turma</button>
          <a class="pq-btn" href="#/turmas">Minhas Turmas e coleções</a>
        </div>
      </form>
      ${lista.length
        ? `<h2 class="section-title">Dias e horários</h2>
           <p class="section-sub">Toque no dia, confira o horário e adicione. Repita para cada aula da turma na semana.</p>
           <div class="semana-grade">${lista.map(cardTurmaGrade).join("")}</div>
           <p class="semana-pronto">${temGrade(lista)
             ? `Grade montada ✓ — <a href="#/">volte à home</a> e veja o seu dia.`
             : "Falta só colocar os horários das turmas aqui em cima."}</p>`
        : `<div class="pq-vazio"><b>Nenhuma turma ainda.</b><br>
           Adicione a primeira aqui em cima — nome, matéria e ano. Depois é só tocar nos dias e horários dela.</div>`}
    </div>`;
  }
  function rerender() {
    const raiz = document.querySelector(".semana-pagina");
    if (!raiz) return;
    const tmp = document.createElement("div");
    tmp.innerHTML = view();
    raiz.replaceWith(tmp.firstElementChild);
    bind();
  }
  function salvarTurmas(lista) {
    if (!lsSet(LS_TURMAS, lista)) toast("Não consegui salvar neste aparelho (armazenamento cheio ou bloqueado).");
  }
  function bind() {
    const etapa = document.getElementById("semana-etapa");
    const ano = document.getElementById("semana-ano");
    function encheAnos() {
      if (!etapa || !ano) return;
      ano.innerHTML = ANOS[etapa.value].map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join("");
    }
    if (etapa) { encheAnos(); etapa.addEventListener("change", encheAnos); }
    const form = document.getElementById("semana-form-turma");
    if (form) form.addEventListener("submit", e => {
      e.preventDefault();
      const nome = document.getElementById("semana-nome").value.trim();
      if (!nome) { toast("Dê um nome para a turma."); return; }
      const lista = turmas();
      lista.push({
        id: "turma-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
        nome,
        materia: document.getElementById("semana-materia").value,
        etapa: etapa.value,
        ano: ano.value,
        horarios: [],
        criadaEm: Date.now()
      });
      salvarTurmas(lista);
      toast("Turma adicionada: " + nome + ". Agora os dias e horários dela. ✓");
      rerender();
    });
    document.querySelectorAll("[data-semana-dia]").forEach(b => b.addEventListener("click", () => {
      const [id, d] = b.getAttribute("data-semana-dia").split("|");
      diaEscolhido[id] = Number(d);
      b.parentElement.querySelectorAll(".semana-dia-btn").forEach(x =>
        x.setAttribute("aria-pressed", String(x === b)));
    }));
    document.querySelectorAll("[data-semana-form]").forEach(f => f.addEventListener("submit", e => {
      e.preventDefault();
      const id = f.getAttribute("data-semana-form");
      const hora = f.querySelector('input[name="hora"]').value;
      if (!/^\d{2}:\d{2}$/.test(hora)) { toast("Confira o horário da aula."); return; }
      const lista = turmas();
      const turma = lista.find(t => t.id === id);
      if (!turma) return;
      turma.horarios = horariosValidos(turma);
      const dia = diaEscolhido[id] || 1;
      if (turma.horarios.some(h => h.dia === dia && h.hora === hora)) {
        toast("Esse horário já está na grade dessa turma.");
        return;
      }
      turma.horarios.push({ dia, hora });
      salvarTurmas(lista);
      toast(DIAS[dia] + " às " + hora + " entrou na grade de " + turma.nome + ". ✓");
      rerender();
    }));
    document.querySelectorAll("[data-semana-tirar]").forEach(b => b.addEventListener("click", () => {
      const [id, dia, hora] = b.getAttribute("data-semana-tirar").split("|");
      const lista = turmas();
      const turma = lista.find(t => t.id === id);
      if (!turma) return;
      turma.horarios = horariosValidos(turma)
        .filter(h => !(h.dia === Number(dia) && h.hora === hora));
      salvarTurmas(lista);
      rerender();
    }));
  }

  window.PackSemana = { homeHTML, bindHome, view, bind };
  window.PACK_VIEWS.semana = { view, bind };
  // Lógica pura exposta para os testes (tools/test-semana.js).
  window.PackSemana._test = {
    horariosValidos, temGrade, aulasDaSemana, aulasDoDia, marcarHoje,
    proximaAula, rotuloQuando, volumeDaTurma, linksDaTurma, homeHTML
  };
})();
