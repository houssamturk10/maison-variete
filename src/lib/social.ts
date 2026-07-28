export const SOCIAL = {
  instagram: {
    web: "https://www.instagram.com/maison_varietes/",
    username: "maison_varietes",
    ios: "instagram://user?username=maison_varietes",
    android: "intent://instagram.com/_u/maison_varietes/#Intent;package=com.instagram.android;scheme=https;end",
  },
  tiktok: {
    web: "https://www.tiktok.com/@varit209",
    username: "varit209",
    ios: "snssdk1233://user/profile/varit209",
    android: "intent://www.tiktok.com/@varit209#Intent;package=com.zhiliaoapp.musically;scheme=https;end",
  },
} as const;

export type SocialKey = keyof typeof SOCIAL;

function ua() {
  return typeof navigator === "undefined" ? "" : navigator.userAgent || "";
}

export function isIOS() {
  const s = ua();
  return /iPad|iPhone|iPod/.test(s) || (/Macintosh/.test(s) && typeof document !== "undefined" && "ontouchend" in document);
}

export function isAndroid() {
  return /Android/i.test(ua());
}

export function isMobileDevice() {
  return isIOS() || isAndroid();
}

/**
 * Opens the native app when possible, falling back to the web profile
 * after ~800ms if the app never took over the page.
 */
export function openSocial(key: SocialKey) {
  const target = SOCIAL[key];

  if (!isMobileDevice()) {
    window.open(target.web, "_blank", "noopener,noreferrer");
    return;
  }

  let fellBack = false;
  const start = Date.now();

  const goWeb = () => {
    if (fellBack) return;
    fellBack = true;
    cleanup();
    window.location.href = target.web;
  };

  const cancel = () => {
    if (document.hidden || document.visibilityState === "hidden") {
      fellBack = true;
      cleanup();
      clearTimeout(timer);
    }
  };

  const cleanup = () => {
    document.removeEventListener("visibilitychange", cancel);
    window.removeEventListener("pagehide", cancel);
    window.removeEventListener("blur", cancel);
  };

  document.addEventListener("visibilitychange", cancel);
  window.addEventListener("pagehide", cancel);
  window.addEventListener("blur", cancel);

  const timer = window.setTimeout(() => {
    // If more than ~1.6s of wall time passed the tab was likely suspended (app opened).
    if (Date.now() - start > 1600) {
      cleanup();
      return;
    }
    goWeb();
  }, 800);

  if (isAndroid()) {
    // Chrome / Samsung Internet honour intent:// URIs and fall back on their own.
    window.location.href = target.android;
  } else {
    // iOS Safari/Chrome: custom scheme, silently fails if the app is missing.
    window.location.href = target.ios;
  }
}
