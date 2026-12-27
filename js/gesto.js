// Gesto lateral (Igor, 2026-12-27): "esse sistema de ir para o
// lado com gesto no nosso modelo atual". Arrastar pro lado troca
// de área na ordem do menu, a tela acompanha o dedo e encaixa no
// fim do gesto. É SÓ isso — o resto da camada interativa (direção,
// onda, próximo passo, recompensa) saiu a pedido dele.
// Não briga com: rolar a página, escrever, rolar listas de lado,
// gesto de voltar do navegador (borda da tela) nem com o mouse.
(function () {
  "use strict";
  // ordem do menu de cima: Início · Aulas · Meu horário ·
  // Planejamento · Ferramentas · ENEM · Biblioteca · Extras
  var AREAS = [
    { rota: "#/", nome: "Início" },
    { rota: "#/materias", nome: "Aulas" },
    { rota: "#/meu-horario", nome: "Meu horário" },
    { rota: "#/planejamento", nome: "Planejamento" },
    { rota: "#/ferramentas", nome: "Ferramentas" },
    { rota: "#/enem", nome: "ENEM" },
    { rota: "#/biblioteca", nome: "Biblioteca" },
    { rota: "#/extras", nome: "Extras" }
  ];
  // subpáginas pertencem à área do menu mais próxima
  var DONA = {
    "": 0,
    materias: 1, materia: 1, volume: 1, aula: 1, ano: 1, nivel: 1, colecao: 1,
    "meu-horario": 2, semana: 2,
    planejamento: 3,
    ferramentas: 4, dinamicas: 4, prova: 4, correcao: 4,
    imprimiveis: 4, "plano-bimestre": 4, notas: 4, parecer: 4,
    enem: 5,
    biblioteca: 6, texto: 6,
    extras: 7, extra: 7
    // busca, login, sequencias, avaliacao, gestao, turmas: sem gesto
  };
  function areaAtual(hash) {
    var bruto = String(hash == null ? (location.hash || "#/") : hash)
      .replace(/^#\/?/, "").split("?")[0];
    var primeira = bruto.split("/").filter(Boolean)[0] || "";
    return Object.prototype.hasOwnProperty.call(DONA, primeira) ? DONA[primeira] : -1;
  }
  function reduz() {
    return window.matchMedia &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  var dica = null;
  function garantirDica() {
    if (dica || typeof document === "undefined") return dica;
    dica = document.createElement("div");
    dica.id = "gesto-dica";
    dica.setAttribute("aria-hidden", "true");
    document.body.appendChild(dica);
    return dica;
  }
  function mostrarDica(texto, forca) {
    var d = garantirDica();
    if (!d) return;
    d.textContent = texto;
    d.style.opacity = String(Math.min(1, 0.25 + forca));
    d.classList.add("gesto-dica-visivel");
  }
  function esconderDica() {
    if (dica) { dica.classList.remove("gesto-dica-visivel"); dica.style.opacity = ""; }
  }

  var gesto = null;      // gesto em andamento
  var suprimirCliqueAte = 0;

  function tela() { return document.querySelector("#app > main"); }
  function limparTela(main) {
    if (!main) return;
    main.classList.remove("gesto-arrastando", "gesto-voltando", "gesto-saindo");
    main.style.transform = "";
    main.style.opacity = "";
  }
  function rolaDeLado(el) {
    // lista que rola de lado (menu do ENEM, grade...) manda no gesto
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      if (n.scrollWidth > n.clientWidth + 4) {
        var estilo = getComputedStyle(n);
        if (estilo.overflowX === "auto" || estilo.overflowX === "scroll") return true;
      }
    }
    return false;
  }
  function podeComecar(e) {
    if (e.pointerType !== "touch" && e.pointerType !== "pen") return false;
    if (areaAtual() < 0) return false;
    var largura = window.innerWidth || 0;
    if (e.clientX < 24 || e.clientX > largura - 24) return false; // borda = voltar do navegador
    var alvo = e.target;
    if (!alvo || !alvo.closest) return false;
    if (alvo.closest("input, textarea, select, [contenteditable], [data-sem-gesto]")) return false;
    if (alvo.closest(".topbar, .bottomnav, .mais-folha, .mais-fundo")) return false;
    // arrastar aluno no mapa da sala é do mapa, não do gesto
    if (alvo.closest("[data-mapa-lugar], [data-mapa-extra]")) return false;
    var folha = document.getElementById("mais-folha");
    if (folha && !folha.hidden) return false;
    if (rolaDeLado(alvo)) return false;
    return !!tela();
  }

  document.addEventListener("pointerdown", function (e) {
    if (gesto || !podeComecar(e)) return;
    gesto = {
      id: e.pointerId, x0: e.clientX, y0: e.clientY,
      x: e.clientX, t0: performance.now(), travado: false, main: tela()
    };
  }, { passive: true });

  document.addEventListener("pointermove", function (e) {
    if (!gesto || e.pointerId !== gesto.id) return;
    var dx = e.clientX - gesto.x0;
    var dy = e.clientY - gesto.y0;
    if (!gesto.travado) {
      if (Math.abs(dy) > 14 && Math.abs(dy) >= Math.abs(dx)) { gesto = null; return; }
      if (Math.abs(dx) < 14 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      gesto.travado = true;
      if (gesto.main) gesto.main.classList.add("gesto-arrastando");
    }
    gesto.x = e.clientX;
    var area = areaAtual();
    var vizinha = dx < 0 ? area + 1 : area - 1;
    var temVizinha = vizinha >= 0 && vizinha < AREAS.length;
    // sem vizinha, a tela resiste (elástico) em vez de fugir
    var desloca = temVizinha ? dx * 0.92 : dx * 0.32;
    if (gesto.main && !reduz()) {
      gesto.main.style.transform = "translateX(" + desloca + "px)";
      gesto.main.style.opacity = String(1 - Math.min(0.25, Math.abs(dx) / 900));
    }
    if (temVizinha) {
      mostrarDica((dx < 0 ? "" : "← ") + AREAS[vizinha].nome + (dx < 0 ? " →" : ""),
        Math.abs(dx) / 160);
    } else {
      esconderDica();
    }
  }, { passive: true });

  function terminar(e, cancelado) {
    if (!gesto || (e && e.pointerId !== gesto.id)) return;
    var g = gesto; gesto = null;
    esconderDica();
    if (!g.travado) return;
    suprimirCliqueAte = performance.now() + 350;
    var dx = g.x - g.x0;
    var velocidade = Math.abs(dx) / Math.max(1, performance.now() - g.t0);
    var area = areaAtual();
    var vizinha = dx < 0 ? area + 1 : area - 1;
    var temVizinha = vizinha >= 0 && vizinha < AREAS.length;
    var valeu = !cancelado && temVizinha &&
      (Math.abs(dx) > 70 || (Math.abs(dx) > 36 && velocidade > 0.45));
    if (!valeu) {
      if (g.main && !reduz()) {
        g.main.classList.remove("gesto-arrastando");
        g.main.classList.add("gesto-voltando");
        g.main.style.transform = "";
        g.main.style.opacity = "";
        setTimeout(function () { limparTela(g.main); }, 220);
      } else {
        limparTela(g.main);
      }
      return;
    }
    // encaixa: a tela sai pro lado do gesto e a vizinha entra do outro
    var entrando = dx < 0 ? "gesto-entra-direita" : "gesto-entra-esquerda";
    if (g.main && !reduz()) {
      g.main.classList.remove("gesto-arrastando");
      g.main.classList.add("gesto-saindo");
      g.main.style.transform = "translateX(" + (dx < 0 ? -64 : 64) + "px)";
      g.main.style.opacity = "0";
    }
    setTimeout(function () {
      location.hash = AREAS[vizinha].rota;
      if (reduz()) return;
      // a tela nova nasce no render: espera ela trocar e anima a entrada
      var tentativas = 0;
      (function espera() {
        var main = tela();
        if (main && main !== g.main) {
          main.classList.add(entrando);
          setTimeout(function () { main.classList.remove(entrando); }, 320);
          return;
        }
        if (++tentativas < 30) requestAnimationFrame(espera);
      })();
    }, reduz() ? 0 : 150);
  }
  document.addEventListener("pointerup", function (e) { terminar(e, false); },
    { passive: true });
  document.addEventListener("pointercancel", function (e) { terminar(e, true); },
    { passive: true });

  // arrastar não é tocar: o clique que nasce do gesto não abre nada
  document.addEventListener("click", function (e) {
    if (performance.now() < suprimirCliqueAte) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  window.AppGesto = { AREAS: AREAS, areaAtual: areaAtual };
})();
