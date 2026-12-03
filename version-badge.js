(function () {
  async function injectVersionBadge() {
    try {
      const res = await fetch("/version.json?t=" + Date.now(), { cache: "no-store" });
      const data = await res.json();
      const ver = data.version || "1.1";
      const authBtn = document.getElementById("authBtn");
      if (!authBtn || document.getElementById("codeonVersionBadge")) return;
      const badge = document.createElement("div");
      badge.id = "codeonVersionBadge";
      badge.textContent = "Codeon AI • v" + ver;
      badge.style.cssText = "text-align:center;font-size:11px;opacity:0.55;margin-top:10px;letter-spacing:0.4px;user-select:none;";
      authBtn.parentElement.appendChild(badge);
    } catch (_) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectVersionBadge);
  } else {
    injectVersionBadge();
  }
})();
