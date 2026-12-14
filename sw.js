// App Professor Cansado — service worker (PWA instalável)
// Regras de segurança (não afrouxar):
// 1. Só intercepta GET da MESMA origem. Login/Supabase (outra origem),
//    POST e qualquer chamada de auth passam direto, sem cache.
// 2. HTML, JS, CSS e dados são NETWORK-FIRST com cache:"no-cache":
//    com internet, sempre revalida no servidor (o cache HTTP do
//    GitHub Pages, max-age=600, NÃO pode segurar a versão velha);
//    o Cache Storage é só reserva para offline.
// 3. Cache-first só para ícones e imagens (arquivos que não mudam).
// Ao publicar uma versão nova do app, suba o número de CACHE e os
// "?v=" do index.html/data-loader juntos.
const CACHE = "app-pc-v8";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css?v=cabecalho1",
  "./css/parque.css?v=cabecalho1",
  "./css/app.css?v=cabecalho1",
  "./js/config.js?v=cabecalho1",
  "./js/auth.js?v=teste7dias1",
  "./js/md.js?v=cabecalho1",
  "./js/data-loader.js?v=cabecalho1",
  "./js/extra-format.js?v=cabecalho1",
  "./js/parque-dinamicas.js?v=cabecalho1",
  "./js/parque-dinamicas-fi.js?v=cabecalho1",
  "./js/parque-dinamicas-fii.js?v=cabecalho1",
  "./js/parque-dinamicas-em.js?v=cabecalho1",
  "./js/parque-textos.js?v=cabecalho1",
  "./js/conteudo-dinamicas2.js?v=cabecalho1",
  "./js/conteudo-dinamicas-meta.js?v=cabecalho1",
  "./js/conteudo-textos2.js?v=cabecalho1",
  "./js/conteudo-textos-extra.js?v=cabecalho1",
  "./js/conteudo-textos-regionais.js?v=cabecalho1",
  "./js/conteudo-sequencias.js?v=cabecalho1",
  "./js/conteudo-avaliacao.js?v=cabecalho1",
  "./js/conteudo-gestao.js?v=cabecalho1",
  "./js/conteudo-enem.js?v=cabecalho1",
  "./js/views-sequencias.js?v=cabecalho1",
  "./js/views-avaliacao.js?v=cabecalho1",
  "./js/views-gestao.js?v=cabecalho1",
  "./js/views-enem-treino.js?v=cabecalho1",
  "./js/views-turmas.js?v=cabecalho1",
  "./js/parque.js?v=cabecalho1",
  // dados principais do Pack: offline de verdade depois da 1ª visita
  "./data/manifest.js?v=cabecalho1",
  "./data/extras.js?v=cabecalho1",
  "./data/search-index.js?v=cabecalho1",
  "./js/app-shell.js?v=cabecalho1",
  "./js/app.js?v=teste7dias1",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // cache:"reload" ignora o cache HTTP: o precache guarda os
      // arquivos NOVOS, não cópias velhas com nome de cache novo.
      // Um arquivo que falhar não derruba o resto do shell.
      .then((cache) => Promise.all(SHELL.map((url) =>
        cache.add(new Request(url, { cache: "reload" })).catch(() => {})
      )))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Supabase/auth/fontes: direto

  const ehImagem = /\.(png|jpe?g|webp|svg|ico)$/i.test(url.pathname);
  if (ehImagem) {
    // cache-first com atualização em segundo plano
    event.respondWith(
      caches.match(req).then((cached) => {
        const rede = fetch(req).then((res) => {
          if (res && res.ok) {
            const copia = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copia));
          }
          return res;
        }).catch(() => cached);
        return cached || rede;
      })
    );
    return;
  }

  // network-first revalidando sempre (no-cache): nem o cache HTTP
  // segura HTML/JS/CSS velhos; Cache Storage só entra offline
  event.respondWith(
    fetch(req, { cache: "no-cache" }).then((res) => {
      if (res && res.ok) {
        const copia = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copia));
      }
      return res;
    }).catch(() =>
      // ignoreSearch: offline funciona mesmo se o ?v= da página
      // diferir do ?v= guardado no precache
      caches.match(req, { ignoreSearch: true })
        .then((cached) => cached || caches.match("./index.html"))
    )
  );
});
