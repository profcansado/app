// App Professor Cansado — ENEM: Apostila (Igor, 2026-12-27)
// Apostila de cursinho dentro da aba ENEM, separada por matéria:
// ciclo de aulas objetivas focadas nos temas que caem nas provas,
// cada aula completa — o que falar, como explicar, exemplo
// resolvido e exercícios projetáveis (gabarito só na tela).
// O professor entra na sala e dá a aula sem esforço e sem quadro.
(function () {
  "use strict";
  window.PACK_VIEWS = window.PACK_VIEWS || {};

  // Catálogo por área/matéria, na ordem em que o professor procura.
  // Matéria sem ciclo montado aparece como próxima leva, sem promessa.
  const CATALOGO = [
    { area: "Ciências da Natureza", materias: [
      { slug: "fisica", materia: "Física", cor: "azul",
        chamada: "Eletricidade, energia, ondas e calor — os temas que a prova cobra, aula a aula." },
      { slug: "quimica", materia: "Química", cor: "verde",
        chamada: "Orgânica, soluções e eletroquímica no ritmo do intensivo." },
      { slug: "biologia", materia: "Biologia", cor: "creme",
        chamada: "Ecologia, genética e fisiologia direto ao ponto." }
    ]},
    { area: "Matemática", materias: [
      { slug: "matematica", materia: "Matemática", cor: "amarelo",
        chamada: "Proporcionalidade, estatística e geometria sem enrolação." }
    ]},
    { area: "Linguagens", materias: [
      { slug: "lingua-portuguesa", materia: "Língua Portuguesa", cor: "vermelho",
        chamada: "Competência leitora: ler bem vale mais que decorar regra." },
      { slug: "literatura", materia: "Literatura", cor: "rosa",
        chamada: "Escolas literárias pelo que a prova realmente pede." },
      { slug: "arte", materia: "Arte", cor: "rosa",
        chamada: "Leitura de obra, movimentos e cultura brasileira." },
      { slug: "ingles", materia: "Inglês", cor: "creme",
        chamada: "Leitura e interpretação sem precisar falar inglês." },
      { slug: "espanhol", materia: "Espanhol", cor: "creme",
        chamada: "Leitura e interpretação com os falsos cognatos mapeados." },
      { slug: "educacao-fisica", materia: "Educação Física", cor: "verde",
        chamada: "Corpo, esporte e saúde no olhar da prova." },
      { slug: "tecnologias", materia: "Tecnologias", cor: "azul",
        chamada: "Tecnologia, informação e sociedade." }
    ]},
    { area: "Ciências Humanas", materias: [
      { slug: "historia", materia: "História", cor: "amarelo",
        chamada: "Brasil e mundo pelos temas que voltam todo ano." },
      { slug: "geografia", materia: "Geografia", cor: "verde",
        chamada: "Urbanização, ambiente e geopolítica aplicada." },
      { slug: "filosofia", materia: "Filosofia", cor: "creme",
        chamada: "Ética, política e conhecimento sem decoreba." },
      { slug: "sociologia", materia: "Sociologia", cor: "vermelho",
        chamada: "Cidadania, cultura e movimentos sociais." }
    ]}
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function dados() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.enemApostila) || {};
  }
  function cicloDe(slug) {
    return (dados().ciclos || {})[slug] || null;
  }
  function catalogoDe(slug) {
    for (const a of CATALOGO)
      for (const m of a.materias)
        if (m.slug === slug) return { area: a.area, materia: m.materia, cor: m.cor, chamada: m.chamada };
    return null;
  }
  // aulas dadas ficam no aparelho do professor
  function progresso() {
    try { return JSON.parse(localStorage.getItem("pq-apostila-progresso") || "{}"); }
    catch (e) { return {}; }
  }
  function salvaProgresso(p) {
    try { localStorage.setItem("pq-apostila-progresso", JSON.stringify(p)); } catch (e) {}
  }
  function dadas(slug) {
    const p = progresso();
    return new Set(Array.isArray(p[slug]) ? p[slug] : []);
  }

  // ---------- escolha da matéria ----------
  function materiasHTML() {
    return `<p class="section-sub">Apostila de cursinho, separada por matéria: um ciclo de aulas objetivas nos temas que caem nas provas do ENEM. Cada aula vem completa — <b>o que falar, como explicar, exemplo resolvido e exercícios para projetar</b>. Você entra na sala e dá a aula, sem escrever no quadro.</p>
    <div class="apo-areas">
      ${CATALOGO.map(a => `<section class="apo-area" aria-label="${esc(a.area)}">
        <h2>${esc(a.area)}</h2>
        <div class="apo-materias">
          ${a.materias.map(m => {
            const pronta = !!cicloDe(m.slug);
            const corpo = `<span class="apo-selo">${pronta ? "Ciclo completo" : "Próxima leva"}</span>
              <h3>${esc(m.materia)}</h3><p>${esc(m.chamada)}</p>`;
            return pronta
              ? `<a class="apo-materia apo-cor-${m.cor}" href="#/enem/apostila/${m.slug}">${corpo}</a>`
              : `<div class="apo-materia apo-breve apo-cor-${m.cor}" aria-disabled="true">${corpo}</div>`;
          }).join("")}
        </div>
      </section>`).join("")}
    </div>
    <p class="pq-contagem">Os ciclos entram em levas, matéria a matéria, com o mesmo capricho. Enquanto a sua não chega, os simulados para imprimir já cobrem todas as matérias.</p>`;
  }

  // ---------- ciclo da matéria ----------
  function cicloHTML(slug) {
    const cat = catalogoDe(slug);
    const ciclo = cicloDe(slug);
    if (!cat || !ciclo) return materiasHTML();
    const feitas = dadas(slug);
    const total = ciclo.aulas.length;
    const pct = total ? Math.round(feitas.size / total * 100) : 0;
    const proxima = ciclo.aulas.find(a => !feitas.has(a.n));
    return `<p class="section-sub">${esc(cat.chamada)} Toque numa aula para abrir o roteiro completo: fala do professor, explicação, exemplo resolvido e exercícios projetáveis.</p>
    <div class="apo-ciclo-topo">
      <div class="apo-progresso" role="img" aria-label="Progresso do ciclo: ${feitas.size} de ${total} aulas dadas">
        <div class="apo-progresso-barra"><i style="width:${pct}%"></i></div>
        <small>${feitas.size ? `${feitas.size} de ${total} aulas dadas` : "Nenhuma aula marcada ainda — marque ao dar cada uma"}</small>
      </div>
      ${proxima ? `<a class="pq-btn pq-btn-amarelo" href="#/enem/apostila/${slug}/${proxima.n}">${feitas.size ? "Continuar" : "Começar"}: Aula ${proxima.n} →</a>` : `<span class="pq-btn" aria-disabled="true">Ciclo fechado ✓</span>`}
    </div>
    ${ciclo.blocos.map(bloco => `<section class="apo-bloco" aria-label="${esc(bloco.titulo)}">
      <h2>${esc(bloco.titulo)}</h2>
      <div class="apo-aulas">
        ${bloco.aulas.map(n => {
          const a = ciclo.aulas.find(x => x.n === n);
          if (!a) return "";
          const feita = feitas.has(n);
          return `<a class="apo-aula${feita ? " apo-aula-feita" : ""}" href="#/enem/apostila/${slug}/${n}">
            <span class="apo-aula-num" aria-hidden="true">${feita ? "✓" : n}</span>
            <span class="apo-aula-txt"><b>Aula ${n} · ${esc(a.tema)}</b><small>${esc(a.objetivo)}</small></span>
            ${feita ? `<span class="apo-aula-check">Dada</span>` : ""}
          </a>`;
        }).join("")}
      </div>
    </section>`).join("")}`;
  }

  // ---------- aula completa ----------
  function exercicioHTML(ex, i, comGabarito) {
    return `<article class="apo-exercicio">
      <p><b>${i + 1}.</b> ${esc(ex.enunciado)}</p>
      <ol class="apo-alternativas">
        ${ex.alternativas.map((alt, oi) => `<li><b>${"ABCDE"[oi]}</b>${esc(alt)}</li>`).join("")}
      </ol>
      ${comGabarito ? `<details class="apo-gabarito">
        <summary>Ver gabarito comentado (só na tela)</summary>
        <div class="apo-gabarito-corpo"><p><b>Resposta: ${"ABCDE"[ex.correta]}.</b> ${esc(ex.gabarito)}</p></div>
      </details>` : ""}
    </article>`;
  }
  function aulaHTML(slug, n) {
    const cat = catalogoDe(slug);
    const ciclo = cicloDe(slug);
    if (!cat || !ciclo) return materiasHTML();
    const a = ciclo.aulas.find(x => x.n === Number(n));
    if (!a) return cicloHTML(slug);
    const feita = dadas(slug).has(a.n);
    const anterior = ciclo.aulas.find(x => x.n === a.n - 1);
    const proxima = ciclo.aulas.find(x => x.n === a.n + 1);
    return `<div class="apo-aula-topo">
        <p class="pq-rotulo">Apostila ENEM · ${esc(cat.materia)} · Aula ${a.n}</p>
        <h2>${esc(a.tema)}</h2>
        <p><b>Como cai:</b> ${esc(a.cai)}</p>
        <p><b>Objetivo:</b> ${esc(a.objetivo)}</p>
        <div class="apo-acoes">
          <button type="button" class="pq-btn btn-projetor" data-apo-projetar-aula>⛶ Projetar a aula</button>
          <button type="button" class="pq-btn btn-projetor" data-apo-projetar-exercicios>⛶ Projetar os exercícios</button>
          <button type="button" class="pq-btn" data-apo-imprimir>🖨 Imprimir exercícios</button>
          <button type="button" class="pq-btn apo-marcar" data-apo-marcar aria-pressed="${feita}">${feita ? "✓ Aula dada" : "Marcar como dada"}</button>
        </div>
      </div>

      <section class="apo-secao" aria-label="O que falar">
        <h3>O que falar</h3>
        ${a.fala.map(f => `<p class="apo-fala">“${esc(f)}”</p>`).join("")}
      </section>

      <section class="apo-secao" aria-label="Como explicar">
        <h3>Como explicar</h3>
        ${a.explicacao.map(e => `<p><b>${esc(e.titulo)}.</b> ${esc(e.texto)}</p>`).join("")}
        <div class="apo-quadro" aria-label="Quadro da aula">
          ${a.quadro.map(l => `<p>${esc(l)}</p>`).join("")}
        </div>
      </section>

      <section class="apo-secao" aria-label="Exemplo resolvido">
        <h3>Exemplo resolvido</h3>
        <div class="apo-exemplo">
          <p>${esc(a.exemplo.enunciado)}</p>
          <p><b>Resolução:</b> ${esc(a.exemplo.resolucao)}</p>
        </div>
      </section>

      <section class="apo-secao" aria-label="Pegadinhas">
        <h3>Pegadinhas</h3>
        ${a.pegadinhas.map(p => `<p class="apo-pegadinha"><b>⚠</b><span>${esc(p)}</span></p>`).join("")}
      </section>

      <section class="apo-secao" aria-label="Exercícios">
        <h3>Exercícios</h3>
        <p class="pq-contagem">Projete para a turma resolver ou imprima a folha neutra. O gabarito comentado fica só aqui na tela.</p>
        ${a.exercicios.map((ex, i) => exercicioHTML(ex, i, true)).join("")}
      </section>

      <section class="apo-secao" aria-label="Fechamento">
        <h3>Fechamento</h3>
        <p class="apo-fala">“${esc(a.fechamento)}”</p>
      </section>

      <nav class="apo-nav-aula" aria-label="Navegação do ciclo">
        ${anterior ? `<a class="pq-btn" href="#/enem/apostila/${slug}/${anterior.n}">← Aula ${anterior.n}</a>` : `<a class="pq-btn" href="#/enem/apostila/${slug}">← O ciclo</a>`}
        <a class="pq-btn" href="#/enem/apostila/${slug}">Todas as aulas</a>
        ${proxima ? `<a class="pq-btn pq-btn-amarelo" href="#/enem/apostila/${slug}/${proxima.n}">Aula ${proxima.n} →</a>` : `<a class="pq-btn pq-btn-amarelo" href="#/enem/apostila/${slug}">Fechar o ciclo ✓</a>`}
      </nav>

      <div class="apo-folha" aria-hidden="true">
        <p class="apo-folha-kicker">ENEM · ${esc(cat.materia)}</p>
        <h1>${esc(a.tema)}</h1>
        <div class="apo-folha-nome"><span>Nome:</span><span>Turma:</span><span>Data:</span></div>
        <p>Resolva as questões e marque uma alternativa em cada uma.</p>
        ${a.exercicios.map((ex, i) => exercicioHTML(ex, i, false)).join("")}
      </div>`;
  }

  // ---------- projetor ----------
  function slidesAula(cat, a) {
    const slides = [
      { titulo: a.tema, texto: "Aula " + a.n + " · " + cat.materia + "\n\n" + a.objetivo },
      { titulo: "Quadro da aula", texto: a.quadro.join("\n") }
    ];
    a.explicacao.forEach(e => slides.push({ titulo: e.titulo, texto: e.texto }));
    slides.push({ titulo: "Exemplo", texto: a.exemplo.enunciado });
    slides.push({ titulo: "Exemplo resolvido", texto: a.exemplo.resolucao });
    slides.push({ titulo: "Pegadinhas", texto: a.pegadinhas.map(p => "⚠ " + p).join("\n\n") });
    slides.push({ titulo: "Fechamento", texto: a.fechamento });
    return slides;
  }
  function slidesExercicios(cat, a) {
    const slides = a.exercicios.map((ex, i) => ({
      titulo: "Exercício " + (i + 1),
      texto: ex.enunciado + "\n\n" +
        ex.alternativas.map((alt, oi) => "ABCDE"[oi] + ") " + alt).join("\n")
    }));
    slides.push({
      titulo: "Gabarito",
      texto: a.exercicios.map((ex, i) =>
        (i + 1) + ". " + "ABCDE"[ex.correta]).join("   "),
      nota: a.exercicios.map((ex, i) =>
        (i + 1) + ") " + ex.gabarito).join("\n\n")
    });
    return slides;
  }
  function projetar(slug, n, exercicios) {
    const cat = catalogoDe(slug);
    const ciclo = cicloDe(slug);
    if (!cat || !ciclo || !window.AppPC) return;
    const a = ciclo.aulas.find(x => x.n === Number(n));
    if (!a) return;
    AppPC.abrirProjetor({
      kicker: "ENEM · Apostila · " + cat.materia + " · Aula " + a.n,
      titulo: exercicios ? "Exercícios — " + a.tema : a.tema,
      slides: exercicios ? slidesExercicios(cat, a) : slidesAula(cat, a)
    });
  }
  function imprimir(slug, n) {
    const cat = catalogoDe(slug);
    const ciclo = cicloDe(slug);
    const a = ciclo && ciclo.aulas.find(x => x.n === Number(n));
    const tituloAntes = document.title;
    if (cat && a) document.title = "ENEM · " + cat.materia + " · " + a.tema;
    document.body.classList.add("pq-imprimindo-apostila");
    const limpa = () => {
      document.body.classList.remove("pq-imprimindo-apostila");
      document.title = tituloAntes;
      window.removeEventListener("afterprint", limpa);
    };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 1500);
  }

  function view(slug, n) {
    if (!slug) return materiasHTML();
    if (!n) return cicloHTML(slug);
    return aulaHTML(slug, n);
  }
  function bind(slug, n) {
    if (!slug || !n) return;
    const pa = document.querySelector("[data-apo-projetar-aula]");
    if (pa) pa.addEventListener("click", () => projetar(slug, n, false));
    const pe = document.querySelector("[data-apo-projetar-exercicios]");
    if (pe) pe.addEventListener("click", () => projetar(slug, n, true));
    const im = document.querySelector("[data-apo-imprimir]");
    if (im) im.addEventListener("click", () => imprimir(slug, n));
    const mk = document.querySelector("[data-apo-marcar]");
    if (mk) mk.addEventListener("click", () => {
      const p = progresso();
      const lista = new Set(Array.isArray(p[slug]) ? p[slug] : []);
      if (lista.has(Number(n))) lista.delete(Number(n)); else lista.add(Number(n));
      p[slug] = Array.from(lista).sort((x, y) => x - y);
      salvaProgresso(p);
      const feita = lista.has(Number(n));
      mk.setAttribute("aria-pressed", String(feita));
      mk.textContent = feita ? "✓ Aula dada" : "Marcar como dada";
    });
  }

  window.PACK_VIEWS.enemApostila = { view, bind, CATALOGO };
})();
