// App Professor Cansado — ENEM: simulados imprimíveis de 1 folha por área
// + repertório de redação. Sem treino na tela: o professor imprime e aplica
// nos alunos; o gabarito comentado fica só na tela do app.
(function () {
  "use strict";
  window.PACK_VIEWS = window.PACK_VIEWS || {};

  const AREAS = ["Linguagens", "Matemática", "Ciências da Natureza", "Ciências Humanas"];
  // Matérias de cada área, na ordem em que o professor procura.
  const MATERIAS_POR_AREA = {
    "Linguagens": ["Língua Portuguesa", "Literatura", "Inglês", "Espanhol", "Arte", "Educação Física", "Tecnologias"],
    "Matemática": ["Matemática"],
    "Ciências da Natureza": ["Biologia", "Química", "Física"],
    "Ciências Humanas": ["História", "Geografia", "Filosofia", "Sociologia"]
  };
  const MIN_POR_QUESTAO = 3;

  // estado em memória (sobrevive a re-render da página ENEM)
  const estado = {
    fase: "inicio",            // inicio | simulado
    eixo: "todos",
    simulado: null,            // {folhas, escolhas} da folha imprimível
    mostrarGabarito: false,
    area: "Linguagens",        // área escolhida no seletor
    materia: "todas"           // "todas" | matéria da área escolhida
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
  // Banco único misturado (decisão de Igor, 2026-12-16): questões reais
  // de provas passadas do Inep + questões originais do app no estilo do
  // exame, juntas. O professor não escolhe fonte — só área e matéria.
  // A origem de cada questão continua identificada no gabarito da tela.
  function banco() {
    return questoesOficiais().concat(questoes());
  }
  function origemQuestao(q) {
    return q.ano ? "Enem " + q.ano + " · Inep" : "Questão original do app";
  }
  // Questões de uma área (e matéria, se escolhida) no banco misturado.
  function poolDe(area, materia) {
    return banco().filter(q => q.area === area &&
      (!materia || materia === "todas" || q.materia === materia));
  }
  function repertorio() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.enem && window.PACK_CONTEUDO.enem.repertorio) || [];
  }
  function temasRedacao() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.enemRedacao &&
      window.PACK_CONTEUDO.enemRedacao.temas) || [];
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
    const area = estado.area;
    const materia = estado.materia;
    const pool = poolDe(area, materia);
    const nomeFolha = materia === "todas" ? area : materia;
    // Direto ao ponto: área -> matéria -> gerar. Banco misturado, sem
    // escolha de fonte. A folha se preenche na medida de 1 página A4.
    let acao = "";
    if (pool.length >= 3) {
      acao = `<div class="enem-atividade-acao">
        <button type="button" class="btn btn-green" id="enem-atividade-gerar">Gerar folha de ${esc(nomeFolha)}</button>
        <span>1 página A4 · cartão-resposta no rodapé · gabarito só na tela</span>
      </div>`;
    } else {
      acao = `<div class="enem-atividade-aviso" role="status">
        <p><b>Ainda não há questões suficientes de ${esc(nomeFolha)} para montar uma folha.</b></p>
        <div class="enem-atividade-acao">
          ${materia !== "todas" ? `<button type="button" class="pq-btn" data-enem-ir-todas>Todas as matérias de ${esc(area)}</button>` : ""}
        </div>
      </div>`;
    }
    return `<section class="card enem-atividades-destaque" id="atividades-imprimir" aria-label="Atividades de 1 folha por matéria, prontas para imprimir">
      <p class="pq-rotulo">Para aplicar em sala · imprimir</p>
      <h2>1 folha, na sua matéria</h2>
      <p>Escolha a <b>área</b> e a <b>matéria</b> e gere: cada simulado é <b>uma folha A4 única</b>, com cartão-resposta no rodapé, folha neutra sem marca e sem gabarito. O gabarito comentado você vê aqui no app, só na tela.</p>
      <p class="pq-rotulo enem-atividade-passo">1 · Área</p>
      <div class="enem-atividade-areas" role="group" aria-label="Área do simulado">
        ${AREAS.map(a => `<button type="button" class="enem-atividade-area" data-enem-atividade-area="${esc(a)}" aria-pressed="${a === area}">
            <b>${esc(a)}</b><span>${esc(MATERIAS_POR_AREA[a].join(" · "))}</span></button>`).join("")}
      </div>
      <p class="pq-rotulo enem-atividade-passo">2 · Matéria de ${esc(area)}</p>
      <div class="pq-filtros enem-atividade-materias" role="group" aria-label="Matéria do simulado">
        <button type="button" class="pq-chip" data-enem-materia="todas" aria-pressed="${materia === "todas"}">Todas as matérias <small>(${poolDe(area, "todas").length})</small></button>
        ${MATERIAS_POR_AREA[area].map(m => {
          const n = poolDe(area, m).length;
          return `<button type="button" class="pq-chip" data-enem-materia="${esc(m)}" aria-pressed="${materia === m}" ${n ? "" : "disabled"}>${esc(m)} <small>(${n})</small></button>`;
        }).join("")}
      </div>
      ${acao}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button type="button" class="pq-btn pq-btn-amarelo" id="enem-atividade-todas" ${banco().length ? "" : "disabled"}>Gerar as 4 áreas de uma vez (4 folhas)</button>
      </div>
      <p class="pq-contagem">Nas 4 áreas, cada folha mistura as matérias da área. Gerar novo simulado troca as questões da folha, na mesma matéria.</p>
      <p class="pq-contagem">Provas completas e gabaritos: <a href="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos" target="_blank" rel="noopener">página oficial do Inep →</a></p>
    </section>`;
  }
  // Liga os botões de área onde quer que o card esteja (topo da página ENEM).
  function bindAtividades(escopo) {
    const raiz = escopo || document;
    raiz.querySelectorAll("[data-enem-atividade-area]").forEach(b => {
      if (b._enemAtividadeBound) return;
      b._enemAtividadeBound = true;
      b.addEventListener("click", () => {
        estado.area = b.getAttribute("data-enem-atividade-area");
        estado.materia = "todas";
        trocaCardAtividades();
      });
    });
    raiz.querySelectorAll("[data-enem-materia]").forEach(b => {
      if (b._enemMateriaBound) return;
      b._enemMateriaBound = true;
      b.addEventListener("click", () => {
        estado.materia = b.getAttribute("data-enem-materia");
        trocaCardAtividades();
      });
    });
    const gerar = raiz.querySelector ? raiz.querySelector("#enem-atividade-gerar") : null;
    if (gerar && !gerar._enemAtividadeBound) {
      gerar._enemAtividadeBound = true;
      gerar.addEventListener("click", () =>
        geraAtividade([{ area: estado.area, materia: estado.materia }]));
    }
    raiz.querySelectorAll("[data-enem-ir-todas]").forEach(b => {
      if (b._enemIrTodasBound) return;
      b._enemIrTodasBound = true;
      b.addEventListener("click", () => { estado.materia = "todas"; trocaCardAtividades(); });
    });
    const todasAreas = raiz.querySelector ? raiz.querySelector("#enem-atividade-todas") : null;
    if (todasAreas && !todasAreas._enemAtividadeBound) {
      todasAreas._enemAtividadeBound = true;
      todasAreas.addEventListener("click", () => geraAtividade(AREAS.map(a => ({ area: a, materia: "todas" }))));
    }
  }
  // Troca o card inteiro ao mudar área/matéria (botões novos, sem ligação dupla).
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
  // Folha mista: preenche até ocupar bem 1 página A4 (geralmente 4-6
  // questões; matéria de questão curta, como Matemática, chega a 8;
  // folha só de questões muito longas pode fechar com 3, bem ocupada).
  const MIN_QUESTOES_FOLHA = 4;
  const MAX_QUESTOES_FOLHA = 8;
  // custo estimado na página: texto + respiro de cada questão (tema,
  // alternativas em linhas próprias, espaçamento). Calibrado em PDF A4:
  // acima do teto o cartão-resposta cai para a 2ª página.
  const CUSTO_POR_QUESTAO = 200;
  const ALVO_CARACTERES_FOLHA = 3200;
  // Folha de matéria: "ENEM · Biologia"; folha da área: "ENEM · Ciências da Natureza".
  function tituloFolha(folha) {
    return "ENEM · " + (folha.materia && folha.materia !== "todas" ? folha.materia : folha.area);
  }
  function tituloSimulado() {
    const folhas = (estado.simulado && estado.simulado.folhas) || [];
    return folhas.length === 1 ? tituloFolha(folhas[0]) : "ENEM · Atividades por área";
  }
  function folhaSimulado(folha) {
    const qs = folha.questoes;
    return `<section class="pq-folha enem-simulado-folha enem-folha-compacta" aria-label="Folha do aluno para imprimir — ${esc(folha.materia && folha.materia !== "todas" ? folha.materia : folha.area)}">
      <div class="enem-folha-topo">
        <span class="enem-folha-kicker">ENEM · Atividade</span>
        <span class="enem-folha-kicker">${esc(folha.materia && folha.materia !== "todas" ? folha.area + " · " + folha.materia : folha.area)}</span>
      </div>
      <h1>${esc(tituloFolha(folha))}</h1>
      <div class="enem-folha-nome">
        <span>Nome:<i></i></span><span>Turma:<i></i></span><span>Data:<i></i></span>
      </div>
      <p class="enem-folha-instrucoes">${qs.length} questões de múltipla escolha no estilo do ENEM. Escolha uma alternativa por questão e marque no cartão-resposta. Tempo sugerido: ${qs.length * MIN_POR_QUESTAO} minutos.</p>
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
      <p class="enem-folha-fonte">Questões de provas do Enem (Inep) e questões no estilo do exame.</p>
    </section>`;
  }
  function gabaritoSimulado() {
    if (!estado.mostrarGabarito) return "";
    return `<section class="card enem-gabarito-tela" style="padding:20px;margin-top:18px" aria-label="Gabarito comentado, somente na tela">
      <p class="pq-rotulo">Gabarito comentado · só na tela, não imprime</p>
      ${estado.simulado.folhas.map(folha => `
      <h3>${esc(tituloFolha(folha))} — respostas</h3>
      ${folha.questoes.map((q, i) => `<div class="x-question">
        <p class="x-q-text"><b>${i + 1}. ${"ABCDE"[q.correta]}</b> · ${esc(q.tema)} · <span class="pq-contagem">${esc(origemQuestao(q))}</span></p>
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
      <p class="pq-contagem pq-nao-imprime">Questões de provas do Enem (Inep) misturadas com questões originais do app no estilo do exame — a origem de cada uma aparece no gabarito. ${n > 1
        ? `São ${n} folhas únicas A4, cada uma de uma área, com cartão-resposta próprio.`
        : `Folha única A4 de ${esc(estado.simulado.folhas[0].materia && estado.simulado.folhas[0].materia !== "todas" ? estado.simulado.folhas[0].materia : estado.simulado.folhas[0].area)}, com cartão-resposta no rodapé.`} Neutra, sem marca e sem gabarito, pensada para preto e branco. O gabarito comentado fica aqui no app.</p>
      ${estado.simulado.folhas.map(folhaSimulado).join("")}
      ${gabaritoSimulado()}`;
  }
  // Teto de tamanho para a folha caber em 1 página A4 em qualquer sorteio:
  // questão longa demais para o conjunto troca por outra da mesma área.
  const LIMITE_CARACTERES_FOLHA = 3900;
  function tamanhoQuestao(q) {
    // quebra de linha (verso de poema/canção) ocupa uma linha inteira
    // na folha: conta como ~20 caracteres a mais por quebra
    const quebras = (q.enunciado.match(/\n/g) || []).length;
    return q.enunciado.length + q.alternativas.join("").length + quebras * 20;
  }
  // escolha: {area, materia} — materia "todas" mistura as matérias da área.
  // Banco misturado: sorteia do conjunto inteiro, sem repetir questão,
  // preenchendo até ocupar bem a página sem passar do teto de tamanho
  // que garante 1 página A4 legível.
  function sorteiaFolha(escolha) {
    const pool = poolDe(escolha.area, escolha.materia);
    let melhor = null;
    for (let tentativa = 0; tentativa < 200; tentativa++) {
      const pilha = embaralha(pool);
      const escolhidas = [];
      let total = 0;
      for (const q of pilha) {
        if (escolhidas.length >= MAX_QUESTOES_FOLHA) break;
        if (escolhidas.length >= MIN_QUESTOES_FOLHA && total >= ALVO_CARACTERES_FOLHA) break;
        const custo = tamanhoQuestao(q) + CUSTO_POR_QUESTAO;
        if (total + custo <= LIMITE_CARACTERES_FOLHA) {
          escolhidas.push(q); total += custo;
        }
      }
      if (escolhidas.length >= MIN_QUESTOES_FOLHA && total >= ALVO_CARACTERES_FOLHA) {
        return { area: escolha.area, materia: escolha.materia, questoes: escolhidas };
      }
      if (!melhor || escolhidas.length > melhor.questoes.length ||
          (escolhidas.length === melhor.questoes.length && total > melhor.total)) {
        melhor = { questoes: escolhidas, total };
      }
    }
    if (melhor && melhor.questoes.length >= 3) {
      return { area: escolha.area, materia: escolha.materia, questoes: melhor.questoes };
    }
    const menores = pool.slice().sort((a, b) => tamanhoQuestao(a) - tamanhoQuestao(b));
    return { area: escolha.area, materia: escolha.materia, questoes: menores.slice(0, Math.min(3, pool.length)) };
  }
  function geraAtividade(escolhas) {
    const folhas = escolhas.map(sorteiaFolha).filter(f => f.questoes.length);
    if (!folhas.length) { toast("Nenhuma questão disponível para essa escolha."); return; }
    estado.simulado = { folhas, escolhas };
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

  // Temas oficiais de redação ligados à proposta do Inep: título e ano
  // conferidos na fonte oficial; os textos motivadores ficam no caderno
  // oficial (link em cada card), sem reprodução aqui. O recorte e o
  // "como abordar" são resumo e orientação próprios do app.
  function temasHTML() {
    const temas = temasRedacao();
    if (!temas.length) return "";
    const provasUrl = (window.PACK_CONTEUDO.enemRedacao || {}).provasEGabaritosUrl || "";
    return `<p class="section-sub">Os temas oficiais do Enem, do mais recente ao mais antigo, cada um ligado à proposta oficial do Inep. Os textos motivadores estão no caderno de prova do 1º dia, no link de cada tema — aqui vai o recorte do que a proposta pede e uma ideia de como abordar.</p>
      <div class="grid">${temas.map(t => `<article class="card" id="tema-${t.ano}">
        <span class="tag">Enem ${t.ano}</span>
        <h3>${esc(t.titulo)}</h3>
        <p><b>O recorte da proposta:</b> ${esc(t.recorte)}</p>
        <p><b>Como abordar:</b> ${esc(t.comoAbordar)}</p>
        <p class="pq-contagem"><b>Fonte oficial:</b> ${esc(t.fonte)}.</p>
        <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
          ${t.propostaUrl ? `<a class="pq-btn pq-btn-sm pq-btn-amarelo" href="${esc(t.propostaUrl)}" target="_blank" rel="noopener">Proposta e textos motivadores no caderno oficial (PDF) →</a>` : ""}
          ${t.noticiaUrl ? `<a class="pq-btn pq-btn-sm" href="${esc(t.noticiaUrl)}" target="_blank" rel="noopener">Tema no portal do Inep →</a>` : ""}
          <a class="pq-btn pq-btn-sm" href="${esc(t.fonteUrl || provasUrl)}" target="_blank" rel="noopener">Provas e gabaritos no Inep →</a>
        </p></article>`).join("")}</div>`;
  }

  function telaRepertorio() {
    const eixos = repertorio();
    if (!eixos.length) return "";
    const itens = [];
    eixos.forEach(e => e.itens.forEach(item => itens.push({ eixo: e.eixo, item })));
    const filtrados = estado.eixo === "todos" ? itens : itens.filter(x => x.eixo === estado.eixo);
    return `<div class="pq-cab">
        <p>Referências reais — lei, autor, obra e instituição — cada uma com a fonte para conferir, e o jeito de usar sem forçar. Copie e adapte com as suas palavras.</p>
      </div>
      <div class="pq-filtros"><span class="pq-rotulo">Eixo</span>
        <button type="button" class="pq-chip" data-enem-treino-eixo="todos" aria-pressed="${estado.eixo === "todos"}">Todos</button>
        ${eixos.map(e => `<button type="button" class="pq-chip" data-enem-treino-eixo="${esc(e.eixo)}" aria-pressed="${estado.eixo === e.eixo}">${esc(e.eixo)}</button>`).join("")}
      </div>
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
              ${x.item.fonte ? `<p class="pq-contagem"><b>Fonte:</b> ${esc(x.item.fonte)}${x.item.fonteUrl ? ` <a href="${esc(x.item.fonteUrl)}" target="_blank" rel="noopener">Conferir na fonte →</a>` : ""}</p>` : ""}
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
      geraAtividade(estado.simulado.escolhas.slice());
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
          "\nServe para temas de: " + x.item.temasQueServe.join(", ") + "." +
          (x.item.fonte ? "\nFonte: " + x.item.fonte +
            (x.item.fonteUrl ? " " + x.item.fonteUrl : "") : ""),
          "Referência copiada! ✓");
      }); });
  }

  function view() { return htmlInterno(); }
  function bind() {
    bindInterno();
    bindAtividades(document);
  }

  window.PACK_VIEWS.enemTreino = { view, bind, atividadesHTML, bindAtividades, simuladosHTML, repertorioHTML, temasHTML };
})();
