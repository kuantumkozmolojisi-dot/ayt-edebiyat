import { $, state } from "./context.js";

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
