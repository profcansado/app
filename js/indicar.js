// App Professor Cansado — Indicação em um toque (item 10, lista 2026-12-23)
// Módulo NOVO e isolado (previa-lista/busca-dor). Ver RELATORIO.md.
//
// Hoje não existe NENHUM compartilhar/indicar no app (grep navigator.share /
// whatsapp / indicar em app.js, parque.js, app-shell.js: zero). Este módulo
// entrega: mensagem pronta (solução, sem contagem de acervo — regra Igor
// 2026-12-15), botão e a cadeia navigator.share -> copiar -> WhatsApp.
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.IndicarPC = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  var URL_VENDAS = "https://profcansado.github.io/";

  // Mensagem de colega pra colega: dor -> solução -> link. Sem número de
  // acervo, sem promessa, sem preço cravado (preço vive na página; se mudar,
  // a mensagem não fica mentindo). "Pagamento único, sem mensalidade" é a
  // frase aprovada do botão de compra.
  function mensagem() {
    return "Oi! Tô usando um app que me salvou do planejamento de domingo: "
      + "o Professor Cansado. Aula pronta pra entrar na sala, diário pra copiar, "
      + "dinâmica pra turma agitada e texto pronto pra imprimir. "
      + "Pagamento único, sem mensalidade. Dá uma olhada: " + URL_VENDAS;
  }
  function linkWhatsApp() {
    return "https://wa.me/?text=" + encodeURIComponent(mensagem());
  }

  // compartilhar(env?) -> Promise<"share"|"copiado"|"whatsapp"|"cancelado">
  // env injetável pra teste: {navigator, abrir(url), copiar(texto)}
  function compartilhar(env) {
    env = env || {};
    var nav = env.navigator || (typeof navigator !== "undefined" ? navigator : null);
    var texto = mensagem();
    if (nav && typeof nav.share === "function") {
      return nav.share({ title: "App Professor Cansado", text: texto, url: URL_VENDAS })
        .then(function () { return "share"; })
        .catch(function (e) {
          // usuário fechou a folha de compartilhar: não insistir com fallback
          if (e && e.name === "AbortError") return "cancelado";
          return fallback(env, texto);
        });
    }
    return Promise.resolve(fallback(env, texto));
  }
  function fallback(env, texto) {
    var nav = env.navigator || (typeof navigator !== "undefined" ? navigator : null);
    var copiar = env.copiar || (nav && nav.clipboard && nav.clipboard.writeText
      ? function (t) { return nav.clipboard.writeText(t); } : null);
    if (copiar) return Promise.resolve(copiar(texto)).then(function () { return "copiado"; })
      .catch(function () { return abrirWhats(env); });
    return abrirWhats(env);
  }
  function abrirWhats(env) {
    var abrir = env.abrir || (typeof window !== "undefined"
      ? function (u) { window.open(u, "_blank", "noopener"); } : null);
    if (abrir) abrir(linkWhatsApp());
    return "whatsapp";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Três pontos de entrada desenhados (ver RELATORIO): folha "Mais" (principal),
  // fim da aula (momento de alívio) e home. Mesmo botão, variante só muda o texto.
  function botaoHTML(variante) {
    if (variante === "mais")
      return '<button type="button" class="mais-item m-rosa" data-indicar>'
        + "<b>Indicar pra um colega</b><small>Mensagem pronta, um toque e foi</small></button>";
    if (variante === "aula")
      return '<div class="indicar-aula"><p><b>Aula pronta te salvou hoje?</b> '
        + "Manda pra um colega que ainda planeja no domingo.</p>"
        + '<button type="button" class="pq-btn pq-btn-amarelo" data-indicar>Indicar o Professor Cansado</button></div>';
    return '<button type="button" class="pq-btn pq-btn-amarelo" data-indicar>Indicar pra um colega</button>';
  }

  function bind(raiz, aoTerminar) {
    var doc = raiz || (typeof document !== "undefined" ? document : null);
    if (!doc || !doc.querySelectorAll) return 0;
    var n = 0;
    doc.querySelectorAll("[data-indicar]").forEach(function (b) {
      if (b._indicar) return; b._indicar = true; n++;
      b.addEventListener("click", function () {
        compartilhar().then(function (como) { if (aoTerminar) aoTerminar(como); });
      });
    });
    return n;
  }

  return { mensagem: mensagem, linkWhatsApp: linkWhatsApp,
    compartilhar: compartilhar, botaoHTML: botaoHTML, bind: bind, URL_VENDAS: URL_VENDAS };
});
