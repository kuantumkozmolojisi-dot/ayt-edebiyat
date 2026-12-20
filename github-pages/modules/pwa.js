import { toast } from "./ui.js";

export function registerPwaInstall() {
  // PWA installation: browsers expose the native install prompt through this event.
  let deferredInstallPrompt = null;
  const installAppButton = document.querySelector("#install-app-button");
  const isAppInstalled = () =>
    window.matchMedia?.("(display-mode: standalone)")?.matches ||
    window.navigator.standalone === true;
  
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (installAppButton) {
      installAppButton.hidden = false;
      installAppButton.textContent = "↓ Uygulamayı yükle";
    }
  });
  
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (installAppButton) installAppButton.textContent = "✓ Uygulama yüklendi";
    toast("NetRota ana ekranına eklendi. İyi çalışmalar!");
  });
  
  if (installAppButton) {
    installAppButton.addEventListener("click", async () => {
      if (isAppInstalled()) {
        toast("NetRota zaten cihazına yüklenmiş. Ana ekrandaki simgesinden açabilirsin.");
        return;
      }
  
      if (deferredInstallPrompt) {
        installAppButton.disabled = true;
        try {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice?.outcome === "accepted") {
            installAppButton.textContent = "✓ Yükleme seçildi";
            toast("NetRota yükleniyor. İşlem tamamlanınca ana ekranında görünecek.");
          } else {
            toast("Yükleme iptal edildi. İstediğin zaman tekrar deneyebilirsin.");
          }
        } catch (error) {
          console.warn("NetRota install prompt failed:", error);
          toast("Otomatik yükleme açılamadı. Tarayıcı menüsünden 'Ana ekrana ekle' seçeneğini kullan.", true);
        } finally {
          deferredInstallPrompt = null;
          installAppButton.disabled = false;
        }
        return;
      }
  
      const ua = navigator.userAgent || "";
      if (/iPhone|iPad|iPod/i.test(ua)) {
        toast("iPhone/iPad: Safari'de Paylaş düğmesine bas, ardından 'Ana Ekrana Ekle'yi seç.");
      } else if (/Android/i.test(ua)) {
        toast("Tarayıcı menüsünü (⋮) aç ve 'Uygulamayı yükle' veya 'Ana ekrana ekle' seçeneğine dokun. Seçenek görünmüyorsa sayfayı yenileyip tekrar dene.");
      } else {
        toast("Tarayıcı menüsünden 'Uygulamayı yükle' veya 'Kısayol oluştur' seçeneğini kullan.");
      }
    });
  }
}
