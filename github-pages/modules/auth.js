import { cfg, supabase, root, $, state } from "./core.js";
import { toast, empty, setOnline, updateProfileBar, loadProfile, nav, render } from "./ui.js";
import { home } from "./learning.js";

const NETROTA_PRODUCTION_URL = "https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/";
const NETROTA_PRODUCTION = new URL(NETROTA_PRODUCTION_URL);
const oauthProviders = {
  github: { provider: "github", label: "GitHub" }
};
let authSessionReady = false;
let pendingPasswordRecovery = false;

// Listen before the initial PKCE exchange so the PASSWORD_RECOVERY event is not missed.
supabase.auth.onAuthStateChange((event, session) => {
  if (event === "PASSWORD_RECOVERY") {
    pendingPasswordRecovery = true;
    if (authSessionReady) {
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
      setRecoveryMode(true);
    }
    return;
  }
  if (!authSessionReady) return;
  if (["SIGNED_IN", "SIGNED_OUT", "TOKEN_REFRESHED", "USER_UPDATED"].includes(event)) {
    queueMicrotask(() => void syncSession(session));
  }
});


export function setAuthMode(mode) {
  // Always return to the normal login/signup form when changing modes.
  setRecoveryMode(false);
  state.authMode = mode === "signup" ? "signup" : "login";
  const signup = state.authMode === "signup";
  state.authStep = signup ? "signup" : "email";
  $("#auth-display-field").hidden = !signup;
  $("#auth-password-field").hidden = !signup;
  $("#auth-password-confirm-field").hidden = !signup;
  $("#auth-email").required = true;
  $("#auth-name").required = signup;
  $("#auth-forgot-password").hidden = signup;
  $("#auth-password").required = signup;
  $("#auth-password-confirm").required = signup;
  $("#auth-password").autocomplete = signup ? "new-password" : "current-password";
  $("#auth-password-back").hidden = true;
  $("#auth-title").textContent = signup ? "Hesabını oluştur" : "Tekrar hoş geldin";
  $("#auth-copy").textContent = signup
    ? "Ücretsiz NetRota hesabını oluştur ve öğrenmeye başla."
    : "NetRota hesabına giriş yaparak kaldığın yerden devam et.";
  $("#auth-submit").textContent = signup ? "Kaydol" : "Devam";
  $("#auth-footer-prompt").textContent = signup ? "Zaten hesabın var mı?" : "Hesabın yok mu?";
  $("#auth-mode-toggle").dataset.authMode = signup ? "login" : "signup";
  $("#auth-mode-toggle").textContent = signup ? "Giriş yap" : "Kaydol";
  $("#auth-message").textContent = "";
  $("#auth-social-hint").textContent = "GitHub ile giriş, NetRota'yı açtığın aynı tarayıcıda tamamlanır. Tarayıcılar arasında oturum paylaşılmaz.";
  $("#auth-password").value = "";
  $("#auth-password-confirm").value = "";
}

export function setRecoveryMode(enabled) {
  const signup = state.authMode === "signup";
  $("#auth-fields").hidden = enabled;
  $("#auth-recovery-fields").hidden = !enabled;
  $("#auth-divider").hidden = enabled;
  $("#oauth-options").hidden = enabled;
  $("#auth-social-hint").hidden = enabled;
  $("#auth-footer").hidden = enabled;
  $("#auth-legal").hidden = enabled;
  $("#auth-forgot-password").hidden = enabled || signup;
  $("#auth-title").textContent = enabled
    ? "Yeni şifre belirle"
    : signup ? "Hesabını oluştur" : "Tekrar hoş geldin";
  $("#auth-copy").textContent = enabled
    ? "NetRota hesabın için yeni ve güvenli bir şifre oluştur."
    : signup
      ? "Ücretsiz NetRota hesabını oluştur ve öğrenmeye başla."
      : "NetRota hesabına giriş yaparak kaldığın yerden devam et.";
  if (enabled) {
    $("#auth-new-password").value = "";
    $("#auth-new-password-confirm").value = "";
  }
  $("#auth-message").textContent = "";
}

export function showLoginPasswordStep() {
  state.authStep = "password";
  $("#auth-password-field").hidden = false;
  $("#auth-password").required = true;
  $("#auth-password").autocomplete = "current-password";
  $("#auth-password-back").hidden = false;
  $("#auth-submit").textContent = "Giriş yap";
  $("#auth-copy").textContent = "E-posta adresin hazır. Şifreni girerek NetRota'ya devam et.";
  $("#auth-message").textContent = "";
  $("#auth-password").focus();
}

