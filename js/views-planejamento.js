// Planejamento — o ano da matéria do professor (2026-12-23)
// Espinha anual + prova do período ("Até onde você foi?").
// O app se modela pela área de quem usa: a seleção de matéria e
// turmas acontece aqui dentro, na hora de montar o planejamento
// anual — não é cadastro separado. Professor de Matemática e de
// Português são pessoas diferentes: cada um abre o Planejamento já
// na sua matéria, no seu ano, onde parou. Quem tem duas matérias
// (ou é polivalente) troca em um toque. Dados só neste aparelho.
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";
  const LS = "pq-planejamento";
  const LS_TURMAS = "pq-turmas";
  const LS_AGENDA = "pq-agenda";
  const CORES = {
    "Matemática": "#1649C8", "Língua Portuguesa": "#0D9488",
    "Ciências": "#0EA5E9", "História": "#7C3AED", "Geografia": "#D97706",
    "Arte": "#E63B2E", "Língua Inglesa": "#06B6D4", "Biologia": "#16A34A",
    "Química": "#C026D3", "Física": "#3B82F6", "Sociologia": "#EC4899",
    "Filosofia": "#64748B", "Educação Física": "#22C55E"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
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
  function rerender() { window.dispatchEvent(new HashChangeEvent("hashchange")); }
  // Copiar tem que ser impossível de errar: um toque, botão vira
  // "Copiado!" verde e o aviso diz onde colar. Sem clipboard
  // (navegador antigo/sem permissão), cai para seleção manual.
  async function copiarTexto(texto, botao) {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(texto); ok = true;
      }
    } catch (e) { ok = false; }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = texto; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
    }
    if (ok) {
      toast("✓ Copiado! Cole onde a coordenação pede.");
      if (botao && botao.classList.contains("plano-copiar-ano")) {
        const originalAno = botao.innerHTML;
        botao.classList.add("plano-copiado");
        botao.innerHTML = "✓ Copiado!";
        clearTimeout(botao._copiado);
        botao._copiado = setTimeout(() => {
          botao.classList.remove("plano-copiado"); botao.innerHTML = originalAno;
        }, 2800);
      } else if (botao && botao.classList.contains("plano-btn-copiar")) {
        const original = botao.innerHTML;
        botao.classList.add("plano-copiado");
        botao.innerHTML = '<span class="plano-copiar-icone" aria-hidden="true">✓</span>' +
          '<span class="plano-copiar-txt"><b>Copiado!</b>' +
          "<small>Agora cole onde a coordenação pede</small></span>";
        clearTimeout(botao._copiado);
        botao._copiado = setTimeout(() => {
          botao.classList.remove("plano-copiado"); botao.innerHTML = original;
        }, 2800);
      }
    } else {
      toast("Não consegui copiar sozinho — abra o documento e copie o texto.");
    }
    return ok;
  }

  // Baixar: arquivo limpo, sem marca — como se o professor tivesse feito.
  function baixarTexto(nomeArquivo, texto) {
    const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = nomeArquivo;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast("✓ Baixado! Arquivo limpo, sem marca.");
  }
  function nomeArquivo(texto) {
    return String(texto || "planejamento").toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "").slice(0, 60) || "planejamento";
  }
  function planos() {
    return (window.PACK_PLANEJAMENTO && window.PACK_PLANEJAMENTO.planos) || [];
  }
  function estado() {
    const e = lerLS(LS, {});
    return {
      materia: e.materia || "", ano: e.ano || "",
      onde: e.onde || {}, uso: e.uso || {}, escolhendo: !!e.escolhendo,
      // regime da escola dele, escolha dele na montagem do ano
      regime: e.regime === "trimestre" ? "trimestre" : "bimestre",
      modo: e.modo || {} // por período: "quinzenal" | "completo"
    };
  }
  function salvar(e) { gravarLS(LS, e); }
  function turmas() {
    return lerLS(LS_TURMAS, []).filter(t => t && t.id && t.nome && t.materia);
  }
  // Matérias do professor: as das turmas do Meu horário + a escolhida
  // aqui, ordenadas pelo uso — o app aprende com quem usa, sem
  // esconder o resto de quem é polivalente.
  function materiasDoProfessor(e) {
    const cont = {};
    turmas().forEach(t => { cont[t.materia] = (cont[t.materia] || 0) + 1; });
    if (e.materia) cont[e.materia] = cont[e.materia] || 0;
    return Object.keys(cont).sort((a, b) =>
      ((e.uso[b] || 0) - (e.uso[a] || 0)) || (cont[b] - cont[a]) || a.localeCompare(b));
  }
  function planoDe(materia, ano) {
    return planos().find(p => p.materia === materia && p.ano === ano) || null;
  }
  function anosDaMateria(materia) {
    return planos().filter(p => p.materia === materia).map(p => p.ano);
  }
  function chavePlano(p) { return p.etapa + "|" + p.materia + "|" + p.ano; }
  // O ano se reparte pelo regime da escola: bimestre (4 períodos)
  // ou trimestre (3). A sequência de conteúdos é a mesma; muda o corte.
  function blocosDoPlano(p, regime) {
    const todos = [];
    p.blocos.forEach(b => b.conteudos.forEach(c => todos.push(c)));
    const n = regime === "trimestre" ? 3 : 4;
    const porBloco = Math.ceil(todos.length / n);
    const blocos = [];
    for (let i = 0; i < n; i++)
      blocos.push({ conteudos: todos.slice(i * porBloco, (i + 1) * porBloco) });
    return blocos.filter(b => b.conteudos.length);
  }
  function conteudosDoPlano(p, regime) {
    const saida = [];
    blocosDoPlano(p, regime).forEach((b, bi) => b.conteudos.forEach(c =>
      saida.push(Object.assign({}, c, { bloco: bi }))));
    return saida;
  }
  function nomePeriodo(regime, bi) {
    return (bi + 1) + "º " + (regime === "trimestre" ? "trimestre" : "bimestre");
  }
  // Quinzenas do período: primeira metade dos conteúdos, depois o resto.
  function quinzenas(conteudos) {
    const meio = Math.ceil(conteudos.length / 2);
    return [conteudos.slice(0, meio), conteudos.slice(meio)].filter(q => q.length);
  }
  // Aulas prontas ligadas ao conteúdo: títulos do volume da
  // matéria/ano que casam com as palavras do conteúdo.
  function aulasDoConteudo(plano, conteudo) {
    const vols = (window.PACK_DATA && PACK_DATA.manifest && PACK_DATA.manifest.volumes) || [];
    const vol = vols.find(v => v.subject === plano.materia && v.yearLabel === plano.ano &&
      v.level === plano.etapa);
    if (!vol) return { vol: null, aulas: [] };
    const chaves = (conteudo.aulas || []).map(norm).filter(Boolean);
    const aulas = (vol.lessons || []).map((titulo, i) => ({ n: i + 1, titulo }))
      .filter(a => chaves.some(k => norm(a.titulo).includes(k)));
    return { vol, aulas: aulas.slice(0, 6) };
  }
  function provaMarcada(plano, blocoIdx, regime) {
    const hoje = new Date();
    const chaveHoje = hoje.getFullYear() + "-" + String(hoje.getMonth() + 1).padStart(2, "0") +
      "-" + String(hoje.getDate()).padStart(2, "0");
    return lerLS(LS_AGENDA, []).filter(c => c && c.tipo === "prova" && c.plano &&
      c.plano.materia === plano.materia && c.plano.ano === plano.ano &&
      c.plano.bloco === blocoIdx && (c.plano.regime || "bimestre") === (regime || "bimestre") &&
      c.data >= chaveHoje)
      .sort((a, b) => a.data.localeCompare(b.data))[0] || null;
  }
  function dataCurta(chave) {
    const p = String(chave).split("-").map(Number);
    const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    return p[2] + " de " + meses[p[1] - 1];
  }

  let abertoId = "";      // conteúdo com detalhe aberto
  let provaGerada = null; // resultado da prova do período nesta tela

  // Menu sempre ali (Igor, 27/12): suas turmas e planejamentos a um
  // toque, e adicionar turma nova em poucos cliques — a turma nasce
  // no mesmo cadastro do Meu horário (pq-turmas), sem duplicar, e o
  // planejamento dela já abre.
  function menuTurmasHTML(e) {
    const minhas = turmas();
    const materias = [...new Set(planos().map(p => p.materia))];
    const anos = [...new Set(planos().map(p => p.ano))];
    return `<section class="plano-menu-turmas" aria-label="Minhas turmas e planejamentos">
      <h2>Minhas turmas e planejamentos</h2>
      ${minhas.length ? `<div class="plano-troca">${minhas.map(t => {
        const temPlano = !!planoDe(t.materia, t.ano);
        const ativa = e.materia === t.materia && e.ano === t.ano && !e.escolhendo;
        return `<button type="button" class="plano-chip" data-plano-turma="${esc(t.materia)}|${esc(t.ano || "")}"
          aria-pressed="${ativa}" ${temPlano ? "" : 'title="Planejamento desta matéria entra em leva"'}>${esc(t.nome)}
          <small>${esc(t.materia)}${t.ano ? " · " + esc(t.ano) : ""}${temPlano ? "" : " · em leva"}</small></button>`;
      }).join("")}</div>
      <p class="plano-nota">Toque numa turma e o planejamento dela abre. Fica sempre aqui.</p>`
      : `<p class="plano-nota">Adicione sua primeira turma: ela fica aqui, e o planejamento dela abre em um toque.</p>`}
      <form id="plano-nova-turma" class="plano-nova-turma">
        <label>Nome da turma<input name="nome" type="text" required maxlength="40" placeholder="Ex.: 7º B"></label>
        <label>Matéria<select name="materia">${materias.map(m =>
          `<option${e.materia === m ? " selected" : ""}>${esc(m)}</option>`).join("")}</select></label>
        <label>Ano<select name="ano">${anos.map(a =>
          `<option${e.ano === a ? " selected" : ""}>${esc(a)}</option>`).join("")}</select></label>
        <button type="submit" class="plano-btn plano-btn-azul plano-btn-sm">+ Adicionar turma e abrir o planejamento</button>
      </form>
    </section>`;
  }

  function escolhaHTML(e) {
    const materias = [...new Set(planos().map(p => p.materia))];
    const minhas = turmas();
    return `<div class="pq" style="--plano-cor:#1649C8">
      <div class="plano-cab">
        <p class="plano-kicker">Planejamento</p>
        <h1>Monte o seu ano</h1>
        <p>Cada professor é de uma área. Escolha a sua matéria e o ano da turma —
        o planejamento anual se monta a partir daí, com os conteúdos, as aulas
        prontas e a prova de cada período ligados.</p>
      </div>
      ${menuTurmasHTML(e)}
      <section class="plano-escolha" aria-label="Escolher a matéria">
        <h2>Qual é a sua matéria?</h2>
        <p>Quem dá duas matérias — ou é polivalente — troca depois em um toque, sem perder onde parou em cada uma.</p>
        <div class="plano-materias">${materias.map(m => `
          <button type="button" class="plano-materia-card" style="background:${CORES[m] || "#1649C8"}"
            data-plano-materia="${esc(m)}" aria-pressed="${e.materia === m}">
            <b>${esc(m)}</b><small>${anosDaMateria(m).map(a => `<span>${esc(a)}</span>`).join(" · ")}</small>
          </button>`).join("")}
        </div>
        ${e.materia && anosDaMateria(e.materia).length ? `
        <p style="margin-top:18px"><b>${esc(e.materia)}</b> — qual ano?</p>
        <div class="plano-troca">${anosDaMateria(e.materia).map(a =>
          `<button type="button" class="plano-chip" data-plano-ano="${esc(a)}" aria-pressed="${e.ano === a}">${esc(a)}</button>`).join("")}
        </div>` : ""}
        <p style="margin-top:18px"><b>Sua escola trabalha em</b></p>
        <div class="plano-troca" role="group" aria-label="Regime da escola">
          <button type="button" class="plano-chip" data-plano-regime="bimestre" aria-pressed="${e.regime === "bimestre"}">Bimestre</button>
          <button type="button" class="plano-chip" data-plano-regime="trimestre" aria-pressed="${e.regime === "trimestre"}">Trimestre</button>
        </div>
        <p class="plano-nota">As outras matérias entram em levas, com o ano montado de verdade —
        enquanto isso, as aulas delas seguem em Aulas, e a prova pronta em Ferramentas.</p>
      </section>
    </div>`;
  }

  function detalheHTML(plano, conteudo) {
    const { vol, aulas } = aulasDoConteudo(plano, conteudo);
    return `<div class="plano-detalhe" aria-label="Aulas de ${esc(conteudo.titulo)}">
      <h3>Aulas prontas deste conteúdo</h3>
      ${aulas.length ? `<ul class="plano-aulas">${aulas.map(a =>
        `<li><a href="#/aula/${esc(vol.id)}/${a.n}"><span class="plano-aula-n">${a.n}</span>
        <span>${esc(a.titulo)}</span></a></li>`).join("")}</ul>`
        : `<p class="plano-vazio">As aulas deste conteúdo estão no volume da matéria.</p>`}
      <div class="plano-acoes">
        ${vol ? `<a class="plano-btn plano-btn-sm" href="#/volume/${esc(vol.id)}">Abrir o volume do ${esc(plano.ano)}</a>` : ""}
        <a class="plano-btn plano-btn-sm" href="#/busca?q=${encodeURIComponent(conteudo.busca || conteudo.titulo)}">Buscar no app</a>
      </div>
      <p class="plano-nota">Cada aula abre com roteiro, folha do aluno pra imprimir e texto do diário pra copiar.</p>
    </div>`;
  }

  function anoHTML(e, plano) {
    const cor = CORES[plano.materia] || "#1649C8";
    const todos = conteudosDoPlano(plano, e.regime);
    const ondeId = e.onde[chavePlano(plano)] || "";
    const ondeIdx = todos.findIndex(c => c.id === ondeId);
    const blocoAtual = ondeIdx >= 0 ? todos[ondeIdx].bloco : 0;
    const minhas = materiasDoProfessor(e);
    const anos = anosDaMateria(plano.materia);
    let idx = -1;
    const blocos = blocosDoPlano(plano, e.regime).map((bloco, bi) => {
      const estadoBloco = bi < blocoAtual ? "concluído" : bi === blocoAtual ? "você está aqui" : "próximo período";
      const modo = e.modo[chavePlano(plano) + "|" + e.regime + "|" + bi] === "quinzenal"
        ? "quinzenal" : "completo";
      const linha = c => {
        idx++;
        const meuIdx = idx;
        const classe = ondeIdx < 0 ? "plano-depois"
          : meuIdx < ondeIdx ? "plano-feito" : meuIdx === ondeIdx ? "plano-aqui" : "plano-depois";
        const marca = classe === "plano-feito" ? "✓" : classe === "plano-aqui" ? "●" : "";
        return `<li>
          <div class="plano-conteudo ${classe}">
            <button type="button" class="plano-caixa" data-plano-onde="${esc(c.id)}"
              aria-label="Estou aqui: ${esc(c.titulo)}" aria-pressed="${meuIdx === ondeIdx}">${marca}</button>
            <button type="button" class="plano-conteudo-txt plano-conteudo-btn" data-plano-abrir="${esc(c.id)}"
              aria-expanded="${abertoId === c.id}">
              <b>${esc(c.titulo)}${meuIdx === ondeIdx ? '<span class="plano-aqui-tag">você está aqui</span>' : ""}</b>
              <small>${esc((c.bncc || []).join(" · "))}${c.bncc && c.bncc.length ? " · " : ""}aulas prontas ligadas</small>
            </button>
          </div>
          ${abertoId === c.id ? detalheHTML(plano, c) : ""}
        </li>`;
      };
      const linhas = modo === "quinzenal"
        ? quinzenas(bloco.conteudos).map((q, qi) =>
            `<li class="plano-quinzena"><h3>${qi + 1}ª quinzena</h3>
             <ul class="plano-conteudos">${q.map(linha).join("")}</ul></li>`).join("")
        : bloco.conteudos.map(linha).join("");
      const marcada = provaMarcada(plano, bi, e.regime);
      return `<section class="plano-bloco${bi === blocoAtual ? " plano-bloco-atual" : ""}"
        style="animation-delay:${bi * 60}ms" aria-label="${nomePeriodo(e.regime, bi)}">
        <div class="plano-bloco-cab">
          <h2>${nomePeriodo(e.regime, bi)}</h2><span class="plano-bloco-estado">${estadoBloco}${bi < blocoAtual ? " ✓" : ""}</span>
        </div>
        <div class="plano-troca plano-modo" role="group" aria-label="Planejamento deste período">
          <button type="button" class="plano-chip" data-plano-modo="${bi}|completo" aria-pressed="${modo === "completo"}">Completo</button>
          <button type="button" class="plano-chip" data-plano-modo="${bi}|quinzenal" aria-pressed="${modo === "quinzenal"}">Quinzenal</button>
        </div>
        <ul class="plano-conteudos">${linhas}</ul>
        <div class="plano-prova-linha">
          <span>📅 ${marcada
            ? `Prova deste período marcada no seu calendário: <b>${dataCurta(marcada.data)}</b>.`
            : "Prova do período no fim deste bloco."}</span>
        </div>
        <button type="button" class="plano-btn-copiar" data-plano-copiar="${bi}">
          <span class="plano-copiar-icone" aria-hidden="true">⧉</span>
          <span class="plano-copiar-txt"><b>Copiar planejamento ${modo === "quinzenal" ? "quinzenal" : "completo"}</b>
          <small>Um toque e cole onde a coordenação pede</small></span>
        </button>
        <div class="plano-acoes">
          <button type="button" class="plano-btn plano-btn-vermelho plano-btn-sm" data-plano-prova="${bi}">Gerar a prova deste período</button>
          <button type="button" class="plano-btn plano-btn-sm" data-plano-doc="${bi}">Ver documento</button>
          <button type="button" class="plano-btn plano-btn-sm" data-plano-baixar="${bi}">Baixar</button>
          ${marcada ? "" : `<label class="plano-marcar">Marcar no calendário
            <input type="date" data-plano-data="${bi}" aria-label="Data da prova deste período"></label>
          <button type="button" class="plano-btn plano-btn-sm" data-plano-marcar="${bi}">Marcar</button>`}
        </div>
      </section>`;
    }).join("");
    let resultado = "";
    if (provaGerada && window.PACK_PROVA) {
      resultado = PACK_PROVA.origemHTML(provaGerada) + provaGerada.versoes.map(v => `
        <div class="prova-painel prova-nao-imprime" style="margin-top:24px">
          <h2>Versão ${esc(v.nome)} pronta</h2>
          <p class="prova-sub">Uma folha A4, frente e verso, sem marca. Na impressora, escolha “frente e verso”.</p>
          <div class="prova-acoes">
            <button type="button" class="prova-btn prova-btn-vermelho" data-plano-imprimir="${esc(v.nome)}">Imprimir frente e verso</button>
            <a class="prova-btn" href="#/correcao?prova=${provaGerada.id}&versao=${encodeURIComponent(v.nome)}">Corrigir depois</a>
          </div>
        </div>
        <div class="prova-folha-wrap" data-prova-folha="${esc(v.nome)}">${PACK_PROVA.folhaHTML(provaGerada, v)}</div>
        ${PACK_PROVA.gabaritoHTML(provaGerada, v)}`).join("");
    }
    return `<div class="pq" style="--plano-cor:${cor}">
      <div class="plano-cab">
        <p class="plano-kicker">Planejamento anual · ${esc(plano.materia)} · ${esc(plano.ano)}</p>
        <h1>O ano inteiro</h1>
        <p>Conteúdos e BNCC por período. Toque na caixinha do conteúdo onde você está —
        o app lembra a sequência pra você não precisar lembrar. Atrasou ou pulou? É só mover.</p>
      </div>
      ${menuTurmasHTML(e)}
      ${minhas.length > 1 ? `<div class="plano-troca" role="group" aria-label="Suas matérias">
        <span>Suas matérias</span>${minhas.map(m =>
          `<button type="button" class="plano-chip" data-plano-trocar="${esc(m)}" aria-pressed="${m === plano.materia}">${esc(m)}</button>`).join("")}
        <button type="button" class="plano-chip" data-plano-outra="1">+ outra</button></div>` : ""}
      <div class="plano-troca" role="group" aria-label="Ano da turma">
        <span>Ano</span>${anos.map(a =>
          `<button type="button" class="plano-chip" data-plano-ano="${esc(a)}" aria-pressed="${a === plano.ano}">${esc(a)}</button>`).join("")}
        ${minhas.length <= 1 ? `<button type="button" class="plano-chip" data-plano-outra="1">Trocar de matéria</button>` : ""}
      </div>
      <div class="plano-troca" role="group" aria-label="Regime da escola">
        <span>Sua escola</span>
        <button type="button" class="plano-chip" data-plano-regime="bimestre" aria-pressed="${e.regime === "bimestre"}">Bimestre</button>
        <button type="button" class="plano-chip" data-plano-regime="trimestre" aria-pressed="${e.regime === "trimestre"}">Trimestre</button>
      </div>
      <div class="plano-copiar-ano-linha">
        <button type="button" class="plano-copiar-ano" data-plano-copiar="ano">⧉ Copiar o ano inteiro</button>
        <button type="button" class="plano-copiar-ano" data-plano-baixar="ano">Baixar o ano inteiro</button>
      </div>
      ${blocos}
      <div id="plano-doc"></div>
      <p class="plano-nota">A prova de cada período nasce dos conteúdos até onde você foi —
      frente e verso, gabarito só na sua tela, correção e mapa de erros ligados.
      Marcou a prova no calendário do Meu horário, ela sabe de qual bloco do ano é.</p>
      ${resultado}
    </div>`;
  }

  // Documento no modelo da escola, pra enviar à coordenação:
  // nasce do sistema (conteúdos/BNCC/objetivos/aulas/avaliação),
  // quinzenal ou do período completo, conforme o modo do período.
  async function documentoHTML(e, plano, bi) {
    const bloco = blocosDoPlano(plano, e.regime)[bi];
    const modo = e.modo[chavePlano(plano) + "|" + e.regime + "|" + bi] === "quinzenal"
      ? "quinzenal" : "completo";
    const { vol } = aulasDoConteudo(plano, bloco.conteudos[0]);
    let objetivos = {};
    if (vol && window.PackData) {
      try {
        await PackData.loadVolume(vol.id);
        const v = PACK_DATA.volumes[vol.id] || PACK_DATA.volumesData[vol.id];
        (v.lessons || []).forEach(l => {
          objetivos[l.n] = String(l.objective || "").replace(/^Objetivo da aula\s*/i, "").trim();
        });
      } catch (err) { /* sem rede: objetivo nasce da BNCC, sem inventar aula */ }
    }
    const linhaConteudo = c => {
      const { aulas } = aulasDoConteudo(plano, c);
      const obj = aulas.map(a => objetivos[a.n]).filter(Boolean)[0] ||
        "Desenvolver as habilidades " + (c.bncc || []).join(", ") + " da BNCC.";
      return { c, aulas, obj };
    };
    const grupos = modo === "quinzenal"
      ? quinzenas(bloco.conteudos).map((q, qi) => ({ nome: (qi + 1) + "ª quinzena", itens: q.map(linhaConteudo) }))
      : [{ nome: nomePeriodo(e.regime, bi) + " completo", itens: bloco.conteudos.map(linhaConteudo) }];
    const marcada = provaMarcada(plano, bi, e.regime);
    const html = `<section class="plano-doc" aria-label="Documento para a coordenação">
      <button type="button" class="plano-btn-copiar prova-nao-imprime" id="plano-doc-copiar">
        <span class="plano-copiar-icone" aria-hidden="true">⧉</span>
        <span class="plano-copiar-txt"><b>Copiar este planejamento</b>
        <small>Um toque e cole onde a coordenação pede</small></span>
      </button>
      <div class="plano-doc-acoes prova-nao-imprime">
        <button type="button" class="plano-btn plano-btn-sm" id="plano-doc-imprimir">Imprimir documento</button>
        <button type="button" class="plano-btn plano-btn-sm" id="plano-doc-baixar">Baixar</button>
      </div>
      <div class="plano-doc-folha" id="plano-doc-folha">
        <h1>Planejamento ${modo === "quinzenal" ? "quinzenal" : "do " + (e.regime === "trimestre" ? "trimestre" : "bimestre")}</h1>
        <p class="plano-doc-meta"><b>Disciplina:</b> ${esc(plano.materia)} &nbsp; <b>Turma/Ano:</b> ${esc(plano.ano)}
        &nbsp; <b>Período:</b> ${nomePeriodo(e.regime, bi)} &nbsp; <b>Professor(a):</b> ____________________</p>
        ${grupos.map(g => `<h2>${esc(g.nome)}</h2>
        <div class="plano-doc-tabela-wrap"><table class="plano-doc-tabela"><thead><tr>
          <th>Conteúdo</th><th>Habilidades (BNCC)</th><th>Objetivos</th><th>Aulas / atividades</th>
        </tr></thead><tbody>
        ${g.itens.map(({ c, aulas, obj }) => `<tr>
          <td><b>${esc(c.titulo)}</b></td>
          <td>${esc((c.bncc || []).join(", "))}</td>
          <td>${esc(obj)}</td>
          <td>${aulas.length ? aulas.map(a => esc(a.titulo)).join("<br>") : "Aulas do volume da matéria"}</td>
        </tr>`).join("")}
        </tbody></table></div>`).join("")}
        <h2>Avaliação</h2>
        <p>Prova do período com os conteúdos trabalhados${marcada ? ", prevista para <b>" + dataCurta(marcada.data) + "</b>" : ""},
        questões de múltipla escolha com cartão-resposta, gabarito comentado do professor
        e recuperação dos conteúdos com maior dificuldade da turma.</p>
      </div>
    </section>`;
    const texto = [
      "PLANEJAMENTO " + (modo === "quinzenal" ? "QUINZENAL" : "DO " + e.regime.toUpperCase()),
      "Disciplina: " + plano.materia + " | Turma/Ano: " + plano.ano + " | Período: " + nomePeriodo(e.regime, bi),
      ""
    ].concat(grupos.flatMap(g => [g.nome.toUpperCase()].concat(
      g.itens.map(({ c, aulas, obj }) =>
        "- " + c.titulo + " (" + (c.bncc || []).join(", ") + ")\n  Objetivo: " + obj +
        "\n  Aulas: " + (aulas.map(a => a.titulo).join("; ") || "volume da matéria"))).concat([""])))
      .concat(["AVALIAÇÃO",
        "Prova do período com os conteúdos trabalhados" + (marcada ? ", prevista para " + dataCurta(marcada.data) : "") +
        ", cartão-resposta, gabarito comentado e recuperação."]).join("\n");
    return { html, texto };
  }

  function view(query) {
    const e = estado();
    if (query && query.get("materia")) { e.materia = query.get("materia"); e.escolhendo = false; }
    if (query && query.get("ano")) e.ano = query.get("ano");
    // abre já na matéria do professor: a das turmas, se ele ainda
    // não escolheu aqui dentro
    if (!e.materia && !e.escolhendo) {
      const minhas = materiasDoProfessor(e);
      const comPlano = minhas.find(m => anosDaMateria(m).length);
      if (comPlano) {
        e.materia = comPlano;
        const turma = turmas().find(t => t.materia === comPlano && anosDaMateria(comPlano).includes(t.ano));
        if (!e.ano && turma) e.ano = turma.ano;
      }
    }
    if (e.materia && !anosDaMateria(e.materia).includes(e.ano))
      e.ano = anosDaMateria(e.materia)[0] || "";
    salvar(e);
    const plano = e.materia && e.ano ? planoDe(e.materia, e.ano) : null;
    if (e.escolhendo || !plano) return escolhaHTML(e);
    return anoHTML(e, plano);
  }

  function bind() {
    const e = estado();
    document.querySelectorAll("[data-plano-materia]").forEach(b =>
      b.addEventListener("click", () => {
        e.materia = b.dataset.planoMateria;
        if (!anosDaMateria(e.materia).includes(e.ano)) e.ano = "";
        e.uso[e.materia] = (e.uso[e.materia] || 0) + 1;
        salvar(e); provaGerada = null; rerender();
      }));
    document.querySelectorAll("[data-plano-turma]").forEach(b =>
      b.addEventListener("click", () => {
        const [materia, ano] = b.dataset.planoTurma.split("|");
        e.materia = materia;
        e.ano = anosDaMateria(materia).includes(ano) ? ano : (anosDaMateria(materia)[0] || "");
        e.escolhendo = false;
        e.uso[materia] = (e.uso[materia] || 0) + 1;
        salvar(e); provaGerada = null; rerender();
      }));
    document.querySelectorAll("[data-plano-ano]").forEach(b =>
      b.addEventListener("click", () => {
        e.ano = b.dataset.planoAno; e.escolhendo = false;
        salvar(e); provaGerada = null; abertoId = ""; rerender();
      }));
    document.querySelectorAll("[data-plano-trocar]").forEach(b =>
      b.addEventListener("click", () => {
        e.materia = b.dataset.planoTrocar;
        const turma = turmas().find(t => t.materia === e.materia && anosDaMateria(e.materia).includes(t.ano));
        e.ano = turma ? turma.ano : (anosDaMateria(e.materia)[0] || "");
        e.uso[e.materia] = (e.uso[e.materia] || 0) + 1;
        salvar(e); provaGerada = null; abertoId = ""; rerender();
      }));
    document.querySelectorAll("[data-plano-regime]").forEach(b =>
      b.addEventListener("click", () => {
        e.regime = b.dataset.planoRegime; salvar(e); provaGerada = null; rerender();
      }));
    document.querySelectorAll("[data-plano-outra]").forEach(b =>
      b.addEventListener("click", () => { e.escolhendo = true; salvar(e); rerender(); }));
    const formTurma = document.getElementById("plano-nova-turma");
    if (formTurma) formTurma.addEventListener("submit", ev => {
      ev.preventDefault();
      const nome = formTurma.nome.value.trim();
      const materia = formTurma.materia.value;
      let ano = formTurma.ano.value;
      if (!nome) { formTurma.nome.focus(); return; }
      if (!anosDaMateria(materia).includes(ano)) ano = anosDaMateria(materia)[0] || ano;
      const lista = lerLS(LS_TURMAS, []);
      const jaTem = Array.isArray(lista) && lista.some(t => t && t.nome === nome &&
        t.materia === materia && (t.ano || "") === ano);
      if (!jaTem) {
        const planoNovo = planoDe(materia, ano);
        lista.push({
          id: "turma-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
          nome, materia, ano, etapa: planoNovo ? planoNovo.etapa : "fii", horarios: []
        });
        gravarLS(LS_TURMAS, lista);
      }
      e.materia = materia; e.ano = ano; e.escolhendo = false;
      e.uso[materia] = (e.uso[materia] || 0) + 1;
      salvar(e); provaGerada = null; abertoId = "";
      toast("Turma " + nome + " guardada aqui ✓ Planejamento aberto.");
      rerender();
    });
    const plano = e.materia && e.ano ? planoDe(e.materia, e.ano) : null;
    if (!plano) return;
    document.querySelectorAll("[data-plano-onde]").forEach(b =>
      b.addEventListener("click", () => {
        e.onde[chavePlano(plano)] = b.dataset.planoOnde;
        salvar(e); rerender();
      }));
    document.querySelectorAll("[data-plano-abrir]").forEach(b =>
      b.addEventListener("click", () => {
        abertoId = abertoId === b.dataset.planoAbrir ? "" : b.dataset.planoAbrir;
        rerender();
      }));
    document.querySelectorAll("[data-plano-prova]").forEach(b =>
      b.addEventListener("click", () => {
        const bi = Number(b.dataset.planoProva);
        const todos = conteudosDoPlano(plano, e.regime);
        const ondeId = e.onde[chavePlano(plano)] || "";
        const ondeIdx = todos.findIndex(c => c.id === ondeId);
        // conteúdos do bloco até onde foi; bloco futuro gera do bloco inteiro
        const doBloco = todos.filter(c => c.bloco === bi);
        const ateIdx = ondeIdx >= 0 && todos[ondeIdx].bloco === bi
          ? doBloco.findIndex(c => c.id === ondeId) : doBloco.length - 1;
        const conteudos = doBloco.slice(0, ateIdx + 1);
        provaGerada = PACK_PROVA.gerarDoPeriodo({
          etapa: plano.etapa, materia: plano.materia, ano: plano.ano,
          conteudos, bloco: bi, ate: conteudos[conteudos.length - 1].titulo,
          rotulo: "Prova do período"
        });
        rerender();
        setTimeout(() => {
          const alvo = document.querySelector(".plano-origem");
          if (alvo) alvo.scrollIntoView({ behavior: "smooth" });
        }, 60);
      }));
    document.querySelectorAll("[data-plano-marcar]").forEach(b =>
      b.addEventListener("click", () => {
        const bi = Number(b.dataset.planoMarcar);
        const input = document.querySelector(`[data-plano-data="${bi}"]`);
        if (!input || !input.value) { toast("Escolha a data da prova primeiro."); return; }
        const agenda = lerLS(LS_AGENDA, []);
        agenda.push({
          id: "agenda-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
          data: input.value, tipo: "prova",
          texto: `Prova de ${plano.materia} · ${plano.ano}`,
          plano: { materia: plano.materia, ano: plano.ano, bloco: bi, regime: e.regime }
        });
        gravarLS(LS_AGENDA, agenda);
        toast("Prova marcada no seu calendário ✓");
        rerender();
      }));
    document.querySelectorAll("[data-plano-modo]").forEach(b =>
      b.addEventListener("click", () => {
        const [bi, modo] = b.dataset.planoModo.split("|");
        e.modo[chavePlano(plano) + "|" + e.regime + "|" + bi] = modo;
        salvar(e); rerender();
      }));
    document.querySelectorAll("[data-plano-doc]").forEach(b =>
      b.addEventListener("click", async () => {
        const alvo = document.getElementById("plano-doc");
        if (!alvo) return;
        alvo.innerHTML = '<p class="plano-nota">Montando o documento…</p>';
        const doc = await documentoHTML(e, plano, Number(b.dataset.planoDoc));
        alvo.innerHTML = doc.html;
        alvo.scrollIntoView({ behavior: "smooth" });
        const imp = document.getElementById("plano-doc-imprimir");
        if (imp) imp.addEventListener("click", () => {
          document.body.classList.add("plano-imprimindo-doc");
          const limpa = () => { document.body.classList.remove("plano-imprimindo-doc");
            window.removeEventListener("afterprint", limpa); };
          window.addEventListener("afterprint", limpa);
          window.print(); setTimeout(limpa, 1500);
        });
        const cop = document.getElementById("plano-doc-copiar");
        if (cop) cop.addEventListener("click", () => copiarTexto(doc.texto, cop));
        const bai = document.getElementById("plano-doc-baixar");
        if (bai) bai.addEventListener("click", () => baixarTexto(
          "planejamento-" + nomeArquivo(plano.materia + "-" + plano.ano + "-" + nomePeriodo(e.regime, Number(b.dataset.planoDoc))) + ".txt",
          doc.texto + "\n"));
      }));
    async function textoDoAlvo(alvo) {
      if (alvo === "ano") {
        const partes = [];
        const blocos = blocosDoPlano(plano, e.regime);
        for (let bi = 0; bi < blocos.length; bi++)
          partes.push((await documentoHTML(e, plano, bi)).texto);
        return "PLANEJAMENTO ANUAL — " + plano.materia + " · " + plano.ano +
          " (" + e.regime + ")\n\n" + partes.join("\n\n— — —\n\n");
      }
      return (await documentoHTML(e, plano, Number(alvo))).texto;
    }
    document.querySelectorAll("[data-plano-copiar]").forEach(b =>
      b.addEventListener("click", async () => {
        copiarTexto(await textoDoAlvo(b.dataset.planoCopiar), b);
      }));
    document.querySelectorAll("[data-plano-baixar]").forEach(b =>
      b.addEventListener("click", async () => {
        const alvo = b.dataset.planoBaixar;
        const rotulo = alvo === "ano" ? "ano-inteiro" : nomePeriodo(e.regime, Number(alvo));
        baixarTexto("planejamento-" + nomeArquivo(plano.materia + "-" + plano.ano + "-" + rotulo) + ".txt",
          (await textoDoAlvo(alvo)) + "\n");
      }));
    document.querySelectorAll("[data-plano-imprimir]").forEach(b =>
      b.addEventListener("click", () => PACK_PROVA.imprimirVersao(b.dataset.planoImprimir)));
  }

  window.PACK_VIEWS.planejamento = { view, bind };
  // lógica pura exposta para os testes
  window.PackPlanejamento = { materiasDoProfessor, planoDe, conteudosDoPlano, blocosDoPlano, quinzenas, nomePeriodo, aulasDoConteudo, estado };
})();
