// ============================================================
// PACK PROFESSOR CANSADO — login por comprador (Supabase Auth)
// ------------------------------------------------------------
// Substitui a antiga senha única compartilhada: cada comprador
// entra com o E-MAIL DA COMPRA + senha própria. Reembolso ou
// chargeback bane o usuário no servidor (webhook da Kiwify) e
// o login passa a recusar — e a sessão ativa morre no refresh.
// Implementação com `fetch` direto ao GoTrue (sem SDK externo),
// para o site continuar sem dependências.
// Sessão em localStorage: { access_token, refresh_token,
// expires_at (ms), user: { id, email } }.
// ============================================================
const PackAuth = (function () {
  "use strict";
  const KEY = "pack-auth-session";
  // Acesso temporário de teste para a reunião de professores
  // (pedido de Igor em 2026-12-14): login simples de compartilhar,
  // válido só até o fim de 21/12/2026 (America/Sao_Paulo). Não é
  // conta de comprador, não toca no Supabase nem em webhooks; ao
  // expirar, login e sessão param de valer. Para revogar antes,
  // basta remover este bloco e publicar (ou antecipar a data).
  const TRIAL_IDS = ["profcansado", "teste@profcansado.app"];
  const TRIAL_PASS = "profcansado";
  const TRIAL_EXPIRES_AT = Date.parse("2026-12-21T23:59:59-03:00");
  function isTrialSession(s) {
    return !!(s && s.user && s.user.trial === true);
  }
  function trialSession() {
    return {
      access_token: "acesso-teste-temporario",
      refresh_token: "",
      expires_at: TRIAL_EXPIRES_AT,
      user: {
        id: "teste-temporario",
        email: "teste@profcansado.app",
        trial: true,
        trial_expires_at: new Date(TRIAL_EXPIRES_AT).toISOString()
      }
    };
  }
  const cfg = function () { return window.PACK_CONFIG || {}; };
  const base = function () { return String(cfg().SUPABASE_URL || "").replace(/\/$/, ""); };
  const anonKey = function () { return String(cfg().SUPABASE_ANON_KEY || ""); };

  function configured() {
    const u = base(), k = anonKey();
    return !!u && u.indexOf("SEU-PROJETO") === -1 && !!k && k.indexOf("SUA-CHAVE") === -1;
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s && s.access_token ? s : null;
    } catch (e) { return null; }
  }
  function saveSession(s) {
    try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch (e) {}
  }
  function toSession(data) {
    if (!data || !data.access_token) return null;
    return {
      access_token: data.access_token,
      refresh_token: data.refresh_token || "",
      expires_at: Date.now() + (data.expires_in || 3600) * 1000,
      user: data.user || null
    };
  }

  async function authFetch(path, opts) {
    const init = opts || {};
    init.headers = Object.assign({ apikey: anonKey(), "Content-Type": "application/json" }, init.headers || {});
    const res = await fetch(base() + path, init);
    let data = null;
    try { data = await res.json(); } catch (e) { /* corpo vazio */ }
    return { ok: res.ok, status: res.status, data: data };
  }

  // Erro do GoTrue -> código curto para a tela de login.
  function mapError(data) {
    const msg = String((data && (data.msg || data.message || data.error_description || data.error)) || "").toLowerCase();
    if (msg.indexOf("weak") !== -1 || msg.indexOf("password should") !== -1 || msg.indexOf("at least") !== -1) return "weak";
    if (msg.indexOf("banned") !== -1 || msg.indexOf("banido") !== -1) return "banned";
    if (msg.indexOf("invalid login") !== -1 || msg.indexOf("invalid_grant") !== -1) return "invalid";
    if (msg.indexOf("user not found") !== -1 || msg.indexOf("not found") !== -1) return "invalid";
    return "invalid";
  }

  return {
    configured: configured,

    // Sessão local ainda válida (sem rede). A validade no servidor
    // é conferida em segundo plano por validateSession().
    isLoggedIn: function () {
      const s = loadSession();
      if (isTrialSession(s)) return Date.now() < TRIAL_EXPIRES_AT;
      return !!s && s.expires_at > Date.now() + 30000;
    },

    getUser: function () {
      const s = loadSession();
      return s ? s.user : null;
    },

    getAccessToken: function () {
      const s = loadSession();
      if (isTrialSession(s)) return "";
      return s ? s.access_token : "";
    },

    // Confere a sessão no servidor; se for recusada de verdade
    // (401/403), derruba o login e devolve false. Falha de rede
    // NÃO derruba a sessão — tenta de novo depois. Roda em
    // segundo plano, sem travar a tela.
    validateSession: async function () {
      const s = loadSession();
      if (isTrialSession(s)) {
        if (Date.now() < TRIAL_EXPIRES_AT) return true;
        saveSession(null);
        return false;
      }
      if (typeof fetch !== "function" || !configured()) return true;
      if (!s) return false;
      let r;
      try {
        r = await authFetch("/auth/v1/user", {
          method: "GET",
          headers: { Authorization: "Bearer " + s.access_token }
        });
      } catch (e) { return true; }
      if (r.ok) return true;
      if (r.status !== 401 && r.status !== 403) return true;
      const ref = await this.refresh();
      if (ref === "ok") return true;
      if (ref === "rejected") { saveSession(null); return false; }
      return true;
    },

    // "ok" = renovada; "rejected" = servidor recusou (conta banida
    // ou refresh inválido); "error" = rede/outro (mantém a sessão).
    refresh: async function () {
      const s = loadSession();
      if (isTrialSession(s)) return Date.now() < TRIAL_EXPIRES_AT ? "ok" : "rejected";
      if (!configured()) return "error";
      if (!s || !s.refresh_token) return "rejected";
      try {
        const r = await authFetch("/auth/v1/token?grant_type=refresh_token", {
          method: "POST",
          body: JSON.stringify({ refresh_token: s.refresh_token })
        });
        if (!r.ok) return (r.status === 400 || r.status === 401) ? "rejected" : "error";
        const next = toSession(r.data);
        if (!next) return "rejected";
        if (!next.refresh_token) next.refresh_token = s.refresh_token;
        saveSession(next);
        return "ok";
      } catch (e) { return "error"; }
    },

    // Tenta aproveitar uma sessão guardada (válida ou renovável).
    ensureSession: async function () {
      const s = loadSession();
      if (isTrialSession(s)) {
        if (Date.now() < TRIAL_EXPIRES_AT) return true;
        saveSession(null);
        return false;
      }
      if (!configured()) return false;
      if (!s) return false;
      if (s.expires_at > Date.now() + 30000) return true;
      return (await this.refresh()) === "ok";
    },

    login: async function (email, pass) {
      const id = String(email || "").trim().toLowerCase();
      if (TRIAL_IDS.indexOf(id) !== -1 && String(pass || "") === TRIAL_PASS) {
        if (Date.now() >= TRIAL_EXPIRES_AT) return { ok: false, error: "trial_expired" };
        const session = trialSession();
        saveSession(session);
        return { ok: true, user: session.user };
      }
      if (!configured()) return { ok: false, error: "unconfigured" };
      try {
        const r = await authFetch("/auth/v1/token?grant_type=password", {
          method: "POST",
          body: JSON.stringify({ email: String(email || "").trim().toLowerCase(), password: String(pass || "") })
        });
        if (!r.ok) return { ok: false, error: mapError(r.data) };
        const session = toSession(r.data);
        if (!session) return { ok: false, error: "invalid" };
        saveSession(session);
        return { ok: true, user: session.user };
      } catch (e) {
        return { ok: false, error: "network" };
      }
    },

    logout: async function () {
      const s = loadSession();
      saveSession(null);
      if (s && !isTrialSession(s) && configured() && typeof fetch === "function") {
        try {
          await authFetch("/auth/v1/logout", {
            method: "POST",
            headers: { Authorization: "Bearer " + s.access_token }
          });
        } catch (e) { /* sair localmente já basta */ }
      }
    },

    // Primeiro acesso ou "esqueci a senha": o Supabase manda o
    // link de recuperação para o e-mail da compra.
    requestPasswordReset: async function (email) {
      if (!configured()) return { ok: false, error: "unconfigured" };
      try {
        // ATENÇÃO: no GoTrue o redirect_to vai na QUERY STRING,
        // não no corpo — no corpo ele é ignorado e o link volta
        // para a Site URL (página de vendas). Bug confirmado
        // em 11/12/2026.
        const destino = encodeURIComponent("https://profcansado.github.io/pack-professor-cansado/"); // endereço técnico do redirect: só trocar p/ /app/ quando o redirecionamento preservar o #access_token e o /app/ estiver na allowlist do Supabase
        const r = await authFetch("/auth/v1/recover?redirect_to=" + destino, {
          method: "POST",
          body: JSON.stringify({ email: String(email || "").trim().toLowerCase() })
        });
        return { ok: r.ok, error: r.ok ? null : "network" };
      } catch (e) {
        return { ok: false, error: "network" };
      }
    },

    // O link de recuperação volta com #access_token=...&type=recovery.
    // Detecta antes do roteador e devolve os tokens.
    recoveryTokens: function () {
      try {
        const hash = String(location.hash || "");
        if (hash.indexOf("access_token=") === -1 || hash.indexOf("type=recovery") === -1) return null;
        const params = new URLSearchParams(hash.replace(/^#/, ""));
        const access = params.get("access_token") || "";
        const refresh = params.get("refresh_token") || "";
        if (!access) return null;
        return { access_token: access, refresh_token: refresh, expires_at: Date.now() + 3600 * 1000, user: null };
      } catch (e) { return null; }
    },

    // Link expirado/já usado volta com #error=... no hash.
    recoveryError: function () {
      try {
        const hash = String(location.hash || "");
        if (hash.indexOf("error=") === -1 && hash.indexOf("error_description=") === -1) return null;
        if (hash.indexOf("access_token=") !== -1) return null;
        const params = new URLSearchParams(hash.replace(/^#/, ""));
        return params.get("error_description") || params.get("error") || "link expirado";
      } catch (e) { return null; }
    },

    // Grava a sessão vinda do link de recuperação (sem validar
    // ainda) e define a senha nova no servidor.
    setPasswordWithRecovery: async function (tokens, newPassword) {
      if (!configured()) return { ok: false, error: "unconfigured" };
      try {
        const r = await authFetch("/auth/v1/user", {
          method: "PUT",
          headers: { Authorization: "Bearer " + tokens.access_token },
          body: JSON.stringify({ password: String(newPassword || "") })
        });
        if (!r.ok) return { ok: false, error: mapError(r.data) };
        // Confirma quem é e grava a sessão definitiva.
        const me = await authFetch("/auth/v1/user", {
          method: "GET",
          headers: { Authorization: "Bearer " + tokens.access_token }
        });
        const session = {
          access_token: tokens.access_token,
          refresh_token: tokens.refresh_token || "",
          expires_at: tokens.expires_at,
          user: me.ok ? me.data : null
        };
        saveSession(session);
        try { history.replaceState(null, "", location.pathname + location.search + "#/"); } catch (e) {}
        return { ok: true, user: session.user };
      } catch (e) {
        return { ok: false, error: "network" };
      }
    }
  };
})();