export function returnToEmailStep() {
  state.authStep = "email";
  $("#auth-password-field").hidden = true;
  $("#auth-password").required = false;
  $("#auth-password-back").hidden = true;
  $("#auth-submit").textContent = "Devam";
  $("#auth-copy").textContent = "NetRota hesabına giriş yaparak kaldığın yerden devam et.";
  $("#auth-message").textContent = "";
}

export function cleanOAuthParams(url) {
  ["code", "sb_flow_id", "error", "error_code", "error_description", "netrota_oauth", "type"].forEach(key => url.searchParams.delete(key));
  history.replaceState({}, document.title, url.pathname + url.search + url.hash);
}

export function isCanonicalPagesOrigin() {
  const currentPath = window.location.pathname.endsWith("/")
    ? window.location.pathname
    : window.location.pathname + "/";
  return window.location.origin === NETROTA_PRODUCTION.origin &&
    currentPath === NETROTA_PRODUCTION.pathname;
}

export async function startSocialLogin(providerKey, activeButton) {
  const provider = oauthProviders[providerKey];
  if (!provider) {
    toast("Bilinmeyen giriş sağlayıcısı.", true);
    return;
  }

  // PKCE verifier and callback must stay in the same browser profile.
  if (!isCanonicalPagesOrigin()) {
    const target = new URL(NETROTA_PRODUCTION_URL);
    target.searchParams.set("netrota_oauth", providerKey);
    window.location.assign(target.toString());
    return;
  }

  const buttons = [...document.querySelectorAll("[data-auth-provider]")];
  const message = $("#auth-message");
  if (buttons.some(button => button.dataset.busy === "true")) return;

  buttons.forEach(button => {
    button.disabled = true;
    button.dataset.busy = "true";
    button.setAttribute("aria-busy", "true");
  });
  activeButton?.classList.add("is-loading");
  const title = activeButton?.querySelector(".oauth-title");
  if (title) title.textContent = "Bağlanıyor…";
  message.textContent = provider.label + " bağlantısı hazırlanıyor…";
  $("#auth-social-hint").textContent =
    "Güvenli giriş aynı tarayıcıda açılacak. Giriş tamamlanınca NetRota'ya otomatik döneceksin.";

  try {
    // Do not open a blank popup or ask Android to choose another browser.
    // Supabase stores the PKCE verifier, then performs a top-level redirect.
    // Ask Supabase for the authorization URL without letting the SDK choose
    // a popup or another browsing context. Navigate the current PWA window
    // explicitly so the PKCE verifier remains in this Chrome profile.
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: provider.provider,
      options: {
        redirectTo: NETROTA_PRODUCTION_URL,
        skipBrowserRedirect: true
      }
    });
    if (error) throw error;
    if (!data?.url) throw new Error("GitHub yetkilendirme bağlantısı oluşturulamadı.");
    const authorizationUrl = new URL(data.url);
    const supabaseOrigin = new URL(cfg.SUPABASE_URL).origin;
    if (authorizationUrl.origin !== supabaseOrigin || !authorizationUrl.pathname.startsWith("/auth/v1/authorize")) {
      throw new Error("Güvenli olmayan veya beklenmeyen OAuth yönlendirmesi engellendi.");
    }
    window.location.replace(authorizationUrl.toString());
  } catch (error) {
    const raw = error?.message || "Bilinmeyen bir OAuth hatası.";
    const lower = raw.toLocaleLowerCase("en");
    let explanation = raw;
    if (lower.includes("code verifier") || lower.includes("pkce") || lower.includes("verifier")) {
      explanation = "Güvenlik doğrulaması farklı bir tarayıcıda veya profilde tamamlanmış. Giriş işlemini NetRota'yı açtığın aynı tarayıcı içinde yeniden başlat.";
    } else if (lower.includes("provider") && (lower.includes("disabled") || lower.includes("not enabled"))) {
      explanation = "GitHub sağlayıcısı Supabase Auth içinde etkin değil. Auth → Providers bölümünü kontrol et.";
    } else if (lower.includes("redirect") || lower.includes("allow list")) {
      explanation = "GitHub Pages dönüş adresi Supabase izin listesinde yok. Auth → URL Configuration bölümüne " + NETROTA_PRODUCTION_URL + " adresini ekle.";
    } else if (lower.includes("client") && (lower.includes("secret") || lower.includes("id"))) {
      explanation = "OAuth Client ID / Client Secret bilgileri eksik veya hatalı.";
    }
    message.textContent = provider.label + " ile giriş başlatılamadı: " + explanation;
    $("#auth-social-hint").textContent = "Giriş başlatılamadı. Yukarıdaki açıklamayı kontrol et.";
    toast(message.textContent, true);
    buttons.forEach(button => {
      button.disabled = false;
      delete button.dataset.busy;
      button.removeAttribute("aria-busy");
      button.classList.remove("is-loading");
    });
    if (title) title.textContent = activeButton?.dataset.label || provider.label + " ile devam et";
    console.error("NetRota OAuth start failed:", provider.provider, error);
  }
}

