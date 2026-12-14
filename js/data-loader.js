// ============================================================
// App Professor Cansado — carregamento dos dados (o Pack de Planejamentos)
// ------------------------------------------------------------
// Modo público (SERVE_DATA false, fase 1): carrega os arquivos
// de data/ como <script>, igual a antes.
// Modo trancado (SERVE_DATA true, fase 2): busca cada arquivo
// na Edge Function serve-data com o JWT do comprador e injeta
// o conteúdo via blob URL — sem login válido, nada é servido.
// ============================================================
const PackData = (function () {
  "use strict";
  window.PACK_DATA = window.PACK_DATA || {};
  const D = window.PACK_DATA;
  let _boot = null;

  function serveDataOn() {
    const c = window.PACK_CONFIG || {};
    return c.SERVE_DATA === true;
  }
  function supabaseBase() {
    return String((window.PACK_CONFIG || {}).SUPABASE_URL || "").replace(/\/$/, "");
  }

  function loadScriptUrl(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(true); };
      s.onerror = function () { reject(new Error("não carregou: " + src)); };
      document.head.appendChild(s);
    });
  }

  async function loadScriptAuthed(path) {
    const token = (window.PackAuth && PackAuth.getAccessToken()) || "";
    const res = await fetch(supabaseBase() + "/functions/v1/serve-data?file=" + encodeURIComponent(path), {
      headers: { Authorization: "Bearer " + token }
    });
    if (!res.ok) throw new Error("serve-data recusou " + path + " (" + res.status + ")");
    const text = await res.text();
    const url = URL.createObjectURL(new Blob([text], { type: "application/javascript" }));
    try {
      await loadScriptUrl(url);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function loadOne(path) {
    // versão no modo público para não misturar app novo com
    // dado velho em cache; no modo trancado o caminho é o mesmo
    return serveDataOn() ? loadScriptAuthed(path) : loadScriptUrl(path + "?v=conteudo1");
  }

  return {
    ready: function () {
      return !!(D.manifest && D.extras);
    },
    loadSearch: function () {
      if (D.searchIndex) return Promise.resolve(D.searchIndex);
      if (!this._searchLoading) {
        this._searchLoading = loadOne("data/search-index.js")
          .then(() => D.searchIndex)
          .catch((e) => { this._searchLoading = null; throw e; });
      }
      return this._searchLoading;
    },
    // Carrega os 3 arquivos iniciais (antes eram <script> no HTML).
    boot: function () {
      if (_boot) return _boot;
      // Os 3 arquivos são independentes: carrega em paralelo.
      // search-index (2,4 MB) fica fora do boot: só carrega na
      // primeira busca, para a home abrir leve no celular.
      _boot = Promise.all([
        loadOne("data/manifest.js"),
        loadOne("data/extras.js")
      ]);
      return _boot;
    },
    loadVolume: function (id) {
      return loadOne("data/volumes/" + id + ".js");
    },
    loadPrompts: function () {
      return loadOne("data/prompts.js");
    }
  };
})();
