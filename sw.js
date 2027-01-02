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
const CACHE = "app-pc-v64";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css?v=noturno1",
  "./css/parque.css?v=podcast1",
  "./css/app.css?v=onda1",
  "./css/imprimiveis.css?v=onda1",
  "./css/plano-bimestre.css?v=onda1",
  "./css/adaptar.css?v=onda1",
  "./css/semana.css?v=podcast1",
  "./css/busca-dor.css?v=podcast1",
  "./css/noturno.css?v=podcast1",
  "./css/movimento.css?v=podcast1",
  "./css/prova.css?v=podcast1",
  "./css/planejamento.css?v=podcast1",
  "./css/notas.css?v=podcast1",
  "./css/gesto.css?v=podcast1",
  "./css/apostila-enem.css?v=podcast1",
  "./css/parecer.css?v=podcast1",
  "./css/podcast.css?v=podcast1",
  "./css/responsivo.css?v=podcast1",
  "./js/config.js?v=onda1",
  "./js/auth.js?v=onda1",
  "./js/md.js?v=onda1",
  "./js/data-loader.js?v=onda1",
  "./js/extra-format.js?v=onda1",
  "./js/parque-dinamicas.js?v=onda1",
  "./js/parque-dinamicas-fi.js?v=onda1",
  "./js/parque-dinamicas-fii.js?v=onda1",
  "./js/parque-dinamicas-em.js?v=onda1",
  "./js/parque-textos.js?v=onda1",
  "./js/conteudo-dinamicas2.js?v=onda1",
  "./js/conteudo-dinamicas-meta.js?v=onda1",
  "./js/conteudo-textos2.js?v=onda1",
  "./js/conteudo-textos-extra.js?v=onda1",
  "./js/conteudo-textos-regionais.js?v=onda1",
  "./js/conteudo-textos-literatura.js?v=menu1",
  "./js/conteudo-textos-literatura2.js?v=menu1",
  "./js/conteudo-textos-perguntas.js?v=onda1",
  "./js/conteudo-textos-leva-2026-12-22.js?v=leva1222",
  "./js/conteudo-sequencias.js?v=onda1",
  "./js/conteudo-avaliacao.js?v=podcast1",
  "./js/conteudo-prova.js?v=podcast1",
  "./js/conteudo-gestao.js?v=onda1",
  "./js/conteudo-enem.js?v=podcast1",
  "./js/conteudo-enem-leva-2026-12-27.js?v=podcast1",
  "./js/conteudo-enem-forte-2026-12-27.js?v=podcast1",
  "./js/conteudo-enem-apostila-fisica.js?v=podcast1",
  "./js/conteudo-enem-apostila-quimica.js?v=podcast1",
  "./js/conteudo-enem-apostila-matematica.js?v=podcast1",
  "./js/conteudo-enem-apostila-lingua-portuguesa.js?v=podcast1",
  "./js/conteudo-enem-apostila-biologia.js?v=podcast1",
  "./js/conteudo-enem-redacao.js?v=podcast1",
  "./js/conteudo-enem-oficial.js?v=noturno1",
  "./js/conteudo-redacoes-nota1000.js?v=onda1",
  "./js/views-sequencias.js?v=onda1",
  "./js/views-avaliacao.js?v=podcast1",
  "./js/conteudo-planejamento.js?v=podcast1",
  "./js/views-prova.js?v=podcast1",
  "./js/views-planejamento.js?v=podcast1",
  "./js/views-gestao.js?v=onda1",
  "./js/views-enem-treino.js?v=podcast1",
  "./js/views-enem-apostila.js?v=podcast1",
  "./js/views-turmas.js?v=podcast1",
  "./js/views-imprimiveis.js?v=onda1",
  "./js/views-plano-bimestre.js?v=onda1",
  "./js/views-adaptar.js?v=onda1",
  "./js/semana.js?v=podcast1",
  "./js/parque-dinamicas-teatro.js?v=podcast1",
  "./js/parque.js?v=podcast1",
  // dados principais do Pack: offline de verdade depois da 1ª visita
  "./data/manifest.js?v=onda1",
  "./data/extras.js?v=onda1",
  "./data/search-index.js?v=onda1",
  "./js/app-shell.js?v=onda1",
  "./js/app.js?v=podcast1",
  "./js/views-notas.js?v=podcast1",
  "./js/conteudo-parecer.js?v=podcast1",
  "./js/views-parecer.js?v=podcast1",
  "./js/views-podcast.js?v=podcast1",
  "./js/gesto.js?v=podcast1",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./privacidade.html",
  "./icons/icon-48.png","./icons/icon-72.png","./icons/icon-96.png",
  "./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png",
  "./icons/icon-256.png","./icons/icon-384.png","./icons/icon-maskable-192.png",
  "./screenshots/planejamento.jpg","./screenshots/apostila-enem.jpg",
  "./screenshots/notas.jpg","./screenshots/ferramentas.jpg"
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
  if (/\.mp3$/i.test(url.pathname)) return; // áudio do podcast: streaming direto, sem cache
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
        event.waitUntil(caches.open(CACHE).then((c) => c.put(req, copia)).catch(() => {}));
      }
      return res;
    }).catch(() =>
      // ignoreSearch: offline funciona mesmo se o ?v= da página
      // diferir do ?v= guardado no precache
      caches.match(req, { ignoreSearch: true })
        .then((cached) => cached || (req.mode === "navigate"
          ? caches.match("./index.html")
          : new Response("offline: arquivo ainda não baixado", { status: 504 })))
    )
  );
});
