// App Professor Cansado — offline essencial (reforço isolado, item 9)
// NÃO está ligado ao app: é código novo, sem efeito colateral ao carregar.
// O integrador chama as funções nos pontos indicados no RELATORIO.md.
//
// O que ele resolve (auditoria em RELATORIO.md):
// 1. Guardar a última aula/folha aberta (metadados + rota) para reabrir
//    direto nela sem internet — hoje "pack-recentes" guarda só a aula,
//    sem a folha, e nada garante o arquivo da aula em cache.
// 2. Aquecer o Cache Storage com os arquivos da aula aberta (o volume
//    data/volumes/<id>.js NÃO está no precache do sw.js; só entra em
//    cache se a aula já foi aberta online — e o cache.put do sw.js não
//    é aguardado, então pode não completar). Aqui a gravação é
//    aguardada e o resultado é relatado, nunca silencioso.
// 3. Decisão pura de "graça offline" do login: hoje, se o access_token
//    expirou e não há rede para renovar, ensureSession() devolve false
//    e o professor cai na tela de login sem internet, mesmo com todo o
//    conteúdo em cache. podeEntrarOffline() só PROPÕE a regra — ligar
//    é decisão do Igor (troca segurança x sala sem sinal), ver relatório.
// 4. Pedir armazenamento persistente (navigator.storage.persist) para o
//    navegador não apagar o cache do app quando o aparelho encher.
//
// Segurança do próprio módulo: só grava URLs da mesma origem, só GET,
// teto de arquivos/tamanho, tudo em try/catch — falha aqui nunca pode
// derrubar a aula. Nada de token/senha é guardado por este módulo.
(function (global) {
  "use strict";

  var LS_ULTIMA_AULA = "app-offline-ultima-aula-v1";
  var LS_ULTIMA_FOLHA = "app-offline-ultima-folha-v1";
  var MAX_URLS = 8;
  var MAX_TEXTO = 300; // título/rota: metadado curto, não conteúdo

  function storagePadrao() {
    try { return global.localStorage || null; } catch (e) { return null; }
  }
  function corta(v) { return String(v == null ? "" : v).slice(0, MAX_TEXTO); }
  function grava(chave, obj, storage) {
    var s = storage || storagePadrao();
    if (!s) return false;
    try { s.setItem(chave, JSON.stringify(obj)); return true; } catch (e) { return false; }
  }
  function le(chave, storage) {
    var s = storage || storagePadrao();
    if (!s) return null;
    try {
      var v = JSON.parse(s.getItem(chave) || "null");
      return v && typeof v === "object" ? v : null;
    } catch (e) { return null; }
  }

  // ---- 1. última aula / última folha aberta ----
  function registrarUltimaAula(aula, storage) {
    if (!aula || !aula.vol) return false;
    return grava(LS_ULTIMA_AULA, {
      v: 1, vol: corta(aula.vol), n: aula.n == null ? null : Number(aula.n),
      titulo: corta(aula.titulo), rota: corta(aula.rota || ("#/aula/" + aula.vol + "/" + aula.n)),
      em: Date.now()
    }, storage);
  }
  function lerUltimaAula(storage) { return le(LS_ULTIMA_AULA, storage); }

  function registrarUltimaFolha(folha, storage) {
    if (!folha || !folha.id) return false;
    return grava(LS_ULTIMA_FOLHA, {
      v: 1, id: corta(folha.id), titulo: corta(folha.titulo),
      materia: corta(folha.materia), etapa: corta(folha.etapa),
      rota: corta(folha.rota || ("#/texto/" + folha.id + (folha.etapa ? "?etapa=" + folha.etapa : ""))),
      em: Date.now()
    }, storage);
  }
  function lerUltimaFolha(storage) { return le(LS_ULTIMA_FOLHA, storage); }

  // Arquivos que fazem a aula abrir offline (modo público atual).
  // No modo trancado (fase 2) isto NÃO se aplica: ver RELATORIO.md.
  function urlsDaAula(volId) {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(String(volId || ""))) return [];
    return ["data/volumes/" + volId + ".js?v=conteudo1"];
  }

  // ---- 2. aquecer o cache (aguardado, relatado, mesma origem) ----
  // deps injetáveis para teste em Node: { caches, fetch, origem }
  async function aquecerCacheEssencial(urls, deps) {
    deps = deps || {};
    var cachesApi = deps.caches || global.caches;
    var fetchFn = deps.fetch || global.fetch;
    var origem = deps.origem || (global.location && global.location.origin) || "";
    var relatorio = { guardados: [], falhas: [], cache: null };
    if (!cachesApi || !fetchFn) {
      relatorio.falhas.push({ url: "*", motivo: "sem Cache Storage/fetch neste navegador" });
      return relatorio;
    }
    // Grava no cache ATUAL do app (app-pc-vNN): o activate do sw.js apaga
    // qualquer outro cache, então um cache paralelo morreria na próxima
    // atualização. Sem cache do app ainda, usa nome próprio e o relatório
    // avisa — o integrador deve somar esse nome à lista de preservação.
    var nomes = [];
    try { nomes = await cachesApi.keys(); } catch (e) { /* segue sem */ }
    var atual = nomes.filter(function (n) { return /^app-pc-v\d+$/.test(n); }).sort().pop();
    relatorio.cache = atual || "app-pc-offline-essencial";
    var cache;
    try { cache = await cachesApi.open(relatorio.cache); }
    catch (e) {
      relatorio.falhas.push({ url: "*", motivo: "não abriu o cache: " + e.message });
      return relatorio;
    }
    var lista = (urls || []).slice(0, MAX_URLS);
    for (var i = 0; i < lista.length; i++) {
      var url = String(lista[i]);
      try {
        var absoluta = new URL(url, origem ? origem + "/" : undefined);
        if (origem && absoluta.origin !== origem) throw new Error("outra origem, recusado");
        var res = await fetchFn(absoluta.href, { cache: "no-cache" });
        if (!res || !res.ok) throw new Error("HTTP " + (res && res.status));
        await cache.put(absoluta.href, res.clone ? res.clone() : res);
        relatorio.guardados.push(url);
      } catch (e) {
        relatorio.falhas.push({ url: url, motivo: String(e && e.message || e) });
      }
    }
    return relatorio;
  }

  // ---- 3. graça offline do login (decisão pura, NÃO ligada) ----
  // sessao: { expires_at (ms), refresh_token } como auth.js guarda.
  // refreshResultado: "ok" | "rejected" | "error" (auth.js refresh()).
  // Regra proposta: token vencido + refresh falhou por REDE ("error",
  // não por recusa do servidor) + sessão existia => entra offline por
  // até gracaHoras depois do vencimento. Recusa do servidor ("rejected":
  // banido/reembolso/refresh inválido) NUNCA entra. Sem sessão, nunca.
  function podeEntrarOffline(sessao, refreshResultado, agora, gracaHoras) {
    var graca = (gracaHoras == null ? 72 : gracaHoras) * 3600 * 1000;
    if (!sessao || !sessao.refresh_token) return { permitido: false, motivo: "sem sessão guardada" };
    if (refreshResultado === "ok") return { permitido: true, motivo: "sessão renovada" };
    if (refreshResultado === "rejected") return { permitido: false, motivo: "servidor recusou a sessão" };
    var venceuEm = Number(sessao.expires_at || 0);
    if (!venceuEm) return { permitido: false, motivo: "sessão sem validade registrada" };
    if (agora <= venceuEm) return { permitido: true, motivo: "token ainda válido" };
    if (agora - venceuEm <= graca) {
      return { permitido: true, motivo: "graça offline: sem rede para renovar, dentro do prazo" };
    }
    return { permitido: false, motivo: "graça offline vencida" };
  }

  // ---- 4. armazenamento persistente (best-effort) ----
  async function pedirPersistencia(nav) {
    var n = nav || global.navigator;
    try {
      if (!n || !n.storage || !n.storage.persist) return { suportado: false, persistente: false };
      if (n.storage.persisted && await n.storage.persisted()) return { suportado: true, persistente: true };
      return { suportado: true, persistente: !!(await n.storage.persist()) };
    } catch (e) { return { suportado: false, persistente: false }; }
  }

  async function estadoOffline(deps) {
    deps = deps || {};
    var nomes = [];
    try { nomes = await (deps.caches || global.caches).keys(); } catch (e) { /* sem cache */ }
    return {
      online: deps.online != null ? deps.online
        : !!(global.navigator && global.navigator.onLine),
      caches: nomes,
      ultimaAula: lerUltimaAula(deps.storage),
      ultimaFolha: lerUltimaFolha(deps.storage)
    };
  }

  var api = {
    registrarUltimaAula: registrarUltimaAula,
    lerUltimaAula: lerUltimaAula,
    registrarUltimaFolha: registrarUltimaFolha,
    lerUltimaFolha: lerUltimaFolha,
    urlsDaAula: urlsDaAula,
    aquecerCacheEssencial: aquecerCacheEssencial,
    podeEntrarOffline: podeEntrarOffline,
    pedirPersistencia: pedirPersistencia,
    estadoOffline: estadoOffline
  };
  global.PackOffline = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
