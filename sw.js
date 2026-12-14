// App Professor Cansado — service worker (PWA instalável)
// Regras de segurança (não afrouxar):
// 1. Só intercepta GET da MESMA origem. Login/Supabase (outra origem),
//    POST e qualquer chamada de auth passam direto, sem cache.
// 2. HTML, JS, CSS e dados são NETWORK-FIRST: com internet, sempre vem
//    a versão nova do servidor; o cache é só reserva para offline.
//    Assim uma atualização nunca fica presa servindo app velho.
// 3. Cache-first só para ícones e imagens (arquivos que não mudam).
// Ao publicar uma versão nova do app, suba o número de CACHE e os
// "?v=" do index.html/data-loader juntos.
const CACHE = "app-pc-v2";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css?v=conteudo1",
  "./css/parque.css?v=conteudo1",
  "./css/app.css?v=conteudo1",
  "./js/config.js?v=conteudo1",
  "./js/auth.js?v=2",
  "./js/md.js?v=conteudo1",
  "./js/data-loader.js?v=conteudo1",
  "./js/extra-format.js?v=conteudo1",
  "./js/parque-dinamicas.js?v=conteudo1",
  "./js/parque-dinamicas-fi.js?v=conteudo1",
  "./js/parque-dinamicas-fii.js?v=conteudo1",
  "./js/parque-dinamicas-em.js?v=conteudo1",
  "./js/parque-textos.js?v=conteudo1",
  "./js/conteudo-dinamicas2.js?v=conteudo1",
  "./js/conteudo-dinamicas-meta.js?v=conteudo1",
  "./js/conteudo-textos2.js?v=conteudo1",
  "./js/conteudo-textos-extra.js?v=conteudo1",
  "./js/conteudo-textos-regionais.js?v=conteudo1",
  "./js/conteudo-sequencias.js?v=conteudo1",
  "./js/conteudo-avaliacao.js?v=conteudo1",
  "./js/conteudo-gestao.js?v=conteudo1",
  "./js/conteudo-enem.js?v=conteudo1",
  "./js/views-sequencias.js?v=conteudo1",
  "./js/views-avaliacao.js?v=conteudo1",
  "./js/views-gestao.js?v=conteudo1",
  "./js/views-enem-treino.js?v=conteudo1",
  "./js/views-turmas.js?v=conteudo1",
  "./js/parque.js?v=conteudo1",
  // dados principais do Pack: offline de verdade depois da 1ª visita
  "./data/manifest.js?v=conteudo1",
  "./data/extras.js?v=conteudo1",
  "./data/search-index.js?v=conteudo1",
  "./js/app-shell.js?v=conteudo1",
  "./js/app.js?v=conteudo1",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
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

  // network-first: app sempre novo com internet; cache só offline
  event.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok) {
        const copia = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copia));
      }
      return res;
    }).catch(() =>
      caches.match(req).then((cached) => cached || caches.match("./index.html"))
    )
  );
});
