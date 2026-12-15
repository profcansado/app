// App Professor Cansado — o app (SPA, sem build, funciona em file://).
// Dentro dele vive o Pack de Planejamentos (142 volumes, 3.560 aulas BNCC).
(function () {
  "use strict";
  window.PACK_DATA = window.PACK_DATA || {};
  const D = window.PACK_DATA;
  D.volumes = D.volumes || {};
  D.volumesData = D.volumesData || {};
  D._loaded = D._loaded || {};
  // Guarda os volumes nos dois mapas (o manifest.js usa volumesData;
  // o app usa volumes) para não depender da ordem de carregamento.
  D.addVolume = function (v) { D.volumes[v.id] = v; D.volumesData[v.id] = v; };

  const app = document.getElementById("app");
  const KIND_LABEL = { dinamicas: "Dinâmicas", prompts: "Prompts", atividades: "Atividades", avaliacoes: "Avaliações", leituras: "Leituras", kit: "Kit" };
  const LEVEL_LABEL = { fi: "Ensino Fundamental I", fii: "Ensino Fundamental II", em: "Ensino Médio" };

  // ---------- utilidades ----------
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function esc(s) { return PackMD.esc(s); }
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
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
    try { document.execCommand("copy"); done(); } catch (e) { toast("Não consegui copiar automaticamente — selecione o texto manualmente."); }
    document.body.removeChild(ta);
  }
  function loadVolume(id) {
    if (D.volumes[id] || D.volumesData[id]) return Promise.resolve(D.volumes[id] || D.volumesData[id]);
    if (D._loaded[id]) return D._loaded[id];
    D._loaded[id] = PackData.loadVolume(id).then(() => {
      if (D.volumes[id] || D.volumesData[id]) return D.volumes[id] || D.volumesData[id];
      throw new Error("volume vazio: " + id);
    }).catch((e) => { delete D._loaded[id]; throw e; });
    return D._loaded[id];
  }
  function rememberLesson(volId, n, title) {
    try {
      const item = { vol: volId, n, title, at: Date.now() };
      let list = JSON.parse(localStorage.getItem("pack-recentes") || "[]").filter(x => !(x.vol === volId && x.n === n));
      list.unshift(item); list = list.slice(0, 5);
      localStorage.setItem("pack-recentes", JSON.stringify(list));
    } catch (e) {}
  }
  function getRecentes() {
    try { return JSON.parse(localStorage.getItem("pack-recentes") || "[]"); } catch (e) { return []; }
  }
  function volById(id) {
    return (D.manifest && D.manifest.volumes || []).find(v => v.id === id);
  }
  function slugify(s) {
    return norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  // Matérias do Pack de Planejamentos, com contagens (17 no manifesto: Ciências e Biologia são matérias distintas).
  function subjects() {
    const map = {};
    (D.manifest.volumes || []).forEach(v => {
      const s = v.subject;
      map[s] = map[s] || { name: s, slug: v.subjectSlug || slugify(s), vols: 0, lessons: 0, levels: [] };
      map[s].vols++; map[s].lessons += (v.lessons ? v.lessons.length : 5);
      if (map[s].levels.indexOf(v.level) < 0) map[s].levels.push(v.level);
    });
    return Object.values(map).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }
  function subjectBySlug(slug) { return subjects().find(s => s.slug === slug); }
  function subjectImg(slug) { return "assets/img/materias/" + slug + ".webp"; }
  // Paleta por matéria (espelho do CSS) — usada pelo cartão de arte gerado por código.
  const SUBJ_COLORS = {
    "arte": ["#C2410C", "#F97316", "#FDEEE3"],
    "historia-da-arte": ["#5E1224", "#BE123C", "#F9E9EC"],
    "matematica": ["#1E2A6E", "#4F46E5", "#EBEEF6"],
    "lingua-portuguesa": ["#0F4C4C", "#0D9488", "#E6F1F1"],
    "ciencias": ["#0369A1", "#0EA5E9", "#E7F0F7"],
    "biologia": ["#166534", "#16A34A", "#E8F4EB"],
    "geografia": ["#92400E", "#D97706", "#FAF0E2"],
    "historia": ["#4C1D95", "#7C3AED", "#F0EAF9"],
    "lingua-inglesa": ["#0E7490", "#06B6D4", "#E4F2F5"],
    "quimica": ["#86198F", "#C026D3", "#F8E9F9"],
    "fisica": ["#1D4ED8", "#3B82F6", "#E8EEFB"],
    "sociologia": ["#BE185D", "#EC4899", "#FBE9F0"],
    "filosofia": ["#334155", "#64748B", "#E9EBEE"],
    "educacao-fisica": ["#15803D", "#22C55E", "#E9F5EC"],
    "ensino-religioso": ["#A16207", "#CA8A04", "#FBF3DC"],
    "projeto-de-vida": ["#065F46", "#059669", "#E5F1EC"],
    "cultura-popular": ["#B91C1C", "#EF4444", "#FBE9E9"]
  };
  // Cartão de arte por aula: bloco geométrico flat determinístico (nº da aula
  // + cor da matéria). Zero peso, sempre na paleta. Exibido no hero da aula
  // quando não houver ilustração própria da matéria.
  function artCardSVG(n, slug) {
    const c = SUBJ_COLORS[slug] || SUBJ_COLORS.matematica;
    const subj = c[0], accent = c[1], tint = c[2];
    const variant = ((Number(n) || 1) - 1) % 4;
    let shapes = "";
    if (variant === 0) {
      shapes = '<circle cx="150" cy="34" r="30" fill="' + accent + '"/><rect x="14" y="66" width="86" height="40" fill="' + subj + '"/><circle cx="52" cy="86" r="12" fill="#FFC400"/><rect x="118" y="76" width="68" height="10" fill="' + subj + '"/>';
    } else if (variant === 1) {
      shapes = '<rect x="0" y="0" width="200" height="26" fill="' + accent + '"/><polygon points="100,34 150,104 50,104" fill="' + subj + '"/><circle cx="158" cy="84" r="20" fill="#FFC400"/><rect x="14" y="96" width="60" height="8" fill="' + subj + '"/>';
    } else if (variant === 2) {
      shapes = '<circle cx="60" cy="60" r="44" fill="' + subj + '"/><circle cx="60" cy="60" r="22" fill="' + tint + '"/><circle cx="60" cy="60" r="9" fill="' + accent + '"/><rect x="126" y="18" width="58" height="84" fill="' + accent + '"/><rect x="126" y="18" width="58" height="12" fill="#FFC400"/>';
    } else {
      shapes = '<rect x="14" y="14" width="70" height="70" fill="' + subj + '"/><rect x="40" y="40" width="70" height="70" fill="' + accent + '" opacity="0.85"/><circle cx="150" cy="36" r="24" fill="#FFC400"/><rect x="126" y="86" width="60" height="10" fill="' + subj + '"/>';
    }
    return '<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cartão de arte da aula ' + n + '"><rect width="200" height="120" fill="' + tint + '"/>' + shapes + '</svg>';
  }
  // Marca a matéria no <body> para a paleta por matéria do CSS.
  // Rotas sem matéria (home, busca, prompts, extras, ENEM, login) limpam.
  function setMateria(slug) {
    if (slug) document.body.dataset.materia = slug;
    else delete document.body.dataset.materia;
  }
  // Extrai "Eu consigo" e "Pergunta-guia" da seção 2 do md da aula.
  // Devolve os textos e o md sem essas linhas (para não duplicar no cartão
  // da seção 2). Se a aula não tiver, devolve null — nada é inventado.
  function extractCallouts(md) {
    const eu = String(md || "").match(/\*\*Eu consigo:\*\*\s*([^\n]+)/);
    const pg = String(md || "").match(/\*\*Pergunta-guia:\*\*\s*([^\n]+)/);
    const clean = String(md || "")
      .replace(/\*\*Eu consigo:\*\*[^\n]*\n?/g, "")
      .replace(/\*\*Pergunta-guia:\*\*[^\n]*\n?/g, "");
    return { eu: eu && eu[1].trim(), pg: pg && pg[1].trim(), md: clean };
  }
  // Renderiza o md da aula como cartões de seção: cada "## N. Título" vira
  // <section class="sec-card"> com o número em círculo. A seção 9 (Gemini
  // + Flow) vira o cartão PROMPT índigo/amarelo; a seção 3 (BNCC) ganha o
  // cartão branco interno; a seção 10 (diário) é removida daqui (vai para a
  // caixa de diário) e o título "# Planejamento N" some (já está no hero).
  function renderLessonSections(md) {
    const body = String(md || "").replace(/\n## 10\.[\s\S]*$/, "").replace(/^#\s+[^\n]*\n/, "");
    const parts = body.split(/(?=^##\s+\d+\.)/m);
    return parts.map(part => {
      const m = part.match(/^##\s+(\d+)\.\s*(.*)/);
      if (!m) return PackMD.render(part);
      const n = Number(m[1]);
      const title = m[2].trim();
      const rest = part.replace(/^##\s+\d+\.\s*[^\n]*\n?/, "");
      const cls = n === 9 ? "sec-card ai" : "sec-card";
      let inner = PackMD.render(rest);
      if (n === 3) inner = '<div class="bncc-card">' + inner + '</div>';
      return '<section class="' + cls + '"><h2><span class="n">' + n + '</span> ' + esc(title) + '</h2>' + inner + '</section>';
    }).join("");
  }

  // ---------- favoritos / já apliquei (localStorage) ----------
  const LS_FAV = "pack_favoritos", LS_APL = "pack_aplicadas", LS_FONT = "pack_fonte";
  function loadList(key) { try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) { return []; } }
  function saveList(key, list) { try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {} }
  function isFav(vol, n) { return loadList(LS_FAV).some(x => x.vol === vol && x.n === n); }
  function isAplicada(vol, n) { return loadList(LS_APL).some(x => x.vol === vol && x.n === n); }
  function toggleInList(key, vol, n, title) {
    const list = loadList(key);
    const i = list.findIndex(x => x.vol === vol && x.n === n);
    if (i >= 0) list.splice(i, 1); else list.unshift({ vol, n, title, at: Date.now() });
    saveList(key, list);
    return i < 0;
  }
  // ---------- tamanho da fonte da aula ----------
  function getFontStep() {
    const s = parseInt(localStorage.getItem(LS_FONT) || "0", 10);
    return isNaN(s) ? 0 : Math.max(-1, Math.min(2, s));
  }
  function applyFontStep(step) {
    try { localStorage.setItem(LS_FONT, String(step)); } catch (e) {}
    const px = [15, 16.5, 18.5, 20.5][step + 1];
    document.querySelectorAll(".lesson-body").forEach(el => { el.style.fontSize = px + "px"; });
    const r = document.getElementById("font-reset");
    if (r) r.classList.toggle("active", step === 0);
  }

  // ---------- prompts (carregamento preguiçoso) ----------
  function loadPrompts() {
    if (D.prompts) return Promise.resolve(D.prompts);
    if (D._promptsLoading) return D._promptsLoading;
    D._promptsLoading = PackData.loadPrompts().then(() => {
      if (D.prompts) return D.prompts;
      throw new Error("prompts vazios");
    }).catch((e) => { D._promptsLoading = null; throw e; });
    return D._promptsLoading;
  }

  // ---------- layout ----------
  const NAV_ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    materias: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
    prompts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    extras: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>',
    enem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>',
    dinamicas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
    biblioteca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    ferramentas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>',
    blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>'
  };
  function topbar(active) {
    const on = (k) => active === k ? "active" : "";
    const cur = (k) => active === k ? ' aria-current="page"' : "";
    return `<header class="topbar${active === "home" ? " topbar-home" : ""}"><div class="topbar-inner">
      <a class="brand" href="#/"><span class="brand-mark">P</span>
        <span class="brand-name">App Professor Cansado<small>PLANEJAMENTOS · DINÂMICAS · FERRAMENTAS</small></span></a>
      <form class="topbar-search" id="top-search"><input type="search" name="q" placeholder="Buscar planejamento, tema, matéria…" aria-label="Buscar"><button type="submit">Buscar</button></form>
      <nav class="topnav" aria-label="Navegação principal">
        <a href="#/" class="${on("home")}"${cur("home")}>Início</a>
        <a href="#/ferramentas" class="${on("ferramentas")}"${cur("ferramentas")}>Ferramentas</a>
        <a href="#/materias" class="${on("materias")}"${cur("materias")}>Matérias</a>
        <a href="#/biblioteca" class="${on("biblioteca")}"${cur("biblioteca")}>Biblioteca</a>
        <a href="#/enem" class="${on("enem")}"${cur("enem")}>ENEM</a>
        <a href="#/extras" class="${on("extras")}"${cur("extras")}>Extras</a>
        <a href="https://profcansado.github.io/blog/" class="blog-link" target="_blank" rel="noopener" title="Blog Professor Cansado: dinâmicas, jogos e ferramentas (abre em nova aba)">Blog ↗</a>
      </nav>
      <button class="btn-instalar" id="btn-instalar" type="button" title="Instalar o app na tela inicial">⬇ Instalar app</button>
      <button class="btn-logout" id="btn-logout" aria-label="Sair" title="Sair">${NAV_ICONS.logout}</button>
    </div></header>
    <nav class="bottomnav" aria-label="Navegação do app">
      <a href="#/" class="${on("home")}"${cur("home")}>${NAV_ICONS.home}<span>Início</span></a>
      <a href="#/ferramentas" class="${on("ferramentas") || on("dinamicas")}"${cur("ferramentas")}>${NAV_ICONS.ferramentas}<span>Ferramentas</span></a>
      <a href="#/busca" class="nav-buscar ${on("busca")}"${cur("busca")} aria-label="Buscar no app"><span class="nav-buscar-bola"><svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.5" y2="16.5"></line></svg></span><span>Buscar</span></a>
      <a href="#/biblioteca" class="${on("biblioteca")}"${cur("biblioteca")}>${NAV_ICONS.biblioteca}<span>Biblioteca</span></a>
      <button type="button" id="btn-mais" class="${["materias","extras","enem","ferramentas","sequencias","avaliacao","gestao","turmas","imprimiveis","plano-bimestre"].includes(active) ? "active" : ""}" aria-haspopup="dialog" aria-expanded="false">${NAV_ICONS.materias}<span>Mais</span></button>
    </nav>
    <div class="mais-fundo" id="mais-fundo" hidden></div>
    <div class="mais-folha" id="mais-folha" role="dialog" aria-modal="true" aria-label="Mais áreas do app" hidden>
      <div class="mais-puxador" aria-hidden="true"></div>
      <h2>Mais no app</h2>
      <p class="mais-sub">O Pack de Planejamentos e o resto do parque, num toque.</p>
      <div class="mais-grade">
        <a class="mais-item m-amarelo" href="#/materias">${NAV_ICONS.materias}<b>Pack de Planejamentos</b><small>142 volumes · 3.560 aulas BNCC</small></a>
        <a class="mais-item m-verde" href="#/ferramentas">${NAV_ICONS.ferramentas}<b>Ferramentas</b><small>Cronômetro, medidor, grupos e gerador de prompt</small></a>
        <a class="mais-item m-amarelo" href="#/imprimiveis">${NAV_ICONS.extras}<b>Imprimíveis</b><small>Caça-palavras, cruzadas, bingo e flashcards</small></a>
        <a class="mais-item m-azul" href="#/plano-bimestre">${NAV_ICONS.biblioteca}<b>Plano do Bimestre</b><small>Semana a semana, do acervo</small></a>
        <a class="mais-item m-rosa" href="#/enem">${NAV_ICONS.enem}<b>ENEM</b><small>Temas, treino e simulado</small></a>
        <a class="mais-item m-azul" href="#/sequencias">${NAV_ICONS.dinamicas}<b>Minha Semana Resolvida</b><small>Sequências de aulas por tema</small></a>
        <a class="mais-item m-verde" href="#/avaliacao">${NAV_ICONS.ferramentas}<b>Avaliação sem Sofrimento</b><small>Questões, rubricas e frases</small></a>
        <a class="mais-item m-rosa" href="#/gestao">${NAV_ICONS.home}<b>Gestão de Turma</b><small>Roteiros do que dizer e fazer</small></a>
        <a class="mais-item m-amarelo" href="#/turmas">${NAV_ICONS.biblioteca}<b>Minhas Turmas</b><small>Turmas, coleções e exportar</small></a>
        <a class="mais-item m-creme" href="#/extras">${NAV_ICONS.extras}<b>Materiais extras</b><small>PDFs e cadernos do Pack</small></a>
        <a class="mais-item m-creme" href="https://profcansado.github.io/blog/" target="_blank" rel="noopener">${NAV_ICONS.blog}<b>Blog ↗</b><small>Dinâmicas e notícias da educação</small></a>
        <button type="button" class="mais-item m-verde" id="mais-instalar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg><b>Instalar o app</b><small>Ícone na tela inicial</small></button>
        <button type="button" class="mais-item m-creme" id="mais-sair">${NAV_ICONS.logout}<b>Sair</b><small>Encerrar a sessão neste aparelho</small></button>
      </div>
      <button type="button" class="pq-btn mais-fechar" id="mais-fechar">Fechar</button>
    </div>`;
  }
  function footer() {
    const vols = (D.manifest && D.manifest.volumes) || [];
    const lessons = vols.reduce((a, v) => a + (v.lessons ? v.lessons.length : 0), 0);
    const extras = (D.extras || []).length;
    return `<footer class="footer"><b>App Professor Cansado</b> · inclui o <b>Pack de Planejamentos</b> (${vols.length || 142} volumes · ${(lessons || 3560).toLocaleString('pt-BR')} aulas BNCC) · ${extras || 16} materiais extras<br>
    Feito para professores — abra, leia, copie e aplique.<br>
    <a class="footer-blog" href="https://profcansado.github.io/blog/" target="_blank" rel="noopener">Blog Professor Cansado — dinâmicas, jogos e ferramentas gratuitas ↗</a><br>
    <a href="#/" id="footer-tour">Como funciona o app</a> · Precisa de ajuda? <a href="https://www.instagram.com/profcansado/" target="_blank" rel="noopener">Instagram @profcansado</a></footer>`;
  }
  function bindChrome() {
    if (window.PackAdaptar) PackAdaptar.bindBotoes(document);
    const f = document.getElementById("top-search");
    if (f) f.addEventListener("submit", e => {
      e.preventDefault();
      const q = f.q.value.trim();
      if (q) location.hash = "#/busca?q=" + encodeURIComponent(q);
    });
    const tour = document.getElementById("footer-tour");
    if (tour) tour.addEventListener("click", function () {
      try { localStorage.removeItem("pack-onboarding-v1"); } catch (e) {}
      if ((location.hash || "#/") === "#/") render();
    });
    const folha = document.getElementById("mais-folha");
    const fundo = document.getElementById("mais-fundo");
    const btnMais = document.getElementById("btn-mais");
    function fecharMais() {
      if (!folha) return;
      folha.classList.remove("aberta"); if (fundo) fundo.classList.remove("aberta");
      if (btnMais) btnMais.setAttribute("aria-expanded", "false");
      setTimeout(() => { folha.hidden = true; if (fundo) fundo.hidden = true; }, 300);
    }
    if (btnMais && folha) btnMais.addEventListener("click", () => {
      folha.hidden = false; if (fundo) fundo.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        folha.classList.add("aberta"); if (fundo) fundo.classList.add("aberta");
      }));
      btnMais.setAttribute("aria-expanded", "true");
      if (window.AppPC) AppPC.vibrar(8);
    });
    if (fundo) fundo.addEventListener("click", fecharMais);
    const fecharBtn = document.getElementById("mais-fechar");
    if (fecharBtn) fecharBtn.addEventListener("click", fecharMais);
    if (folha) folha.querySelectorAll("a").forEach(a => a.addEventListener("click", fecharMais));
    const maisInstalar = document.getElementById("mais-instalar");
    if (maisInstalar) maisInstalar.addEventListener("click", () => { fecharMais(); if (window.AppPC) AppPC.instalar(); });
    const maisSair = document.getElementById("mais-sair");
    if (maisSair) maisSair.addEventListener("click", () => { PackAuth.logout().catch(function () {}).finally(function () { location.hash = "#/login"; render(); }); });
    const lo = document.getElementById("btn-logout");
    if (lo) lo.addEventListener("click", () => { PackAuth.logout().catch(function () {}).finally(function () { location.hash = "#/login"; render(); }); });
  }

  // ---------- telas ----------
  const LOGIN_ERRORS = {
    invalid: "E-mail ou senha incorretos. Se é seu primeiro acesso, você ainda não tem senha: use “Primeiro acesso ou esqueci a senha” logo abaixo.",
    banned: "Este acesso foi bloqueado porque a compra foi reembolsada ou contestada. Se você comprou novamente, fale com o suporte no Instagram @profcansado.",
    network: "Não consegui falar com o servidor de acesso. Confira a conexão e tente de novo.",
    unconfigured: "O acesso por comprador ainda está em configuração. Tente de novo em instantes.",
    trial_expired: "Este acesso de teste já expirou. Fale com o Igor ou conheça o App completo."
  };
  function showLoginError(id, code) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = LOGIN_ERRORS[code] || LOGIN_ERRORS.invalid;
    el.classList.add("show");
  }
  function viewLogin() {
    const vols = (D.manifest && D.manifest.volumes) || [];
    const lessons = vols.reduce((a, v) => a + (v.lessons ? v.lessons.length : 0), 0);
    const unconfigured = !PackAuth.configured();
    return `<div class="login-screen"><div class="login-card">
      <div class="brand-mark">P</div>
      <h1>App Professor Cansado</h1>
      <p>Entre com o e-mail da sua compra para abrir o app inteiro: o Pack de Planejamentos completo — e muito mais: dinâmicas, textos para imprimir, ferramentas de sala e ENEM.</p>
      <ul class="login-facts">
        <li><b>O Pack de Planejamentos completo: ${(lessons || 3560).toLocaleString('pt-BR')} aulas BNCC</b> prontas de 50 minutos, do 1º ano ao Ensino Médio — copie a aula e o texto do diário</li>
        <li><b>${((window.PACK_PARQUE && PACK_PARQUE.dinamicas) || []).length || 244} dinâmicas</b> para qualquer situação e <b>${((window.PACK_PARQUE && PACK_PARQUE.textos) || []).length || 94} textos para imprimir</b>, incluindo leituras ilustradas de arte e patrimônio regional</li>
        <li>Busque por tema, matéria, código BNCC — ou conte a situação da turma e receba a ideia</li>
      </ul>
      <div class="login-tabs" role="tablist" aria-label="Como você quer entrar">
        <button type="button" role="tab" id="tab-primeira" aria-selected="true">Primeira vez aqui</button>
        <button type="button" role="tab" id="tab-ja" aria-selected="false">Já tenho senha</button>
      </div>
      <div class="login-first" id="login-first">
        <b>Primeira vez aqui?</b> Você ainda não tem senha: informe o <b>mesmo e-mail da compra</b> (Kiwify ou Hotmart) e a gente envia um link para você criar a sua senha. Depois é só entrar.
      </div>
      ${unconfigured ? `<div class="login-err show">O acesso por comprador ainda está em configuração. Tente de novo em instantes.</div>` : ""}
      <form id="login-form" hidden>
        <label for="login-email">E-mail da compra ou acesso de teste</label>
        <input id="login-email" type="text" inputmode="email" autocomplete="username" placeholder="voce@exemplo.com" required>
        <label for="login-pass">Senha</label>
        <div class="login-pass-wrap">
          <input id="login-pass" type="password" autocomplete="current-password" placeholder="Sua senha" required>
          <button type="button" class="login-show" id="login-show" aria-pressed="false" aria-label="Mostrar a senha">Mostrar</button>
        </div>
        <div class="login-err" id="login-err" role="alert">E-mail ou senha incorretos. Confira e tente de novo.</div>
        <button class="btn btn-green" type="submit">Entrar no app</button>
      </form>
      <form id="reset-form" class="login-reset">
        <label for="reset-email">E-mail da compra</label>
        <input id="reset-email" type="email" autocomplete="email" placeholder="voce@exemplo.com" required>
        <div class="login-ok" id="reset-ok" role="status">Se esse e-mail for o da compra, o link para criar sua senha chega em instantes. Confira a caixa de entrada, o spam e as promoções.</div>
        <div class="login-err" id="reset-err" role="alert">Não consegui enviar o link. Confira o e-mail e tente de novo.</div>
        <button class="btn btn-green" type="submit">Enviar link para criar minha senha</button>
      </form>
      <div class="login-help">
        <b>Comprou e não conseguiu entrar?</b>
        <ol>
          <li>Confira se o e-mail é o mesmo da compra na Kiwify ou na Hotmart.</li>
          <li>Use “Primeiro acesso ou esqueci a senha” e procure o link no spam/promoções.</li>
          <li>Ainda travado? Chame no Instagram <a href="https://www.instagram.com/profcansado/" target="_blank" rel="noopener">@profcansado</a> contando o e-mail da compra — a gente destrava com você.</li>
        </ol>
        <p>Enquanto isso, o <a href="https://profcansado.github.io/blog/" target="_blank" rel="noopener">Blog Professor Cansado</a> tem dinâmicas e ferramentas gratuitas. Ainda não comprou? <a href="https://profcansado.github.io/">Conheça o App</a>.</p>
      </div>
      <p class="login-note">Acesso exclusivo para quem adquiriu o App Professor Cansado. O acesso é pessoal e intransferível.</p>
    </div></div>`;
  }
  function bindLogin() {
    const show = document.getElementById("login-show");
    if (show) show.addEventListener("click", function () {
      const pass = document.getElementById("login-pass");
      const mostrar = pass.type === "password";
      pass.type = mostrar ? "text" : "password";
      show.textContent = mostrar ? "Ocultar" : "Mostrar";
      show.setAttribute("aria-pressed", String(mostrar));
      show.setAttribute("aria-label", mostrar ? "Ocultar a senha" : "Mostrar a senha");
      pass.focus();
    });
    const f = document.getElementById("login-form");
    if (f) f.addEventListener("submit", async function (e) {
      e.preventDefault();
      const btn = f.querySelector("button[type=submit]");
      const errEl = document.getElementById("login-err");
      if (errEl) errEl.classList.remove("show");
      if (btn) { btn.disabled = true; btn.textContent = "Entrando…"; }
      const r = await PackAuth.login(
        document.getElementById("login-email").value,
        document.getElementById("login-pass").value
      );
      if (btn) { btn.disabled = false; btn.textContent = "Entrar no app"; }
      if (r.ok) {
        try { localStorage.setItem("pack-ja-entrou", "1"); } catch (e) {}
        const destino = sessionStorage.getItem("pack-destino") || "#/";
        try { sessionStorage.removeItem("pack-destino"); } catch (e) {}
        location.hash = destino; render();
      }
      else showLoginError("login-err", r.error);
    });
    const forgot = document.getElementById("login-forgot");
    const resetForm = document.getElementById("reset-form");
    const loginForm = document.getElementById("login-form");
    const tabPrimeira = document.getElementById("tab-primeira");
    const tabJa = document.getElementById("tab-ja");
    const firstBox = document.getElementById("login-first");
    function mostraAba(primeira) {
      if (resetForm) resetForm.hidden = !primeira;
      if (loginForm) loginForm.hidden = primeira;
      if (firstBox) firstBox.hidden = !primeira;
      if (tabPrimeira) { tabPrimeira.setAttribute("aria-selected", String(primeira)); tabPrimeira.classList.toggle("ativa", primeira); }
      if (tabJa) { tabJa.setAttribute("aria-selected", String(!primeira)); tabJa.classList.toggle("ativa", !primeira); }
      const email = document.getElementById("login-email");
      const re = document.getElementById("reset-email");
      if (primeira && email && re && email.value && !re.value) re.value = email.value;
      if (!primeira && email && re && re.value && !email.value) email.value = re.value;
    }
    if (tabPrimeira) tabPrimeira.addEventListener("click", function () { mostraAba(true); });
    if (tabJa) tabJa.addEventListener("click", function () { mostraAba(false); });
    let jaEntrou = false;
    try { jaEntrou = localStorage.getItem("pack-ja-entrou") === "1"; } catch (e) {}
    mostraAba(!jaEntrou);
    if (forgot) forgot.addEventListener("click", function (e) {
      e.preventDefault();
      mostraAba(true);
      const re = document.getElementById("reset-email");
      if (re) re.focus();
    });
    if (resetForm) resetForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const btn = resetForm.querySelector("button[type=submit]");
      if (btn) { btn.disabled = true; btn.textContent = "Enviando…"; }
      const r = await PackAuth.requestPasswordReset(document.getElementById("reset-email").value);
      if (btn) { btn.disabled = false; btn.textContent = "Enviar link para criar minha senha"; }
      const okEl = document.getElementById("reset-ok");
      const errEl = document.getElementById("reset-err");
      if (errEl) errEl.classList.remove("show");
      if (r.ok) { if (okEl) okEl.classList.add("show"); }
      else if (errEl) showLoginError("reset-err", r.error);
    });
  }

  // Tela de "defina sua nova senha" (link de recuperação do e-mail).
  function viewSetPassword() {
    return `<div class="login-screen"><div class="login-card">
      <div class="brand-mark">P</div>
      <h1>Defina sua nova senha</h1>
      <p>Você chegou pelo link do e-mail. Crie uma senha só sua (mínimo 6 caracteres) para entrar no app.</p>
      <form id="setpass-form">
        <label for="setpass-1">Nova senha</label>
        <input id="setpass-1" type="password" autocomplete="new-password" placeholder="Mínimo 6 caracteres" required minlength="6">
        <label for="setpass-2">Repita a nova senha</label>
        <input id="setpass-2" type="password" autocomplete="new-password" placeholder="Repita a senha" required minlength="6">
        <div class="login-err" id="setpass-err">Não consegui definir a senha. O link pode ter expirado — peça outro na tela de login.</div>
        <div class="login-err" id="setpass-mismatch">As senhas não são iguais.</div>
        <button class="btn btn-green" type="submit">Salvar senha e entrar</button>
      </form>
      <p class="login-note">O acesso é pessoal e intransferível.<br>Link expirado ou travou? <a href="#/login">Peça outro link</a> ou chame no Instagram <a href="https://www.instagram.com/profcansado/" target="_blank" rel="noopener">@profcansado</a>.</p>
    </div></div>`;
  }
  function bindSetPassword(tokens) {
    const f = document.getElementById("setpass-form");
    if (!f) return;
    f.addEventListener("submit", async function (e) {
      e.preventDefault();
      const p1 = document.getElementById("setpass-1").value;
      const p2 = document.getElementById("setpass-2").value;
      const mm = document.getElementById("setpass-mismatch");
      const err = document.getElementById("setpass-err");
      if (mm) mm.classList.remove("show");
      if (err) err.classList.remove("show");
      if (p1 !== p2) { if (mm) mm.classList.add("show"); return; }
      const btn = f.querySelector("button[type=submit]");
      if (btn) btn.disabled = true;
      const r = await PackAuth.setPasswordWithRecovery(tokens, p1);
      if (btn) btn.disabled = false;
      if (r.ok) {
        try { localStorage.setItem("pack-ja-entrou", "1"); } catch (e) {}
        location.hash = "#/"; render();
      }
      else if (err) {
        err.textContent = r.error === "weak"
          ? "Essa senha é fraca demais para o servidor — use pelo menos 6 caracteres, misturando letras e números."
          : r.error === "network"
            ? "Não consegui falar com o servidor. Confira a conexão e tente de novo — o link continua valendo por alguns minutos."
            : "Não consegui definir a senha. O link pode ter expirado — peça outro na tela de login.";
        err.classList.add("show");
      }
    });
  }

  // Boas-vindas do primeiro acesso: 3 passos, pulável, some depois
  // de dispensado (neste aparelho). Reabre pelo rodapé.
  const LS_ONBOARDING = "pack-onboarding-v1";
  function onboardingHTML() {
    let visto = false;
    try { visto = localStorage.getItem(LS_ONBOARDING) === "visto"; } catch (e) {}
    if (visto) return "";
    return `<section class="onboarding" aria-label="Como funciona o app">
      <div class="onboarding-head">
        <h2>Bem-vindo(a) ao app, professor(a) 🎢</h2>
        <button type="button" class="onboarding-x" id="onboarding-x" aria-label="Fechar as boas-vindas">✕</button>
      </div>
      <p>Você acabou de entrar no <b>App Professor Cansado</b> — o Pack de Planejamentos inteiro está aqui dentro, junto com dinâmicas, textos e ferramentas. Em menos de 1 minuto dá para sair daqui com a próxima aula pronta:</p>
      <ol class="onboarding-steps">
        <li><b>1 · Escolha matéria e ano</b><span>Na busca logo abaixo, selecione a matéria e o ano da sua turma — ou digite um tema.</span></li>
        <li><b>2 · Busque tudo numa caixa só</b><span>Tema, matéria ou código BNCC: a busca encontra planejamento, dinâmica e texto de 1 página juntos.</span></li>
        <li><b>3 · Copie ou imprima</b><span>Abra a aula, copie o texto pronto do diário, ou imprima um texto da Biblioteca Viva em 1 página A4.</span></li>
      </ol>
      <div class="onboarding-actions">
        <a class="btn btn-green" href="#/dinamicas?situacao=agitada">Começar pela minha situação</a>
        <button type="button" class="btn btn-outline" id="onboarding-ok">Entendi, explorar o app</button>
      </div>
    </section>`;
  }
  function bindOnboarding() {
    const fechar = function () {
      try { localStorage.setItem(LS_ONBOARDING, "visto"); } catch (e) {}
      const el = document.querySelector(".onboarding");
      if (el) el.remove();
    };
    const x = document.getElementById("onboarding-x");
    const ok = document.getElementById("onboarding-ok");
    if (x) x.addEventListener("click", fechar);
    if (ok) ok.addEventListener("click", fechar);
  }

  // Fechamento da home: o cantinho pessoal do professor. Fica no
  // final, junto do "Continue de onde parou" — a entrada da home é
  // busca e áreas do app, não uma parede de números nem card vazio.
  function minhasAulasHTML(favoritos, aplicadas) {
    const cores = ["azul", "vermelho", "amarelo", "verde", "rosa"];
    const card = (r, tipo, i) => {
      const v = volById(r.vol);
      const fav = tipo === "fav";
      return `<article class="minha-aula-card minha-aula-${cores[i % cores.length]}">
        <a class="minha-aula-link" href="#/aula/${r.vol}/${r.n}">
          <span class="minha-aula-num" aria-hidden="true">${r.n}</span>
          <span class="minha-aula-texto">
            <span class="minha-aula-selo">${fav ? "♥ Favorita" : "✓ Já apliquei"}</span>
            <b>${esc(r.title)}</b>
            <small>${v ? esc(v.yearLabel + " · " + v.subject) : "Aula do Pack"}</small>
          </span>
          <span class="minha-aula-seta" aria-hidden="true">→</span>
        </a>
        <button type="button" class="minha-aula-remover" ${fav ? "data-unfav" : "data-unapl"}="${esc(r.vol)}:${r.n}"
          title="${fav ? "Remover dos favoritos" : "Desmarcar como aplicada"}"
          aria-label="${fav ? "Remover dos favoritos" : "Desmarcar como aplicada"}: ${esc(r.title)}">✕</button>
      </article>`;
    };
    const total = favoritos.length + aplicadas.length;
    return `<section class="minhas-aulas" aria-label="Minhas aulas">
      <div class="minhas-aulas-cab">
        <div>
          <span class="minhas-aulas-tag">♥ Seu cantinho</span>
          <h2>Minhas aulas</h2>
          <p>As favoritas e as que você já aplicou, salvas neste aparelho para reencontrar rapidinho.</p>
        </div>
        ${total ? `<div class="minhas-aulas-contas" aria-label="Resumo das suas aulas">
          ${favoritos.length ? `<span><b>${favoritos.length}</b> favorita${favoritos.length > 1 ? "s" : ""}</span>` : ""}
          ${aplicadas.length ? `<span><b>${aplicadas.length}</b> aplicada${aplicadas.length > 1 ? "s" : ""}</span>` : ""}
        </div>` : ""}
      </div>
      ${total ? `
        ${favoritos.length ? `<h3 class="minhas-aulas-grupo">♥ Favoritas</h3>
        <div class="minhas-aulas-grade">${favoritos.map((r, i) => card(r, "fav", i)).join("")}</div>` : ""}
        ${aplicadas.length ? `<h3 class="minhas-aulas-grupo">✓ Já apliquei</h3>
        <div class="minhas-aulas-grade">${aplicadas.map((r, i) => card(r, "apl", i)).join("")}</div>` : ""}`
      : `<div class="minhas-aulas-vazia">
          <span class="minhas-aulas-coracao" aria-hidden="true">♡</span>
          <div>
            <b>Ainda nenhuma por aqui — e tudo bem.</b>
            <p>Dentro de uma aula, toque em <strong>♡ Favoritar</strong> ou <strong>✓ Já apliquei</strong>. Ela aparece neste cantinho, sem você precisar caçar de novo.</p>
          </div>
          <a class="btn btn-green btn-sm" href="#/materias">Explorar as matérias →</a>
        </div>`}
    </section>`;
  }

  function viewHome() {
    const vols = (D.manifest && D.manifest.volumes) || [];
    const recentes = getRecentes();
    const favoritos = loadList(LS_FAV);
    const aplicadas = loadList(LS_APL);
    const subs = subjects();
    const levels = (D.manifest && D.manifest.levels) || [];
    return `${topbar("home")}<main class="wrap">
      ${onboardingHTML()}
      <div id="instalar-dica"></div>
      ${window.PackParque ? PackParque.homeHTML(subjects().map(x => x.name)) : ""}
      <section class="pack-area" aria-label="Pack de Planejamentos, dentro do app">
        <div class="pack-area-texto">
          <span class="pq-mundo-tag">Dentro do app</span>
          <h2>O Pack de Planejamentos</h2>
          <p>Os ${vols.length || 142} volumes em PDF que você comprou vivem aqui dentro — navegáveis aula a aula, com busca, cópia do diário e favoritos. E o app vai além do Pack: dinâmicas, Biblioteca Viva, ferramentas e ENEM na mesma tela.</p>
          <div class="pq-acoes">
            <a class="pq-btn pq-btn-azul" href="#/materias">Abrir os volumes</a>
            <a class="pq-btn pq-btn-amarelo" href="#/extras">PDFs e materiais extras</a>
          </div>
        </div>
        <div class="pack-area-formas" aria-hidden="true">
          <span class="f-num">${vols.length || 142}<small>volumes</small></span>
          <span class="f-circ"></span><span class="f-meio"></span><span class="f-barra"></span>
        </div>
      </section>

      <h2 class="section-title">Navegue por matéria</h2>
      <p class="section-sub">Entre direto na matéria — todos os anos e níveis num só lugar.</p>
      <div class="grid">${subs.map(s => `<a class="card subject-card" data-subject="${s.slug}" href="#/materia/${s.slug}">
        <img class="subject-img" src="${subjectImg(s.slug)}" alt="Ilustração de ${esc(s.name)}" loading="lazy">
        <h3>${esc(s.name)}</h3>
        <p>${s.levels.map(l => LEVEL_LABEL[l] || l).join(" · ")}</p>
        <div class="meta"><span><b>${s.vols}</b> volumes</span><span><b>${s.lessons}</b> planejamentos</span></div></a>`).join("")}</div>

      <h2 class="section-title">Navegue por nível</h2>
      <p class="section-sub">Escolha o nível, depois o ano e a matéria.</p>
      <div class="grid">${levels.map(l => {
        const n = vols.filter(v => v.level === l.id).length;
        const lessonsL = vols.filter(v => v.level === l.id).reduce((a, v) => a + (v.lessons ? v.lessons.length : 0), 0);
        return `<a class="card level-${l.id}" href="#/nivel/${l.id}">
          <span class="tag">${l.years.length} anos/séries</span>
          <h3>${esc(l.label)}</h3>
          <p>${l.years.map(y => y.label).join(" · ")}</p>
          <div class="meta"><span><b>${n}</b> volumes</span><span><b>${lessonsL}</b> planejamentos</span></div></a>`;
      }).join("")}</div>

      <h2 class="section-title">Materiais extras</h2>
      <p class="section-sub">Dinâmicas, avaliações, cadernos, prompts e o Kit Primeiras Semanas — tudo navegável e copiável.</p>
      <div class="grid">${(D.extras || []).slice(0, 6).map(x => `<a class="card" href="#/extra/${x.id}">
        <span class="tag green">${esc(KIND_LABEL[x.kind] || x.kind)}</span>
        <h3>${esc(x.title)}</h3><p>${esc(x.desc || "")}</p>
        <div class="meta">${(x.items && x.items.length) ? `<span><b>${x.items.length}</b> itens</span>` : `<span>Arquivo editável para download</span>`}<span>${x.pages ? x.pages + " páginas no PDF" : ""}</span></div></a>`).join("")}</div>
      <p style="margin-top:14px"><a class="btn btn-outline btn-sm" href="#/extras">Ver todos os extras →</a></p>
      ${recentes.length ? `<h2 class="section-title">Continue de onde parou</h2>
      <p class="section-sub">Suas últimas aulas abertas.</p>
      <div class="lesson-list">${recentes.map(r => {
        const v = volById(r.vol);
        return `<a class="lesson-item" href="#/aula/${r.vol}/${r.n}">
          <span class="lesson-num">${r.n}</span>
          <span><h3>${esc(r.title)}</h3>
          <p>${v ? esc(v.yearLabel + " · " + v.subject) : ""}</p></span></a>`;
      }).join("")}</div>` : ""}

      ${window.PackParque ? PackParque.painelContinuar() : ""}
      ${minhasAulasHTML(favoritos, aplicadas)}
    </main>${footer()}`;
  }
  function bindHome() {
    bindOnboarding();
    if (window.PackParque) PackParque.bindHome();
    const f = document.getElementById("hero-search");
    if (f) f.addEventListener("submit", e => {
      e.preventDefault();
      const params = new URLSearchParams();
      const q = f.q.value.trim();
      if (q) params.set("q", q);
      if (f.materia && f.materia.value) params.set("materia", f.materia.value);
      if (f.ano && f.ano.value) params.set("ano", f.ano.value);
      location.hash = "#/busca" + (params.toString() ? "?" + params.toString() : "");
    });
    document.querySelectorAll("[data-unfav]").forEach(b => b.addEventListener("click", () => {
      const [vol, n] = b.dataset.unfav.split(":");
      saveList(LS_FAV, loadList(LS_FAV).filter(x => !(x.vol === vol && x.n === Number(n))));
      toast("Removida dos favoritos.");
      render();
    }));
    document.querySelectorAll("[data-unapl]").forEach(b => b.addEventListener("click", () => {
      const [vol, n] = b.dataset.unapl.split(":");
      saveList(LS_APL, loadList(LS_APL).filter(x => !(x.vol === vol && x.n === Number(n))));
      toast("Desmarcada como aplicada.");
      render();
    }));
  }

  // ---------- Matérias: Gestalt por área (cor viva + símbolo + tipografia) ----------
  const ESTANTE_AREAS = [
    { nome: "Linguagens e Artes", cor: "#E63B2E", slugs: ["lingua-portuguesa", "lingua-inglesa", "arte", "historia-da-arte", "educacao-fisica"] },
    { nome: "Matemática", cor: "#1649C8", slugs: ["matematica"] },
    { nome: "Ciências da Natureza", cor: "#159A6C", slugs: ["ciencias", "biologia", "quimica", "fisica"] },
    { nome: "Ciências Humanas", cor: "#7C3AED", slugs: ["historia", "geografia", "filosofia", "sociologia"] },
    { nome: "Formação e Cultura", cor: "#D97706", slugs: ["cultura-popular", "projeto-de-vida", "ensino-religioso"],
      colecoes: ["historia-cultura-afro-brasileira", "cultura-indigena", "educacao-financeira",
        "educacao-midiatica-ia", "educacao-climatica", "saude-mental-convivencia", "pensamento-computacional"] }
  ];
  const NIVEL_CURTO = { fi: "Fund. I", fii: "Fund. II", em: "Médio" };
  const NIVEL_ORDEM = { fi: 0, fii: 1, em: 2 };

  function volumesDaMateria(s) {
    return (D.manifest.volumes || [])
      .filter(v => v.subject === s.name)
      .slice()
      .sort((a, b) => (NIVEL_ORDEM[a.level] - NIVEL_ORDEM[b.level]) ||
        String(a.year).localeCompare(String(b.year), "pt-BR", { numeric: true }));
  }

  // "Suas matérias": só com dado real deste aparelho (turmas salvas e
  // aulas recentes). Sem dado, a faixa simplesmente não existe.
  function suasMaterias(subs) {
    const achadas = [];
    const empurra = nome => {
      if (!nome) return;
      const s = subs.find(x => norm(x.name) === norm(nome));
      if (s && achadas.indexOf(s) < 0) achadas.push(s);
    };
    try {
      const turmas = JSON.parse(localStorage.getItem("pq-turmas") || "[]");
      if (Array.isArray(turmas)) turmas.forEach(t => empurra(t && t.materia));
    } catch (e) {}
    getRecentes().forEach(r => { const v = volById(r.vol); if (v) empurra(v.subject); });
    return achadas.slice(0, 6);
  }

  // Paleta VIVA local desta página (Igor, 19:54: "mais colorido alegre,
  // ta mt sombria") — não altera SUBJ_COLORS/[data-subject] do resto do app.
  // [fundo, texto] com contraste conferido: cor clara leva tinta, média leva branco.
  const GESTALT_CORES = {
    "lingua-portuguesa": ["#00A896", "#17203A"],
    "lingua-inglesa": ["#38BDF8", "#17203A"],
    "arte": ["#F4600C", "#17203A"],
    "historia-da-arte": ["#D81159", "#FFFFFF"],
    "educacao-fisica": ["#1DB954", "#17203A"],
    "matematica": ["#2456E6", "#FFFFFF"],
    "ciencias": ["#00A6C8", "#17203A"],
    "biologia": ["#6BCB00", "#17203A"],
    "quimica": ["#A21CAF", "#FFFFFF"],
    "fisica": ["#2563EB", "#FFFFFF"],
    "historia": ["#7C3AED", "#FFFFFF"],
    "geografia": ["#F59E0B", "#17203A"],
    "filosofia": ["#4A6FA5", "#FFFFFF"],
    "sociologia": ["#EC4899", "#17203A"],
    "cultura-popular": ["#F2542D", "#17203A"],
    "projeto-de-vida": ["#00B37E", "#17203A"],
    "ensino-religioso": ["#FFC400", "#17203A"],
    // Coleções especiais (área 05): cor viva própria, vizinhas distinguíveis
    "historia-cultura-afro-brasileira": ["#6D28D9", "#FFFFFF"],
    "cultura-indigena": ["#0277BD", "#FFFFFF"],
    "educacao-financeira": ["#FF922B", "#17203A"],
    // Fase 2 (Igor, 20:17): referências internacionais + materiais lúdicos
    "educacao-midiatica-ia": ["#00B8D4", "#17203A"],
    "educacao-climatica": ["#1FA855", "#17203A"],
    "saude-mental-convivencia": ["#FFB020", "#17203A"],
    "pensamento-computacional": ["#3949AB", "#FFFFFF"]
  };
  // Símbolo simples por matéria, mesmo traço (SVG 100x100, stroke 7) ou
  // glifo tipográfico — identificação direta, sem ilustração.
  const _svg = inner => `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const GESTALT_SIMBOLOS = {
    "lingua-portuguesa": `<span class="gestalt-glifo">Aa</span>`,
    "lingua-inglesa": `<span class="gestalt-glifo">Hi</span>`,
    "arte": _svg(`<circle cx="50" cy="50" r="30" fill="currentColor" stroke="none"/>`),
    "historia-da-arte": _svg(`<path d="M22 86 V48 A28 28 0 0 1 78 48 V86"/><path d="M12 86 H88"/>`),
    "educacao-fisica": _svg(`<circle cx="50" cy="50" r="30"/><path d="M14 72 A42 42 0 0 0 86 28"/>`),
    "matematica": `<span class="gestalt-glifo">÷</span>`,
    "ciencias": _svg(`<path d="M42 14 H58"/><path d="M46 14 V40 L26 78 A8 8 0 0 0 33 88 H67 A8 8 0 0 0 74 78 L54 40 V14"/><circle cx="44" cy="70" r="3" fill="currentColor" stroke="none"/><circle cx="58" cy="60" r="3" fill="currentColor" stroke="none"/>`),
    "biologia": _svg(`<path d="M78 20 C46 22 24 42 22 76 C56 74 76 52 78 20 Z"/><path d="M26 74 C40 56 56 40 74 26"/>`),
    "quimica": _svg(`<path d="M50 12 L82 31 V69 L50 88 L18 69 V31 Z"/><circle cx="50" cy="50" r="15"/>`),
    "fisica": _svg(`<circle cx="50" cy="50" r="7" fill="currentColor" stroke="none"/><ellipse cx="50" cy="50" rx="38" ry="15"/><ellipse cx="50" cy="50" rx="38" ry="15" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="38" ry="15" transform="rotate(120 50 50)"/>`),
    "historia": _svg(`<circle cx="50" cy="50" r="36"/><path d="M50 30 V50 L66 60"/>`),
    "geografia": _svg(`<circle cx="50" cy="50" r="36"/><ellipse cx="50" cy="50" rx="16" ry="36"/><path d="M14 50 H86"/>`),
    "filosofia": `<span class="gestalt-glifo">?</span>`,
    "sociologia": _svg(`<circle cx="50" cy="34" r="13"/><path d="M26 86 A24 24 0 0 1 74 86"/><circle cx="18" cy="44" r="9"/><circle cx="82" cy="44" r="9"/>`),
    "cultura-popular": _svg(`<path d="M50 12 L61 39 L90 40 L67 58 L75 87 L50 70 L25 87 L33 58 L10 40 L39 39 Z"/>`),
    "projeto-de-vida": _svg(`<circle cx="20" cy="80" r="6" fill="currentColor" stroke="none"/><path d="M20 80 C44 78 40 34 72 26"/><path d="M58 18 L74 25 L66 41"/>`),
    "ensino-religioso": _svg(`<path d="M24 78 A26 26 0 0 1 76 78"/><path d="M50 22 V34"/><path d="M24 36 L32 44"/><path d="M76 36 L68 44"/><path d="M12 88 H88"/>`),
    // Coleções: formas geométricas abstratas no mesmo traço, sem caricatura
    // nem cópia de grafismo sagrado de povo específico.
    "historia-cultura-afro-brasileira": _svg(`<path d="M50 10 L90 50 L50 90 L10 50 Z"/><path d="M50 30 L70 50 L50 70 L30 50 Z"/><circle cx="50" cy="50" r="5" fill="currentColor" stroke="none"/>`),
    "cultura-indigena": _svg(`<path d="M14 82 H38 V62 H58 V42 H78 V22"/><path d="M14 62 H30"/><path d="M58 82 H86"/>`),
    "educacao-financeira": `<span class="gestalt-glifo">%</span>`,
    // Fase 2: olho (mídia), sol sobre ondas (clima), coração com pulso
    // (saúde/convivência), código (computacional) — mesmo traço.
    "educacao-midiatica-ia": _svg(`<path d="M8 50 C24 28 40 18 50 18 C60 18 76 28 92 50 C76 72 60 82 50 82 C40 82 24 72 8 50 Z"/><circle cx="50" cy="50" r="14"/><circle cx="50" cy="50" r="4" fill="currentColor" stroke="none"/>`),
    "educacao-climatica": _svg(`<path d="M28 58 A22 22 0 0 1 72 58"/><path d="M50 18 V28"/><path d="M22 30 L29 38"/><path d="M78 30 L71 38"/><path d="M10 74 C20 66 30 82 40 74 C50 66 60 82 70 74 C78 68 84 72 90 74"/><path d="M10 88 C20 80 30 96 40 88 C50 80 60 96 70 88 C78 82 84 86 90 88"/>`),
    "saude-mental-convivencia": _svg(`<path d="M50 84 C20 62 14 44 14 32 A16 16 0 0 1 50 26 A16 16 0 0 1 86 32 C86 44 80 62 50 84 Z"/><path d="M26 50 H42 L48 38 L56 60 L61 50 H74"/>`),
    "pensamento-computacional": `<span class="gestalt-glifo">&lt;/&gt;</span>`
  };

  function colecoesEspeciais() {
    return (window.PACK_CONTEUDO && window.PACK_CONTEUDO.colecoes) || [];
  }
  function colecaoCard(col) {
    const [fundo, texto] = GESTALT_CORES[col.id] || ["#2456E6", "#FFFFFF"];
    const series = ["1ª série", "2ª série", "3ª série"]
      .filter(sr => col.planos.some(pl => pl.serie === sr));
    return `<article class="estante-card estante-colecao" data-colecao="${col.id}" data-levels="em" style="--gestalt-fundo:${fundo};--gestalt-texto:${texto}">
      <span class="gestalt-simbolo" aria-hidden="true">${GESTALT_SIMBOLOS[col.id] || ""}</span>
      <span class="gestalt-etapa">${esc(col.etiqueta)}</span>
      <a class="estante-main" href="#/colecao/${col.id}" aria-label="Abrir coleção ${esc(col.nome)}: ${col.planos.length} planos de aula">
        <span class="estante-nome">${esc(col.nome)}</span>
        <span class="estante-meta"><b>${col.planos.length}</b> planos de aula · Ensino Médio</span>
      </a>
      <div class="estante-anos">
        <span class="estante-anos-rotulo" id="anos-${col.id}">Ir direto à série</span>
        <div class="estante-chips" role="group" aria-labelledby="anos-${col.id}">
          ${series.map(sr => `<a class="estante-chip" data-level="em" href="#/colecao/${col.id}?serie=${encodeURIComponent(sr)}" aria-label="${esc(col.nome)}, ${esc(sr)}">${esc(sr.replace(" série", ""))}</a>`).join("")}
        </div>
      </div>
      <a class="estante-abrir" href="#/colecao/${col.id}">Ver os ${col.planos.length} planos <span aria-hidden="true">→</span></a>
    </article>`;
  }

  function estanteCard(s, destaque) {
    const vols = volumesDaMateria(s);
    const etapas = ["fi", "fii", "em"].filter(l => s.levels.indexOf(l) >= 0);
    const etapaTxt = etapas.length === 3 ? "Fund. I ao Médio" : etapas.map(l => NIVEL_CURTO[l]).join(" e ");
    const [fundo, texto] = GESTALT_CORES[s.slug] || ["#2456E6", "#FFFFFF"];
    return `<article class="estante-card${destaque ? " estante-destaque" : ""}" data-subject="${s.slug}" data-levels="${etapas.join(" ")}" style="--gestalt-fundo:${fundo};--gestalt-texto:${texto}">
      <span class="gestalt-simbolo" aria-hidden="true">${GESTALT_SIMBOLOS[s.slug] || ""}</span>
      <span class="gestalt-etapa">${esc(etapaTxt)}</span>
      <a class="estante-main" href="#/materia/${s.slug}" aria-label="Abrir ${esc(s.name)}: ${s.vols} volumes, ${s.lessons} aulas">
        <span class="estante-nome">${esc(s.name)}</span>
        <span class="estante-meta"><b>${s.vols}</b> volumes · <b>${s.lessons}</b> aulas BNCC</span>
      </a>
      <div class="estante-anos">
        <span class="estante-anos-rotulo" id="anos-${s.slug}">Ir direto ao ano</span>
        <div class="estante-chips" role="group" aria-labelledby="anos-${s.slug}">
          ${vols.map(v => `<a class="estante-chip" data-level="${v.level}" href="#/volume/${v.id}" aria-label="${esc(s.name)}, ${esc(v.yearLabel)}">${esc(v.yearLabel.replace(" ano", ""))}</a>`).join("")}
        </div>
      </div>
      <a class="estante-abrir" href="#/materia/${s.slug}">Todos os anos <span aria-hidden="true">→</span></a>
    </article>`;
  }

  function viewMaterias() {
    const subs = subjects();
    const lessons = (D.manifest.volumes || []).reduce((a, v) => a + (v.lessons ? v.lessons.length : 0), 0);
    const porSlug = {};
    subs.forEach(s => { porSlug[s.slug] = s; });
    const colecoesPorId = {};
    colecoesEspeciais().forEach(c => { colecoesPorId[c.id] = c; });
    const areas = ESTANTE_AREAS.map(a => ({
      nome: a.nome, cor: a.cor,
      materias: a.slugs.map(slug => porSlug[slug]).filter(Boolean),
      colecoes: (a.colecoes || []).map(id => colecoesPorId[id]).filter(Boolean)
    })).filter(a => a.materias.length || a.colecoes.length);
    const totalColecoes = areas.reduce((t, a) => t + a.colecoes.length, 0);
    const totalPlanos = areas.reduce((t, a) => t + a.colecoes.reduce((u, c) => u + c.planos.length, 0), 0);
    const agrupadas = new Set(areas.flatMap(a => a.materias.map(s => s.slug)));
    const resto = subs.filter(s => !agrupadas.has(s.slug));
    if (resto.length) areas.push({ nome: "Outras matérias", cor: "#1649C8", materias: resto });
    const suas = suasMaterias(subs);
    const filtros = [["", "Todas"], ["fi", "Fund. I"], ["fii", "Fund. II"], ["em", "Médio"]];
    // Sem hero: Igor pediu ir direto para os cards por área. Topo é só
    // título pequeno + filtro de etapa numa faixa compacta.
    const suasHTML = suas.length ? `<section class="estante-suas" aria-label="Suas matérias">
        <h2>Suas matérias</h2>
        <div class="estante-suas-lista">${suas.map(s => `<a class="estante-sua" data-subject="${s.slug}" href="#/materia/${s.slug}"><span class="estante-ponto" aria-hidden="true"></span>${esc(s.name)}</a>`).join("")}</div>
      </section>` : "";
    return `${topbar("materias")}<main class="wrap estante">
      <div class="crumbs"><a href="#/">Início</a> › Matérias</div>
      <header class="estante-topo">
        <h1>Matérias</h1>
        <p class="estante-contagem" id="estante-contagem" aria-live="polite">${subs.length} matérias${totalColecoes ? ` · ${totalColecoes} coleções especiais` : ""} · ${lessons.toLocaleString("pt-BR")} aulas BNCC</p>
        <div class="estante-filtros" role="group" aria-label="Filtrar matérias por etapa">
          ${filtros.map(([v, r]) => `<button type="button" class="pq-chip" data-estante-filtro="${v}" aria-pressed="${v === ""}">${r}</button>`).join("")}
        </div>
      </header>
      ${areas.map((a, i) => {
        const aulas = a.materias.reduce((t, s) => t + s.lessons, 0);
        return `<section class="estante-area" data-estante-area aria-label="${esc(a.nome)}">
        <div class="estante-area-cab">
          <span class="estante-num" style="--area-cor:${a.cor}" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          <div class="estante-area-tit">
            <h2>${esc(a.nome)}</h2>
            <p>${a.materias.length} ${a.materias.length === 1 ? "matéria" : "matérias"} · ${aulas.toLocaleString("pt-BR")} aulas${a.colecoes.length ? ` + ${a.colecoes.length} coleções · ${a.colecoes.reduce((u, c) => u + c.planos.length, 0)} planos` : ""}</p>
          </div>
          <span class="estante-regua" style="background:${a.cor}" aria-hidden="true"></span>
        </div>
        <div class="estante-grade">${a.materias.map(s => estanteCard(s, a.materias.length === 1 && !a.colecoes.length)).join("")}${a.colecoes.map(c => colecaoCard(c)).join("")}</div>
      </section>${i === 0 ? suasHTML : ""}`;
      }).join("")}
    </main>${footer()}`;
  }

  function bindMaterias() {
    const botoes = document.querySelectorAll("[data-estante-filtro]");
    const contagem = document.getElementById("estante-contagem");
    if (contagem && !contagem.dataset.original) contagem.dataset.original = contagem.textContent;
    botoes.forEach(b => b.addEventListener("click", () => {
      const etapa = b.getAttribute("data-estante-filtro");
      botoes.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      let visiveis = 0;
      document.querySelectorAll(".estante-card").forEach(card => {
        const mostra = !etapa || (card.getAttribute("data-levels") || "").split(" ").indexOf(etapa) >= 0;
        card.hidden = !mostra;
        if (mostra) visiveis++;
        card.querySelectorAll(".estante-chip").forEach(chip => {
          chip.hidden = !!etapa && chip.getAttribute("data-level") !== etapa;
        });
      });
      document.querySelectorAll("[data-estante-area]").forEach(area => {
        area.hidden = !area.querySelector(".estante-card:not([hidden])");
      });
      if (contagem) {
        if (!etapa) {
          if (contagem.dataset.original) contagem.textContent = contagem.dataset.original;
        } else {
          const colVisiveis = document.querySelectorAll(".estante-colecao:not([hidden])").length;
          contagem.textContent = (visiveis - colVisiveis) + " matérias" +
            (colVisiveis ? " + " + colVisiveis + " coleções" : "") +
            " no " + (LEVEL_LABEL[etapa] || etapa);
        }
      }
    }));
  }

  function viewMateria(slug) {
    const s = subjectBySlug(slug);
    if (!s) return viewNotFound();
    const vols = (D.manifest.volumes || []).filter(v => v.subject === s.name);
    const byLevel = {};
    vols.forEach(v => { (byLevel[v.level] = byLevel[v.level] || []).push(v); });
    return `${topbar("materias")}<main class="wrap">
      <div class="crumbs"><a href="#/">Início</a> › <a href="#/materias">Matérias</a> › ${esc(s.name)}</div>
      <div class="page-head subject-head">
        <img class="subject-head-img" src="${subjectImg(s.slug)}" alt="Ilustração de ${esc(s.name)}">
        <div><h1>${esc(s.name)}</h1>
        <p>${s.vols} volumes · ${s.lessons} planejamentos de 50 minutos · ${s.levels.map(l => LEVEL_LABEL[l] || l).join(" · ")}</p></div>
      </div>
      ${["fi", "fii", "em"].filter(l => byLevel[l]).map(l => `
        <h2 class="section-title">${esc(LEVEL_LABEL[l] || l)}</h2>
        <div class="grid">${byLevel[l].map(v => `<a class="card vol-card level-${l}" href="#/volume/${v.id}">
          <span class="tag">${esc(v.yearLabel)}</span>
          <h3>${esc(v.yearLabel)} · ${esc(v.subject)}</h3><p>${(v.lessons || []).length} planejamentos prontos para aplicar</p>
          <div class="meta"><span><b>${(v.lessons || []).length}</b> aulas</span><span>BNCC incluída</span></div></a>`).join("")}</div>`).join("")}
    </main>${footer()}`;
  }

  function viewNivel(levelId) {
    const level = ((D.manifest || {}).levels || []).find(l => l.id === levelId);
    if (!level) return viewNotFound();
    const vols = (D.manifest.volumes || []).filter(v => v.level === levelId);
    const lessons = vols.reduce((a, v) => a + (v.lessons ? v.lessons.length : 0), 0);
    return `${topbar()}<main class="wrap">
      <div class="crumbs"><a href="#/">Início</a> › ${esc(level.label)}</div>
      <div class="page-head"><h1>${esc(level.label)}</h1>
      <p>${vols.length} volumes · ${lessons} planejamentos de 50 minutos</p></div>
      <div class="grid">${level.years.map(y => {
        const yearVols = vols.filter(v => v.year === y.id);
        const n = yearVols.length;
        const lessonsY = yearVols.reduce((a, v) => a + (v.lessons ? v.lessons.length : 0), 0);
        return `<a class="card level-${levelId}" href="#/ano/${levelId}/${y.id}">
          <span class="tag">${n} matérias</span><h3>${esc(y.label)}</h3>
          <p>${vols.filter(v => v.year === y.id).map(v => v.subject).join(" · ")}</p>
          <div class="meta"><span><b>${lessonsY}</b> planejamentos</span></div></a>`;
      }).join("")}</div>
    </main>${footer()}`;
  }

  function viewAno(levelId, yearId) {
    const level = ((D.manifest || {}).levels || []).find(l => l.id === levelId);
    const year = level && level.years.find(y => y.id === yearId);
    if (!level || !year) return viewNotFound();
    const vols = (D.manifest.volumes || []).filter(v => v.level === levelId && v.year === yearId);
    const lessons = vols.reduce((a, v) => a + (v.lessons ? v.lessons.length : 0), 0);
    return `${topbar()}<main class="wrap">
      <div class="crumbs"><a href="#/">Início</a> › <a href="#/nivel/${levelId}">${esc(level.label)}</a> › ${esc(year.label)}</div>
      <div class="page-head"><h1>${esc(year.label)} — ${esc(level.label)}</h1>
      <p>${vols.length} matérias · ${lessons} planejamentos</p></div>
      <div class="grid">${vols.map(v => `<a class="card vol-card level-${levelId}" href="#/volume/${v.id}">
        <span class="tag">${v.pages ? v.pages + " páginas" : "Volume"}</span>
        <h3>${esc(v.subject)}</h3><p>${(v.lessons || []).length} planejamentos prontos para aplicar</p>
        <div class="meta"><span><b>${(v.lessons || []).length}</b> aulas</span><span>BNCC incluída</span></div></a>`).join("")}</div>
    </main>${footer()}`;
  }

  function viewVolume(id) {
    const meta = volById(id);
    if (!meta) return Promise.resolve(viewNotFound());
    return loadVolume(id).then(v => {
      const level = ((D.manifest || {}).levels || []).find(l => l.id === v.level);
      const aplicadas = v.lessons.filter(l => isAplicada(v.id, l.n)).length;
      return `${topbar()}<main class="wrap">
        <div class="crumbs"><a href="#/">Início</a> › <a href="#/nivel/${v.level}">${esc(level ? level.label : "")}</a> › <a href="#/ano/${v.level}/${v.year}">${esc(v.yearLabel)}</a> › ${esc(v.subject)}</div>
        <div class="page-head volume-head"><h1>${esc(v.yearLabel)} · ${esc(v.subject)}</h1>
        <p>${v.lessons.length} planejamentos de 50 minutos · ${v.pages ? v.pages + " páginas no volume" : ""}</p>
        ${v.introMd ? `<div class="intro">${PackMD.render(v.introMd)}</div>` : ""}</div>
        <div class="volume-progress" role="progressbar" aria-valuenow="${aplicadas}" aria-valuemin="0" aria-valuemax="${v.lessons.length}" aria-label="Aulas aplicadas neste volume">
          <div class="lesson-progress-track"><div class="lesson-progress-fill" style="width:${v.lessons.length ? Math.round(aplicadas / v.lessons.length * 100) : 0}%"></div></div>
          <span class="lesson-progress-text">${aplicadas} de ${v.lessons.length} aulas aplicadas</span>
        </div>
        <div class="lesson-list">${v.lessons.map(l => `<a class="lesson-item" href="#/aula/${v.id}/${l.n}">
          <span class="lesson-num">${l.n}</span>
          <span><h3>${esc(l.title)}</h3>
          ${l.objective ? `<p>${esc(l.objective)}</p>` : ""}
          ${(l.bncc && l.bncc.length) ? `<span class="bncc">${l.bncc.map(c => `<span class="bncc-code">${esc(c)}</span>`).join("")}</span>` : ""}
          <span class="lesson-badges"><span class="lesson-badge">Aula ${l.n} de ${v.lessons.length}</span>${isFav(v.id, l.n) ? `<span class="lesson-state fav">♥ Favorita</span>` : ""}${isAplicada(v.id, l.n) ? `<span class="lesson-state apl">✓ Aplicada</span>` : ""}</span>
          </span></a>`).join("")}</div>
        ${v.materialsMd ? `<div class="materials-box"><h3>🧰 Lista de materiais gerais</h3>${PackMD.render(v.materialsMd.replace(/^#[^\n]*\n/, ""))}</div>` : ""}
      </main>${footer()}`;
    }).catch(() => viewError("Não consegui carregar este volume. Verifique sua conexão e tente de novo."));
  }

  function viewAula(volId, n) {
    const meta = volById(volId);
    if (!meta) return Promise.resolve(viewNotFound());
    return loadVolume(volId).then(v => {
      const lesson = v.lessons.find(l => l.n === Number(n));
      if (!lesson) return viewNotFound();
      rememberLesson(volId, lesson.n, lesson.title);
      const idx = v.lessons.indexOf(lesson);
      const prev = v.lessons[idx - 1], next = v.lessons[idx + 1];
      const level = ((D.manifest || {}).levels || []).find(l => l.id === v.level);
      const slug = v.subjectSlug || slugify(v.subject);
      const pct = Math.round(lesson.n / v.lessons.length * 100);
      const co = extractCallouts(lesson.md);
      return `${topbar()}<main class="wrap">
        <div class="crumbs"><a href="#/">Início</a> › <a href="#/nivel/${v.level}">${esc(level ? level.label : "")}</a> › <a href="#/ano/${v.level}/${v.year}">${esc(v.yearLabel)}</a> › <a href="#/volume/${v.id}">${esc(v.subject)}</a> › Aula ${lesson.n}</div>
        <div class="lesson-hero">
          <div class="hero-main">
            <div class="kicker">${esc(v.subject)} · ${esc(v.yearLabel)} · Aula ${lesson.n} de ${v.lessons.length}</div>
            <h1>${esc(lesson.title)}</h1>
            ${(lesson.bncc && lesson.bncc.length) ? `<span class="bncc">${lesson.bncc.map(c => `<span class="bncc-code">${esc(c)}</span>`).join("")}</span>` : ""}
            <div class="progress" role="progressbar" aria-valuenow="${lesson.n}" aria-valuemin="1" aria-valuemax="${v.lessons.length}" aria-label="Progresso neste volume"><i style="width:${pct}%"></i></div>
            <span class="progress-text">Aula ${lesson.n} de ${v.lessons.length} · ${pct}% do volume</span>
            <div class="lesson-tools">
              <button class="btn btn-outline btn-sm" id="btn-fav">${isFav(v.id, lesson.n) ? "♥ Favoritada" : "♡ Favoritar"}</button>
              <button class="btn btn-outline btn-sm" id="btn-aplicada">${isAplicada(v.id, lesson.n) ? "✓ Aplicada" : "✓ Já apliquei"}</button>
              <span class="font-tools" role="group" aria-label="Tamanho da letra">
                <button class="btn btn-outline btn-sm" id="font-dec" title="Diminuir a letra">A-</button>
                <button class="btn btn-outline btn-sm" id="font-reset" title="Tamanho normal da letra">A</button>
                <button class="btn btn-outline btn-sm" id="font-inc" title="Aumentar a letra">A+</button>
              </span>
              <button class="btn btn-outline btn-sm btn-projetor" id="btn-projetor-aula">⛶ Projetor</button>
              <button class="btn btn-outline btn-sm" id="btn-print">🖨 Imprimir aula</button>
              ${window.PackAdaptar ? PackAdaptar.botaoHTML({ titulo: lesson.title, materia: v.subject, ano: v.yearLabel, tipo: "aula", bncc: (lesson.bncc || []).join(" · "), objetivo: co.eu || "", texto: PackMD.toPlain(co.md) }) : ""}
            </div>
          </div>
          <img class="hero-img" src="${subjectImg(slug)}" alt="Ilustração de ${esc(v.subject)}" onerror="this.style.display='none';var a=this.nextElementSibling;if(a)a.style.display='block';">
          <div class="hero-art" style="display:none">${artCardSVG(lesson.n, slug)}</div>
        </div>
        ${(co.eu || co.pg) ? `<div class="lesson-callout">${co.eu ? `<div><b>★ Eu consigo:</b> ${esc(co.eu)}</div>` : ""}${co.pg ? `<div><b>? Pergunta-guia:</b> ${esc(co.pg)}</div>` : ""}</div>` : ""}
        <div class="copybar">
          <button class="btn btn-green" id="copy-all">⧉ Copiar aula completa</button>
          ${lesson.diary ? `<button class="btn btn-yellow" id="copy-diary">✎ Copiar texto do diário</button>` : ""}
          <a class="btn btn-outline" href="#/volume/${v.id}">← Voltar às ${v.lessons.length} aulas</a>
        </div>
        <article class="lesson-body">${renderLessonSections(co.md)}</article>
        ${lesson.diary ? `<div class="diary-box"><h3>✎ Como registrar no diário</h3>
          <p>Texto pronto para copiar e colar no diário da turma.</p>
          <div class="diary-text" id="diary-text">${esc(lesson.diary)}</div>
          <p style="margin-top:12px"><button class="btn btn-yellow btn-sm" id="copy-diary-2">Copiar texto do diário</button></p>
        </div>` : ""}
        <div class="lesson-nav">
          ${prev ? `<a class="btn btn-outline prev" href="#/aula/${v.id}/${prev.n}"><span class="nav-label">← Aula anterior</span><span class="nav-title">Aula ${prev.n}: ${esc(prev.title)}</span></a>` : "<span></span>"}
          ${next ? `<a class="btn btn-outline next" href="#/aula/${v.id}/${next.n}"><span class="nav-label">Próxima aula →</span><span class="nav-title">Aula ${next.n}: ${esc(next.title)}</span></a>` : ""}
        </div>
      </main>${footer()}`;
    }).then(html => {
      // liga os botões de copiar depois de renderizar
      setTimeout(() => {
        const v = D.volumes[volId] || D.volumesData[volId];
        const lesson = v && v.lessons.find(l => l.n === Number(n));
        if (!lesson) return;
        const plain = PackMD.toPlain(lesson.md);
        const b1 = document.getElementById("copy-all");
        if (b1) b1.addEventListener("click", () => copyText(plain, "Aula completa copiada! ✓"));
        const doDiary = () => copyText(lesson.diary || "", "Texto do diário copiado! ✓");
        const b2 = document.getElementById("copy-diary");
        if (b2) b2.addEventListener("click", doDiary);
        const b3 = document.getElementById("copy-diary-2");
        if (b3) b3.addEventListener("click", doDiary);
        // favoritos / já apliquei
        const bf = document.getElementById("btn-fav");
        if (bf) bf.addEventListener("click", () => {
          const on = toggleInList(LS_FAV, v.id, lesson.n, lesson.title);
          bf.textContent = on ? "♥ Favoritada" : "♡ Favoritar";
          bf.classList.remove("pop"); void bf.offsetWidth; bf.classList.add("pop");
          if (window.AppPC) AppPC.vibrar(10);
          toast(on ? "Aula salva nos favoritos. ♥" : "Aula removida dos favoritos.");
        });
        const ba = document.getElementById("btn-aplicada");
        if (ba) ba.addEventListener("click", () => {
          const on = toggleInList(LS_APL, v.id, lesson.n, lesson.title);
          ba.textContent = on ? "✓ Aplicada" : "✓ Já apliquei";
          toast(on ? "Marcada como aplicada. ✓" : "Desmarcada como aplicada.");
        });
        // tamanho da letra
        applyFontStep(getFontStep());
        const fd = document.getElementById("font-dec");
        if (fd) fd.addEventListener("click", () => applyFontStep(getFontStep() - 1));
        const fr = document.getElementById("font-reset");
        if (fr) fr.addEventListener("click", () => applyFontStep(0));
        const fi = document.getElementById("font-inc");
        if (fi) fi.addEventListener("click", () => applyFontStep(getFontStep() + 1));
        // modo projetor da aula: capa + uma seção por tela, fonte gigante
        const bproj = document.getElementById("btn-projetor-aula");
        if (bproj) bproj.addEventListener("click", () => {
          if (!window.AppPC) return;
          const co2 = extractCallouts(lesson.md);
          const partes = String(co2.md || "").replace(/\n## 10\.[\s\S]*$/, "").replace(/^#\s+[^\n]*\n/, "")
            .split(/(?=^##\s+\d+\.)/m).filter(x => x.trim());
          const slides = [{ titulo: lesson.title, texto: [co2.eu ? "★ Eu consigo: " + co2.eu : "", co2.pg ? "? Pergunta-guia: " + co2.pg : ""].filter(Boolean).join("\n\n") }];
          partes.forEach(parte => {
            const m = parte.match(/^##\s+(\d+)\.\s*(.*)/);
            const tituloSec = m ? m[1] + ". " + m[2].trim() : "Aula";
            const corpoSec = PackMD.toPlain(parte.replace(/^##\s+\d+\.\s*[^\n]*\n?/, "")).trim();
            if (corpoSec) slides.push({ titulo: tituloSec, texto: corpoSec });
          });
          if (lesson.diary) slides.push({ titulo: "Como registrar no diário", texto: lesson.diary });
          AppPC.abrirProjetor({ kicker: v.subject + " · " + v.yearLabel + " · Aula " + lesson.n, titulo: lesson.title, slides });
        });
        // imprimir
        const bp = document.getElementById("btn-print");
        if (bp) bp.addEventListener("click", () => window.print());
      }, 0);
      return html;
    }).catch(() => viewError("Não consegui carregar esta aula. Verifique sua conexão e tente de novo."));
  }

  function viewExtras(filter) {
    const all = D.extras || [];
    const kinds = [...new Set(all.map(x => x.kind))];
    const list = filter ? all.filter(x => x.kind === filter) : all;
    return `${topbar("extras")}<main class="wrap">
      <div class="crumbs"><a href="#/">Início</a> › Materiais extras</div>
      <div class="page-head"><h1>Materiais extras</h1>
      <p>${all.length} materiais · ${all.reduce((a, x) => a + (x.items || []).length, 0)} itens navegáveis — abra, leia e copie.</p></div>
      <div class="filters">
        <button class="filter-btn ${!filter ? "active" : ""}" data-kind="">Todos</button>
        ${kinds.map(k => `<button class="filter-btn ${filter === k ? "active" : ""}" data-kind="${k}">${esc(KIND_LABEL[k] || k)}</button>`).join("")}
      </div>
      <div class="grid">${list.map(x => `<a class="card" href="#/extra/${x.id}">
        <span class="tag green">${esc(KIND_LABEL[x.kind] || x.kind)}</span>
        <h3>${esc(x.title)}</h3><p>${esc(x.desc || "")}</p>
        <div class="meta">${(x.items && x.items.length) ? `<span><b>${x.items.length}</b> itens</span>` : `<span>Arquivo editável para download</span>`}<span>${x.pages ? x.pages + " páginas no PDF" : ""}</span></div></a>`).join("")}</div>
      ${list.length === 0 ? `<div class="empty">Nenhum extra nesta categoria.</div>` : ""}
    </main>${footer()}`;
  }
  function bindExtras() {
    document.querySelectorAll(".filter-btn").forEach(b => b.addEventListener("click", () => {
      location.hash = b.dataset.kind ? "#/extras?kind=" + b.dataset.kind : "#/extras";
    }));
  }

  function viewExtra(id) {
    const x = (D.extras || []).find(e => e.id === id);
    if (!x) return viewNotFound();
    return `${topbar("extras")}<main class="wrap">
      <div class="crumbs"><a href="#/">Início</a> › <a href="#/extras">Materiais extras</a> › ${esc(x.title)}</div>
      <div class="page-head"><h1>${esc(x.title)}</h1><p>${esc(x.desc || "")}</p>
      <p><a class="btn btn-outline btn-sm" href="${esc(x.pdf || x.docx || "")}" target="_blank" rel="noopener">${x.docx ? "⬇ Baixar DOCX editável" : "⬇ Baixar PDF original (" + (x.pages ? x.pages + " páginas" : "PDF") + ")"}</a></p></div>
      ${(x.items || []).map((it, i) => `<details class="extra-item">
        <summary>${esc(it.title || ("Item " + (i + 1)))}</summary>
        ${it.text ? (typeof PackExtras !== "undefined" ? `<div class="item-body">${PackExtras.format(it.text)}</div>` : `<div class="item-text">${esc(it.text)}</div>`)
        + `<div class="item-actions"><button class="btn btn-green btn-sm" data-copy="${i}">⧉ Copiar este item</button></div>` : `<p style="color:var(--muted);font-size:14px">Texto disponível no PDF original (link acima).</p>`}
      </details>`).join("")}
    </main>${footer()}`;
  }
  function bindExtra(id) {
    const x = (D.extras || []).find(e => e.id === id);
    if (!x) return;
    document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", () => {
      const it = (x.items || [])[Number(b.dataset.copy)];
      if (it && it.text) copyText(it.title + "\n\n" + it.text, "Item copiado! ✓");
    }));
  }

  // Ano da busca: "fii|6o" -> {level, yearId, label, etapaLabel}
  function anoBusca(valor) {
    const [level, yearId] = String(valor || "").split("|");
    const lv = ((D.manifest && D.manifest.levels) || []).find(l => l.id === level);
    const y = lv && lv.years.find(x => x.id === yearId);
    return y ? { valor, level, yearId, label: y.label, etapaLabel: lv.label } : null;
  }
  function buscaFormHTML(q, materia, anoValor) {
    const levels = (D.manifest && D.manifest.levels) || [];
    return `<form class="pq-busca-form" id="busca-form" role="search">
      <div class="pq-busca">
        <input type="search" name="q" value="${esc(q)}" list="pq-sugestoes-busca" placeholder="Tema ou palavra: fração, poesia, Camões…" aria-label="Buscar no app inteiro" autocomplete="off">
        <datalist id="pq-sugestoes-busca">${(window.PackParque ? PackParque.sugestoesBusca() : []).slice(0, 8).map(x => `<option value="${esc(x)}"></option>`).join("")}</datalist>
        <button type="submit">Buscar</button>
      </div>
      <div class="pq-busca-filtros">
        <label>Matéria
          <select class="pq-select" name="materia" aria-label="Filtrar por matéria">
            <option value="">Todas as matérias</option>
            ${subjects().map(x => `<option value="${esc(x.name)}"${x.name === materia ? " selected" : ""}>${esc(x.name)}</option>`).join("")}
          </select></label>
        <label>Ano / etapa
          <select class="pq-select" name="ano" aria-label="Filtrar por ano ou etapa">
            <option value="">Todos os anos</option>
            ${levels.map(l => `<optgroup label="${esc(l.label.replace("Ensino ", ""))}">${l.years.map(y => {
              const v = l.id + "|" + y.id;
              return `<option value="${v}"${v === anoValor ? " selected" : ""}>${esc(y.label)}</option>`;
            }).join("")}</optgroup>`).join("")}
          </select></label>
      </div>
    </form>`;
  }
  function viewBusca(q, query) {
    query = query || new URLSearchParams();
    const materia = query.get("materia") || "";
    const ano = anoBusca(query.get("ano") || "");
    const temFiltro = !!(materia || ano);
    const nq = norm(q);
    const idx = D.searchIndex || [];
    const raiz = w => w.replace(/oes$/, "ao").replace(/es$/, "").replace(/s$/, "");
    const words = nq.split(/\s+/).filter(w => w.length >= 2).map(raiz);
    const hay = it => raiz((it.text || "") + " " + norm(it.title) + " " + norm(it.subject) + " " + norm(it.yearLabel || ""));
    const score = it => {
      let pts = 0;
      for (const w of words) {
        if (norm(it.title).indexOf(w) === 0) pts += 12;
        else if (norm(it.title).indexOf(w) !== -1) pts += 8;
        else if (norm(it.subject).indexOf(w) !== -1) pts += 5;
        else if (hay(it).indexOf(w) !== -1) pts += 2;
        else return -1;
      }
      return pts;
    };
    const casaFiltro = it =>
      (!materia || it.subject === materia) &&
      (!ano || (it.level === ano.level && it.yearLabel === ano.label));
    const results = (words.length ? idx.map(it => ({it, pts: score(it)})).filter(x => x.pts >= 0)
      .sort((a,b) => b.pts - a.pts).map(x => x.it) : idx.slice()).filter(casaFiltro);
    const shown = results.slice(0, 60);
    let parque = window.PackParque
      ? (q.trim() ? PackParque.buscarParque(q) : PackParque.todosParque())
      : {dinamicas:[], textos:[], sequencias:[], gestao:[], colecoes:[]};
    if (window.PackParque && temFiltro)
      parque = PackParque.filtrarBusca(parque, materia, ano && ano.level, ano && ano.label);
    if (temFiltro && !q.trim()) parque.gestao = [];
    const total = results.length + parque.dinamicas.length + parque.textos.length + (parque.sequencias||[]).length + (parque.gestao||[]).length + (parque.colecoes||[]).length;
    const sugestoes = (window.PackParque ? PackParque.sugestoesBusca() : []).slice(0, 8);
    if (!q.trim() && !temFiltro) {
      const recentesB = getRecentes(), favoritosB = loadList(LS_FAV);
      return `${topbar("busca")}<main class="wrap">
      <div class="crumbs"><a href="#/">Início</a> › Busca</div>
      <div class="page-head"><h1>Buscar no app</h1>
      <p>Digite um tema — ou só escolha a <b>matéria</b> e o <b>ano</b> da turma. Planejamentos, dinâmicas e textos juntos, num resultado só.</p></div>
      ${buscaFormHTML("", "", "")}
      <p class="pq-rotulo" style="margin-top:22px">Comece por aqui</p>
      <div class="pq-situacoes">${sugestoes.map(x=>`<a class="pq-chip" href="#/busca?q=${encodeURIComponent(x)}">${esc(x)}</a>`).join("")}</div>
      ${recentesB.length ? `<h2 class="section-title">Você abriu por último</h2>
      <div class="lesson-list">${recentesB.map(r => { const v = volById(r.vol);
        return `<a class="lesson-item" href="#/aula/${r.vol}/${r.n}"><span class="lesson-num">${r.n}</span>
        <span><h3>${esc(r.title)}</h3><p>${v ? esc(v.yearLabel + " · " + v.subject) : ""}</p></span></a>`; }).join("")}</div>` : ""}
      ${favoritosB.length ? `<h2 class="section-title">♥ Suas aulas favoritas</h2>
      <div class="lesson-list">${favoritosB.slice(0,6).map(r => { const v = volById(r.vol);
        return `<a class="lesson-item" href="#/aula/${r.vol}/${r.n}"><span class="lesson-num">${r.n}</span>
        <span><h3>${esc(r.title)}</h3><p>${v ? esc(v.yearLabel + " · " + v.subject) : ""}</p></span></a>`; }).join("")}</div>` : ""}
      </main>${footer()}`;
    }
    const tituloBusca = [q.trim() ? "“" + q.trim() + "”" : "", materia, ano ? ano.label + " · " + ano.etapaLabel : ""]
      .filter(Boolean).join(" — ");
    return `${topbar("busca")}<main class="wrap">
      <div class="crumbs"><a href="#/">Início</a> › Busca</div>
      <div class="page-head"><h1>${esc(tituloBusca || "Buscar no app")}</h1>
      <p>Planejamentos do Pack, dinâmicas e textos da Biblioteca Viva para essa combinação. Troque a matéria ou o ano e o resultado muda na hora.</p></div>
      ${buscaFormHTML(q, materia, ano ? ano.valor : "")}
      ${temFiltro ? `<p style="margin:10px 0 0"><a class="pq-btn pq-btn-sm" href="#/busca${q.trim() ? "?q=" + encodeURIComponent(q.trim()) : ""}">Limpar matéria e ano</a></p>` : ""}
      <p class="search-meta">${total} resultado(s): ${results.length} planejamento(s) · ${parque.dinamicas.length} dinâmica(s) · ${parque.textos.length} texto(s) · ${(parque.sequencias||[]).length} sequência(s) · ${(parque.gestao||[]).length} roteiro(s) de gestão · ${(parque.colecoes||[]).length} plano(s) de coleção${results.length > 60 ? " — planejamentos mostrando os 60 mais relevantes" : ""}.</p>
      ${(parque.sequencias||[]).length ? `<h2 class="section-title">Sequências prontas</h2><div class="lesson-list">${parque.sequencias.slice(0,8).map(s=>`
        <a class="lesson-item" href="#/sequencia/${esc(s.id)}"><span class="lesson-num">${(s.aulas||[]).length} aulas</span>
        <span><h3>${esc(s.titulo)}</h3><p>${esc(s.materia)} — ${esc(s.chamada||"")}</p></span></a>`).join("")}</div>` : ""}
      ${(parque.colecoes||[]).length ? `<h2 class="section-title">Coleções especiais — planos de aula</h2><div class="lesson-list">${parque.colecoes.slice(0,8).map(x=>`
        <a class="lesson-item" href="#/colecao/${esc(x.colecaoId)}/${esc(x.id)}"><span class="lesson-num">${esc(x.serie)}</span>
        <span><h3>${esc(x.titulo)}</h3><p>${esc(x.colecaoNome)} — ${esc(x.pergunta||"")}</p></span></a>`).join("")}</div>` : ""}
      ${(parque.gestao||[]).length ? `<h2 class="section-title">Gestão de turma</h2><div class="lesson-list">${parque.gestao.slice(0,8).map(g=>`
        <a class="lesson-item" href="#/gestao?situacao=${esc(g.situacao||"")}"><span class="lesson-num">Roteiro</span>
        <span><h3>${esc(g.titulo)}</h3><p>${esc(g.resumo||"")}</p></span></a>`).join("")}</div>` : ""}
      ${parque.dinamicas.length ? `<h2 class="section-title">Dinâmicas</h2><div class="lesson-list">${parque.dinamicas.slice(0,8).map(d=>`
        <a class="lesson-item" href="#/dinamicas?destaque=${esc(d.id)}"><span class="lesson-num">${d.tempoMin}m</span>
        <span><h3>${esc(d.titulo)}</h3><p>${esc(d.resumo)}</p></span></a>`).join("")}</div>` : ""}
      ${parque.textos.length ? `<h2 class="section-title">Biblioteca Viva — textos para imprimir</h2><div class="lesson-list">${parque.textos.slice(0,8).map(t=>`
        <a class="lesson-item" href="#/texto/${esc(t.id)}"><span class="lesson-num">A4</span>
        <span><h3>${esc(t.titulo)}</h3><p>${esc(t.autor)} · ${esc(t.materia)} — ${esc(t.chamada)}</p></span></a>`).join("")}</div>` : ""}
      ${shown.length ? `<h2 class="section-title">Planejamentos BNCC</h2>` + shown.map(r => `
        <a class="result-item" href="#/aula/${r.vol}/${r.n}">
          <span class="path">${esc(r.yearLabel || "")} · ${esc(r.subject || "")} · Aula ${r.n}</span>
          <h3>${esc(r.title)}</h3></a>`).join("") : ""}
      ${!total ? `<div class="empty"><b>Nada no app com essa combinação.</b><br>${temFiltro ? "Tire a matéria ou o ano para abrir o resultado — ou " : ""}tente uma palavra só, sem acento não tem problema. Ou comece por aqui:<br><br>
        ${sugestoes.map(x=>`<a class="pq-chip" href="#/busca?q=${encodeURIComponent(x)}">${esc(x)}</a>`).join(" ")}</div>` : ""}
    </main>${footer()}`;
  }
  function bindBusca() {
    const f = document.getElementById("busca-form");
    if (!f) return;
    const vai = () => {
      const params = new URLSearchParams();
      const q = f.q.value.trim();
      if (q) params.set("q", q);
      if (f.materia && f.materia.value) params.set("materia", f.materia.value);
      if (f.ano && f.ano.value) params.set("ano", f.ano.value);
      location.hash = "#/busca" + (params.toString() ? "?" + params.toString() : "");
    };
    f.addEventListener("submit", e => { e.preventDefault(); vai(); });
    [f.materia, f.ano].forEach(sel => { if (sel) sel.addEventListener("change", vai); });
  }

  // ---------- gerador de prompt (dentro de Ferramentas) ----------
  const GEN_TYPES = {
    planejamento: "Planejamento de aula",
    atividade: "Atividade pronta",
    avaliacao: "Avaliação",
    adaptacao: "Adaptação",
  };
  function buildGeneratedPrompt(type, ano, materia, tema) {
    const t = (tema || "").trim() || "[TEMA]";
    const m = materia || "Todas as disciplinas";
    const a = (ano || "").trim();
    const aDo = !a ? "" : ((/ª/.test(a) ? "da " : "do ") + a);
    const aPhrase = aDo ? " " + aDo : "";
    if (type === "atividade") return "Você é um professor de " + m + aPhrase + " no Brasil. Crie uma atividade pronta para aplicar sobre o tema " + t + ", para alunos" + aPhrase + ". A atividade deve ter: título, objetivo em uma frase, materiais simples, passo a passo numerado para ler em voz alta para a turma, e como verificar se os alunos aprenderam. Se for atividade para imprimir, formate como folha A4 em preto e branco, com cabeçalho Nome, Data e Turma. Linguagem simples e direta, de professor para professor.";
    if (type === "avaliacao") return "Você é um professor de " + m + aPhrase + " no Brasil. Crie uma avaliação curta sobre o tema " + t + ", para alunos" + aPhrase + ": 5 questões variadas (múltipla escolha, resposta curta e uma aberta), com gabarito e o que observar em cada resposta. A avaliação deve verificar se o aluno entendeu o conteúdo, sem prova longa. Linguagem simples e direta.";
    if (type === "adaptacao") return "Você é um professor de " + m + aPhrase + " no Brasil. Adapte uma aula sobre o tema " + t + " para uma turma com alunos em ritmos diferentes, incluindo alunos com dificuldade de leitura e com TDAH. Dê 3 adaptações práticas: uma para quem tem mais dificuldade, uma para quem termina rápido e uma para a avaliação. Use linguagem simples, sem termos técnicos, e só materiais simples. Não invente códigos da BNCC.";
    return "Você é um professor experiente de " + m + aPhrase + " no Brasil. Monte um plano de aula completo de 50 minutos sobre o tema " + t + ". O plano deve ter: 1) objetivo da aula em uma frase; 2) a habilidade BNCC trabalhada, descrita sem inventar código — se souber o código exato, cite; se não souber, descreva só a habilidade; 3) metodologia passo a passo com o tempo de cada momento (acolhimento, apresentação do conteúdo, prática, fechamento); 4) lista de materiais simples; 5) uma atividade pronta para aplicar; 6) como verificar se os alunos aprenderam. Linguagem simples, direta, de professor para professor.";
  }
  let promptState = { cat: "", q: "", subject: "", shown: 30 };
  let promptFiltered = [];
  function promptCard(p, i) {
    const cats = D.promptCats || {};
    const meta = [cats[p.cat] || p.cat, p.subject, p.yearLabel].filter(Boolean).join(" · ");
    const src = p.source === "aula"
      ? `<a href="#/aula/${p.vol}/${p.n}">Ver a aula →</a>`
      : `<a href="#/extra/${p.extraId || ""}">Ver no extra →</a>`;
    return `<article class="prompt-card">
      <div class="prompt-seal-row"><span class="prompt-seal">✦ PROMPT</span><span class="prompt-free">Gemini gratuito + Flow gratuito</span></div>
      <h3>${esc(p.title)}</h3>
      <p class="prompt-meta">${esc(meta)}${p.purpose ? " — " + esc(p.purpose) : ""}</p>
      <p class="prompt-text">${esc(p.prompt)}</p>
      ${p.flow ? `<p class="prompt-flow">🎬 <b>Vídeo no Flow gratuito:</b> ${esc(p.flow)}</p>` : ""}
      <div class="prompt-actions">
        <button class="btn btn-yellow btn-sm" data-copy-prompt="${i}">⧉ Copiar prompt</button>
        ${src}
      </div>
    </article>`;
  }
  function renderPromptList() {
    const list = document.getElementById("prompt-list");
    const count = document.getElementById("prompt-count");
    const more = document.getElementById("prompt-more");
    if (!list) return;
    const q = norm(promptState.q);
    promptFiltered = (D.prompts || []).filter(p => {
      if (promptState.cat && p.cat !== promptState.cat) return false;
      if (promptState.subject && p.subject !== promptState.subject) return false;
      if (q && (norm(p.title) + " " + norm(p.prompt) + " " + norm(p.subject)).indexOf(q) === -1) return false;
      return true;
    });
    const shown = promptFiltered.slice(0, promptState.shown);
    list.innerHTML = shown.map((p, i) => promptCard(p, i)).join("") ||
      `<div class="empty">Nenhum prompt com esses filtros. Tente outra palavra ou limpe os filtros.</div>`;
    if (count) count.textContent = shown.length + " de " + promptFiltered.length + " prompts · " + (D.prompts || []).length + " no total";
    if (more) more.style.display = promptFiltered.length > promptState.shown ? "" : "none";
    list.querySelectorAll("[data-copy-prompt]").forEach(b => b.addEventListener("click", () => {
      const p = promptFiltered[Number(b.dataset.copyPrompt)];
      if (p) copyText(p.prompt, "Prompt copiado! Cole no Gemini gratuito. ✓");
    }));
  }
  // Gerador de prompt: mora dentro de Ferramentas (a seção Prompts saiu
  // da navegação a pedido de Igor; #/prompts redireciona para cá).
  function promptSectionHTML() {
    const subs = subjects();
    const levels = (D.manifest && D.manifest.levels) || [];
    const anoOpts = levels.map(l => `<optgroup label="${esc(l.label)}">${l.years.map(y => `<option value="${esc(y.label + " do " + l.label)}">${esc(y.label)}</option>`).join("")}</optgroup>`).join("");
    return `<section class="pq gerador-prompt" id="gerador-prompt" aria-label="Gerador de prompt com IA gratuita">
      <div class="gp-cab">
        <span class="gp-selo">✦ IA gratuita</span>
        <h2>Gerador de <span class="gp-marcado">prompt</span></h2>
        <p>Três passos e o prompt sai pronto: copie, cole no <b>Gemini gratuito</b> e receba o material da aula — sem pagar nada.</p>
      </div>
      <form id="gen-form" class="gp-form">
        <fieldset class="gp-passo gp-passo-azul">
          <legend><span class="gp-num">1</span> Matéria e ano</legend>
          <div class="gp-grade">
            <label>Matéria
              <select id="gen-materia"><option value="">Todas as disciplinas</option>${subs.map(x => `<option value="${esc(x.name)}">${esc(x.name)}</option>`).join("")}</select></label>
            <label>Ano / série
              <select id="gen-ano"><option value="">Não especificar</option>${anoOpts}</select></label>
          </div>
        </fieldset>
        <fieldset class="gp-passo gp-passo-vermelho">
          <legend><span class="gp-num">2</span> Tema e tipo</legend>
          <div class="gp-grade">
            <label>Tema da aula
              <input id="gen-tema" type="text" placeholder="Ex.: fotossíntese, frações, cordel" autocomplete="off"></label>
            <label>O que você quer
              <select id="gen-tipo">${Object.keys(GEN_TYPES).map(k => `<option value="${k}">${GEN_TYPES[k]}</option>`).join("")}</select></label>
          </div>
        </fieldset>
        <div class="gp-passo gp-passo-verde gp-passo-acao">
          <p class="gp-acao-titulo"><span class="gp-num">3</span> Gerar e copiar</p>
          <button class="pq-btn pq-btn-verde gp-gerar" type="submit">✦ Gerar meu prompt</button>
        </div>
      </form>
      <div id="gen-result" hidden>
        <div class="prompt-card gp-resultado">
          <div class="prompt-seal-row"><span class="prompt-seal">✦ PROMPT PRONTO</span><span class="prompt-free">Gemini gratuito + Flow gratuito</span></div>
          <p class="prompt-text" id="gen-text"></p>
          <div class="prompt-actions">
            <button class="btn btn-yellow btn-sm" id="gen-copy">⧉ Copiar prompt</button>
            <a class="btn btn-green btn-sm" href="https://gemini.google.com" target="_blank" rel="noopener">Abrir Gemini gratuito ↗</a>
          </div>
        </div>
      </div>
      <details class="gp-biblioteca" id="prompt-biblioteca">
        <summary>Prompts prontos do Pack — ver a biblioteca</summary>
        <p class="gp-bib-sub">Os prompts da seção 9 de cada planejamento e dos cadernos de prompts, reunidos. Filtre e copie.</p>
        <div class="filters" id="prompt-cat-filters"></div>
        <div class="prompt-search">
          <input type="search" id="prompt-q" placeholder="Buscar no prompt… ex.: ditado, frações, inclusão" aria-label="Buscar prompt" value="${esc(promptState.q)}">
          <select id="prompt-subject" aria-label="Filtrar por matéria">
            <option value="">Todas as matérias</option>
            ${subs.map(x => `<option value="${esc(x.name)}" ${promptState.subject === x.name ? "selected" : ""}>${esc(x.name)}</option>`).join("")}
          </select>
        </div>
        <p class="search-meta" id="prompt-count">Carregando prompts…</p>
        <div id="prompt-list"></div>
        <p style="text-align:center"><button class="btn btn-outline" id="prompt-more" style="display:none">Ver mais prompts</button></p>
      </details>
    </section>`;
  }
  function bindPrompts() {
    const gf = document.getElementById("gen-form");
    if (gf) gf.addEventListener("submit", e => {
      e.preventDefault();
      const text = buildGeneratedPrompt(
        document.getElementById("gen-tipo").value,
        document.getElementById("gen-ano").value,
        document.getElementById("gen-materia").value,
        document.getElementById("gen-tema").value
      );
      const res = document.getElementById("gen-result");
      document.getElementById("gen-text").textContent = text;
      if (res) res.hidden = false;
      const gc = document.getElementById("gen-copy");
      if (gc) gc.onclick = () => copyText(text, "Prompt copiado! Cole no Gemini gratuito. ✓");
      if (res) res.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    // Biblioteca de prompts prontos: carrega só quando o professor abre.
    const bib = document.getElementById("prompt-biblioteca");
    let bibPronta = false;
    function preparaBiblioteca() {
      if (bibPronta) return;
      bibPronta = true;
      loadPrompts().then(() => {
        const cats = D.promptCats || {};
        const filtros = document.getElementById("prompt-cat-filters");
        if (filtros) {
          filtros.innerHTML = `<button class="filter-btn ${!promptState.cat ? "active" : ""}" data-cat="">Todas</button>` +
            Object.keys(cats).map(k => `<button class="filter-btn ${promptState.cat === k ? "active" : ""}" data-cat="${k}">${esc(cats[k])}</button>`).join("");
          filtros.querySelectorAll(".filter-btn").forEach(b => b.addEventListener("click", () => {
            promptState.cat = b.dataset.cat; promptState.shown = 30;
            filtros.querySelectorAll(".filter-btn").forEach(x => x.classList.toggle("active", x === b));
            renderPromptList();
          }));
        }
        renderPromptList();
      }).catch(() => {
        const c = document.getElementById("prompt-count");
        if (c) c.textContent = "Não consegui carregar os prompts prontos. Verifique a conexão e abra de novo.";
        bibPronta = false;
      });
    }
    if (bib) bib.addEventListener("toggle", () => { if (bib.open) preparaBiblioteca(); });
    const q = document.getElementById("prompt-q");
    if (q) q.addEventListener("input", () => { promptState.q = q.value.trim(); promptState.shown = 30; renderPromptList(); });
    const sEl = document.getElementById("prompt-subject");
    if (sEl) sEl.addEventListener("change", () => { promptState.subject = sEl.value; promptState.shown = 30; renderPromptList(); });
    const more = document.getElementById("prompt-more");
    if (more) more.addEventListener("click", () => { promptState.shown += 60; renderPromptList(); });
  }

  // ---------- ENEM ----------
  const ENEM_THEMES = [
    { year: 2026, theme: "A valorização do Sistema Único de Saúde (SUS) como direito universal", abordagem: "Tese: o SUS é o maior sistema público de saúde do mundo e garante atendimento gratuito a todos, mas sofre com subfinanciamento e falta de profissionais. Repertório: a Constituição de 1988, art. 196 — saúde como direito de todos e dever do Estado — e a Lei 8.080/1990, que regula o SUS. Proposta: ampliar o financiamento e fortalecer a atenção básica, com mais equipes de saúde da família e redução das filas." },
    { year: 2025, theme: "Perspectivas acerca do envelhecimento na sociedade brasileira", abordagem: "Tese: o Brasil envelhece rápido e a sociedade ainda trata o idoso como peso, não como sujeito de direitos. Repertório: o Estatuto da Pessoa Idosa (Lei 10.741/2003) e os dados do IBGE — 10,9% da população com 65 anos ou mais em 2022. Proposta: políticas de envelhecimento ativo com Estado, família e sociedade, como centros de convivência e acessibilidade." },
    { year: 2024, theme: "Desafios para a valorização da herança africana no Brasil", abordagem: "Tese: a herança africana formou a cultura, a língua e a religiosidade do Brasil, mas ainda é pouco reconhecida. Repertório: a Lei 10.639/2003, que tornou obrigatório o ensino de história e cultura afro-brasileira; o samba e o candomblé como patrimônios. Proposta: ampliar a aplicação da lei nas escolas, com formação de professores e acervos sobre história africana." },
    { year: 2023, theme: "Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil", abordagem: "Tese: o cuidado sustenta a vida e a economia, mas é invisível porque é feito sobretudo por mulheres, sem remuneração. Repertório: a Constituição de 1988 (igualdade entre os gêneros) e os dados do IBGE sobre o tempo que as mulheres gastam em afazeres domésticos. Proposta: políticas de remuneração e divisão do cuidado, como creches públicas e licença parental compartilhada." },
    { year: 2022, theme: "Desafios para a valorização de comunidades e povos tradicionais no Brasil", abordagem: "Tese: povos indígenas, quilombolas e ribeirinhos guardam saberes e territórios essenciais, mas vivem sob ameaça. Repertório: a Constituição de 1988 (direitos territoriais) e a demarcação de terras indígenas. Proposta: acelerar a demarcação e garantir saúde e educação diferenciadas nas comunidades." },
    { year: 2021, theme: "Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil", abordagem: "Tese: sem registro civil, a pessoa não existe oficialmente e fica fora de direitos básicos. Repertório: a certidão de nascimento como porta de entrada da cidadania; o sub-registro no Brasil. Proposta: mutirões de registro e busca ativa em maternidades e comunidades isoladas." },
    { year: 2020, theme: "O estigma associado às doenças mentais na sociedade brasileira", abordagem: "Tese: o estigma afasta quem sofre de transtornos mentais do tratamento e do convívio. Repertório: a Reforma Psiquiátrica brasileira e a Lei 10.216/2001; campanhas como o Janeiro Branco. Proposta: ampliar os CAPS e levar educação sobre saúde mental às escolas." },
    { year: 2019, theme: "Democratização do acesso ao cinema no Brasil", abordagem: "Tese: o cinema é cultura e direito, mas salas e produções se concentram nas grandes cidades. Repertório: a Lei 13.006/2014 (exibição de filmes nacionais nas escolas) e o papel do cinema na formação crítica. Proposta: cineclubes e mostras gratuitas em escolas e espaços públicos do interior." },
    { year: 2018, theme: "Manipulação do comportamento do usuário pelo controle de dados na internet", abordagem: "Tese: plataformas usam dados pessoais para prever e influenciar o comportamento do usuário. Repertório: a Lei Geral de Proteção de Dados (LGPD, 2018) e o debate sobre o 'capitalismo de vigilância'. Proposta: educação digital nas escolas e fiscalização do uso de dados." },
    { year: 2017, theme: "Desafios para a formação educacional de surdos no Brasil", abordagem: "Tese: surdos têm direito à educação em Libras, mas faltam escolas bilíngues e intérpretes. Repertório: a Lei 10.436/2002, que reconhece a Libras como meio legal de comunicação. Proposta: ampliar escolas bilíngues e a formação de professores e intérpretes de Libras." },
    { year: 2016, theme: "Caminhos para combater a intolerância religiosa no Brasil", abordagem: "Tese: a intolerância religiosa fere a liberdade de crença garantida pela Constituição. Repertório: o art. 5º da Constituição (liberdade de consciência e de crença) e os casos de violência contra terreiros. Proposta: campanhas de respeito à diversidade religiosa e punição aos crimes de intolerância." },
    { year: 2015, theme: "A persistência da violência contra a mulher na sociedade brasileira", abordagem: "Tese: a violência contra a mulher persiste porque o machismo ainda é tolerado. Repertório: a Lei Maria da Penha (2006) e a Lei do Feminicídio (2015). Proposta: fortalecer a rede de proteção (delegacias da mulher, casas-abrigo) e a educação para a igualdade de gênero." }
  ];
  const ENEM_TREINO = [
    { n: 1, theme: "Desafios para a inclusão digital de idosos no Brasil", t1: "Para muitos idosos, o telefone celular é a ponte para a família, o banco e o médico. Mas letras pequenas, senhas que mudam o tempo todo e golpes cada vez mais convincentes transformam essa ponte em um obstáculo — e a exclusão digital vira exclusão social.", t2: "O Estatuto da Pessoa Idosa garante o direito ao respeito, à dignidade e à participação na vida comunitária. Garantir esses direitos hoje passa também por garantir o acesso às tecnologias que organizam a vida cotidiana.", estrutura: "1) Introdução: apresente o problema e sua tese — a exclusão digital isola o idoso. 2) Desenvolvimento 1: as barreiras (aparelhos pouco acessíveis, falta de ensino, medo de golpes). 3) Desenvolvimento 2: as consequências (isolamento, dependência, perda de autonomia). 4) Conclusão: proposta de intervenção — cursos gratuitos de tecnologia para idosos, com agentes públicos e materiais em letra grande." },
    { n: 2, theme: "Os impactos do consumo de alimentos ultraprocessados na saúde dos brasileiros", t1: "Biscoitos recheados, refrigerantes, salgadinhos e macarrão instantâneo ocupam cada vez mais espaço no prato dos brasileiros. São baratos, práticos e feitos para viciar — e o preço aparece depois, na saúde.", t2: "O Guia Alimentar para a População Brasileira classifica os alimentos pelo grau de processamento e recomenda que os ultraprocessados sejam evitados, dando preferência a alimentos in natura e minimamente processados.", estrutura: "1) Introdução: apresente o problema e sua tese — o ultraprocessado virou base da alimentação. 2) Desenvolvimento 1: as causas (preço baixo, praticidade, publicidade). 3) Desenvolvimento 2: as consequências (obesidade, diabetes e doenças do coração). 4) Conclusão: proposta de intervenção — rotulagem clara, taxação e alimentação saudável nas escolas." },
    { n: 3, theme: "Desafios para a preservação das línguas indígenas no Brasil", t1: "Centenas de línguas indígenas são faladas no Brasil, e muitas delas têm poucos falantes, quase sempre idosos. Quando uma língua some, some junto um modo inteiro de ver o mundo.", t2: "A Constituição de 1988 reconhece aos povos indígenas o direito de manter suas línguas, costumes e tradições, e garante o ensino fundamental também na língua materna indígena.", estrutura: "1) Introdução: apresente o problema e sua tese — cada língua que some é uma perda cultural. 2) Desenvolvimento 1: as causas (falta de registro e de ensino, pressão do português). 3) Desenvolvimento 2: as consequências (perda de saberes tradicionais e de identidade). 4) Conclusão: proposta de intervenção — escolas indígenas bilíngues, registro das línguas e produção de materiais didáticos." }
  ];
  const ENEM_QUIZ = [
    { area: "Linguagens", q: "Leia o texto:\n\n“Dona Lúcia sai de casa duas horas antes da consulta. Não é exagero: é que o ônibus 'passa quando quer', como ela diz, rindo — um riso que não esconde o cansaço. Quando o ônibus atrasa, ela perde a consulta. Quando perde a consulta, espera meses por outra.”\n\nA fala da personagem revela, principalmente:", opts: ["a satisfação com o transporte público da cidade.", "a naturalização da precariedade do transporte público.", "o desinteresse da personagem pela própria saúde.", "a preferência da personagem por consultas particulares.", "a pontualidade do transporte coletivo."], answer: 1, why: "O riso de dona Lúcia não é de satisfação: ela trata o atraso como algo normal, esperado. O texto critica a precariedade do transporte, que faz a personagem perder consultas." },
    { area: "Linguagens · Inglês", q: "Read the text:\n\n“In many Brazilian cities, community libraries run by volunteers do much more than lend books: they organize reading circles, help children with homework and offer a safe place to study after school.”\n\nAccording to the text, community libraries:", opts: ["only lend books to registered members.", "charge a monthly fee for their activities.", "offer reading circles, homework help and a study space.", "replace public schools in the neighborhoods.", "work only during school holidays."], answer: 2, why: "O texto diz que as bibliotecas fazem 'much more than lend books' e lista: círculos de leitura, ajuda com a lição de casa e um lugar seguro para estudar." },
    { area: "Matemática", q: "Uma receita de bolo para 8 pessoas usa 400 g de farinha. Para preparar a mesma receita para 20 pessoas, mantendo a proporção, serão necessários:", opts: ["800 g de farinha.", "1 kg de farinha.", "1,2 kg de farinha.", "1,5 kg de farinha.", "2 kg de farinha."], answer: 1, why: "400 g ÷ 8 pessoas = 50 g por pessoa. Para 20 pessoas: 20 × 50 g = 1.000 g, ou seja, 1 kg." },
    { area: "Matemática", q: "As notas de cinco alunos em uma prova foram: 6, 7, 8, 8 e 11. A média e a mediana dessas notas são, respectivamente:", opts: ["8 e 8.", "8 e 7.", "7 e 8.", "8,5 e 8.", "7,5 e 8."], answer: 0, why: "Média: (6 + 7 + 8 + 8 + 11) ÷ 5 = 40 ÷ 5 = 8. Mediana: com os valores ordenados (6, 7, 8, 8, 11), o valor central é 8." },
    { area: "Ciências da Natureza · Biologia", q: "Em uma cadeia alimentar, o capim é comido pelo gafanhoto, que é comido pelo sapo, que é comido pela cobra. Se os sapos desaparecerem dessa cadeia, o efeito mais provável é:", opts: ["os gafanhotos diminuírem e as cobras aumentarem.", "os gafanhotos aumentarem e as cobras diminuírem por falta de alimento.", "o capim desaparecer por falta de polinização.", "as cobras passarem a comer capim.", "nada mudar, pois cada espécie vive isolada."], answer: 1, why: "Sem o predador (sapo), a população de gafanhotos cresce; sem sua presa, as cobras ficam sem alimento e diminuem. É o efeito em cascata da cadeia alimentar." },
    { area: "Ciências da Natureza · Física", q: "Para aquecer 1 kg de água de 20 °C até 30 °C, são necessárias, aproximadamente, quantas calorias? (calor específico da água = 1 cal/g·°C)", opts: ["100 cal.", "1.000 cal.", "10.000 cal.", "100.000 cal.", "1.000.000 cal."], answer: 2, why: "Q = m · c · ΔT = 1.000 g × 1 cal/g·°C × 10 °C = 10.000 cal." },
    { area: "Ciências da Natureza · Química", q: "O vinagre usado na cozinha é uma solução de ácido acético em água. O grupo funcional que caracteriza o ácido acético é:", opts: ["a hidroxila (–OH) dos álcoois.", "a carbonila (C=O) das cetonas.", "a carboxila (–COOH).", "o grupo amino (–NH₂).", "o grupo éster (–COO–)."], answer: 2, why: "O ácido acético é CH₃COOH: sua fórmula termina no grupo –COOH, a carboxila, que define os ácidos carboxílicos." },
    { area: "Ciências Humanas · História", q: "No Brasil colonial, a principal atividade econômica do Nordeste durante o século XVI foi:", opts: ["a mineração de ouro.", "o cultivo da cana-de-açúcar nos engenhos.", "o cultivo do café.", "a extração da borracha.", "a criação de gado no sertão."], answer: 1, why: "A economia colonial do Nordeste se organizou em torno dos engenhos de açúcar, com mão de obra escravizada. A mineração é do século XVIII e o café, do século XIX." },
    { area: "Ciências Humanas · Geografia", q: "A urbanização brasileira se intensificou a partir da segunda metade do século XX, principalmente por causa:", opts: ["da mecanização do campo e da industrialização, que empurraram migrantes para as cidades.", "do aumento da natalidade nas áreas rurais.", "da proibição legal da migração interna.", "da expansão do extrativismo vegetal.", "da criação das capitanias hereditárias."], answer: 0, why: "A mecanização reduziu o trabalho no campo e as indústrias atraíram trabalhadores para as cidades — o êxodo rural que acelerou a urbanização." },
    { area: "Ciências Humanas · Sociologia", q: "Segundo a Constituição Federal de 1988, a educação é:", opts: ["direito de todos e dever do Estado e da família.", "dever exclusivo do Estado, sem participação da família.", "um privilégio de quem tem emprego formal.", "obrigação apenas das famílias.", "um direito restrito às crianças até 12 anos."], answer: 0, why: "É o art. 205 da Constituição: “A educação, direito de todos e dever do Estado e da família, será promovida e incentivada com a colaboração da sociedade”." }
  ];
  function viewEnem() {
    return `${topbar("enem")}<main class="wrap enem-page">
      <section class="hero enem-hero">
        <div class="enem-formas" aria-hidden="true">
          <span class="enem-circ" style="width:130px;height:130px;background:var(--pq-amarelo);right:-36px;top:-48px"></span>
          <span class="enem-circ" style="width:52px;height:52px;background:var(--pq-azul);right:130px;bottom:-20px"></span>
          <span class="enem-circ" style="width:28px;height:28px;background:var(--pq-verde);right:72px;top:44px"></span>
        </div>
        <div class="hero-text">
        <span class="enem-kicker">Terra do ENEM · reta final</span>
        <h1>ENEM — <em>tudo para o exame</em> num só lugar.</h1>
        <p>Temas de redação, treino, redações nota 1000 de verdade e um simulado interativo para testar o que você já sabe.</p>
        <div class="quick-chips enem-chips">
          <button type="button" class="chip enem-chip-azul" data-scroll="temas">Temas de redação</button>
          <button type="button" class="chip enem-chip-vermelho" data-scroll="treino">Treino de redação</button>
          <button type="button" class="chip enem-chip-amarelo" data-scroll="nota1000">Redações nota 1000</button>
          <button type="button" class="chip enem-chip-verde" data-scroll="simulado">Simulado</button>
          <button type="button" class="chip enem-chip-rosa" data-scroll="o-que-mais-cai">O que mais cai</button>
        </div>
        </div>
      </section>

      <h2 class="section-title" id="temas">Temas de redação — 2015 a 2026</h2>
      <p class="section-sub">Os temas oficiais do Enem, do mais recente ao mais antigo, cada um com uma ideia de como abordar.</p>
      <div class="grid">${ENEM_THEMES.map(t => `<article class="card" id="tema-${t.year}">
        <span class="tag">Enem ${t.year}</span>
        <h3>${esc(t.theme)}</h3>
        <p><b>Como abordar:</b> ${esc(t.abordagem)}</p></article>`).join("")}</div>

      <h2 class="section-title" id="treino">Treino de redação</h2>
      <p class="section-sub">Propostas de treino criadas para praticar — <b>não são temas oficiais de prova</b>. Escreva em até 30 linhas e confira com a checklist das 5 competências.</p>
      ${ENEM_TREINO.map(p => `<div class="card" style="margin-bottom:14px">
        <span class="tag yellow">Proposta de treino ${p.n}</span>
        <h3 style="margin-top:8px">${esc(p.theme)}</h3>
        <p class="x-category">Textos motivadores</p>
        <p><b>Texto I</b> — ${esc(p.t1)}</p>
        <p><b>Texto II</b> — ${esc(p.t2)}</p>
        <p class="x-category">Estrutura sugerida</p>
        <p>${esc(p.estrutura)}</p>
        <p class="x-category">Checklist — as 5 competências do Enem</p>
        <ul class="x-bullets">
          <li><b>Competência 1:</b> norma culta, sem erros graves de gramática e ortografia.</li>
          <li><b>Competência 2:</b> responda ao tema, sem fugir nem tangenciar.</li>
          <li><b>Competência 3:</b> argumentos com repertório (lei, dado, autor, fato histórico).</li>
          <li><b>Competência 4:</b> conectivos ligando as partes do texto.</li>
          <li><b>Competência 5:</b> proposta com agente, ação, meio e finalidade, respeitando os direitos humanos.</li>
        </ul></div>`).join("")}

      <h2 class="section-title" id="nota1000">Redações nota 1000 — de verdade</h2>
      <p class="section-sub">Textos que tiraram nota máxima no Enem 2023, publicados pelo Inep na Cartilha do Participante 2024. Leia, repare na estrutura e copie o método — não o texto.</p>
      <div class="x-box-objective"><b>Como é uma redação nota 1000?</b> São 5 competências, cada uma valendo 200 pontos: (1) domínio da escrita formal; (2) compreensão da proposta e repertório; (3) seleção e organização dos argumentos; (4) coesão — os conectivos; (5) proposta de intervenção respeitando os direitos humanos. Nota 1000 é 200 em todas as cinco.</div>

      <div class="card" style="margin-bottom:14px">
        <span class="tag green">Nota 1000 · Enem 2023</span>
        <h3 style="margin-top:8px">Amanda Teixeira Zampiris</h3>
        <p>Tema: “Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil”. Fonte: Inep, <i>A redação no Enem 2024: cartilha do participante</i> (CC BY-NC).</p>
        <details class="enem-details"><summary>Ler a redação completa</summary>
        <div class="enem-essay" style="margin-top:10px">
        <p>Na obra intitulada “Brasil, País do Futuro”, Stefan Zweig, autor austríaco, em sua visita ao Brasil, defendeu a ideia de que o país estava destinado a ser um dos mais importantes países do mundo no futuro. No entanto, 80 anos depois, as previsões do autor ainda não se concretizaram e os desafios para enfrentar a invisibilidade do trabalho de cuidado — realizado por mulheres — são entraves para isso. Observa-se, assim, que isso ocorre porque a negligência governamental e a permanência histórica impedem a resolução da questão.</p>
        <p>Sob este viés, é preciso atentar para a omissão estatal presente nessa problemática. Nessa perspectiva, o pensador Thomas Hobbes afirma que o Estado é responsável por garantir o bem-estar da população. Entretanto, isso não ocorre no Brasil, pois a falta de atuação das autoridades corrobora a permanência do trabalho de cuidado não remunerado e mal pago realizado, principalmente, por mulheres — que inclui cuidar de crianças e idosos, bem como os afazeres domésticos —, visto que o Governo não tem cumprido seu papel no sentido de assegurar os direitos básicos a esse grupo social, como o direito a um salário digno. Assim, as funções sociais e estatais são descumpridas, agravando o problema.</p>
        <p>Outrossim, a permanência histórica é fator importante como constituinte desse imbróglio. Nesse sentido, consoante ao pensamento do antropólogo Claude Lévi-Strauss, só é possível compreender adequadamente as ações coletivas por meio do entendimento dos eventos históricos. Desse modo, a questão da invisibilidade do trabalho de cuidado feito por mulheres majoritariamente pobres e vítimas de discriminação de gênero, mesmo que fortemente presente no século XXI, apresenta raízes indissociáveis à história brasileira — que foi marcada pelo machismo e pelo patriarcado —, uma vez que as atividades domésticas não pagas ainda são delegadas às pessoas do sexo feminino de forma quase que exclusiva.</p>
        <p>Faz-se necessário, portanto, que meios sejam criados para intervir nesse óbice. Logo, o Governo Federal — órgão responsável pela administração federal em todo território nacional — deve estabelecer políticas públicas que garantam a remuneração e a valorização do trabalho de cuidado, por meio da utilização de verbas governamentais para o pagamento de salários. Tal ação deve ser realizada com a finalidade de mitigar a invisibilidade dos afazeres domésticos realizados pela mulher na sociedade brasileira e, consequentemente, combater as raízes históricas presentes nessa questão. Dessarte, o Brasil poderá se tornar um “País do Futuro”, como defendido por Stefan Zweig.</p>
        <p style="color:var(--muted);font-size:13.5px">Texto reproduzido como o Inep publicou, com os desvios da participante.</p>
        </div></details>
        <p style="margin-top:12px"><b>O que a banca destacou:</b> excelente domínio da escrita formal e do texto dissertativo-argumentativo; projeto de texto com duas causas (omissão estatal e permanência histórica) e proposta de intervenção econômica completa; um único desvio apontado, de regência (“consoante ao”).</p>
      </div>

      <div class="card" style="margin-bottom:14px">
        <span class="tag green">Nota 1000 · Enem 2023</span>
        <h3 style="margin-top:8px">Lucas Malta de Carvalho</h3>
        <p>Tema: “Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil”. Fonte: Inep, <i>A redação no Enem 2024: cartilha do participante</i> (CC BY-NC).</p>
        <details class="enem-details"><summary>Ler a redação completa</summary>
        <div class="enem-essay" style="margin-top:10px">
        <p>A Constituição Federal de 1988, documento jurídico mais importante do país, garante o trabalho remunerado e a dignidade humana como direitos de todo cidadão brasileiro, além de estabelecer a igualdade entre os gêneros masculino e feminino na sociedade. Entretanto, nota-se que tal prerrogativa não tem se reverberado na prática, visto que ainda há uma invisibilidade do trabalho de cuidado realizado pela mulher no Brasil, o qual, muitas vezes, não apresenta retorno financeiro. Portanto, faz-se necessária a análise dos principais fatores que contribuem para esse triste cenário: o machismo e o descaso estatal.</p>
        <p>Em primeira análise, é importante destacar que a mulher ocupa uma posição subjugada na sociedade brasileira desde o período colonial, sendo encarregada dos afazeres domésticos e dos cuidados familiares. A partir desse contexto, após anos de inferiorização, as mulheres conquistaram diversos direitos sociopolíticos, como o direito ao voto e o trabalho remunerado. Todavia, mesmo com essas conquistas, ainda é notável que existe um machismo estrutural na sociedade contemporânea, já que, segundo o IBGE, as mulheres gastam o dobro de tempo com tarefas de cuidado, quando comparadas aos homens. Nesse sentido, por ser uma tradição enraizada na sociedade, o trabalho de cuidado realizado pela população feminina é ignorado por grande parte das pessoas.</p>
        <p>Ademais, é imperioso ressaltar que a invisibilidade e a desvalorização desse tipo de trabalho resultam, em alguns casos, na falta de remuneração, o que contraria o direito estabelecido na Constituição. De acordo com o filósofo Nicolau Maquiavel, o principal objetivo do governante é a manutenção do poder, deixando em segundo plano a busca pelo bem comum. Assim, é evidente que o Estado não se preocupa com a garantia dos direitos das mulheres, o que reflete na ausência de políticas públicas que assegurem uma remuneração digna àquelas que trabalham. Dessa forma, as mulheres se encontram desamparadas, ao mesmo tempo, pela sociedade e pelo governo.</p>
        <p>Portanto, é necessário promover ações concretas, as quais alterem o quadro de invisibilidade do trabalho de cuidado realizado pela população feminina. Logo, cabe às emissoras de TV, as quais são grandes formadoras de opinião da sociedade, realizar campanhas sobre a importância de lutar contra o machismo, por meio de anúncios publicitários, a fim de desconstruir ideias de subjugação presentes no Brasil contemporâneo. Além disso, o Governo Federal deve fiscalizar as relações de trabalho para garantir a remuneração feminina.</p>
        <p style="color:var(--muted);font-size:13.5px">Texto reproduzido como o Inep publicou, com os desvios do participante.</p>
        </div></details>
        <p style="margin-top:12px"><b>O que a banca destacou:</b> domínio da escrita e da estrutura dissertativo-argumentativa; duas causas (machismo e descaso estatal) e duas propostas (campanhas na mídia e fiscalização do trabalho); pequenos desvios apontados (“se reverberar” e “Período Colonial” com maiúscula).</p>
      </div>

      <h2 class="section-title" id="simulado">Simulado interativo</h2>
      <p class="section-sub">10 questões de treino no estilo Enem — <b>não são questões oficiais de prova</b>. Toque numa alternativa e veja na hora se acertou, com explicação. No fim, sua pontuação.</p>
      <div id="enem-quiz">
        <p class="quiz-progress" id="quiz-progress">Respondidas: 0 de 10</p>
        <div class="quiz-bar"><div class="quiz-bar-fill" id="quiz-bar-fill"></div></div>
        ${ENEM_QUIZ.map((item, qi) => `<div class="x-question" data-qbox="${qi}">
          <p class="x-q-text"><span class="x-q-num">${qi + 1}</span> <span class="x-q-points">${esc(item.area)}</span><br>${esc(item.q).replace(/\n/g, "<br>")}</p>
          <div class="x-options">${item.opts.map((opt, oi) => `<button type="button" class="quiz-option" data-q="${qi}" data-opt="${oi}"><b>${"ABCDE"[oi]})</b> ${esc(opt)}</button>`).join("")}</div>
          <div class="quiz-feedback"></div>
        </div>`).join("")}
        <div class="quiz-result" id="quiz-result"></div>
      </div>
      <p style="margin-top:14px">Quer treinar com provas de verdade? <a href="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos" target="_blank" rel="noopener">Baixe as provas e gabaritos oficiais do Inep →</a></p>

      ${window.PACK_VIEWS && PACK_VIEWS.enemTreino ? PACK_VIEWS.enemTreino.view(new URLSearchParams()) : ""}

      <h2 class="section-title" id="o-que-mais-cai">O que mais cai</h2>
      <p class="section-sub">O assunto mais frequente de cada disciplina, segundo o levantamento Raio-X Enem do SAS Educação, com as provas de 2009 a 2025. O Inep não divulga ranking oficial — os percentuais são calculados dentro de cada disciplina, por isso não servem para comparar uma com a outra.</p>
      <div class="enem-table-wrap"><table class="enem-table">
        <thead><tr><th>Disciplina</th><th>Assunto mais frequente</th><th>% na disciplina</th></tr></thead>
        <tbody>
          <tr><td>Matemática</td><td>Proporcionalidade direta e indireta</td><td>14,8%</td></tr>
          <tr><td>Língua Portuguesa</td><td>Competência leitora</td><td>46,2%</td></tr>
          <tr><td>Inglês</td><td>Estruturas linguísticas e aspectos discursivos em textos</td><td>42,3%</td></tr>
          <tr><td>Biologia</td><td>Desequilíbrio em ecossistemas</td><td>11,6%</td></tr>
          <tr><td>Física</td><td>Calorimetria</td><td>7,5%</td></tr>
          <tr><td>Química</td><td>Funções orgânicas</td><td>6,0%</td></tr>
          <tr><td>História</td><td>Brasil colonial</td><td>9,0%</td></tr>
          <tr><td>Geografia</td><td>Urbanização</td><td>6,8%</td></tr>
          <tr><td>Sociologia</td><td>Direito, cidadania e movimentos sociais</td><td>20,3%</td></tr>
          <tr><td>Filosofia</td><td>Filosofia política</td><td>12,8%</td></tr>
        </tbody>
      </table></div>
      <p style="color:var(--muted);font-size:14px">Dica de priorização: em Matemática, proporcionalidade e estatística, juntas, somam 27,4% das questões da disciplina. Em Língua Portuguesa, quase metade da prova é competência leitora — ler bem vale mais do que decorar regra.</p>
    </main>${footer()}`;
  }
  function bindEnem() {
    if (window.PACK_VIEWS && PACK_VIEWS.enemTreino) PACK_VIEWS.enemTreino.bind(new URLSearchParams());
    document.querySelectorAll("[data-scroll]").forEach(b => b.addEventListener("click", () => {
      const el = document.getElementById(b.dataset.scroll);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    const quiz = document.getElementById("enem-quiz");
    if (!quiz) return;
    let answered = 0, score = 0;
    const total = ENEM_QUIZ.length;
    const prog = document.getElementById("quiz-progress");
    const bar = document.getElementById("quiz-bar-fill");
    const result = document.getElementById("quiz-result");
    function updateProgress() {
      if (prog) prog.textContent = "Respondidas: " + answered + " de " + total;
      if (bar) bar.style.width = (answered / total * 100) + "%";
    }
    quiz.addEventListener("click", e => {
      const btn = e.target.closest(".quiz-option");
      if (!btn || btn.disabled) return;
      const qi = Number(btn.dataset.q);
      const oi = Number(btn.dataset.opt);
      const item = ENEM_QUIZ[qi];
      const box = quiz.querySelector('[data-qbox="' + qi + '"]');
      if (!box || box.dataset.done) return;
      box.dataset.done = "1";
      const options = box.querySelectorAll(".quiz-option");
      options.forEach(o => { o.disabled = true; });
      const correct = options[item.answer];
      if (oi === item.answer) { btn.classList.add("quiz-correct"); score++; }
      else { btn.classList.add("quiz-wrong"); if (correct) correct.classList.add("quiz-correct"); }
      const fb = box.querySelector(".quiz-feedback");
      if (fb) {
        fb.innerHTML = (oi === item.answer ? "<b>✓ Correto!</b> " : "<b>✕ Resposta certa: " + "ABCDE"[item.answer] + ".</b> ") + esc(item.why);
        fb.classList.add("show");
      }
      answered++;
      updateProgress();
      if (answered === total) {
        const msg = score === total ? "Perfeito! Você acertou todas — está pronto para o Enem." : score >= 7 ? "Muito bem! Revise as explicações das que errou e refaça." : score >= 4 ? "Bom começo! Leia as explicações e tente de novo para fixar." : "Recomece com calma: leia cada explicação e refaça o simulado.";
        result.innerHTML = "<h3>Sua pontuação: " + score + " de " + total + "</h3><p>" + msg + "</p><p><button type=\"button\" class=\"btn btn-green\" id=\"quiz-redo\">Refazer o simulado</button></p>";
        result.classList.add("show");
        const redo = document.getElementById("quiz-redo");
        if (redo) redo.addEventListener("click", () => { render(); const q = document.getElementById("simulado"); if (q) q.scrollIntoView(); });
        result.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
    updateProgress();
  }
  function viewNotFound() {
    return `${topbar()}<main class="wrap"><div class="empty"><h2 style="margin-top:0">Página não encontrada</h2>
      <p>O link pode ter mudado. Volte ao início e busque de novo.</p>
      <p><a class="btn btn-green btn-sm" href="#/">Voltar ao início</a></p></div></main>${footer()}`;
  }
  function viewError(msg) {
    return `${topbar()}<main class="wrap"><div class="empty"><h2 style="margin-top:0">Ops, algo falhou</h2>
      <p>${esc(msg)}</p><p><a class="btn btn-green btn-sm" href="#/">Voltar ao início</a></p></div></main>${footer()}`;
  }
  function viewLoading(msg) {
    return `${topbar()}<main class="wrap"><div class="empty"><div class="spinner" aria-hidden="true"></div><p>${esc(msg || "Carregando…")}</p></div></main>${footer()}`;
  }

  // ---------- roteador ----------
  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    const [path, query] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    return { parts, query: new URLSearchParams(query || "") };
  }
  async function render() {
    setMateria(null);
    if (window.PackParque) PackParque.pararFerramentas();
    // Link de recuperação de senha do e-mail: abre a tela de
    // definir nova senha antes de qualquer outra coisa.
    if (PackAuth.recoveryError && PackAuth.recoveryError()) {
      try { history.replaceState(null, "", location.pathname + location.search + "#/login"); } catch (e) {}
      app.innerHTML = viewLogin(); bindLogin();
      const errEl = document.getElementById("reset-err");
      if (errEl) { errEl.textContent = "Esse link de acesso expirou ou já foi usado — acontece. Peça outro aqui embaixo com o e-mail da compra e ele chega em instantes."; errEl.classList.add("show"); }
      const re = document.getElementById("reset-email"); if (re) re.focus();
      window.scrollTo(0, 0); return;
    }
    const recovery = PackAuth.recoveryTokens();
    if (recovery) {
      app.innerHTML = viewSetPassword(); bindSetPassword(recovery); window.scrollTo(0, 0); return;
    }
    let logged = PackAuth.isLoggedIn();
    if (!logged) logged = await PackAuth.ensureSession();
    if (!logged) {
      const pretendido = location.hash || "#/";
      if (pretendido !== "#/" && pretendido !== "#/login") {
        try { sessionStorage.setItem("pack-destino", pretendido); } catch (e) {}
      }
      app.innerHTML = viewLogin(); bindLogin(); window.scrollTo(0, 0); return;
    }
    // Sessão válida no navegador: confere no servidor em segundo
    // plano (conta banida derruba o login sem travar a tela).
    if (!render._ultimaValidacao || Date.now() - render._ultimaValidacao > 60000) {
      render._ultimaValidacao = Date.now();
      PackAuth.validateSession().then(function (ok) {
        if (!ok && PackAuth.isLoggedIn() === false) render();
      }).catch(function () {});
    }
    // Os dados iniciais (manifest/busca/extras) carregam aqui —
    // no modo trancado (fase 2) só depois do login.
    if (!PackData.ready()) {
      app.innerHTML = viewLoading(); bindChrome();
      try { await PackData.boot(); }
      catch (e) {
        app.innerHTML = `${topbar()}<main class="wrap"><div class="empty"><p>Não consegui carregar os planejamentos.</p><p><button class="btn btn-green" id="retry-load">Tentar de novo</button></p></div></main>${footer()}`;
        const b = document.getElementById("retry-load");
        if (b) b.addEventListener("click", function () { render(); });
        return;
      }
    }
    const { parts, query } = parseHash();
    // Paleta por matéria: rotas de matéria/volume/aula usam a cor da matéria;
    // home, busca, prompts, extras e ENEM mantêm o índigo da marca.
    if (parts[0] === "materia") setMateria(parts[1]);
    else if (parts[0] === "volume" || parts[0] === "aula") { const _m = volById(parts[1]); setMateria(_m && _m.subjectSlug); }
    else setMateria(null);
    let html;
    if (parts.length === 0) { app.innerHTML = viewHome(); bindHome(); bindChrome(); window.scrollTo(0, 0); return; }
    const [r, a, b] = parts;
    if (r === "login") { location.hash = "#/"; return; }
    if (r === "nivel") { app.innerHTML = viewNivel(a); bindChrome(); window.scrollTo(0, 0); return; }
    if (r === "materias") { app.innerHTML = viewMaterias(); bindMaterias(); bindChrome(); window.scrollTo(0, 0); return; }
    if (r === "materia") { app.innerHTML = viewMateria(a); bindChrome(); window.scrollTo(0, 0); return; }
    if (r === "prompts") { location.hash = "#/ferramentas?prompt=1"; return; }
    if (r === "ano") { app.innerHTML = viewAno(a, b); bindChrome(); window.scrollTo(0, 0); return; }
    if (r === "volume" || r === "aula") {
      app.innerHTML = viewLoading(); bindChrome();
      const h0 = location.hash;
      (r === "volume" ? viewVolume(a) : viewAula(a, b)).then(h => {
        if (location.hash !== h0) return;
        app.innerHTML = h; bindChrome(); window.scrollTo(0, 0);
      });
      return;
    }
    if (r === "extras") { app.innerHTML = viewExtras(query.get("kind") || ""); bindExtras(); bindChrome(); window.scrollTo(0, 0); return; }
    if (r === "extra") { app.innerHTML = viewExtra(a); bindExtra(a); bindChrome(); window.scrollTo(0, 0); return; }
    if (r === "busca") {
      if (!D.searchIndex) {
        app.innerHTML = viewLoading("Carregando o índice de busca (3.560 planejamentos) — na primeira vez pode demorar um pouco no 4G. Depois fica rápido."); bindChrome();
        const h0 = location.hash;
        PackData.loadSearch().then(() => { if (location.hash === h0) render(); })
          .catch(() => { if (location.hash === h0) { app.innerHTML = viewError("Não consegui carregar o índice de busca. Confira a conexão e tente de novo."); bindChrome(); } });
        return;
      }
      app.innerHTML = viewBusca(query.get("q") || "", query); bindBusca(); bindChrome(); window.scrollTo(0, 0); return;
    }
    if (r === "enem") {
      app.innerHTML = viewEnem(); bindEnem(); bindChrome();
      if (a === "tema" && b) { const el = document.getElementById("tema-" + b); if (el) el.scrollIntoView(); else window.scrollTo(0, 0); }
      else window.scrollTo(0, 0);
      return;
    }
    if (window.PACK_VIEWS && (r === "sequencias" || r === "sequencia" || r === "avaliacao" || r === "gestao" || r === "turmas" || r === "imprimiveis" || r === "plano-bimestre" || r === "colecao")) {
      const nome = r === "sequencia" ? "sequencias" : r === "plano-bimestre" ? "planoBimestre" : r === "colecao" ? "colecoes" : r;
      const mod = PACK_VIEWS[nome];
      if (mod) {
        app.innerHTML = topbar(r === "imprimiveis" || r === "plano-bimestre" ? "ferramentas" : r === "colecao" ? "materias" : nome) + '<main class="wrap">' + mod.view(query, (r === "sequencia" || r === "colecao") ? a : undefined, r === "colecao" ? b : undefined) + "</main>" + footer();
        mod.bind(query, (r === "sequencia" || r === "colecao") ? a : undefined);
        bindChrome(); window.scrollTo(0, 0); return;
      }
    }
    if (window.PackParque && (r === "dinamicas" || r === "biblioteca" || r === "texto" || r === "ferramentas")) {
      if (r === "dinamicas") { app.innerHTML = topbar("dinamicas") + '<main class="wrap">' + PackParque.viewDinamicas(query) + "</main>" + footer(); PackParque.bindDinamicas(query); }
      else if (r === "biblioteca") { app.innerHTML = topbar("biblioteca") + '<main class="wrap">' + PackParque.viewBiblioteca(query) + "</main>" + footer(); PackParque.bindBiblioteca(query); }
      else if (r === "texto") { app.innerHTML = topbar("biblioteca") + '<main class="wrap">' + PackParque.viewTexto(a) + "</main>" + footer(); PackParque.bindTexto(a); }
      else {
        app.innerHTML = topbar("ferramentas") + '<main class="wrap">' + PackParque.viewFerramentas() + promptSectionHTML() + "</main>" + footer();
        PackParque.bindFerramentas(); bindPrompts();
        bindChrome();
        if (query.get("prompt")) {
          const alvo = document.getElementById("gerador-prompt");
          if (alvo) { alvo.scrollIntoView(); return; }
        }
        window.scrollTo(0, 0); return;
      }
      bindChrome(); window.scrollTo(0, 0); return;
    }
    app.innerHTML = viewNotFound(); bindChrome(); window.scrollTo(0, 0);
  }
  const scrollPos = {};
  let ultimoHash = location.hash || "#/";
  window.addEventListener("scroll", () => { scrollPos[ultimoHash] = window.scrollY; }, { passive: true });
  const renderOriginal = render;
  render = async function () {
    const destino = location.hash || "#/";
    const voltar = destino !== ultimoHash && scrollPos[destino] != null;
    ultimoHash = destino;
    await renderOriginal();
    const { parts } = parseHash();
    const h1 = app.querySelector("h1");
    const h1txt = h1 ? h1.textContent.trim().replace(/\s+/g, " ").slice(0, 60) : "";
    const TITULOS = {
      "": "App Professor Cansado — Hoje na sua sala",
      dinamicas: "Dinâmicas · App Professor Cansado",
      biblioteca: "Biblioteca Viva · App Professor Cansado",
      ferramentas: "Ferramentas da Sala · App Professor Cansado",
      materias: "Pack de Planejamentos · App Professor Cansado",
      extras: "Materiais extras · App Professor Cansado",
      enem: "ENEM · App Professor Cansado",
      sequencias: "Minha Semana Resolvida · App Professor Cansado",
      sequencia: "Sequência pronta · App Professor Cansado",
      colecao: "Coleção especial · App Professor Cansado",
      avaliacao: "Avaliação sem Sofrimento · App Professor Cansado",
      gestao: "Gestão de Turma · App Professor Cansado",
      turmas: "Minhas Turmas · App Professor Cansado",
      busca: "Buscar · App Professor Cansado",
      login: "Entrar · App Professor Cansado"
    };
    document.title = app.querySelector(".login-screen") ? "Entrar · App Professor Cansado"
      : TITULOS[parts[0] || ""] ||
      (h1txt ? h1txt + " · App Professor Cansado" : "App Professor Cansado");
    app.classList.remove("tela-entra"); void app.offsetWidth; app.classList.add("tela-entra");
    if (voltar) requestAnimationFrame(() => window.scrollTo(0, scrollPos[destino]));
  };
  window.addEventListener("hashchange", render);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
