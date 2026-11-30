(() => {
  "use strict";

  function toast(msg) {
    try {
      let el = document.getElementById("v40Toast");
      if (!el) {
        el = document.createElement("div");
        el.id = "v40Toast";
        el.style.cssText = "position:fixed;bottom:96px;left:50%;transform:translateX(-50%);z-index:2147483647;padding:8px 16px;border-radius:999px;background:#111827;color:#fff;font-size:12.5px;box-shadow:0 8px 20px rgba(0,0,0,.25);pointer-events:none;transition:opacity .2s;opacity:0;";
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.opacity = "1";
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.style.opacity = "0"; }, 2600);
    } catch (_) {}
  }

  function closeSidebarExact() {
    try {
      const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
      const overlay = document.getElementById("sidebarOverlay") || document.querySelector(".sidebar-overlay");
      if (sidebar) sidebar.classList.remove("open", "active", "show");
      if (overlay) {
        overlay.classList.add("hidden");
        overlay.classList.remove("open", "active", "show");
      }
    } catch (_) {}
  }

  // 1. Keep #sidebarOverlay strictly behind #sidebar & prevent inside clicks from closing sidebar
  function fixSidebarLayering() {
    try {
      const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
      const overlay = document.getElementById("sidebarOverlay") || document.querySelector(".sidebar-overlay");

      if (overlay) {
        overlay.style.zIndex = "40";
        if (!overlay.dataset.v40Bound) {
          overlay.dataset.v40Bound = "1";
          overlay.addEventListener("click", (e) => {
            if (e.target === overlay) closeSidebarExact();
          });
        }
      }

      if (sidebar) {
        sidebar.style.zIndex = "50";
        if (!sidebar.dataset.v40Bound) {
          sidebar.dataset.v40Bound = "1";
          sidebar.addEventListener("click", (e) => {
            e.stopPropagation();
          });
        }
      }
    } catch (_) {}
  }

  // 2. Fix #userQuota footer status ("Signed in" / email when logged in)
  function fixFooterQuota() {
    try {
      const quota = document.getElementById("userQuota");
      const authBtn = document.getElementById("authBtn");
      if (!quota) return;
      const isSignedIn = authBtn && /signs*out|logs*out/i.test(authBtn.textContent || "");
      let email = "";
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i) || "";
          if (k.startsWith("firebase:authUser:")) {
            const u = JSON.parse(localStorage.getItem(k) || "{}");
            if (u && u.email) { email = u.email; break; }
          }
        }
      } catch (_) {}
      if ((isSignedIn || email) && /signs*ins*required/i.test(quota.textContent || "")) {
        quota.textContent = email || "Signed in";
      }
    } catch (_) {}
  }

  // 3. Memory & Preferences clean close-sidebar -> open-modal flow
  function bindMemoryModalFlow() {
    document.addEventListener("click", (e) => {
      try {
        const btn = e.target.closest("button, a, [role='button']");
        if (!btn) return;
        const txt = (btn.textContent || "").trim().toLowerCase();
        if (txt.includes("memory & preferences") || btn.id === "openMemoryBtn" || btn.id === "memoryBtn") {
          closeSidebarExact();
          setTimeout(() => {
            closeSidebarExact();
            const modals = document.querySelectorAll("#memoryModal, #v29MemoryModal, .v29-modal-backdrop, [id*='memory' i]");
            modals.forEach((m) => {
              if (m.tagName === "DIV" && (m.classList.contains("v29-modal-backdrop") || m.classList.contains("modal") || m.id.toLowerCase().includes("modal"))) {
                m.classList.remove("hidden");
                m.style.display = "flex";
                m.style.zIndex = "2147483647";
              }
            });
          }, 30);
        }
      } catch (_) {}
    }, true);
  }

  // 4. Top Header Dark Mode & Share Button Handlers
  function setAppTheme(mode) {
    const isDark = mode === "dark";
    document.documentElement.setAttribute("data-theme", mode);
    document.body.setAttribute("data-theme", mode);
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.classList.toggle("dark-mode", isDark);
    document.documentElement.classList.toggle("v36-dark", isDark);
    document.body.classList.toggle("dark", isDark);
    document.body.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("v36-dark", isDark);
    try {
      localStorage.setItem("codeon_theme", mode);
      localStorage.setItem("theme", mode);
      localStorage.setItem("codeon-theme", mode);
    } catch (_) {}
  }

  function bindTopbarButtons() {
    try {
      const topbar = document.querySelector("header, .topbar");
      if (!topbar) return;

      // Share button
      const shareBtn = document.getElementById("shareChatBtn") || document.getElementById("shareBtn") ||
        Array.from(topbar.querySelectorAll("button")).find((b) =>
          /share/i.test((b.id || "") + " " + (b.title || "") + " " + (b.getAttribute("aria-label") || ""))
        );

      if (shareBtn && !shareBtn.dataset.v40Share) {
        shareBtn.dataset.v40Share = "1";
        shareBtn.addEventListener("click", async (e) => {
          e.preventDefault();
          e.stopPropagation();
          try {
            const msgs = Array.from(document.querySelectorAll("#messagesArea .thread-item, .messages-area .thread-item"))
              .map((el) => el.innerText.trim()).filter(Boolean).join("\n\n");
            const payload = msgs || ("Codeon AI: " + window.location.href);
            if (navigator.share) {
              await navigator.share({ title: "Codeon", text: payload, url: window.location.href });
            } else if (navigator.clipboard) {
              await navigator.clipboard.writeText(payload);
              toast(msgs ? "Chat copied to clipboard!" : "Link copied to clipboard!");
            }
          } catch (err) {
            if (err && err.name !== "AbortError") {
              try {
                await navigator.clipboard.writeText(window.location.href);
                toast("Link copied to clipboard!");
              } catch (_) {}
            }
          }
        }, true);
      }

      // Theme toggle button
      const themeBtn = document.getElementById("themeToggleBtn") || document.getElementById("darkModeBtn") ||
        Array.from(topbar.querySelectorAll("button")).find((b) =>
          /theme|dark|mode/i.test((b.id || "") + " " + (b.title || "") + " " + (b.getAttribute("aria-label") || ""))
        );

      if (themeBtn && !themeBtn.dataset.v40Theme) {
        themeBtn.dataset.v40Theme = "1";
        themeBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const curDark = document.documentElement.getAttribute("data-theme") === "dark" ||
            document.documentElement.classList.contains("dark") ||
            document.body.classList.contains("v36-dark");
          const next = curDark ? "light" : "dark";
          setAppTheme(next);
          toast(next === "dark" ? "Dark mode on" : "Light mode on");
        }, true);
      }
    } catch (_) {}
  }

  function init() {
    fixSidebarLayering();
    fixFooterQuota();
    bindMemoryModalFlow();
    bindTopbarButtons();
    try {
      new MutationObserver(() => {
        fixSidebarLayering();
        fixFooterQuota();
        bindTopbarButtons();
      }).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();