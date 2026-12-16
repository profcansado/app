// App Professor Cansado — ENEM: simulados imprimíveis de 1 folha por área
// + repertório de redação. Sem treino na tela: o professor imprime e aplica
// nos alunos; o gabarito comentado fica só na tela do app.
(function () {
  "use strict";
  window.PACK_VIEWS = window.PACK_VIEWS || {};

  const AREAS = ["Linguagens", "Matemática", "Ciências da Natureza", "Ciências Humanas"];
  const MIN_POR_QUESTAO = 3;

  // estado em memória (sobrevive a re-render da página ENEM)
  const estado = {
    fase: "inicio",            // inicio | simulado
    eixo: "todos",
    simulado: null,            // {folhas, areas, fonte, ano} da folha imprimível
    mostrarGabarito: false,
    fonte: "oficial",          // oficial (Inep) | original (no estilo)
    ano: "todos"               // filtro de edição das questões oficiais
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
  function questoesOficiais() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.enemOficial && window.PACK_CONTEUDO.enemOficial.questoes) || [];
  }
  // Banco ativo conforme a escolha do professor na tela (nunca na folha):
  // "oficial" = questão real de prova passada do Inep; "original" = questão
  // do app, escrita no estilo do exame.
  function bancoAtivo() {
    if (estado.fonte !== "oficial") return questoes();
    const oficiais = questoesOficiais();
    return estado.ano === "todos" ? oficiais
      : oficiais.filter(q => String(q.ano) === String(estado.ano));
  }
  function anosOficiais() {
    return [...new Set(questoesOficiais().map(q => q.ano))].sort((a, b) => b - a);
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
  // Card de destaque dos imprimíveis: mora no TOPO da página ENEM
  // (app.js chama atividadesHTML logo depois do hero), para o professor
  // achar em 1 toque ao clicar na seção — não escondido dentro do treino.
  function atividadesHTML() {
    const banco = bancoAtivo();
    const oficial = estado.fonte === "oficial";
    return `<section class="card enem-atividades-destaque" id="atividades-imprimir" aria-label="Atividades de 1 folha por área, prontas para imprimir">
      <p class="pq-rotulo">Para aplicar em sala · imprimir</p>
      <h2>1 folha por área</h2>
      <p>Cada simulado é <b>uma folha A4 única de uma área só</b>, com cartão-resposta no rodapé, folha neutra sem marca e sem gabarito. O gabarito comentado você vê aqui no app, só na tela.</p>
      <div class="pq-filtros" role="group" aria-label="Tipo de questão">
        <span class="pq-rotulo">Questões</span>
        <button type="button" class="pq-chip" data-enem-fonte="oficial" aria-pressed="${oficial}">Oficiais do Inep</button>
        <button type="button" class="pq-chip" data-enem-fonte="original" aria-pressed="${!oficial}">Originais no estilo ENEM</button>
      </div>
      ${oficial ? `<div class="pq-filtros" role="group" aria-label="Edição da prova oficial">
        <span class="pq-rotulo">Edição</span>
        <button type="button" class="pq-chip" data-enem-ano="todos" aria-pressed="${estado.ano === "todos"}">Todas</button>
        ${anosOficiais().map(a => `<button type="button" class="pq-chip" data-enem-ano="${a}" aria-pressed="${String(estado.ano) === String(a)}">Enem ${a}</button>`).join("")}
      </div>
      <p class="pq-contagem">Questões reais de provas passadas do Inep, com gabarito oficial conferido. Como são mais longas, cada folha oficial traz ${QUESTOES_POR_FOLHA_OFICIAL} questões para caber em 1 página legível.</p>`
      : `<p class="pq-contagem">Questões escritas pelo app no estilo do exame — não são questões oficiais de prova. Cada folha traz ${QUESTOES_POR_FOLHA} questões.</p>`}
      <div class="enem-atividade-areas">
        ${AREAS.map(a => {
          const n = banco.filter(q => q.area === a).length;
          return `<button type="button" class="enem-atividade-area" data-enem-atividade-area="${esc(a)}" ${n ? "" : "disabled"}>
            <b>${esc(a)}</b><span>1 folha · pronta para imprimir</span></button>`;
        }).join("")}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button type="button" class="pq-btn pq-btn-amarelo" id="enem-atividade-todas" ${banco.length ? "" : "disabled"}>Gerar as 4 áreas de uma vez (4 folhas)</button>
      </div>
      <p class="pq-contagem">Cada folha impressa é uma área e uma página. Gerar novo simulado troca as questões da folha.</p>
      <p class="pq-contagem">Provas completas e gabaritos: <a href="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos" target="_blank" rel="noopener">página oficial do Inep →</a></p>
    </section>`;
  }
  // Liga os botões de área onde quer que o card esteja (topo da página ENEM).
  function bindAtividades(escopo) {
    const raiz = escopo || document;
    raiz.querySelectorAll("[data-enem-fonte]").forEach(b => {
      if (b._enemFonteBound) return;
      b._enemFonteBound = true;
      b.addEventListener("click", () => {
        estado.fonte = b.getAttribute("data-enem-fonte");
        if (estado.fonte !== "oficial") estado.ano = "todos";
        trocaCardAtividades();
      });
    });
    raiz.querySelectorAll("[data-enem-ano]").forEach(b => {
      if (b._enemAnoBound) return;
      b._enemAnoBound = true;
      b.addEventListener("click", () => {
        estado.ano = b.getAttribute("data-enem-ano");
        trocaCardAtividades();
      });
    });
    raiz.querySelectorAll("[data-enem-atividade-area]").forEach(b => {
      if (b._enemAtividadeBound) return;
      b._enemAtividadeBound = true;
      b.addEventListener("click", () => geraAtividade([b.getAttribute("data-enem-atividade-area")]));
    });
    const todasAreas = raiz.querySelector ? raiz.querySelector("#enem-atividade-todas") : null;
    if (todasAreas && !todasAreas._enemAtividadeBound) {
      todasAreas._enemAtividadeBound = true;
      todasAreas.addEventListener("click", () => geraAtividade(AREAS.slice()));
    }
  }
  // Troca o card inteiro ao mudar fonte/edição (botões novos, sem ligação dupla).
  function trocaCardAtividades() {
    const card = document.getElementById("atividades-imprimir");
    if (!card) return;
    const tmp = document.createElement("div");
    tmp.innerHTML = atividadesHTML();
    card.replaceWith(tmp.firstElementChild);
    bindAtividades(document);
  }

  // ---------- atividades de 1 folha por área (folha neutra, gabarito só na tela) ----------
  // Cada folha impressa é UMA área e UMA página A4 completa, com
  // cabeçalho, Nome/Turma/Data, instruções e cartão-resposta próprios.
  // "Todas as áreas" gera 4 folhas, uma por área — nunca folha misturada.
  const QUESTOES_POR_FOLHA = 5;
  const QUESTOES_POR_FOLHA_OFICIAL = 3; // questão oficial é longa: 3 cabem legíveis em 1 página
  function tituloFolha(area) { return "ENEM · " + area; }
  function tituloSimulado() {
    const folhas = (estado.simulado && estado.simulado.folhas) || [];
    return folhas.length === 1 ? tituloFolha(folhas[0].area) : "ENEM · Atividades por área";
  }
  function folhaSimulado(folha) {
    const qs = folha.questoes;
    const oficial = estado.simulado && estado.simulado.fonte === "oficial";
    return `<section class="pq-folha enem-simulado-folha${oficial ? " enem-folha-oficial" : ""}" aria-label="Folha do aluno para imprimir — ${esc(folha.area)}">
      <div class="enem-folha-topo">
        <span class="enem-folha-kicker">ENEM · Atividade</span>
        <span class="enem-folha-kicker">${esc(folha.area)}</span>
      </div>
      <h1>${esc(tituloFolha(folha.area))}</h1>
      <div class="enem-folha-nome">
        <span>Nome:<i></i></span><span>Turma:<i></i></span><span>Data:<i></i></span>
      </div>
      <p class="enem-folha-instrucoes">${qs.length} questões de múltipla escolha ${oficial ? "do ENEM" : "no estilo do ENEM"}. Escolha uma alternativa por questão e marque no cartão-resposta. Tempo sugerido: ${qs.length * MIN_POR_QUESTAO} minutos.</p>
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
        ${q.fonte ? `<p class="pq-contagem">${esc(q.fonte)}${q.habilidade ? " · " + esc(q.habilidade) : ""}</p>` : ""}
      </div>`).join("")}`).join("")}
    </section>`;
  }
  function telaSimulado() {
    const n = estado.simulado.folhas.length;
    return `<div class="pq-nao-imprime enem-simulado-controles" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
        <button type="button" class="btn btn-green" id="enem-simulado-imprimir">${n > 1 ? `Imprimir as ${n} folhas (1 por área)` : "Imprimir folha do aluno"}</button>
        <button type="button" class="pq-btn pq-btn-amarelo" id="enem-simulado-gabarito" aria-pressed="${estado.mostrarGabarito}">${estado.mostrarGabarito ? "Ocultar gabarito" : "Ver gabarito (só na tela)"}</button>
        <button type="button" class="pq-btn" id="enem-simulado-novo">Gerar novo simulado</button>
        <button type="button" class="pq-btn" id="enem-simulado-voltar">Voltar</button>
      </div>
      <p class="pq-contagem pq-nao-imprime">${estado.simulado.fonte === "oficial"
        ? "Questões oficiais de prova passada do Inep" + (estado.simulado.ano !== "todos" ? " (Enem " + esc(estado.simulado.ano) + ")" : "") + ", com gabarito oficial conferido."
        : "Questões originais do app, no estilo do ENEM (não são questões oficiais)."} ${n > 1
        ? `São ${n} folhas únicas A4, cada uma de uma área, com cartão-resposta próprio.`
        : `Folha única A4 de ${esc(estado.simulado.folhas[0].area)}, com cartão-resposta no rodapé.`} Neutra, sem marca e sem gabarito, pensada para preto e branco. O gabarito comentado fica aqui no app.</p>
      ${estado.simulado.folhas.map(folhaSimulado).join("")}
      ${gabaritoSimulado()}`;
  }
  // Teto de tamanho para a folha caber em 1 página A4 em qualquer sorteio:
  // questão longa demais para o conjunto troca por outra da mesma área.
  const LIMITE_CARACTERES_FOLHA = 1950;
  const LIMITE_CARACTERES_FOLHA_OFICIAL = 3600;
  function tamanhoQuestao(q) {
    return q.enunciado.length + q.alternativas.join("").length;
  }
  function sorteiaFolha(area) {
    const oficial = estado.fonte === "oficial";
    const porFolha = oficial ? QUESTOES_POR_FOLHA_OFICIAL : QUESTOES_POR_FOLHA;
    const limite = oficial ? LIMITE_CARACTERES_FOLHA_OFICIAL : LIMITE_CARACTERES_FOLHA;
    const pool = bancoAtivo().filter(q => q.area === area);
    // Tenta conjuntos embaralhados que caibam em 1 página; questão oficial
    // longa demais para o conjunto fica para outro sorteio.
    for (let tentativa = 0; tentativa < 200; tentativa++) {
      const pilha = embaralha(pool);
      const escolhidas = [];
      let total = 0;
      for (const q of pilha) {
        if (escolhidas.length >= porFolha) break;
        if (total + tamanhoQuestao(q) <= limite) {
          escolhidas.push(q); total += tamanhoQuestao(q);
        }
      }
      if (escolhidas.length >= porFolha) return { area, questoes: escolhidas };
    }
    // banco curto ou só questões longas: completa com as menores
    const menores = pool.slice().sort((a, b) => tamanhoQuestao(a) - tamanhoQuestao(b));
    return { area, questoes: menores.slice(0, porFolha) };
  }
  function geraAtividade(areas) {
    const folhas = areas.map(sorteiaFolha).filter(f => f.questoes.length);
    if (!folhas.length) { toast("Nenhuma questão disponível para essa área."); return; }
    estado.simulado = { folhas, areas, fonte: estado.fonte, ano: estado.ano };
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
    return `<div class="pq-cab">
        <p>Referências reais — lei, autor, obra e instituição — com o jeito de usar sem forçar. Copie e adapte com as suas palavras.</p>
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

  function vazioHTML() {
    return `<div class="pq"><div class="pq-vazio"><b>Seção ENEM ainda não carregada.</b><br>Recarregue a página em instantes.</div></div>`;
  }
  // Cada conteúdo na sua página: simulados e repertório separados.
  function simuladosHTML() {
    if (!questoes().length) return vazioHTML();
    const tela = estado.fase === "simulado" && estado.simulado ? telaSimulado() : "";
    return `<div class="pq" id="enem-treino-raiz">
      <div id="enem-treino-tela">${tela}</div>
    </div>`;
  }
  function repertorioHTML() {
    if (!repertorio().length) return vazioHTML();
    return `<div class="pq" id="enem-treino-raiz">
      <div id="enem-treino-repertorio">${telaRepertorio()}</div>
    </div>`;
  }
  function htmlInterno() {
    if (!questoes().length && !repertorio().length) return vazioHTML();
    const tela = estado.fase === "simulado" && estado.simulado ? telaSimulado() : "";
    return `<div class="pq" id="enem-treino-raiz">
      <div id="enem-treino-tela">${tela}</div>
      <div id="enem-treino-repertorio">${telaRepertorio()}</div>
    </div>`;
  }

  // ---------- ações ----------
  function rerender(parte) {
    // re-renderiza só a parte que mudou (simulado ou repertório),
    // para não recolapsar details abertos na outra parte
    const alvo = document.getElementById(
      parte === "repertorio" ? "enem-treino-repertorio" : "enem-treino-tela");
    if (!alvo) return;
    alvo.innerHTML = parte === "repertorio" ? telaRepertorio()
      : estado.fase === "simulado" && estado.simulado ? telaSimulado() : "";
    bindInterno();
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
    // botões de área moram no card do topo da página ENEM (fora desta raiz)
    bindAtividades(document);
    const imprimir = document.getElementById("enem-simulado-imprimir");
    if (imprimir && !jaLigado(imprimir)) imprimir.addEventListener("click", imprimirSimulado);
    const gab = document.getElementById("enem-simulado-gabarito");
    if (gab && !jaLigado(gab)) gab.addEventListener("click", () => {
      estado.mostrarGabarito = !estado.mostrarGabarito; rerender();
    });
    const novoSim = document.getElementById("enem-simulado-novo");
    if (novoSim && !jaLigado(novoSim)) novoSim.addEventListener("click", () => {
      estado.fonte = estado.simulado.fonte; estado.ano = estado.simulado.ano;
      geraAtividade(estado.simulado.areas.slice());
    });
    const voltarSim = document.getElementById("enem-simulado-voltar");
    if (voltarSim && !jaLigado(voltarSim)) voltarSim.addEventListener("click", () => {
      estado.fase = "inicio"; estado.simulado = null; estado.mostrarGabarito = false; rerender();
      const card = document.getElementById("atividades-imprimir");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
    });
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
    bindAtividades(document);
  }

  window.PACK_VIEWS.enemTreino = { view, bind, atividadesHTML, bindAtividades, simuladosHTML, repertorioHTML };
})();
