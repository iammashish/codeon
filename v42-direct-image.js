(function () {
  const IMAGE_INTENT_RE = /^(generate|create|draw|make|design|render|paint)\s+(an?\s+)?(image|picture|photo|illustration|art|logo|wallpaper|poster|sketch)\b|\b(image|photo|picture|tasveer)\s+(banao|bana\s*do|generate\s*karo|create\s*karo)\b/i;

  function hookDirectImageIntent() {
    const form = document.getElementById("composerForm") || document.querySelector("form");
    const input = document.getElementById("promptInput");
    const sendBtn = document.getElementById("sendBtn");
    if (!input) return;

    function maybeEnableImageMode() {
      const val = (input.value || "").trim();
      if (val && IMAGE_INTENT_RE.test(val)) {
        window.__v29CreateImageMode = true;
      }
    }

    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) maybeEnableImageMode();
    }, true);
    if (sendBtn) sendBtn.addEventListener("click", maybeEnableImageMode, true);
    if (form) form.addEventListener("submit", maybeEnableImageMode, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hookDirectImageIntent);
  } else {
    hookDirectImageIntent();
  }
})();
