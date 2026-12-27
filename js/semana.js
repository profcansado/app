// App Professor Cansado — Semana do professor na home (2026-12-23).
// A grade vive nas turmas que já existem ("pq-turmas", Minhas Turmas):
// cada turma ganha `horarios: [{dia:1..6, turno, periodo}]` (1=segunda);
// `hora` só existe se o professor informar o início do turno — nenhum
// horário de relógio é chutado (escola começa 7:30, 7:45, 8:00...).
// Sem grade, a home mostra só um convite leve; com grade, o bloco
// "Hoje" abre a home: aulas do dia em ordem, agora/próxima em destaque,
// cada uma ligando para as aulas prontas da matéria/ano e para a folha
// da Biblioteca. Dados só neste aparelho (localStorage), sem conta nova.
(function () {
  "use strict";
  window.PACK_VIEWS = window.PACK_VIEWS || {};

  const LS_TURMAS = "pq-turmas";
  const LS_CONVITE = "pq-semana-convite-dispensado";
  const LS_HORARIO = "pq-horario-semanal";
  const LS_HORARIO_HOME = "pq-horario-na-home"; // "1" = faixa de hoje na home; padrão desligado
  const LS_AGENDA = "pq-agenda"; // compromissos marcados no calendário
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
      .filter(h => h && h.dia >= 1 && h.dia <= 6 &&
        (/^\d{2}:\d{2}$/.test(h.hora || "") || (h.turno && h.periodo >= 1)));
  }
  const ORDEM_TURNO = { manha: 0, tarde: 1, noite: 2 };
  function turmas() { return lsGet(LS_TURMAS).filter(t => t && t.id && t.nome); }
  function temGrade(lista) {
    return (lista || turmas()).some(t => horariosValidos(t).length);
  }
  // Todas as aulas da semana, achatadas: {turma, dia, hora}
  function aulasDaSemana(lista) {
    const saida = [];
    (lista || []).forEach(t => horariosValidos(t).forEach(h =>
      saida.push({ turma: t, dia: h.dia, hora: h.hora || null, turno: h.turno || null, periodo: h.periodo || null })));
    return saida.sort((a, b) => a.dia - b.dia ||
      (ORDEM_TURNO[a.turno] ?? 3) - (ORDEM_TURNO[b.turno] ?? 3) ||
      (a.periodo || 99) - (b.periodo || 99) ||
      String(a.hora || "99:99").localeCompare(String(b.hora || "99:99")));
  }
  function aulasDoDia(lista, dia) {
    return aulasDaSemana(lista).filter(a => a.dia === dia);
  }
  function minutos(hora) {
    const p = String(hora).split(":");
    return Number(p[0]) * 60 + Number(p[1]);
  }
  // Estado de cada aula de hoje em relação ao relógio: agora | proxima |
  // foi | depois. Sem hora informada não se finge relógio: estado "dia".
  function marcarHoje(aulas, agoraMin) {
    let proximaMarcada = false;
    return aulas.map(a => {
      if (!a.hora) return Object.assign({}, a, { estado: "dia" });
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
        (salto > 0 || !a.hora || minutos(a.hora) + DURACAO_MIN > agoraMin));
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


  // ---------- horário semanal (turnos × 5 horários de 50 min) ----------
  // A escola real: manhã/tarde/noite, geralmente 5 horários de 50 min
  // por turno, segunda a sexta. A config vive em LS_HORARIO; as aulas
  // continuam em turma.horarios {dia,hora,turno,periodo} — a home lê
  // do mesmo lugar de sempre, na ordem real dos horários.
  // Sem horário de relógio estabelecido: início vazio e intervalo sem
  // duração. O professor informa o início do turno dele se quiser.
  // Padrão (Igor 23/12): três horários antes do recreio — intervalo
  // após o 3º; "Ajustar o turno" muda para escolas diferentes.
  const TURNOS_PADRAO = [
    { id: "manha", nome: "Manhã", inicio: "", aulas: 5, duracao: 50, intervaloApos: 3, intervaloMin: null, ativo: true },
    { id: "tarde", nome: "Tarde", inicio: "", aulas: 5, duracao: 50, intervaloApos: 3, intervaloMin: null, ativo: false },
    { id: "noite", nome: "Noite", inicio: "", aulas: 5, duracao: 50, intervaloApos: 3, intervaloMin: null, ativo: false }
  ];
  function fmtHora(min) {
    const h = Math.floor(min / 60) % 24, m = min % 60;
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
  }
  function turnoValido(t, padrao) {
    t = t && typeof t === "object" ? t : {};
    const aulas = Math.min(8, Math.max(1, Number(t.aulas) || padrao.aulas));
    return {
      id: padrao.id, nome: padrao.nome,
      inicio: /^\d{2}:\d{2}$/.test(t.inicio || "") ? t.inicio : "",
      aulas,
      duracao: [40, 45, 50, 60].includes(Number(t.duracao)) ? Number(t.duracao) : 50,
      intervaloApos: Math.min(aulas, Math.max(0, t.intervaloApos == null ? padrao.intervaloApos : Number(t.intervaloApos) || 0)),
      intervaloMin: t.intervaloMin == null || t.intervaloMin === "" || !(Number(t.intervaloMin) > 0)
        ? null : Math.min(60, Number(t.intervaloMin)),
      ativo: t.ativo == null ? padrao.ativo : !!t.ativo
    };
  }
  function configHorario() {
    let salvo = null;
    try { salvo = JSON.parse(localStorage.getItem(LS_HORARIO) || "null"); } catch (e) {}
    const lista = salvo && Array.isArray(salvo.turnos) ? salvo.turnos : [];
    return { turnos: TURNOS_PADRAO.map(p => turnoValido(lista.find(t => t && t.id === p.id), p)) };
  }
  function salvarConfig(cfg) { lsSet(LS_HORARIO, cfg); }
  // Estrutura do turno: [{periodo:1, inicio, fim}, ...]. inicio/fim só
  // existem se o professor informou o início do turno; depois do
  // intervalo, só se ele informou também a duração do intervalo.
  function horariosDoTurno(turno) {
    const saida = [];
    let t = turno.inicio ? minutos(turno.inicio) : null;
    for (let i = 1; i <= turno.aulas; i++) {
      saida.push({ periodo: i,
        inicio: t == null ? null : fmtHora(t),
        fim: t == null ? null : fmtHora(t + turno.duracao) });
      if (t != null) {
        t += turno.duracao;
        if (i === turno.intervaloApos) t = turno.intervaloMin == null ? null : t + turno.intervaloMin;
      }
    }
    return saida;
  }
  // Recalcula a `hora` das casas de um turno a partir da config atual
  // (início informado, apagado ou trocado pelo professor).
  function sincronizarHoras(lista, cfg) {
    (lista || []).forEach(turma => {
      turma.horarios = horariosValidos(turma).map(h => {
        if (!h.turno || !h.periodo) return h;
        const turno = cfg.turnos.find(x => x.id === h.turno);
        const casa = turno && horariosDoTurno(turno).find(x => x.periodo === h.periodo);
        const novo = Object.assign({}, h);
        if (casa && casa.inicio) novo.hora = casa.inicio; else delete novo.hora;
        return novo;
      });
    });
    return lista;
  }
  // Quem ocupa a casa (turno, dia, período) — célula do editor.
  function ocupante(lista, dia, turnoId, periodo) {
    return (lista || []).find(t => horariosValidos(t).some(h =>
      h.dia === dia && h.turno === turnoId && h.periodo === periodo)) || null;
  }
  // Preenche/limpa uma célula: turmaId null limpa; outra turma no mesmo
  // horário sai da célula (o professor trocou a aula daquele horário).
  function definirCelula(lista, dia, turnoId, periodo, turmaId, hora) {
    (lista || []).forEach(t => {
      t.horarios = horariosValidos(t).filter(h =>
        !(h.dia === dia && h.turno === turnoId && h.periodo === periodo));
    });
    if (turmaId) {
      const turma = lista.find(t => t.id === turmaId);
      if (turma) {
        const casa = { dia, turno: turnoId, periodo };
        if (hora) casa.hora = hora;
        turma.horarios.push(casa);
      }
    }
    return lista;
  }

  // ---------- mostrar na home (escolha do professor) ----------
  // Desligado por padrão: a home fica limpa. Ligado no interruptor da
  // página Meu horário, a home abre com a faixa compacta do dia de
  // hoje. A escolha fica salva neste aparelho.
  function mostrarNaHome() {
    try { return localStorage.getItem(LS_HORARIO_HOME) === "1"; } catch (e) { return false; }
  }
  function definirMostrarNaHome(ligado) {
    try {
      if (ligado) localStorage.setItem(LS_HORARIO_HOME, "1");
      else localStorage.removeItem(LS_HORARIO_HOME);
      return true;
    } catch (e) { return false; }
  }
  function interruptorHomeHTML() {
    const ligado = mostrarNaHome();
    return `<div class="horario-home-linha">
      <span class="horario-home-texto"><b>Mostrar meu horário ao abrir o app</b>
      <small>${ligado ? "A home abre com o seu dia de hoje." : "Desligado, a home fica limpa."}</small></span>
      <button type="button" class="horario-interruptor" id="horario-na-home"
        role="switch" aria-checked="${ligado}"
        aria-label="Mostrar meu horário ao abrir o app"><span aria-hidden="true"></span></button>
    </div>`;
  }
  // Faixa compacta de hoje para a home: só o dia, na ordem dos
  // horários, intervalo como faixa simples, nenhum relógio chutado.
  // Toque abre o Meu horário. Fim de semana ou dia sem aula: some,
  // sem empurrar planejamento. agora: Date injetável (testes/prévia).
  function faixaHojeHTML(agora) {
    if (!mostrarNaHome()) return "";
    const data = agora || new Date();
    const dia = data.getDay();
    const lista = turmas();
    const cfg = configHorario();
    const turnos = dia < 1 || dia > 5 ? "" : cfg.turnos.filter(t => t.ativo).map(turno => {
      const casas = horariosDoTurno(turno);
      const ocupadas = casas.filter(h => ocupante(lista, dia, turno.id, h.periodo)).length;
      if (!ocupadas) return "";
      const itens = casas.map(h => {
        const t = ocupante(lista, dia, turno.id, h.periodo);
        const casa = `<span class="faixa-hoje-casa${t ? " horario-celula-" + corDaTurma(lista, t) : " faixa-hoje-livre"}">
          <small>${h.periodo}º</small><b>${t ? esc(t.nome) : "livre"}</b></span>`;
        const intervalo = h.periodo === turno.intervaloApos && h.periodo < turno.aulas
          ? `<span class="faixa-hoje-intervalo" aria-hidden="true"><span>intervalo</span></span>` : "";
        return casa + intervalo;
      }).join("");
      return `<span class="faixa-hoje-turno">
        <span class="faixa-hoje-turno-nome">${esc(turno.nome)}</span>
        <span class="faixa-hoje-casas">${itens}</span></span>`;
    }).filter(Boolean).join("");
    const faixa = turnos ? `<a class="faixa-hoje pq-nao-imprime" href="#/meu-horario"
      aria-label="Meu horário de hoje, ${DIAS[dia]} — toque para abrir e editar">
      <span class="faixa-hoje-cab"><span class="semana-tag">Meu horário</span>
      <b>Hoje, ${DIAS[dia]}</b><span class="faixa-hoje-abrir" aria-hidden="true">Abrir →</span></span>
      ${turnos}
    </a>` : "";
    // Um interruptor manda nos dois: ligado, a home abre com o dia de
    // hoje e os compromissos da semana; desligado, home limpa.
    return faixa + compromissosSemanaHTML(data);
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
      <div class="semana-hora"><b>${aula.periodo ? aula.periodo + "º" : esc(aula.hora || "")}</b>${aula.periodo ? `<small class="semana-periodo">horário${aula.hora ? " · " + esc(aula.hora) : ""}</small>` : ""}${selo}</div>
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
        ${prox ? `A semana começa ${rotuloQuando(prox)} com <b>${esc(prox.turma.nome)}</b>${prox.periodo ? ", no " + prox.periodo + "º horário" : ""} — e a aula já está pronta aqui quando você voltar.` : ""}</p>`;
    } else if (!hoje.length) {
      corpo = `<p class="semana-recado">Hoje não tem aula na sua grade. 🎉
        ${prox ? `A próxima é ${rotuloQuando(prox)}, <b>${esc(prox.turma.nome)}</b>${prox.periodo ? ", no " + prox.periodo + "º horário" : ""}.` : ""}</p>`;
    } else {
      const destaque = hoje.find(a => a.estado === "agora") || hoje.find(a => a.estado === "proxima") ||
        hoje.find(a => a.estado === "dia");
      corpo = `<div class="semana-lista">${hoje.map(a =>
        linhaAula(a, volumes, destaque && a === destaque)).join("")}</div>
        ${!destaque && prox ? `<p class="semana-recado">As aulas de hoje já foram. A próxima é ${rotuloQuando(prox)}, <b>${esc(prox.turma.nome)}</b>${prox.periodo ? ", no " + prox.periodo + "º horário" : ""}.</p>` : ""}`;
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
      ${faixaHorarioHoje(lista, dia)}
      ${faixaSemana(lista, dia)}
    </section>`;
  }

  // O horário do dia de relance na home: períodos em ordem, turma em
  // cada casa, casa de agora destacada. Tocar leva ao editor.
  function faixaHorarioHoje(lista, dia) {
    if (dia < 1 || dia > 5) return "";
    const cfg = configHorario();
    const blocos = cfg.turnos.filter(t => t.ativo).map(turno => {
      const casas = horariosDoTurno(turno).map(h => {
        const t = ocupante(lista, dia, turno.id, h.periodo);
        return `<a class="horario-hoje-casa${t ? " horario-celula-" + corDaTurma(lista, t) : " horario-hoje-livre"}"
          href="#/semana" aria-label="${h.periodo}º horário${h.inicio ? ", " + h.inicio : ""}: ${t ? esc(t.nome) : "livre"}">
          <small>${h.periodo}º${h.inicio ? " · " + h.inicio : ""}</small><b>${t ? esc(t.nome) : "livre"}</b></a>`;
      }).join("");
      return `<div class="horario-hoje-turno"><span class="horario-hoje-nome">${turno.nome}</span>
        <div class="horario-hoje-casas">${casas}</div></div>`;
    }).join("");
    return blocos ? `<div class="horario-hoje" aria-label="Seu horário de hoje">${blocos}</div>` : "";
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

  // ---------- calendário da agenda (abaixo da grade) ----------
  // Igor 23/12: embaixo do horário, um calendário para o professor
  // organizar a agenda e marcar datas. Tipos pensados no professor,
  // cada um com sua cor da casa. Dados só neste aparelho.
  const TIPOS = [
    { id: "prova", nome: "Prova", cor: "vermelho" },
    { id: "entrega", nome: "Entrega", cor: "azul" },
    { id: "reuniao", nome: "Reunião", cor: "amarelo" },
    { id: "feriado", nome: "Feriado / recesso", cor: "verde" },
    { id: "outro", nome: "Outro", cor: "rosa" }
  ];
  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const MESES_CURTO = ["jan", "fev", "mar", "abr", "mai", "jun",
    "jul", "ago", "set", "out", "nov", "dez"];
  function tipoDe(id) { return TIPOS.find(t => t.id === id) || TIPOS[TIPOS.length - 1]; }
  function chaveData(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") +
      "-" + String(d.getDate()).padStart(2, "0");
  }
  function dataDaChave(chave) {
    const p = String(chave || "").split("-").map(Number);
    return p.length === 3 && p[0] > 0 ? new Date(p[0], p[1] - 1, p[2]) : null;
  }
  function somarDias(d, n) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() + n);
    return x;
  }
  function compromissoValido(c) {
    return c && c.id && /^\d{4}-\d{2}-\d{2}$/.test(c.data || "") &&
      String(c.texto || "").trim();
  }
  function agenda() {
    return lsGet(LS_AGENDA).filter(compromissoValido)
      .map(c => ({ id: c.id, data: c.data, texto: String(c.texto).trim(), tipo: tipoDe(c.tipo).id,
        // vínculo com o Planejamento: prova marcada sabe de qual bloco do ano é
        plano: (c.plano && c.plano.materia && c.plano.ano) ? c.plano : undefined }))
      .sort((a, b) => a.data.localeCompare(b.data) || a.texto.localeCompare(b.texto));
  }
  function salvarAgenda(lista) {
    if (!lsSet(LS_AGENDA, lista))
      toast("Não consegui salvar neste aparelho (armazenamento cheio ou bloqueado).");
  }
  function compromissosDoDia(lista, chave) {
    return (lista || []).filter(c => c.data === chave);
  }
  // Próximos compromissos a partir de hoje (inclui hoje), em ordem.
  function proximosCompromissos(lista, hoje, limite) {
    const ini = chaveData(hoje);
    return (lista || []).filter(c => c.data >= ini).slice(0, limite || 5);
  }
  // Compromissos da semana: hoje e os próximos 6 dias — nunca mostra
  // o que já passou e atravessa a virada do mês sem confundir.
  function compromissosDaSemana(lista, hoje) {
    const ini = chaveData(hoje), fim = chaveData(somarDias(hoje, 6));
    return (lista || []).filter(c => c.data >= ini && c.data <= fim);
  }
  // Grade do mês: 42 casas, segunda a domingo, com os dias dos meses
  // vizinhos esmaecidos nas pontas.
  function gradeMes(ano, mes) {
    const primeiro = new Date(ano, mes, 1);
    const recuo = (primeiro.getDay() + 6) % 7; // segunda = 0
    const inicio = somarDias(primeiro, -recuo);
    const casas = Array.from({ length: 42 }, (_, i) => {
      const d = somarDias(inicio, i);
      return { chave: chaveData(d), dia: d.getDate(), doMes: d.getMonth() === mes };
    });
    // Semana inteira do mês vizinho não entra: menos poluição.
    while (casas.length > 28 && casas.slice(-7).every(c => !c.doMes)) casas.length -= 7;
    return casas;
  }
  function rotuloDia(chave, hoje) {
    const d = dataDaChave(chave);
    if (!d) return chave;
    if (chave === chaveData(hoje)) return "hoje";
    if (chave === chaveData(somarDias(hoje, 1))) return "amanhã";
    return DIAS_CURTO[d.getDay()] + ", " + d.getDate() + " de " + MESES_CURTO[d.getMonth()];
  }
  // Compromissos da semana na home — só com o interruptor ligado
  // (quem chama é faixaHojeHTML) e só se houver algum: sem
  // compromisso, nada aparece e a home não polui.
  function compromissosSemanaHTML(agora) {
    const hoje = agora || new Date();
    const lista = compromissosDaSemana(agenda(), hoje);
    if (!lista.length) return "";
    const itens = lista.map(c => {
      const t = tipoDe(c.tipo);
      return `<span class="compromisso-linha">
        <span class="compromisso-ponto compromisso-${t.cor}" aria-hidden="true"></span>
        <b>${esc(rotuloDia(c.data, hoje))}</b>
        <span class="compromisso-texto">${esc(c.texto)}</span>
        <small>${esc(t.nome)}</small></span>`;
    }).join("");
    return `<a class="compromissos-semana pq-nao-imprime" href="#/meu-horario"
      aria-label="Compromissos da semana — toque para abrir o calendário">
      <span class="faixa-hoje-cab"><span class="semana-tag">Agenda</span>
      <b>Compromissos da semana</b><span class="faixa-hoje-abrir" aria-hidden="true">Abrir →</span></span>
      ${itens}
    </a>`;
  }

  let mesAberto = null;    // {ano, mes} do calendário
  let diaAberto = null;    // chave YYYY-MM-DD selecionada
  let editandoId = null;   // compromisso em edição no painel
  function calendarioHTML() {
    const hoje = new Date();
    if (!mesAberto) mesAberto = { ano: hoje.getFullYear(), mes: hoje.getMonth() };
    if (!diaAberto) diaAberto = chaveData(hoje);
    const lista = agenda();
    const chaveHoje = chaveData(hoje);
    const cab = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"].map(d =>
      `<span class="cal-semana" aria-hidden="true">${d}</span>`).join("");
    const casas = gradeMes(mesAberto.ano, mesAberto.mes).map((c, i) => {
      const doDia = compromissosDoDia(lista, c.chave);
      const pontos = doDia.slice(0, 3).map(x =>
        `<span class="cal-ponto compromisso-${tipoDe(x.tipo).cor}"></span>`).join("");
      const d = dataDaChave(c.chave);
      return `<button type="button" style="animation-delay:${i * 8}ms"
        class="cal-dia${c.doMes ? "" : " cal-dia-fora"}${c.chave === chaveHoje ? " cal-dia-hoje" : ""}${c.chave === diaAberto ? " cal-dia-aberto" : ""}"
        data-cal-dia="${c.chave}" aria-pressed="${c.chave === diaAberto}"
        aria-label="${d.getDate()} de ${MESES[d.getMonth()]}${c.chave === chaveHoje ? ", hoje" : ""}${doDia.length ? ": " + doDia.map(x => esc(x.texto)).join("; ") : ""}">
        <b>${c.dia}</b><span class="cal-pontos" aria-hidden="true">${pontos}</span></button>`;
    }).join("");
    return `<section class="card calendario" aria-label="Calendário da agenda">
      <div class="horario-editor-cab">
        <div><h2 class="horario-editor-titulo">Calendário</h2>
        <p class="horario-editor-sub">Toque num dia para marcar prova, entrega, reunião…</p></div>
        <button type="button" class="horario-imprimir" id="calendario-imprimir">Imprimir</button>
      </div>
      <div class="cal-cab">
        <button type="button" class="cal-nav" data-cal-mes="-1" aria-label="Mês anterior">‹</button>
        <b class="cal-mes">${MESES[mesAberto.mes]} <span>${mesAberto.ano}</span></b>
        <button type="button" class="cal-nav" data-cal-mes="1" aria-label="Próximo mês">›</button>
        <button type="button" class="cal-hoje" id="calendario-hoje">Hoje</button>
      </div>
      <div class="cal-grade" role="group" aria-label="${MESES[mesAberto.mes]} de ${mesAberto.ano}">${cab}${casas}</div>
      ${painelDiaHTML(lista, hoje)}
      ${proximasHTML(lista, hoje)}
    </section>
    ${calendarioImprimivelHTML(lista)}`;
  }
  function painelDiaHTML(lista, hoje) {
    const d = dataDaChave(diaAberto);
    const doDia = compromissosDoDia(lista, diaAberto);
    const editando = editandoId ? lista.find(c => c.id === editandoId) : null;
    const tipoSel = editando ? editando.tipo : "outro";
    const itens = doDia.map(c => {
      const t = tipoDe(c.tipo);
      return `<li class="cal-item">
        <span class="compromisso-ponto compromisso-${t.cor}" aria-hidden="true"></span>
        <span class="cal-item-texto"><b>${esc(c.texto)}</b><small>${esc(t.nome)}${c.plano ? ` · <a href="#/planejamento?materia=${encodeURIComponent(c.plano.materia)}&ano=${encodeURIComponent(c.plano.ano)}">ver no Planejamento →</a>` : ""}</small></span>
        <button type="button" class="cal-item-acao" data-cal-editar="${esc(c.id)}"
          aria-label="Editar ${esc(c.texto)}">✎</button>
        <button type="button" class="cal-item-acao" data-cal-apagar="${esc(c.id)}"
          aria-label="Apagar ${esc(c.texto)}">✕</button></li>`;
    }).join("");
    return `<div class="cal-painel">
      <h3>${DIAS[d.getDay()][0].toUpperCase() + DIAS[d.getDay()].slice(1)}, ${d.getDate()} de ${MESES[d.getMonth()]}${diaAberto === chaveData(hoje) ? " · hoje" : ""}</h3>
      ${doDia.length ? `<ul class="cal-lista">${itens}</ul>`
        : `<p class="cal-vazio">Nada marcado neste dia.</p>`}
      <form class="cal-form" id="calendario-form">
        <input class="pq-select cal-texto" id="calendario-texto" type="text" maxlength="80"
          value="${editando ? esc(editando.texto) : ""}"
          placeholder="Ex.: Prova do 7º B" aria-label="O que marcar neste dia">
        <div class="cal-tipos" role="group" aria-label="Tipo do compromisso">
          ${TIPOS.map(t => `<button type="button" class="cal-tipo compromisso-chip-${t.cor}"
            data-cal-tipo="${t.id}" aria-pressed="${t.id === tipoSel}">${esc(t.nome)}</button>`).join("")}
        </div>
        <div class="cal-form-acoes">
          <button type="submit" class="pq-btn pq-btn-vermelho">${editando ? "Salvar" : "Marcar neste dia"}</button>
          ${editando ? `<button type="button" class="semana-dispensar" id="calendario-cancelar">Cancelar edição</button>` : ""}
        </div>
      </form>
    </div>`;
  }
  function proximasHTML(lista, hoje) {
    const prox = proximosCompromissos(lista, hoje, 5);
    if (!prox.length) return "";
    const itens = prox.map(c => {
      const t = tipoDe(c.tipo);
      const d = dataDaChave(c.data);
      return `<li><button type="button" class="cal-proxima" data-cal-dia="${c.data}">
        <span class="cal-proxima-data"><b>${d.getDate()}</b><small>${MESES_CURTO[d.getMonth()]}</small></span>
        <span class="compromisso-ponto compromisso-${t.cor}" aria-hidden="true"></span>
        <span class="cal-item-texto"><b>${esc(c.texto)}</b>
        <small>${esc(rotuloDia(c.data, hoje))} · ${esc(t.nome)}</small></span></button></li>`;
    }).join("");
    return `<div class="cal-proximas"><h3>O que vem aí</h3><ul class="cal-lista">${itens}</ul></div>`;
  }
  // Folha neutra do calendário: só título, mês e marcações, sem marca.
  function calendarioImprimivelHTML(lista) {
    const cab = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"]
      .map(d => `<th>${d}</th>`).join("");
    const casas = gradeMes(mesAberto.ano, mesAberto.mes);
    let linhas = "";
    for (let s = 0; s < casas.length / 7; s++) {
      linhas += "<tr>" + casas.slice(s * 7, s * 7 + 7).map(c => {
        const doDia = compromissosDoDia(lista, c.chave);
        return `<td class="${c.doMes ? "" : "cal-imp-fora"}"><b>${c.dia}</b>${
          doDia.map(x => `<br><small>${esc(x.texto)}</small>`).join("")}</td>`;
      }).join("") + "</tr>";
    }
    return `<section class="calendario-imprime" aria-hidden="true">
      <h1>Calendário — ${MESES[mesAberto.mes]} de ${mesAberto.ano}</h1>
      <table><thead><tr>${cab}</tr></thead><tbody>${linhas}</tbody></table></section>`;
  }

  // ---------- página #/semana: montar a grade ----------
  let diaEscolhido = {}; // turmaId -> dia selecionado no formulário de horário
  function chipsHorarios(turma) {
    const hs = horariosValidos(turma).slice()
      .sort((a, b) => a.dia - b.dia || (a.periodo || 99) - (b.periodo || 99) ||
        String(a.hora || "").localeCompare(String(b.hora || "")));
    if (!hs.length) return `<p class="semana-sem-horario">Sem horário ainda — toque nos dias e no horário aqui embaixo.</p>`;
    return `<div class="semana-chips">${hs.map(h =>
      `<span class="semana-chip"><b>${DIAS_CURTO[h.dia]}</b> ${h.periodo ? h.periodo + "º horário" : esc(h.hora)}${h.periodo && h.hora ? " · " + esc(h.hora) : ""}
        <button type="button" data-semana-tirar="${esc(turma.id)}|${h.dia}|${esc(h.hora || "")}|${esc(h.turno || "")}|${h.periodo || ""}"
          aria-label="Tirar ${DIAS[h.dia]}${h.periodo ? ", " + h.periodo + "º horário" : " às " + esc(h.hora)} de ${esc(turma.nome)}">✕</button></span>`).join("")}</div>`;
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
          <input type="time" name="hora" required aria-label="Horário da aula de ${esc(turma.nome)}">
        </label>
        <button type="submit" class="pq-btn pq-btn-vermelho">Adicionar</button>
      </form>
    </article>`;
  }

  // ---------- editor do horário semanal ----------
  let turnoAberto = null;   // id do turno na aba aberta
  let celulaAberta = null;  // {turno, dia, hora, periodo} esperando escolha
  // casa da grade no celular é estreita: matéria abreviada (MAT, LP...)
  function abreviaturaMateria(m) {
    const mapa = { "Matemática": "MAT", "Língua Portuguesa": "LP", "Biologia": "BIO",
      "História": "HIST", "Geografia": "GEO", "Física": "FIS", "Química": "QUI",
      "Arte": "ARTE", "Ciências": "CIE", "Língua Inglesa": "ING", "Inglês": "ING",
      "Espanhol": "ESP", "Filosofia": "FIL", "Sociologia": "SOC",
      "Educação Física": "EF", "Ensino Religioso": "ER", "Projeto de Vida": "PV" };
    return mapa[m] || String(m || "").slice(0, 4).toUpperCase();
  }
  function corDaTurma(lista, turma) {
    const i = lista.findIndex(t => t.id === turma.id);
    return CORES[(i < 0 ? 0 : i) % CORES.length];
  }
  function gradeTurnoHTML(cfg, turno, lista) {
    const horarios = horariosDoTurno(turno);
    const cab = `<div class="grade-canto" aria-hidden="true"></div>` + [1,2,3,4,5].map(d =>
      `<div class="grade-dia" aria-hidden="true">${DIAS_CURTO[d]}</div>`).join("");
    const linhas = horarios.map(h => {
      const celulas = [1,2,3,4,5].map(d => {
        const atraso = ((h.periodo - 1) * 5 + (d - 1)) * 18;
        const t = ocupante(lista, d, turno.id, h.periodo);
        const aberta = celulaAberta && celulaAberta.turno === turno.id &&
          celulaAberta.dia === d && celulaAberta.periodo === h.periodo;
        return `<button type="button" class="grade-casa${t ? " grade-casa-" + corDaTurma(lista, t) : " grade-casa-vazia"}${aberta ? " grade-casa-aberta" : ""}"
          style="animation-delay:${atraso}ms"
          data-horario-celula="${turno.id}|${d}|${h.periodo}"
          aria-label="${DIAS[d]}, ${h.periodo}º horário${h.inicio ? ", " + h.inicio : ""}: ${t ? esc(t.nome) : "livre — toque para preencher"}">
          ${t ? `<b>${esc(t.nome)}</b><small><span class="grade-casa-materia">${esc(t.materia || "")}</span><span class="grade-casa-abrev" aria-hidden="true">${esc(abreviaturaMateria(t.materia))}</span></small>` : `<span class="grade-mais" aria-hidden="true">+</span>`}
        </button>`;
      }).join("");
      const intervalo = h.periodo === turno.intervaloApos
        ? `<div class="grade-intervalo" aria-hidden="true"><span>intervalo</span></div>` : "";
      return `<div class="grade-periodo"><b>${h.periodo}º</b>${h.inicio ? `<small>${h.inicio}</small>` : ""}</div>${celulas}${intervalo}`;
    }).join("");
    return `<div class="grade" role="group" aria-label="Horário semanal da ${esc(turno.nome.toLowerCase())}: toque numa casa para escolher a turma">${cab}${linhas}</div>`;
  }
  function seletorCelulaHTML(lista) {
    if (!celulaAberta) return "";
    const atual = ocupante(lista, celulaAberta.dia, celulaAberta.turno, celulaAberta.periodo);
    return `<div class="horario-seletor" role="group" aria-label="Escolher turma">
      <p><b>${DIAS[celulaAberta.dia]}, ${celulaAberta.periodo}º horário</b>
      ${atual ? `— hoje é <b>${esc(atual.nome)}</b>. Trocar por:` : "— qual turma entra aqui?"}</p>
      <div class="horario-seletor-opcoes">
        ${lista.map(t => `<button type="button" class="horario-opcao horario-celula-${corDaTurma(lista, t)}"
          data-horario-escolher="${esc(t.id)}"><b>${esc(t.nome)}</b><small>${esc([t.materia, t.ano].filter(Boolean).join(" · "))}</small></button>`).join("")}
        ${atual ? `<button type="button" class="horario-opcao horario-opcao-limpar" data-horario-escolher="">Deixar livre</button>` : ""}
        <button type="button" class="horario-opcao horario-opcao-fechar" data-horario-fechar>Fechar</button>
      </div>
      ${lista.length ? "" : `<p class="semana-sem-horario">Cadastre a primeira turma aqui embaixo e volte para preencher.</p>`}
    </div>`;
  }
  function configTurnoHTML(turno) {
    const op = (v, rotulo, sel) => `<option value="${v}"${sel ? " selected" : ""}>${rotulo}</option>`;
    return `<form class="horario-config" data-horario-config="${turno.id}">
      <label>Começa às <span class="horario-opcional">(se quiser)</span>
        <input type="time" name="inicio" value="${turno.inicio}" aria-label="Início do turno da ${esc(turno.nome.toLowerCase())}, opcional"></label>
      <label>Horários <select name="aulas" aria-label="Quantidade de horários">${[4,5,6,7].map(n =>
        op(n, n, n === turno.aulas)).join("")}</select></label>
      <label>Aula de <select name="duracao" aria-label="Duração de cada aula">${[45,50,60].map(n =>
        op(n, n + " min", n === turno.duracao)).join("")}</select></label>
      <label>Intervalo <select name="intervaloApos" aria-label="Intervalo depois de qual horário">
        ${op(0, "sem", turno.intervaloApos === 0)}${[1,2,3,4,5].map(n =>
          op(n, "após o " + n + "º", n === turno.intervaloApos)).join("")}</select></label>
      <label>de <span class="horario-opcional">(se quiser)</span>
        <input type="number" name="intervaloMin" min="1" max="60" inputmode="numeric"
          value="${turno.intervaloMin == null ? "" : turno.intervaloMin}" placeholder="min"
          aria-label="Duração do intervalo em minutos, opcional"></label>
      <p class="horario-config-nota">Cada escola começa num horário. Sem informar, vale só 1º, 2º, 3º, intervalo, 4º, 5º</p>
    </form>`;
  }
  function editorHorarioHTML(lista) {
    const cfg = configHorario();
    if (!turnoAberto || !cfg.turnos.find(t => t.id === turnoAberto && t.ativo))
      turnoAberto = (cfg.turnos.find(t => t.ativo) || cfg.turnos[0]).id;
    const turno = cfg.turnos.find(t => t.id === turnoAberto);
    const abas = cfg.turnos.map(t => t.ativo
      ? `<button type="button" class="horario-aba" data-horario-aba="${t.id}" aria-pressed="${t.id === turnoAberto}">${t.nome}</button>`
      : `<button type="button" class="horario-aba horario-aba-inativa" data-horario-ligar="${t.id}"
          aria-label="Adicionar turno da ${t.nome.toLowerCase()}">+ ${t.nome}</button>`).join("");
    return `<section class="card horario-editor" aria-label="Horário semanal">
      <div class="horario-editor-cab">
        <div><h2 class="horario-editor-titulo">Turno da ${esc(turno.nome.toLowerCase())}</h2>
        <p class="horario-editor-sub">Toque numa casa e escolha a turma.</p></div>
        <button type="button" class="horario-imprimir" id="horario-imprimir">Imprimir</button>
      </div>
      ${interruptorHomeHTML()}
      <div class="horario-abas" role="group" aria-label="Turnos">${abas}</div>
      <details class="horario-ajuste"><summary>Ajustar o turno (início, intervalo…)</summary>
      ${configTurnoHTML(turno)}</details>
      ${gradeTurnoHTML(cfg, turno, lista)}
      ${seletorCelulaHTML(lista)}
    </section>
    ${horarioImprimivelHTML(cfg, lista)}`;
  }
  // Folha neutra do horário: só título e grade, sem marca do app.
  function horarioImprimivelHTML(cfg, lista) {
    const blocos = cfg.turnos.filter(t => t.ativo).map(turno => {
      const linhas = horariosDoTurno(turno).map(h => `<tr>
        <th scope="row">${h.periodo}º${h.inicio ? `<br><small>${h.inicio}${h.fim ? "–" + h.fim : ""}</small>` : ""}</th>
        ${[1,2,3,4,5].map(d => { const t = ocupante(lista, d, turno.id, h.periodo);
          return `<td>${t ? `<b>${esc(t.nome)}</b><br><small>${esc(t.materia || "")}</small>` : ""}</td>`; }).join("")}
      </tr>${h.periodo === turno.intervaloApos
        ? `<tr class="horario-imp-intervalo"><td colspan="6">intervalo</td></tr>` : ""}`).join("");
      return `<h2>${esc(turno.nome)}</h2>
        <table><thead><tr><th>Horário</th>${[1,2,3,4,5].map(d =>
          `<th>${DIAS[d]}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table>`;
    }).join("");
    return `<section class="horario-imprime" aria-hidden="true"><h1>Horário semanal</h1>${blocos}</section>`;
  }

  function view() {
    const lista = turmas();
    return `<div class="pq semana-pagina">
      <div class="pq-cab pq-nao-imprime"><h1>Meu horário</h1>
      <p>Sua grade da semana, do jeito da escola. Fica salvo neste aparelho.</p></div>
      <div class="pq-nao-imprime">${editorHorarioHTML(lista)}</div>
      <div class="pq-nao-imprime">${calendarioHTML()}</div>
      <form id="semana-form-turma" class="card semana-nova pq-nao-imprime">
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
        ? `<div class="pq-nao-imprime"><h2 class="section-title">Aulas fora do horário padrão</h2>
           <p class="section-sub">Aula em sábado ou em horário quebrado? Adicione direto na turma, aqui embaixo.</p>
           <div class="semana-grade">${lista.map(cardTurmaGrade).join("")}</div>
           <p class="semana-pronto">${temGrade(lista)
             ? `Grade montada ✓`
             : "Toque nas casas do horário aqui em cima para preencher sua semana."}</p></div>`
        : `<div class="pq-vazio pq-nao-imprime"><b>Nenhuma turma ainda.</b><br>
           Adicione a primeira aqui em cima — nome, matéria e ano. Depois é só tocar nas casas do horário para colocar cada turma no seu lugar.</div>`}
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

    const interruptor = document.getElementById("horario-na-home");
    if (interruptor) interruptor.addEventListener("click", () => {
      const ligar = !mostrarNaHome();
      if (!definirMostrarNaHome(ligar)) {
        toast("Não consegui salvar neste aparelho (armazenamento cheio ou bloqueado).");
        return;
      }
      toast(ligar
        ? "Pronto — ao abrir o app, seu horário de hoje aparece na home. ✓"
        : "Desligado — a home volta a ficar limpa. ✓");
      rerender();
    });

    // editor do horário semanal
    document.querySelectorAll("[data-horario-aba]").forEach(b => b.addEventListener("click", () => {
      turnoAberto = b.getAttribute("data-horario-aba"); celulaAberta = null; rerender();
    }));
    document.querySelectorAll("[data-horario-ligar]").forEach(b => b.addEventListener("click", () => {
      const cfg = configHorario();
      const t = cfg.turnos.find(x => x.id === b.getAttribute("data-horario-ligar"));
      if (t) { t.ativo = true; salvarConfig(cfg); turnoAberto = t.id; celulaAberta = null;
        toast("Turno da " + t.nome.toLowerCase() + " ligado. Monte o horário dele. ✓"); rerender(); }
    }));
    document.querySelectorAll("[data-horario-config]").forEach(f => f.addEventListener("change", () => {
      const cfg = configHorario();
      const t = cfg.turnos.find(x => x.id === f.getAttribute("data-horario-config"));
      if (!t) return;
      const fd = new FormData(f);
      Object.assign(t, turnoValido({
        inicio: fd.get("inicio"), aulas: fd.get("aulas"), duracao: fd.get("duracao"),
        intervaloApos: fd.get("intervaloApos"), intervaloMin: fd.get("intervaloMin"), ativo: true
      }, TURNOS_PADRAO.find(p => p.id === t.id)));
      salvarConfig(cfg);
      salvarTurmas(sincronizarHoras(turmas(), cfg));
      celulaAberta = null; rerender();
    }));
    document.querySelectorAll("[data-horario-celula]").forEach(b => b.addEventListener("click", () => {
      const [turno, dia, periodo] = b.getAttribute("data-horario-celula").split("|");
      celulaAberta = { turno, dia: Number(dia), periodo: Number(periodo) };
      rerender();
      const sel = document.querySelector(".horario-seletor");
      if (sel) sel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }));
    document.querySelectorAll("[data-horario-escolher]").forEach(b => b.addEventListener("click", () => {
      if (!celulaAberta) return;
      const turmaId = b.getAttribute("data-horario-escolher") || null;
      const cfg = configHorario();
      const turno = cfg.turnos.find(x => x.id === celulaAberta.turno);
      const casa = turno && horariosDoTurno(turno).find(x => x.periodo === celulaAberta.periodo);
      const lista = definirCelula(turmas(), celulaAberta.dia, celulaAberta.turno,
        celulaAberta.periodo, turmaId, casa && casa.inicio);
      salvarTurmas(lista);
      const turma = turmaId && lista.find(t => t.id === turmaId);
      toast(turma
        ? turma.nome + " entrou " + DIAS[celulaAberta.dia] + ", " + celulaAberta.periodo + "º horário. ✓"
        : "Casa liberada. ✓");
      celulaAberta = null; rerender();
    }));
    const fechar = document.querySelector("[data-horario-fechar]");
    if (fechar) fechar.addEventListener("click", () => { celulaAberta = null; rerender(); });
    const imprimir = document.getElementById("horario-imprimir");
    if (imprimir) imprimir.addEventListener("click", () => {
      const antes = document.title;
      document.title = "Horário semanal";
      window.addEventListener("afterprint", () => { document.title = antes; }, { once: true });
      window.print();
    });
    // calendário da agenda
    document.querySelectorAll("[data-cal-dia]").forEach(b => b.addEventListener("click", () => {
      diaAberto = b.getAttribute("data-cal-dia");
      const d = dataDaChave(diaAberto);
      if (d) mesAberto = { ano: d.getFullYear(), mes: d.getMonth() };
      editandoId = null; rerender();
      const painel = document.querySelector(".cal-painel");
      if (painel) painel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }));
    document.querySelectorAll("[data-cal-mes]").forEach(b => b.addEventListener("click", () => {
      const salto = Number(b.getAttribute("data-cal-mes"));
      const d = new Date(mesAberto.ano, mesAberto.mes + salto, 1);
      mesAberto = { ano: d.getFullYear(), mes: d.getMonth() };
      editandoId = null; rerender();
    }));
    const calHoje = document.getElementById("calendario-hoje");
    if (calHoje) calHoje.addEventListener("click", () => {
      const hoje = new Date();
      mesAberto = { ano: hoje.getFullYear(), mes: hoje.getMonth() };
      diaAberto = chaveData(hoje); editandoId = null; rerender();
    });
    document.querySelectorAll("[data-cal-tipo]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll("[data-cal-tipo]").forEach(x =>
        x.setAttribute("aria-pressed", String(x === b)));
    }));
    const calForm = document.getElementById("calendario-form");
    if (calForm) calForm.addEventListener("submit", e => {
      e.preventDefault();
      const texto = document.getElementById("calendario-texto").value.trim();
      if (!texto) { toast("Escreva o que quer marcar neste dia."); return; }
      const tipoBtn = document.querySelector('[data-cal-tipo][aria-pressed="true"]');
      const tipo = tipoBtn ? tipoBtn.getAttribute("data-cal-tipo") : "outro";
      const lista = agenda();
      if (editandoId) {
        const c = lista.find(x => x.id === editandoId);
        if (c) { c.texto = texto; c.tipo = tipo; }
        toast("Marcação atualizada. ✓");
      } else {
        lista.push({ id: "agenda-" + Date.now().toString(36) + "-" +
          Math.random().toString(36).slice(2, 8), data: diaAberto, texto, tipo });
        toast("Marcado: " + texto + " — " + rotuloDia(diaAberto, new Date()) + ". ✓");
      }
      salvarAgenda(lista);
      editandoId = null; rerender();
    });
    document.querySelectorAll("[data-cal-editar]").forEach(b => b.addEventListener("click", () => {
      editandoId = b.getAttribute("data-cal-editar"); rerender();
      const campo = document.getElementById("calendario-texto");
      if (campo) { campo.focus(); campo.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    }));
    document.querySelectorAll("[data-cal-apagar]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-cal-apagar");
      const lista = agenda();
      const c = lista.find(x => x.id === id);
      salvarAgenda(lista.filter(x => x.id !== id));
      if (editandoId === id) editandoId = null;
      toast(c ? "Apagado: " + c.texto + ". ✓" : "Marcação apagada. ✓");
      rerender();
    }));
    const calCancelar = document.getElementById("calendario-cancelar");
    if (calCancelar) calCancelar.addEventListener("click", () => { editandoId = null; rerender(); });
    const calImprimir = document.getElementById("calendario-imprimir");
    if (calImprimir) calImprimir.addEventListener("click", () => {
      const antes = document.title;
      document.title = "Calendário — " + MESES[mesAberto.mes] + " de " + mesAberto.ano;
      document.body.classList.add("imprimindo-calendario");
      window.addEventListener("afterprint", () => {
        document.title = antes;
        document.body.classList.remove("imprimindo-calendario");
      }, { once: true });
      window.print();
    });
    document.querySelectorAll("[data-semana-tirar]").forEach(b => b.addEventListener("click", () => {
      const [id, dia, hora, turnoId, periodo] = b.getAttribute("data-semana-tirar").split("|");
      const lista = turmas();
      const turma = lista.find(t => t.id === id);
      if (!turma) return;
      turma.horarios = horariosValidos(turma)
        .filter(h => !(h.dia === Number(dia) &&
          (periodo ? h.turno === turnoId && h.periodo === Number(periodo) : h.hora === hora)));
      salvarTurmas(lista);
      rerender();
    }));
  }

  window.PackSemana = { homeHTML, faixaHojeHTML, bindHome, view, bind };
  window.PACK_VIEWS.semana = { view, bind };
  // Lógica pura exposta para os testes (tools/test-semana.js).
  window.PackSemana._test = {
    horariosValidos, temGrade, aulasDaSemana, aulasDoDia, marcarHoje,
    proximaAula, rotuloQuando, volumeDaTurma, linksDaTurma, homeHTML,
    configHorario, horariosDoTurno, ocupante, definirCelula, turnoValido, TURNOS_PADRAO,
    sincronizarHoras, gradeTurnoHTML, mostrarNaHome, definirMostrarNaHome,
    interruptorHomeHTML, faixaHojeHTML,
    agenda, gradeMes, compromissosDoDia, proximosCompromissos,
    compromissosDaSemana, compromissosSemanaHTML, calendarioHTML,
    chaveData, somarDias, TIPOS
  };
})();
