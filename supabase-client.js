(function () {
  var PROJECT_REF = "domtibkesnchgmyrecxy";
  var SUPABASE_URL = "https://domtibkesnchgmyrecxy.supabase.co";
  var KEY_STORAGE = "encorpei_supabase_publishable_key";

  function getPublishableKey() {
    if (window.ENCORPEI_CONFIG && window.ENCORPEI_CONFIG.supabasePublishableKey) {
      return String(window.ENCORPEI_CONFIG.supabasePublishableKey).trim();
    }
    try {
      return String(localStorage.getItem(KEY_STORAGE) || "").trim();
    } catch (err) {
      return "";
    }
  }

  function setPublishableKey(key) {
    try {
      if (key && String(key).trim()) localStorage.setItem(KEY_STORAGE, String(key).trim());
      else localStorage.removeItem(KEY_STORAGE);
    } catch (err) {
      // ignore storage errors in private browsing
    }
  }

  function isConfigured() {
    var k = getPublishableKey();
    return Boolean(k && k.indexOf("COLE_SUA_CHAVE") === -1);
  }

  function getHeaders(accessToken) {
    var key = getPublishableKey();
    var headers = {
      apikey: key,
      "Content-Type": "application/json"
    };
    if (accessToken) {
      headers.Authorization = "Bearer " + accessToken;
    } else if (key) {
      headers.Authorization = "Bearer " + key;
    }
    return headers;
  }

  function healthCheck() {
    if (!isConfigured()) {
      return Promise.resolve({
        ok: false,
        configured: false,
        url: SUPABASE_URL,
        message: "Publishable key não configurada (modo demonstração local ativo)."
      });
    }
    return fetch(SUPABASE_URL + "/rest/v1/", {
      method: "GET",
      headers: getHeaders()
    }).then(function (res) {
      return {
        ok: res.ok,
        configured: true,
        status: res.status,
        url: SUPABASE_URL
      };
    }).catch(function (err) {
      return {
        ok: false,
        configured: true,
        url: SUPABASE_URL,
        error: String(err && err.message ? err.message : err)
      };
    });
  }

  window.EncorpeiSupabase = {
    projectRef: PROJECT_REF,
    url: SUPABASE_URL,
    isConfigured: isConfigured,
    getPublishableKey: getPublishableKey,
    setPublishableKey: setPublishableKey,
    getHeaders: getHeaders,
    healthCheck: healthCheck
  };
})();