export async function sendPasswordReset() {
  const email = $("#auth-email").value.trim().toLowerCase();
  const message = $("#auth-message");
  const button = $("#auth-forgot-password");
  if (!email) {
    message.textContent = "Önce hesabına bağlı e-posta adresini yaz.";
    $("#auth-email").focus();
    return;
  }

  button.disabled = true;
  const oldLabel = button.textContent;
  button.textContent = "Bağlantı gönderiliyor…";
  message.textContent = "Şifre yenileme e-postası hazırlanıyor…";
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: NETROTA_PRODUCTION_URL
    });
    if (error) throw error;
    message.textContent = "Şifre yenileme bağlantısı gönderildiyse e-posta gelen kutunu ve spam klasörünü kontrol et.";
    toast("Şifre yenileme isteği gönderildi. E-postanı kontrol et.");
  } catch (error) {
    message.textContent = error?.message || "Şifre yenileme isteği gönderilemedi.";
    toast(message.textContent, true);
  } finally {
    button.disabled = false;
    button.textContent = oldLabel;
  }
}

export async function updateRecoveredPassword() {
  const password = $("#auth-new-password").value;
  const confirmation = $("#auth-new-password-confirm").value;
  const button = $("#auth-recovery-submit");
  const message = $("#auth-message");
  if (password.length < 8) {
    message.textContent = "Yeni şifren en az 8 karakter olmalı.";
    $("#auth-new-password").focus();
    return;
  }
  if (password !== confirmation) {
    message.textContent = "Yeni şifreler birbiriyle eşleşmiyor.";
    $("#auth-new-password-confirm").focus();
    return;
  }

  button.disabled = true;
  button.textContent = "Şifre güncelleniyor…";
  try {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    $("#auth-dialog").close();
    setRecoveryMode(false);
    toast("Şifren yenilendi. NetRota hesabın açık.");
  } catch (error) {
    message.textContent = error?.message || "Şifre güncellenemedi.";
    toast(message.textContent, true);
  } finally {
    button.disabled = false;
    button.textContent = "Şifreyi kaydet";
  }
}

export async function login(event) {
  if (event) event.preventDefault();
  const form = $("#auth-form");
  const values = new FormData(form);
  const email = String(values.get("email") || "").trim().toLowerCase();
  const password = String(values.get("password") || "");
  const display = String(values.get("display_name") || "").trim();
  const confirm = String(values.get("password_confirm") || "");
  const signup = state.authMode === "signup";
  const button = $("#auth-submit");
  const message = $("#auth-message");

  if (!email) {
    message.textContent = "Lütfen e-posta adresini yaz.";
    $("#auth-email").focus();
    return;
  }
  if (!signup && state.authStep === "email") {
    showLoginPasswordStep();
    return;
  }
  if (!password) {
    message.textContent = "Lütfen şifreni yaz.";
    $("#auth-password").focus();
    return;
  }

  button.disabled = true;
  button.textContent = signup ? "Hesap oluşturuluyor…" : "Giriş yapılıyor…";
  try {
    if (signup) {
      if (password.length < 8) throw new Error("Şifren en az 8 karakter olmalı.");
      if (password !== confirm) throw new Error("Şifreler birbiriyle eşleşmiyor.");
      if (!display) throw new Error("Lütfen görünen adını yaz.");
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: display } }
      });
      if (error) throw error;
      if (data.session) {
        $("#auth-dialog").close();
        toast("Hesabın oluşturuldu. NetRota'ya hoş geldin!");
        await syncSession(data.session);
      } else {
        message.textContent = "Kayıt alındı ancak oturum açılmadı. Supabase'de Email → Confirm email ayarının kapalı olduğunu kontrol et.";
        toast("Kayıt tamamlandı; oturum açılamadı.", true);
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      $("#auth-dialog").close();
      toast("Tekrar hoş geldin!");
      await syncSession(data.session);
    }
  } catch (error) {
    message.textContent = error?.message || "İşlem tamamlanamadı.";
    toast(message.textContent, true);
  } finally {
    button.disabled = false;
    button.textContent = signup ? "Kaydol" : state.authStep === "email" ? "Devam" : "Giriş yap";
  }
}

export async function logout() {
  const {error}=await supabase.auth.signOut(); if(error) throw error;
  state.user=null;state.profile=null;updateProfileBar();toast("Oturum kapatıldı.");nav("home");
}

export async function syncSession(session) {
  const next=session?.user||null,changed=next?.id!==state.user?.id;state.user=next;
  if(changed||!state.profile) await loadProfile();
  updateProfileBar();setOnline(true,state.user?"Supabase'e bağlı":"Genel içerikler açık");
  await render();
}

