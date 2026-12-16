// App Professor Cansado — ENEM: treino cronometrado + repertório de redação.
// Seção dentro da página ENEM (ids prefixados "enem-treino-"). Somente classes
// CSS existentes; nenhum estilo novo. Histórico em localStorage "pq-enem-historico".
(function () {
  "use strict";
  window.PACK_VIEWS = window.PACK_VIEWS || {};

  const AREAS = ["Linguagens", "Matemática", "Ciências da Natureza", "Ciências Humanas"];
  const LS_HIST = "pq-enem-historico";
  const MIN_POR_QUESTAO = 3;

  // estado em memória (sobrevive a re-render da página ENEM)
  const estado = {
    fase: "config",            // config | treino | resultado
    area: "todas",
    quantidade: 10,
    questoes: [],
    respostas: [],
    indice: 0,
    restanteSeg: 0,
    totalSeg: 0,
    pausado: false,
    timer: null,
    eixo: "todos",
    confirmarFim: false,
    simulado: null,            // {questoes, area} da folha imprimível
    mostrarGabarito: false
  };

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
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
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
  function questoes() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.enem && window.PACK_CONTEUDO.enem.questoes) || [];
  }
  function repertorio() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.enem && window.PACK_CONTEUDO.enem.repertorio) || [];
  }
  function embaralha(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function formataTempo(seg) {
    seg = Math.max(0, seg);
    const m = String(Math.floor(seg / 60)).padStart(2, "0");
    const s = String(seg % 60).padStart(2, "0");
    return m + ":" + s;
  }
  function historico() {
    try {
      const v = JSON.parse(localStorage.getItem(LS_HIST) || "[]");
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function salvaHistorico(registro) {
    try {
      const lista = [registro].concat(historico()).slice(0, 20);
      localStorage.setItem(LS_HIST, JSON.stringify(lista));
    } catch (e) {}
  }

  // ---------- seleção das questões ----------
  function sorteiaQuestoes() {
    const todas = questoes();
    if (estado.area !== "todas") {
      return embaralha(todas.filter(q => q.area === estado.area)).slice(0, estado.quantidade);
    }
    // mistura equilibrada: rodízio entre as áreas
    const porArea = AREAS.map(a => embaralha(todas.filter(q => q.area === a)));
    const escolhidas = [];
    let rodada = 0;
    while (escolhidas.length < estado.quantidade) {
      let avancou = false;
      for (const pilha of porArea) {
        if (pilha[rodada]) { escolhidas.push(pilha[rodada]); avancou = true; }
        if (escolhidas.length >= estado.quantidade) break;
      }
      if (!avancou) break;
      rodada++;
    }
    return embaralha(escolhidas);
  }

  // ---------- cronômetro ----------
  function paraTimer() {
    if (estado.timer) { clearInterval(estado.timer); estado.timer = null; }
  }
  function iniciaTimer() {
    paraTimer();
    estado.timer = setInterval(() => {
      const el = document.getElementById("enem-treino-tempo");
      if (!el || estado.fase !== "treino") { paraTimer(); return; }
      if (estado.pausado) return;
      estado.restanteSeg = Math.max(0, estado.restanteSeg - 1);
      el.textContent = formataTempo(estado.restanteSeg);
      if (estado.restanteSeg <= 60) el.style.color = "var(--pq-vermelho)";
      if (estado.restanteSeg <= 0) {
        paraTimer();
        toast("Tempo esgotado! Corrigindo o treino.");
        finaliza();
      }
    }, 1000);
  }

  // ---------- telas ----------
  function telaConfig() {
    const todas = questoes();
    const hist = historico();
    const chipArea = (valor, rotulo, n) =>
      `<button type="button" class="pq-chip" data-enem-treino-area="${esc(valor)}" aria-pressed="${estado.area === valor}">${esc(rotulo)} <small>(${n})</small></button>`;
    return `<div class="card" style="padding:20px;margin-bottom:18px">
      <p class="pq-rotulo">Treino cronometrado · questões originais no estilo ENEM</p>
      <h3>Monte seu treino</h3>
      <p>${todas.length} questões com gabarito comentado. Ritmo de prova: ${MIN_POR_QUESTAO} minutos por questão. A correção e o gabarito aparecem só no fim, como no exame de verdade.</p>
      <div class="pq-filtros"><span class="pq-rotulo">Área</span>
        ${chipArea("todas", "Todas as áreas", todas.length)}
        ${AREAS.map(a => chipArea(a, a, todas.filter(q => q.area === a).length)).join("")}
      </div>
      <div class="pq-filtros"><span class="pq-rotulo">Quantidade</span>
        ${[5, 10, 20].map(n => `<button type="button" class="pq-chip" data-enem-treino-qtd="${n}" aria-pressed="${estado.quantidade === n}">${n} questões · ${n * MIN_POR_QUESTAO} min</button>`).join("")}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button type="button" class="btn btn-green" id="enem-treino-comecar" ${todas.length ? "" : "disabled"}>Começar o treino</button>
      </div>

      ${hist.length ? `<p class="pq-rotulo" style="margin-top:18px">Seus últimos treinos neste aparelho</p>
        <ul>${hist.slice(0, 5).map(h => `<li>${esc(h.data)} — ${esc(h.area)} · ${h.acertos} de ${h.quantidade} acertos · ${formataTempo(h.tempoSeg)} usados</li>`).join("")}</ul>
        <button type="button" class="pq-btn pq-btn-sm" id="enem-treino-limpar-historico">Limpar histórico</button>` : ""}
    </div>
    <div class="card" style="padding:20px;margin-bottom:18px">
      <p class="pq-rotulo">Para aplicar em sala · imprimir</p>
      <h3>Atividades de 1 folha, por área</h3>
      <p>Cada atividade é <b>uma folha A4 única de uma área só</b>, em formato de prova do ENEM: 5 questões, cartão-resposta no rodapé, folha neutra sem marca e sem gabarito. O gabarito comentado você vê aqui no app, só na tela. Toque na área:</p>
      <div class="enem-atividade-areas">
        ${AREAS.map(a => {
          const n = todas.filter(q => q.area === a).length;
          return `<button type="button" class="enem-atividade-area" data-enem-atividade-area="${esc(a)}" ${n ? "" : "disabled"}>
            <b>${esc(a)}</b><span>1 folha · pronta para imprimir</span></button>`;
        }).join("")}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button type="button" class="pq-btn pq-btn-amarelo" id="enem-atividade-todas" ${todas.length ? "" : "disabled"}>Gerar as 4 áreas de uma vez (4 folhas)</button>
      </div>
      <p class="pq-contagem">Cada folha impressa é uma área e uma página. Novo sorteio troca as questões da folha.</p>
    </div>`;
  }

  function telaTreino() {
    const q = estado.questoes[estado.indice];
    if (!q) return telaConfig();
    const respondidas = estado.respostas.filter(r => r !== null && r !== undefined).length;
    const marcada = estado.respostas[estado.indice];
    return `<div class="card" style="padding:20px;margin-bottom:18px">
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between">
        <p class="quiz-progress" id="enem-treino-progresso">Questão ${estado.indice + 1} de ${estado.questoes.length} · respondidas: ${respondidas}</p>
        <div class="pq-timer-num" id="enem-treino-tempo" aria-label="Tempo restante">${formataTempo(estado.restanteSeg)}</div>
      </div>
      <div class="x-question">
        <div class="pq-tags">
          <span class="pq-tag pq-tag-azul">${esc(q.area)}</span>
          <span class="pq-tag pq-tag-amarelo">${esc(q.tema)}</span>
        </div>
        <p class="x-q-text">${esc(q.enunciado).replace(/\n/g, "<br>")}</p>
        <div class="x-options">
          ${q.alternativas.map((alt, oi) => `<button type="button" class="quiz-option" data-enem-treino-opt="${oi}" aria-pressed="${marcada === oi}"${marcada === oi ? ' style="background:var(--pq-amarelo)"' : ""}><b>${"ABCDE"[oi]})</b> ${esc(alt)}</button>`).join("")}
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button type="button" class="pq-btn pq-btn-sm" id="enem-treino-anterior" ${estado.indice === 0 ? "disabled" : ""}>← Anterior</button>
        <button type="button" class="pq-btn pq-btn-sm" id="enem-treino-proxima" ${estado.indice >= estado.questoes.length - 1 ? "disabled" : ""}>Próxima →</button>
        <button type="button" class="pq-btn pq-btn-sm pq-btn-amarelo" id="enem-treino-pausar">${estado.pausado ? "Continuar o tempo" : "Pausar o tempo"}</button>
        <button type="button" class="btn btn-green btn-sm" id="enem-treino-finalizar">${estado.confirmarFim ? "Tem certeza? Corrigir agora" : "Encerrar e corrigir"}</button>
        <button type="button" class="pq-btn pq-btn-sm" id="enem-treino-abandonar">Abandonar treino</button>
      </div>
      ${estado.confirmarFim ? `<p class="pq-contagem">Ainda faltam ${estado.questoes.length - respondidas} questão(ões) sem resposta — elas contam como erro. Toque de novo em “Corrigir agora” para confirmar.</p>` : ""}
    </div>`;
  }

  function telaResultado() {
    const total = estado.questoes.length;
    const acertos = estado.questoes.filter((q, i) => estado.respostas[i] === q.correta).length;
    const pct = total ? Math.round(acertos / total * 100) : 0;
    const msg = pct === 100 ? "Perfeito! Gabarito comentado abaixo para consolidar."
      : pct >= 70 ? "Muito bem! Revise o gabarito das que errou e refaça com outro sorteio."
      : pct >= 40 ? "Bom começo. O gabarito comentado abaixo é a parte mais importante do treino."
      : "Treino é para isso: leia cada comentário do gabarito e tente de novo com calma.";
    const porArea = AREAS.map(area => {
      const qs = estado.questoes.map((q, i) => ({ q, i })).filter(x => x.q.area === area);
      if (!qs.length) return "";
      const ok = qs.filter(x => estado.respostas[x.i] === x.q.correta).length;
      return `<article class="pq-card">
        <div class="pq-tags"><span class="pq-tag pq-tag-azul">${esc(area)}</span></div>
        <h3>${ok} de ${qs.length} · ${Math.round(ok / qs.length * 100)}%</h3>
        <p>${ok === qs.length ? "Área dominada neste treino." : "Veja no gabarito onde a área tropeçou."}</p>
      </article>`;
    }).join("");
    return `<div class="quiz-result" id="enem-treino-resultado" style="display:block">
        <h3>Você acertou ${acertos} de ${total} (${pct}%)</h3>
        <p>${msg}</p>
        <p>Tempo usado: ${formataTempo(estado.totalSeg - estado.restanteSeg)} de ${formataTempo(estado.totalSeg)}.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px">
          <button type="button" class="btn btn-green btn-sm" id="enem-treino-refazer">Refazer (novo sorteio)</button>
          <button type="button" class="pq-btn pq-btn-sm pq-btn-amarelo" id="enem-treino-novo">Montar outro treino</button>
        </div>
      </div>
      <p class="pq-rotulo" style="margin-top:18px">Desempenho por área</p>
      <div class="pq-grade">${porArea}</div>
      <p class="pq-rotulo">Gabarito comentado</p>
      ${estado.questoes.map((q, i) => {
        const resp = estado.respostas[i];
        const acertou = resp === q.correta;
        return `<div class="x-question">
          <div class="pq-tags">
            <span class="pq-tag ${acertou ? "pq-tag-azul" : "pq-tag-rosa"}">${acertou ? "✓ Acertou" : "✕ Errou"}</span>
            <span class="pq-tag pq-tag-amarelo">${esc(q.area)} · ${esc(q.tema)}</span>
          </div>
          <p class="x-q-text"><b>${i + 1}.</b> ${esc(q.enunciado).replace(/\n/g, "<br>")}</p>
          <div class="x-options">
            ${q.alternativas.map((alt, oi) => {
              const estilo = oi === q.correta ? ' style="background:#D8F2E6"'
                : (oi === resp ? ' style="background:#FDE3E0"' : "");
              const marca = oi === q.correta ? " ✓" : (oi === resp ? " ✕ (sua resposta)" : "");
              return `<div class="x-option"${estilo}><b>${"ABCDE"[oi]})</b> ${esc(alt)}${marca}</div>`;
            }).join("")}
          </div>
          <div class="quiz-feedback" style="display:block"><b>Gabarito: ${"ABCDE"[q.correta]}.</b> ${esc(q.gabarito)}<br><small>${esc(q.fonte)}</small></div>
        </div>`;
      }).join("")}`;
  }


  // ---------- atividades de 1 folha por área (folha neutra, gabarito só na tela) ----------
  // Cada folha impressa é UMA área e UMA página A4 completa, com
  // cabeçalho, Nome/Turma/Data, instruções e cartão-resposta próprios.
  // "Todas as áreas" gera 4 folhas, uma por área — nunca folha misturada.
  const QUESTOES_POR_FOLHA = 5;
  function tituloFolha(area) { return "ENEM · " + area; }
  function tituloSimulado() {
    const folhas = (estado.simulado && estado.simulado.folhas) || [];
    return folhas.length === 1 ? tituloFolha(folhas[0].area) : "ENEM · Atividades por área";
  }
  function folhaSimulado(folha) {
    const qs = folha.questoes;
    return `<section class="pq-folha enem-simulado-folha" aria-label="Folha do aluno para imprimir — ${esc(folha.area)}">
      <div class="enem-folha-topo">
        <span class="enem-folha-kicker">ENEM · Atividade</span>
        <span class="enem-folha-kicker">${esc(folha.area)}</span>
      </div>
      <h1>${esc(tituloFolha(folha.area))}</h1>
      <div class="enem-folha-nome">
        <span>Nome:<i></i></span><span>Turma:<i></i></span><span>Data:<i></i></span>
      </div>
      <p class="enem-folha-instrucoes">${qs.length} questões de múltipla escolha, no estilo do ENEM. Escolha uma alternativa por questão e marque no cartão-resposta. Tempo sugerido: ${qs.length * MIN_POR_QUESTAO} minutos.</p>
      <div class="enem-folha-questoes">
      ${qs.map((q, i) => `<article class="enem-folha-questao">
        <p class="enem-folha-area">${esc(q.tema)}</p>
        <p class="enem-folha-enunciado"><b>${i + 1}.</b> ${esc(q.enunciado).replace(/\n/g, "<br>")}</p>
        <ol class="enem-folha-alternativas">
          ${q.alternativas.map((alt, oi) => `<li><b>${"ABCDE"[oi]})</b> ${esc(alt)}</li>`).join("")}
        </ol>
      </article>`).join("")}
      </div>
      <div class="enem-cartao">
        <h2>Cartão-resposta</h2>
        <div class="enem-cartao-grade">
          ${qs.map((q, i) => `<div class="enem-cartao-linha"><b>${i + 1}</b>${"ABCDE".split("").map(l => `<span>${l}</span>`).join("")}</div>`).join("")}
        </div>
      </div>
    </section>`;
  }
  function gabaritoSimulado() {
    if (!estado.mostrarGabarito) return "";
    return `<section class="card enem-gabarito-tela" style="padding:20px;margin-top:18px" aria-label="Gabarito comentado, somente na tela">
      <p class="pq-rotulo">Gabarito comentado · só na tela, não imprime</p>
      ${estado.simulado.folhas.map(folha => `
      <h3>${esc(tituloFolha(folha.area))} — respostas</h3>
      ${folha.questoes.map((q, i) => `<div class="x-question">
        <p class="x-q-text"><b>${i + 1}. ${"ABCDE"[q.correta]}</b> · ${esc(q.tema)}</p>
        <div class="quiz-feedback" style="display:block">${esc(q.gabarito)}</div>
      </div>`).join("")}`).join("")}
    </section>`;
  }
  function telaSimulado() {
    const n = estado.simulado.folhas.length;
    return `<div class="pq-nao-imprime enem-simulado-controles" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
        <button type="button" class="btn btn-green" id="enem-simulado-imprimir">${n > 1 ? `Imprimir as ${n} folhas (1 por área)` : "Imprimir folha do aluno"}</button>
        <button type="button" class="pq-btn pq-btn-amarelo" id="enem-simulado-gabarito" aria-pressed="${estado.mostrarGabarito}">${estado.mostrarGabarito ? "Ocultar gabarito" : "Ver gabarito (só na tela)"}</button>
        <button type="button" class="pq-btn" id="enem-simulado-novo">Novo sorteio</button>
        <button type="button" class="pq-btn" id="enem-simulado-voltar">Voltar</button>
      </div>
      <p class="pq-contagem pq-nao-imprime">${n > 1
        ? `São ${n} folhas únicas A4, cada uma de uma área, completa com ${QUESTOES_POR_FOLHA} questões e cartão-resposta próprio.`
        : `Folha única A4 de ${esc(estado.simulado.folhas[0].area)}, completa, com cartão-resposta no rodapé.`} Neutra, sem marca e sem gabarito, pensada para preto e branco. O gabarito comentado fica aqui no app.</p>
      ${estado.simulado.folhas.map(folhaSimulado).join("")}
      ${gabaritoSimulado()}`;
  }
  // Teto de tamanho para a folha caber em 1 página A4 em qualquer sorteio:
  // questão longa demais para o conjunto troca por outra da mesma área.
  const LIMITE_CARACTERES_FOLHA = 1950;
  function tamanhoQuestao(q) {
    return q.enunciado.length + q.alternativas.join("").length;
  }
  function sorteiaFolha(area) {
    const pilha = embaralha(questoes().filter(q => q.area === area));
    const escolhidas = [];
    let total = 0;
    for (const q of pilha) {
      if (escolhidas.length >= QUESTOES_POR_FOLHA) break;
      if (total + tamanhoQuestao(q) <= LIMITE_CARACTERES_FOLHA) {
        escolhidas.push(q); total += tamanhoQuestao(q);
      }
    }
    // banco curto ou só questões longas: completa com as menores restantes
    if (escolhidas.length < QUESTOES_POR_FOLHA) {
      pilha.filter(q => !escolhidas.includes(q))
        .sort((a, b) => tamanhoQuestao(a) - tamanhoQuestao(b))
        .forEach(q => { if (escolhidas.length < QUESTOES_POR_FOLHA) escolhidas.push(q); });
    }
    return { area, questoes: escolhidas };
  }
  function geraAtividade(areas) {
    const folhas = areas.map(sorteiaFolha).filter(f => f.questoes.length);
    if (!folhas.length) { toast("Nenhuma questão disponível para essa área."); return; }
    estado.simulado = { folhas, areas };
    estado.mostrarGabarito = false;
    estado.fase = "simulado";
    rerender();
    const f = document.querySelector(".enem-simulado-folha");
    if (f) f.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function imprimirSimulado() {
    const tituloAntes = document.title;
    document.title = tituloSimulado();
    document.body.classList.add("pq-imprimindo", "enem-imprimindo-simulado");
    const limpa = () => {
      document.body.classList.remove("pq-imprimindo", "enem-imprimindo-simulado");
      document.title = tituloAntes;
      window.removeEventListener("afterprint", limpa);
    };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 1500);
  }

  function telaRepertorio() {
    const eixos = repertorio();
    if (!eixos.length) return "";
    const totalItens = eixos.reduce((s, e) => s + e.itens.length, 0);
    const itens = [];
    eixos.forEach(e => e.itens.forEach(item => itens.push({ eixo: e.eixo, item })));
    const filtrados = estado.eixo === "todos" ? itens : itens.filter(x => x.eixo === estado.eixo);
    return `<div class="pq-cab" style="margin-top:28px">
        <h2>Repertório de redação por eixo</h2>
        <p>${totalItens} referências reais em ${eixos.length} eixos — lei, autor, obra e instituição, com o jeito de usar sem forçar. Copie e adapte com as suas palavras.</p>
      </div>
      <div class="pq-filtros"><span class="pq-rotulo">Eixo</span>
        <button type="button" class="pq-chip" data-enem-treino-eixo="todos" aria-pressed="${estado.eixo === "todos"}">Todos <small>(${totalItens})</small></button>
        ${eixos.map(e => `<button type="button" class="pq-chip" data-enem-treino-eixo="${esc(e.eixo)}" aria-pressed="${estado.eixo === e.eixo}">${esc(e.eixo)} <small>(${e.itens.length})</small></button>`).join("")}
      </div>
      <p class="pq-contagem">${filtrados.length} referência(s)${estado.eixo === "todos" ? "" : " em “" + esc(estado.eixo) + "”"}</p>
      <div class="pq-grade">
        ${filtrados.map(x => {
          const idx = itens.indexOf(x);
          return `<article class="pq-card">
            <div class="pq-tags"><span class="pq-tag pq-tag-rosa">${esc(x.eixo)}</span></div>
            <h3>${esc(x.item.referencia.split(" — ")[0])}</h3>
            <details class="enem-details">
              <summary>Como usar na redação</summary>
              <p>${esc(x.item.referencia)}</p>
              <p><b>Como usar:</b> ${esc(x.item.comoUsar)}</p>
              <p><b>Serve para temas de:</b> ${x.item.temasQueServe.map(esc).join(", ")}.</p>
            </details>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              <button type="button" class="pq-btn pq-btn-sm pq-btn-amarelo" data-enem-treino-copiar-rep="${idx}">Copiar referência</button>
            </div>
          </article>`;
        }).join("")}
      </div>`;
  }

  function htmlInterno() {
    if (!questoes().length && !repertorio().length) {
      return `<div class="pq"><div class="pq-vazio"><b>Treino do ENEM ainda não carregado.</b><br>Recarregue a página em instantes.</div></div>`;
    }
    const tela = estado.fase === "treino" ? telaTreino()
      : estado.fase === "resultado" ? telaResultado()
      : estado.fase === "simulado" && estado.simulado ? telaSimulado()
      : telaConfig();
    return `<div class="pq" id="enem-treino-raiz">
      <div class="pq-cab">
        <h2>Treino de questões + repertório</h2>
        <p>Questões originais no estilo ENEM, cronometradas como na prova, com gabarito que ensina — e o repertório de redação organizado por eixo.</p>
      </div>
      <div id="enem-treino-tela">${tela}</div>
      <div id="enem-treino-repertorio">${telaRepertorio()}</div>
    </div>`;
  }

  // ---------- ações ----------
  function rerender(parte) {
    // re-renderiza só a parte que mudou (treino ou repertório),
    // para não recolapsar details abertos na outra parte
    const alvo = document.getElementById(
      parte === "repertorio" ? "enem-treino-repertorio" : "enem-treino-tela");
    if (!alvo) return;
    alvo.innerHTML = parte === "repertorio" ? telaRepertorio()
      : estado.fase === "treino" ? telaTreino()
      : estado.fase === "resultado" ? telaResultado()
      : estado.fase === "simulado" && estado.simulado ? telaSimulado()
      : telaConfig();
    bindInterno();
  }
  function comeca() {
    estado.questoes = sorteiaQuestoes();
    if (!estado.questoes.length) { toast("Nenhuma questão disponível para esse filtro."); return; }
    estado.respostas = estado.questoes.map(() => null);
    estado.indice = 0;
    estado.totalSeg = estado.questoes.length * MIN_POR_QUESTAO * 60;
    estado.restanteSeg = estado.totalSeg;
    estado.pausado = false;
    estado.confirmarFim = false;
    estado.fase = "treino";
    rerender();
    iniciaTimer();
  }
  function finaliza() {
    paraTimer();
    estado.fase = "resultado";
    estado.confirmarFim = false;
    const acertos = estado.questoes.filter((q, i) => estado.respostas[i] === q.correta).length;
    const hoje = new Date();
    salvaHistorico({
      data: hoje.toLocaleDateString("pt-BR"),
      area: estado.area === "todas" ? "Todas as áreas" : estado.area,
      quantidade: estado.questoes.length,
      acertos,
      tempoSeg: estado.totalSeg - estado.restanteSeg
    });
    rerender();
    const r = document.getElementById("enem-treino-resultado");
    if (r) r.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function bindInterno() {
    const raiz = document.getElementById("enem-treino-raiz");
    if (!raiz) return;
    // elementos fora da parte re-renderizada sobrevivem: não ligar duas vezes
    raiz.querySelectorAll("button").forEach(b => {
      if (b._enemTreinoBound) b._enemTreinoJaLigado = true;
      b._enemTreinoBound = true;
    });
    const jaLigado = b => b._enemTreinoJaLigado;
    raiz.querySelectorAll("[data-enem-treino-area]").forEach(b => { if (jaLigado(b)) return;
      b.addEventListener("click", () => { estado.area = b.getAttribute("data-enem-treino-area"); rerender(); }); });
    raiz.querySelectorAll("[data-enem-treino-qtd]").forEach(b => { if (jaLigado(b)) return;
      b.addEventListener("click", () => { estado.quantidade = Number(b.getAttribute("data-enem-treino-qtd")); rerender(); }); });
    const comecar = document.getElementById("enem-treino-comecar");
    if (comecar && !jaLigado(comecar)) comecar.addEventListener("click", comeca);
    raiz.querySelectorAll("[data-enem-atividade-area]").forEach(b => { if (jaLigado(b)) return;
      b.addEventListener("click", () => geraAtividade([b.getAttribute("data-enem-atividade-area")])); });
    const todasAreas = document.getElementById("enem-atividade-todas");
    if (todasAreas && !jaLigado(todasAreas)) todasAreas.addEventListener("click", () => geraAtividade(AREAS.slice()));
    const imprimir = document.getElementById("enem-simulado-imprimir");
    if (imprimir && !jaLigado(imprimir)) imprimir.addEventListener("click", imprimirSimulado);
    const gab = document.getElementById("enem-simulado-gabarito");
    if (gab && !jaLigado(gab)) gab.addEventListener("click", () => {
      estado.mostrarGabarito = !estado.mostrarGabarito; rerender();
    });
    const novoSim = document.getElementById("enem-simulado-novo");
    if (novoSim && !jaLigado(novoSim)) novoSim.addEventListener("click", () => geraAtividade(estado.simulado.areas.slice()));
    const voltarSim = document.getElementById("enem-simulado-voltar");
    if (voltarSim && !jaLigado(voltarSim)) voltarSim.addEventListener("click", () => {
      estado.fase = "config"; estado.mostrarGabarito = false; rerender();
    });
    const limpar = document.getElementById("enem-treino-limpar-historico");
    if (limpar && !jaLigado(limpar)) limpar.addEventListener("click", () => {
      try { localStorage.removeItem(LS_HIST); } catch (e) {}
      toast("Histórico apagado deste aparelho.");
      rerender();
    });

    raiz.querySelectorAll("[data-enem-treino-opt]").forEach(b => { if (jaLigado(b)) return;
      b.addEventListener("click", () => {
        estado.respostas[estado.indice] = Number(b.getAttribute("data-enem-treino-opt"));
        estado.confirmarFim = false;
        rerender();
      }); });
    const anterior = document.getElementById("enem-treino-anterior");
    if (anterior && !jaLigado(anterior)) anterior.addEventListener("click", () => {
      estado.indice = Math.max(0, estado.indice - 1); estado.confirmarFim = false; rerender();
    });
    const proxima = document.getElementById("enem-treino-proxima");
    if (proxima && !jaLigado(proxima)) proxima.addEventListener("click", () => {
      estado.indice = Math.min(estado.questoes.length - 1, estado.indice + 1);
      estado.confirmarFim = false; rerender();
    });
    const pausar = document.getElementById("enem-treino-pausar");
    if (pausar && !jaLigado(pausar)) pausar.addEventListener("click", () => { estado.pausado = !estado.pausado; rerender(); });
    const finalizar = document.getElementById("enem-treino-finalizar");
    if (finalizar && !jaLigado(finalizar)) finalizar.addEventListener("click", () => {
      const faltam = estado.respostas.filter(r => r === null || r === undefined).length;
      if (faltam > 0 && !estado.confirmarFim) { estado.confirmarFim = true; rerender(); return; }
      finaliza();
    });
    const abandonar = document.getElementById("enem-treino-abandonar");
    if (abandonar && !jaLigado(abandonar)) abandonar.addEventListener("click", () => {
      paraTimer(); estado.fase = "config"; estado.confirmarFim = false; rerender();
    });
    const refazer = document.getElementById("enem-treino-refazer");
    if (refazer && !jaLigado(refazer)) refazer.addEventListener("click", comeca);
    const novo = document.getElementById("enem-treino-novo");
    if (novo && !jaLigado(novo)) novo.addEventListener("click", () => { estado.fase = "config"; rerender(); });

    raiz.querySelectorAll("[data-enem-treino-eixo]").forEach(b => { if (jaLigado(b)) return;
      b.addEventListener("click", () => { estado.eixo = b.getAttribute("data-enem-treino-eixo"); rerender("repertorio"); }); });
    raiz.querySelectorAll("[data-enem-treino-copiar-rep]").forEach(b => { if (jaLigado(b)) return;
      b.addEventListener("click", () => {
        const itens = [];
        repertorio().forEach(e => e.itens.forEach(item => itens.push({ eixo: e.eixo, item })));
        const x = itens[Number(b.getAttribute("data-enem-treino-copiar-rep"))];
        if (!x) return;
        copyText(x.item.referencia + "\nComo usar: " + x.item.comoUsar +
          "\nServe para temas de: " + x.item.temasQueServe.join(", ") + ".",
          "Referência copiada! ✓");
      }); });
  }

  function view() { return htmlInterno(); }
  function bind() {
    bindInterno();
    if (estado.fase === "treino") iniciaTimer();
  }

  window.PACK_VIEWS.enemTreino = { view, bind };
})();
