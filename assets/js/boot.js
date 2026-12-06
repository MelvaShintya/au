(function () {
  const STORAGE_KEY = "ch-boot-rescue";
  const HELP_ID = "ch-boot-help";
  let isRecovering = false;
  let detailMessage = "";
  let lastErrorMessage = "";

  function isAppStarted() {
    return Boolean(window.__chronadStarted || window.__autherStarted);
  }

  function detectLang() {
    try {
      const saved = localStorage.getItem("chronad-lang");
      if (saved === "en" || saved === "id") return saved;
    } catch {}
    return /^id\b|^in\b/i.test(navigator.language || "") ? "id" : "en";
  }

  const lang = detectLang();
  const copy =
    lang === "id"
      ? {
          title: "Chronad belum bisa dibuka",
          body: "Data kamu tetap tersimpan di perangkat ini. Coba muat ulang. Kalau masih begini, tunggu beberapa menit lalu coba lagi.",
          button: "Muat ulang",
          loadFailed: "Gagal memuat ",
          nothingDrawn: "Tidak ada tampilan yang tergambar",
        }
      : {
          title: "Chronad couldn’t open",
          body: "Your data is still saved on this device. Try reloading. If it still looks like this, wait a few minutes and try again.",
          button: "Reload",
          loadFailed: "Couldn’t load ",
          nothingDrawn: "Nothing was drawn",
        };

  function isSameOriginAsset(urlStr) {
    try {
      const parsed = new URL(urlStr, location.href);
      return parsed.origin === location.origin && /^\/assets\//.test(parsed.pathname);
    } catch {
      return false;
    }
  }

  function collectAssetUrls() {
    const urls = [];

    try {
      const entries = performance.getEntriesByType("resource");
      for (let i = 0; i < entries.length; i++) {
        if (isSameOriginAsset(entries[i].name)) {
          const cleanUrl = new URL(entries[i].name, location.href).href.split("?")[0];
          if (!urls.includes(cleanUrl)) urls.push(cleanUrl);
        }
      }
    } catch {}

    const nodes = document.querySelectorAll("script[src], link[href]");
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (el.tagName === "LINK" && !/stylesheet|modulepreload/i.test(el.rel || "")) {
        continue;
      }
      const rawUrl = el.src || el.href;
      if (!rawUrl) continue;

      try {
        const parsed = new URL(rawUrl, location.href);
        if (
          parsed.origin === location.origin &&
          /^\/assets\//.test(parsed.pathname) &&
          !urls.includes(parsed.href)
        ) {
          urls.push(parsed.href);
        }
      } catch {}
    }

    return urls;
  }

  function showRescueOverlay() {
    if (document.getElementById(HELP_ID)) return;

    const overlay = document.createElement("div");
    overlay.id = HELP_ID;
    overlay.setAttribute(
      "style",
      "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:#0b141a;color:#e9edef;font:15px/1.4 -apple-system,system-ui,Roboto,sans-serif;text-align:center"
    );

    const box = document.createElement("div");
    box.setAttribute("style", "max-width:340px");

    const titleEl = document.createElement("div");
    titleEl.setAttribute("style", "font-size:20px;font-weight:600;margin-bottom:8px");
    titleEl.textContent = copy.title;

    const bodyEl = document.createElement("div");
    bodyEl.setAttribute("style", "opacity:.75;margin-bottom:20px");
    bodyEl.textContent = copy.body;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = copy.button;
    btn.setAttribute(
      "style",
      "padding:10px 18px;border:0;border-radius:999px;background:#21c063;color:#0b141a;font:600 15px -apple-system,system-ui,Roboto,sans-serif;cursor:pointer"
    );
    btn.onclick = function () {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {}
      location.reload();
    };

    box.appendChild(titleEl);
    box.appendChild(bodyEl);
    box.appendChild(btn);

    if (detailMessage) {
      const detailEl = document.createElement("div");
      detailEl.setAttribute(
        "style",
        "font-size:12px;opacity:.45;margin-top:20px;word-break:break-word"
      );
      detailEl.textContent = detailMessage;
      box.appendChild(detailEl);
    }

    overlay.appendChild(box);
    (document.body || document.documentElement).appendChild(overlay);
  }

  function triggerRecovery(forceWhenStarted) {
    if ((isAppStarted() && !forceWhenStarted) || isRecovering) return;
    isRecovering = true;

    let lastAttempt = 0;
    try {
      lastAttempt = Number(sessionStorage.getItem(STORAGE_KEY)) || 0;
    } catch {}

    if (Date.now() - lastAttempt < 60000 || navigator.onLine === false) {
      showRescueOverlay();
      return;
    }

    try {
      sessionStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}

    const tasks = [];
    const assetUrls = collectAssetUrls();
    for (let i = 0; i < assetUrls.length; i++) {
      tasks.push(
        fetch(assetUrls[i], { cache: "reload", credentials: "same-origin" }).catch(function () {})
      );
    }

    if (window.caches && caches.keys) {
      tasks.push(
        caches
          .keys()
          .then(function (keys) {
            return Promise.all(
              keys
                .filter(function (k) {
                  return k.indexOf("chronad-") === 0;
                })
                .map(function (k) {
                  return caches.delete(k);
                })
            );
          })
          .catch(function () {})
      );
    }

    if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
      tasks.push(
        navigator.serviceWorker
          .getRegistrations()
          .then(function (regs) {
            return Promise.all(
              regs.map(function (r) {
                return r.unregister();
              })
            );
          })
          .catch(function () {})
      );
    }

    let reloaded = false;
    const reloadOnce = function () {
      if (!reloaded) {
        reloaded = true;
        location.reload();
      }
    };

    Promise.all(tasks).then(reloadOnce, reloadOnce);
    setTimeout(reloadOnce, 8000);
  }

  window.addEventListener(
    "error",
    function (event) {
      const target = event && event.target;
      if (target && target !== window && (target.tagName === "SCRIPT" || target.tagName === "LINK")) {
        const src = target.src || target.href;
        if (isSameOriginAsset(src)) {
          const pathname = new URL(src, location.href).pathname;
          detailMessage = detailMessage || copy.loadFailed + pathname;
          triggerRecovery(target.tagName === "LINK" && /stylesheet/i.test(target.rel || ""));
        }
        return;
      }

      if (event && event.message) {
        const loc = event.filename
          ? " (" + String(event.filename).split("/").pop() + ":" + event.lineno + ")"
          : "";
        lastErrorMessage = lastErrorMessage || String(event.message) + loc;
        if (!isAppStarted()) {
          detailMessage = detailMessage || String(event.message);
        }
      }
    },
    true
  );

  window.addEventListener("unhandledrejection", function (event) {
    const reason = event && event.reason;
    lastErrorMessage =
      lastErrorMessage || String((reason && (reason.message || reason)) || "unhandled rejection");
  });

  function hasVisibleContent() {
    const helpEl = document.getElementById(HELP_ID);
    if (!document.body) return false;

    const ignored = [helpEl].concat(
      Array.prototype.slice.call(document.querySelectorAll(".update-toast, .undo-toast"))
    );
    const allEls = document.body.getElementsByTagName("*");
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    for (let i = 0; i < allEls.length && i < 6000; i++) {
      const el = allEls[i];
      let skip = false;

      for (let j = 0; j < ignored.length; j++) {
        if (ignored[j] && (el === ignored[j] || ignored[j].contains(el))) {
          skip = true;
          break;
        }
      }
      if (skip) continue;

      const tag = String(el.tagName).toUpperCase();
      let hasContent =
        tag === "IMG" || tag === "SVG" || tag === "CANVAS" || tag === "VIDEO";

      if (!hasContent) {
        for (let node = el.firstChild; node; node = node.nextSibling) {
          if (node.nodeType === 3 && /\S/.test(node.data)) {
            hasContent = true;
            break;
          }
        }
      }

      if (hasContent) {
        const rect = el.getBoundingClientRect();
        if (
          rect.width > 1 &&
          rect.height > 1 &&
          rect.right > 0 &&
          rect.bottom > 0 &&
          rect.left < vw &&
          rect.top < vh
        ) {
          const style = window.getComputedStyle(el);
          if (
            style.visibility !== "hidden" &&
            style.display !== "none" &&
            Number(style.opacity) > 0.05
          ) {
            return true;
          }
        }
      }
    }

    return false;
  }

  function getClientSummary() {
    const ua = navigator.userAgent || "";
    const browser =
      (/(SamsungBrowser|EdgA|OPR|CriOS|FxiOS|Firefox|Chrome)\/[\d.]+/.exec(ua) ||
        /Version\/[\d.]+/.exec(ua) || [""])[0];
    const os = (/Android [\d.]+/.exec(ua) || /OS [\d_]+ like Mac/.exec(ua) || [""])[0]
      .replace(" like Mac", "")
      .replace(/_/g, ".");
    return [browser, os].filter(Boolean).join(", ");
  }

  function monitorBlankScreen() {
    let emptyChecks = 0;
    const check = function () {
      if (!isAppStarted() || document.visibilityState === "hidden") return;
      if (hasVisibleContent()) {
        emptyChecks = 0;
        return;
      }

      emptyChecks++;
      if (emptyChecks < 2) return;

      detailMessage =
        (lastErrorMessage || copy.nothingDrawn) + " · " + getClientSummary();
      triggerRecovery(true);

      const watcher = setInterval(function () {
        const helpEl = document.getElementById(HELP_ID);
        if (helpEl && hasVisibleContent()) {
          helpEl.parentNode.removeChild(helpEl);
          clearInterval(watcher);
        }
      }, 3000);
    };

    setTimeout(check, 6000);
    setTimeout(check, 12000);
  }

  window.addEventListener("load", function () {
    setTimeout(function () {
      if (!isAppStarted()) triggerRecovery(false);
    }, 3000);
    monitorBlankScreen();
  });
})();