export async function boot() {
  setAuthMode("login");
  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_PUBLISHABLE_KEY) {
    root.innerHTML = empty("Supabase yapılandırması eksik", "github-pages/config.js içindeki URL ve publishable anahtarı kontrol et.");
    setOnline(false, "Yapılandırma eksik");
    return;
  }

  const startupUrl = new URL(window.location.href);
  const pendingProvider = startupUrl.searchParams.get("netrota_oauth");
  if (pendingProvider) cleanOAuthParams(startupUrl);

  try {
    let session = null;
    let callbackError = null;
    const callbackUrl = new URL(window.location.href);
    const oauthError = callbackUrl.searchParams.get("error_description") ||
      callbackUrl.searchParams.get("error");
    const code = callbackUrl.searchParams.get("code");
    const flowId = callbackUrl.searchParams.get("sb_flow_id");
    const recoveryType = callbackUrl.searchParams.get("type") === "recovery";

    if (oauthError) {
      callbackError = oauthError;
      cleanOAuthParams(callbackUrl);
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      session = data.session;
    } else if (code) {
      const { data, error } = await supabase.auth.exchangeCodeForSession(
        code,
        flowId ? { flowId } : undefined
      );
      cleanOAuthParams(callbackUrl);
      if (error) throw error;
      session = data.session;
      if (!session) throw new Error("Sağlayıcı doğrulandı fakat NetRota oturumu oluşturulamadı.");
    } else {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      session = data.session;
    }

    await syncSession(session);
    authSessionReady = true;
    setOnline(true, state.user ? "NetRota hesabına bağlı" : "Genel içerikler açık");
    if (recoveryType || pendingPasswordRecovery) {
      setRecoveryMode(true);
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
    }

    if (callbackError) {
      setAuthMode("login");
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
      $("#auth-message").textContent = "Sosyal giriş tamamlanmadı: " + callbackError;
      $("#auth-social-hint").textContent = "Sağlayıcı hesabındaki izin veya geri dönüş ayarını kontrol et.";
      toast("Sosyal giriş tamamlanmadı: " + callbackError, true);
    } else if (session?.user && code && !recoveryType) {
      $("#auth-dialog").close();
      toast("Giriş başarılı. NetRota'ya hoş geldin!");
    }

    if (pendingProvider && oauthProviders[pendingProvider]) {
      setAuthMode("login");
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
      const button = document.querySelector('[data-auth-provider="' + pendingProvider + '"]');
      await startSocialLogin(pendingProvider, button);
    } else if (pendingProvider) {
      setAuthMode("login");
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
      $("#auth-message").textContent = "Tanımlanmamış giriş sağlayıcısı.";
    }
  } catch (error) {
    console.error("NetRota auth initialization/callback failed:", error);
    authSessionReady = true;
    setOnline(false, "Giriş doğrulanamadı");
    setAuthMode("login");
    if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
    $("#auth-message").textContent = error?.message || "Oturum doğrulanamadı. Sosyal giriş işlemini yeniden başlat.";
    $("#auth-social-hint").textContent = "Giriş akışı tamamlanamadı. NetRota'nın yayın adresinden yeniden dene.";
    try {
      const { data } = await supabase.auth.getSession();
      await syncSession(data.session);
    } catch (_) {}
  }

  let sharedSessionRefreshRunning = false;
  const refreshFromSharedBrowser = async () => {
    if (!authSessionReady || sharedSessionRefreshRunning || document.visibilityState === "hidden") return;
    sharedSessionRefreshRunning = true;
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      const nextId = data.session?.user?.id || null;
      const currentId = state.user?.id || null;
      if (nextId !== currentId) await syncSession(data.session);
    } catch (error) {
      console.warn("NetRota shared-browser session refresh failed:", error);
    } finally {
      sharedSessionRefreshRunning = false;
    }
  };
  window.addEventListener("focus", () => void refreshFromSharedBrowser());
  window.addEventListener("pageshow", () => {
    // A cancelled OAuth attempt can restore the PWA from the back/forward cache.
    document.querySelectorAll("[data-auth-provider]").forEach(button => {
      button.disabled = false;
      delete button.dataset.busy;
      button.removeAttribute("aria-busy");
      button.classList.remove("is-loading");
      const title = button.querySelector(".oauth-title");
      if (title) title.textContent = button.dataset.label || "GitHub ile devam et";
    });
    void refreshFromSharedBrowser();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) void refreshFromSharedBrowser();
  });
  window.addEventListener("storage", event => {
    if (event.key && event.key.endsWith("-auth-token")) void refreshFromSharedBrowser();
  });
}
