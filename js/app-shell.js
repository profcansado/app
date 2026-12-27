// App Professor Cansado — camada de app: splash, PWA/instalar,
// busca instantânea e modo projetor. Não toca em auth nem em dados:
// só lê o que já está carregado (PackParque / índice de busca).
(function () {
  "use strict";
  const reduzMovimento = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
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
  function vibrar(ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 10); } catch (e) {} }

  // ---------- splash: breve, some sozinha, nunca trava ----------
  function fecharSplash() {
    const s = document.getElementById("app-splash");
    if (!s || s.classList.contains("saiu")) return;
    s.classList.add("saiu");
    setTimeout(() => { if (s.parentNode) s.parentNode.removeChild(s); }, 450);
  }
  (function splash() {
    const s = document.getElementById("app-splash");
    if (!s) return;
    s.addEventListener("click", fecharSplash);
    // teto duro: mesmo se algo demorar, a splash sai e o app aparece
    setTimeout(fecharSplash, reduzMovimento() ? 250 : 1100);
    if (document.readyState === "complete") setTimeout(fecharSplash, reduzMovimento() ? 60 : 650);
    else window.addEventListener("load", () => setTimeout(fecharSplash, reduzMovimento() ? 60 : 650));
  })();

  // ---------- PWA: service worker + instalar ----------
  let promptInstalar = null;
  const LS_INSTALAR_DISPENSADO = "app-instalar-dispensado";
  function jaInstalado() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
  }
  function ehIOS() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent || "") ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  if ("serviceWorker" in navigator &&
      (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    // Se já havia um SW controlando e um NOVO assume (atualização
    // publicada), recarrega uma vez para a tela aberta virar a versão
    // nova — sem depender de fechar/abrir o app. Na 1ª instalação
    // (sem controlador anterior) não recarrega.
    const tinhaControlador = !!navigator.serviceWorker.controller;
    let recarregando = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!tinhaControlador || recarregando) return;
      try {
        const ultima = +sessionStorage.getItem("app-sw-reload") || 0;
        if (Date.now() - ultima < 60000) return; // trava anti-loop
        sessionStorage.setItem("app-sw-reload", String(Date.now()));
      } catch (e) {}
      recarregando = true;
      toast("App atualizado! Recarregando… ✨");
      setTimeout(() => location.reload(), 350);
    });
    window.addEventListener("load", () => {
      // updateViaCache:"none" — o sw.js nunca vem do cache HTTP,
      // então uma versão nova é detectada na hora.
      navigator.serviceWorker.register("sw.js", { scope: "./", updateViaCache: "none" }).then((reg) => {
        const checar = () => { reg.update().catch(() => {}); };
        checar();
        // PWA retomado da tela inicial não recarrega a página:
        // checa atualização ao voltar para o app e ao reconectar.
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") checar();
        });
        window.addEventListener("online", checar);
      }).catch(() => { /* sem SW o app continua funcionando igual */ });
    });
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    promptInstalar = e;
    document.querySelectorAll(".btn-instalar").forEach((b) => b.classList.add("pode"));
    montarDicaInstalar();
  });
  window.addEventListener("appinstalled", () => {
    promptInstalar = null;
    document.querySelectorAll(".btn-instalar,.instalar-dica").forEach((el) => el.remove());
    toast("App Professor Cansado instalado! 🎉 Ele está na sua tela inicial.");
  });

  function instalar() {
    if (jaInstalado()) { toast("Você já está usando o app instalado. 🎉"); return; }
    if (promptInstalar) {
      promptInstalar.prompt();
      promptInstalar.userChoice.then((r) => {
        if (r && r.outcome === "accepted") toast("Instalando… ele aparece na tela inicial já já.");
        promptInstalar = null;
      }).catch(() => {});
      return;
    }
    if (ehIOS()) {
      toast("No iPhone/iPad: toque em Compartilhar e depois em “Adicionar à Tela de Início”.");
      return;
    }
    toast("No menu do navegador, escolha “Instalar app” ou “Adicionar à tela inicial”.");
  }

  // Dica discreta na home (sem popup): só se dá para instalar,
  // não está instalado e a pessoa não dispensou antes.
  function montarDicaInstalar() {
    const alvo = document.getElementById("instalar-dica");
    if (!alvo || alvo.dataset.pronto) return;
    if (jaInstalado()) return;
    try { if (localStorage.getItem(LS_INSTALAR_DISPENSADO) === "1") return; } catch (e) {}
    if (!promptInstalar && !ehIOS()) return;
    alvo.dataset.pronto = "1";
    alvo.innerHTML = `<div class="instalar-dica" role="note">
      <span class="instalar-icone" aria-hidden="true">P</span>
      <span><b>Leve o app para a tela inicial</b>
      <p>${ehIOS() && !promptInstalar
        ? "Toque em Compartilhar → “Adicionar à Tela de Início” e abra como um app de verdade, sem caçar o link."
        : "Instale e abra como um app de verdade: ícone na tela inicial, tela cheia e abertura rápida."}</p></span>
      <span class="instalar-acoes">
        ${promptInstalar ? `<button type="button" class="pq-btn pq-btn-amarelo" id="instalar-agora">Instalar</button>` : ""}
        <button type="button" class="instalar-x" id="instalar-dispensar" aria-label="Agora não">✕</button>
      </span></div>`;
    const agora = document.getElementById("instalar-agora");
    if (agora) agora.addEventListener("click", instalar);
    const x = document.getElementById("instalar-dispensar");
    if (x) x.addEventListener("click", () => {
      try { localStorage.setItem(LS_INSTALAR_DISPENSADO, "1"); } catch (e) {}
      alvo.innerHTML = "";
    });
  }

  // ---------- busca instantânea ----------
  // Ao focar numa caixa de busca, o índice de planejamentos carrega
  // (uma vez) e os resultados aparecem enquanto digita: aula,
  // dinâmica e texto juntos. Enter continua levando à busca completa.
  function buscarAulas(q) {
    const idx = (window.PACK_DATA && PACK_DATA.searchIndex) || null;
    if (!idx) return null; // ainda carregando
    const raiz = (w) => w.replace(/oes$/, "ao").replace(/es$/, "").replace(/s$/, "");
    const palavras = norm(q).split(/\s+/).filter((w) => w.length >= 2).map(raiz);
    if (!palavras.length) return [];
    const achados = [];
    for (const it of idx) {
      let pts = 0, ok = true;
      for (const w of palavras) {
        if (norm(it.title).indexOf(w) === 0) pts += 14;
        else if (norm(it.title).indexOf(" " + w) !== -1) pts += 10;
        else if (norm(it.title).indexOf(w) !== -1) pts += 4;
        else if (norm(it.subject).indexOf(w) !== -1) pts += 5;
        else if ((it.text || "").indexOf(w) !== -1) pts += 2;
        else { ok = false; break; }
      }
      if (ok) achados.push({ it, pts });
      if (achados.length > 400) break;
    }
    return achados.sort((a, b) => b.pts - a.pts).slice(0, 5).map((x) => x.it);
  }

  function ligarBuscaViva(form) {
    if (!form || form._buscaViva) return;
    const input = form.querySelector('input[type="search"],input[name="q"]');
    if (!input) return;
    form._buscaViva = true;
    form.classList.add("busca-viva");
    input.removeAttribute("list"); // dropdown próprio substitui o datalist
    const caixa = document.createElement("div");
    caixa.className = "busca-resultados";
    caixa.hidden = true;
    caixa.setAttribute("role", "listbox");
    caixa.setAttribute("aria-label", "Resultados rápidos da busca");
    form.appendChild(caixa);
    let timer = null, carregando = false;

    function fechar() { caixa.hidden = true; caixa.innerHTML = ""; }
    function desenhar() {
      const q = input.value.trim();
      if (q.length < 2) { fechar(); return; }
      const parque = window.PackParque ? PackParque.buscarParque(q) : { dinamicas: [], textos: [] };
      const aulas = buscarAulas(q);
      const item = (href, selo, classe, titulo, sub) =>
        `<a class="busca-item" role="option" href="${href}"><span class="busca-selo ${classe}">${selo}</span>` +
        `<span><b>${esc(titulo)}</b><small>${esc(sub)}</small></span></a>`;
      let html = "";
      if (aulas === null) {
        html += `<div class="busca-grupo">Planejamentos</div><div class="busca-vazia">Carregando os planejamentos… (só na primeira busca)</div>`;
      } else if (aulas.length) {
        html += `<div class="busca-grupo">Planejamentos BNCC</div>` + aulas.map((r) =>
          item(`#/aula/${r.vol}/${r.n}`, "Aula", "selo-aula", r.title, `${r.yearLabel || ""} · ${r.subject || ""} · Aula ${r.n}`)).join("");
      }
      if (parque.dinamicas.length) {
        html += `<div class="busca-grupo">Dinâmicas</div>` + parque.dinamicas.slice(0, 4).map((d) =>
          item(`#/dinamicas?destaque=${encodeURIComponent(d.id)}`, "Dinâmica", "selo-din", d.titulo, `${d.tempoMin} min · ${d.materiais}`)).join("");
      }
      if (parque.textos.length) {
        html += `<div class="busca-grupo">Biblioteca Viva · 1 página</div>` + parque.textos.slice(0, 4).map((t) =>
          item(`#/texto/${encodeURIComponent(t.id)}`, "Texto A4", "selo-tex", t.titulo, `${t.autor} · ${t.materia}`)).join("");
      }
      if (!html) {
        html = `<div class="busca-vazia">Nada com “${esc(q)}” por aqui — tente uma palavra só, sem acento não tem problema.</div>`;
      }
      html += `<a class="busca-todas" href="#/busca?q=${encodeURIComponent(q)}">Ver todos os resultados de “${esc(q)}” →</a>`;
      caixa.innerHTML = html;
      caixa.hidden = false;
    }
    input.addEventListener("focus", () => {
      if (typeof PackData !== "undefined" && !(window.PACK_DATA && PACK_DATA.searchIndex) && !carregando) {
        carregando = true;
        PackData.loadSearch().then(() => { if (document.activeElement === input) desenhar(); })
          .catch(() => {}).finally(() => { carregando = false; });
      }
      desenhar();
    });
    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(desenhar, 110);
    });
    input.addEventListener("keydown", (e) => { if (e.key === "Escape") { fechar(); input.blur(); } });
    caixa.addEventListener("click", (e) => { if (e.target.closest("a")) fechar(); });
    document.addEventListener("click", (e) => { if (!form.contains(e.target)) fechar(); });
  }

  // Liga a busca viva em qualquer tela (home, topo, busca) e a dica
  // de instalar quando ela aparece — sem o app.js precisar saber.
  const observador = new MutationObserver(() => {
    document.querySelectorAll("#hero-search,#top-search,#busca-form").forEach(ligarBuscaViva);
    montarDicaInstalar();
    document.querySelectorAll(".btn-instalar").forEach((b) => {
      if (promptInstalar) b.classList.add("pode");
      if (!b._instalar) { b._instalar = true; b.addEventListener("click", instalar); }
    });
  });
  function comecarObservar() {
    const app = document.getElementById("app");
    if (app) observador.observe(app, { childList: true, subtree: false });
    document.querySelectorAll("#hero-search,#top-search,#busca-form").forEach(ligarBuscaViva);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", comecarObservar);
  else comecarObservar();

  // ---------- modo projetor ----------
  // Tela cheia, fonte gigante, contraste alto: para a turma ler de longe.
  // slides: [{titulo, texto}] ou aoVivo: função que devolve
  // {grande, legenda, cor} a cada 250ms (cronômetro, medidor).
  let projetorAtual = null;
  // navegar fecha o projetor: overlay órfão cobrindo o app, nunca
  window.addEventListener("hashchange", () => fecharProjetor());
  function fecharProjetor() {
    if (!projetorAtual) return;
    const p = projetorAtual;
    projetorAtual = null;
    if (p.intervalo) clearInterval(p.intervalo);
    document.removeEventListener("keydown", p.tecla, true);
    if (p.el.parentNode) p.el.parentNode.removeChild(p.el);
    document.body.style.overflow = "";
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (p.voltarFoco && p.voltarFoco.focus) p.voltarFoco.focus();
  }
  function abrirProjetor(opcoes) {
    fecharProjetor();
    const slides = opcoes.slides && opcoes.slides.length ? opcoes.slides : [{ titulo: opcoes.titulo || "", texto: "" }];
    let i = 0;
    const el = document.createElement("div");
    el.className = "projetor";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Modo projetor: " + (opcoes.titulo || ""));
    el.innerHTML = `
      <div class="projetor-topo">
        <span class="projetor-kicker">${esc(opcoes.kicker || "Modo projetor")}</span>
        <button type="button" class="projetor-obs" aria-pressed="true" hidden>👁 Observações: ligadas</button>
        <button type="button" class="projetor-sair">✕ Sair do projetor</button>
      </div>
      <div class="projetor-corpo"></div>
      <div class="projetor-rodape">
        <button type="button" class="projetor-nav projetor-anterior">← Anterior</button>
        <span class="projetor-conta"></span>
        <span class="projetor-pontos" aria-hidden="true"></span>
        <button type="button" class="projetor-nav projetor-proximo">Próximo →</button>
      </div>`;
    document.body.appendChild(el);
    document.body.style.overflow = "hidden";
    const corpo = el.querySelector(".projetor-corpo");
    const conta = el.querySelector(".projetor-conta");
    const pontos = el.querySelector(".projetor-pontos");
    const btnAnt = el.querySelector(".projetor-anterior");
    const btnProx = el.querySelector(".projetor-proximo");
    const rodape = el.querySelector(".projetor-rodape");
    const btnObs = el.querySelector(".projetor-obs");
    let obsLigadas = true;
    if (slides.some(s => s.nota)) btnObs.hidden = false;
    btnObs.addEventListener("click", () => {
      obsLigadas = !obsLigadas;
      btnObs.setAttribute("aria-pressed", String(obsLigadas));
      btnObs.textContent = obsLigadas ? "👁 Observações: ligadas" : "👁 Observações: ocultas";
      desenhar();
    });
    if (opcoes.aoVivo || slides.length < 2) rodape.style.display = "none";

    function desenhar() {
      if (opcoes.aoVivo) {
        const v = opcoes.aoVivo() || {};
        corpo.innerHTML =
          (v.cor ? `<div class="projetor-luz" style="background:${esc(v.cor)}" aria-hidden="true"></div>` : "") +
          (v.grande ? `<div class="projetor-grande">${esc(v.grande)}</div>` : "") +
          (v.reguaDb != null ? `<div class="projetor-regua" aria-hidden="true"><span style="left:${Math.max(0, Math.min(100, (v.reguaDb - 30) / 70 * 100))}%"></span></div>` : "") +
          (v.legenda ? `<div class="projetor-legenda">${esc(v.legenda)}</div>` : "");
        return;
      }
      const s = slides[i];
      el.classList.toggle("projetor-com-nota", !!(s.nota && obsLigadas));
      corpo.innerHTML =
        (i === 0 && opcoes.titulo ? `<h1>${esc(opcoes.titulo)}</h1>` : "") +
        (s.titulo && !(i === 0 && s.titulo === opcoes.titulo) ? `<h2>${esc(s.titulo)}</h2>` : "") +
        (s.texto ? `<div class="projetor-texto">${esc(s.texto)}</div>` : "") +
        (s.nota && obsLigadas ? `<aside class="projetor-nota"><span>Repare</span>${esc(s.nota)}</aside>` : "");
      corpo.scrollTop = 0;
      conta.textContent = (i + 1) + " de " + slides.length;
      pontos.innerHTML = slides.map((_, j) => `<i class="${j === i ? "ativo" : ""}"></i>`).join("");
      btnAnt.disabled = i === 0;
      btnProx.disabled = i === slides.length - 1;
      btnProx.textContent = i === slides.length - 1 ? "Fim ✓" : "Próximo →";
    }
    function ir(delta) {
      const novo = Math.min(slides.length - 1, Math.max(0, i + delta));
      if (novo !== i) { i = novo; vibrar(8); desenhar(); }
    }
    btnAnt.addEventListener("click", () => ir(-1));
    btnProx.addEventListener("click", () => ir(1));
    el.querySelector(".projetor-sair").addEventListener("click", fecharProjetor);
    corpo.addEventListener("click", (e) => {
      if (opcoes.aoVivo || e.target.closest("button,a")) return;
      ir(e.clientX > window.innerWidth / 2 ? 1 : -1);
    });
    const tecla = (e) => {
      if (e.key === "Escape") { e.preventDefault(); fecharProjetor(); }
      else if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); ir(1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); ir(-1); }
    };
    document.addEventListener("keydown", tecla, true);
    projetorAtual = {
      el, tecla,
      voltarFoco: document.activeElement,
      intervalo: opcoes.aoVivo ? setInterval(desenhar, 250) : null
    };
    desenhar();
    el.querySelector(".projetor-sair").focus();
    // tela cheia de verdade quando o navegador deixa (projetor da sala);
    // se não deixar, o overlay já ocupa a tela inteira do mesmo jeito
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    vibrar(12);
  }
  document.addEventListener("fullscreenchange", () => {
    // Esc do navegador sai da tela cheia: fecha o projetor junto
    if (!document.fullscreenElement && projetorAtual && projetorAtual._entrouFullscreen) fecharProjetor();
    else if (document.fullscreenElement && projetorAtual) projetorAtual._entrouFullscreen = true;
  });

  window.AppPC = { abrirProjetor, fecharProjetor, instalar, toast, vibrar, fecharSplash };
})();
