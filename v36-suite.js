(() => {
  "use strict";

  const SVG = {
    photo: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    camera: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    doc: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    imageGen: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    globe: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    bookmark: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    dots: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>`,
    pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/></svg>`,
    edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    study: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
  };

  /* Safe Storage Wrapper */
  const safeStore = {
    get(key, fallback = null) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : v;
      } catch (_) {
        return fallback;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, val);
      } catch (_) {}
    },
    getJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    },
    setJSON(key, obj) {
      try {
        localStorage.setJSON ? localStorage.setJSON(key, obj) : localStorage.setItem(key, JSON.stringify(obj));
      } catch (_) {}
    }
  };

  /* Clean Toast Helper */
  function showToast(msg) {
    try {
      let toast = document.getElementById("v36Toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "v36Toast";
        document.body.appendChild(toast);
      }
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
    } catch (_) {}
  }

  /* 1. UNIFORM DARK MODE SYNC */
  function syncDarkMode() {
    try {
      const html = document.documentElement;
      const body = document.body;
      const storedTheme = (safeStore.get("codeon_theme", "") || safeStore.get("theme", "")).toLowerCase();
      const isDark =
        html.classList.contains("dark") ||
        html.classList.contains("dark-mode") ||
        body.classList.contains("dark") ||
        body.classList.contains("dark-mode") ||
        html.getAttribute("data-theme") === "dark" ||
        body.getAttribute("data-theme") === "dark" ||
        storedTheme === "dark";

      if (isDark) {
        html.classList.add("v36-dark");
        body.classList.add("v36-dark");
      } else {
        html.classList.remove("v36-dark");
        body.classList.remove("v36-dark");
      }
    } catch (_) {}
  }

  function initDarkModeObserver() {
    syncDarkMode();
    try {
      const obs = new MutationObserver(syncDarkMode);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
      obs.observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme"] });
    } catch (_) {}
  }

  /* 2. SIDEBAR DRAWER CLOSE HELPER & MODAL Z-INDEX FIX */
  function closeSidebarDrawer() {
    try {
      const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
      const backdrop = document.getElementById("sidebarBackdrop") || document.querySelector(".sidebar-backdrop, .drawer-backdrop");
      if (sidebar) {
        sidebar.classList.remove("open", "active", "show");
        if (window.innerWidth <= 900) {
          sidebar.style.transform = "";
        }
      }
      if (backdrop) {
        backdrop.classList.add("hidden");
        backdrop.classList.remove("open", "active", "show");
      }
    } catch (_) {}
  }

  function initModalAndSidebarGuard() {
    document.addEventListener("click", (e) => {
      try {
        const trigger = e.target.closest("button, a, [role='button']");
        if (!trigger) return;
        const txt = (trigger.textContent || "").trim().toLowerCase();
        if (
          trigger.id === "openMemoryBtn" ||
          trigger.id === "memoryBtn" ||
          txt.includes("memory & preferences") ||
          txt === "memory"
        ) {
          closeSidebarDrawer();
        }
      } catch (_) {}
    }, true);
  }

  /* 3. LIVE "SEARCH CHATS..." FILTERING + PIN/RENAME THREE-DOT MENU */
  function getPinnedIds() {
    return safeStore.getJSON("v36_pinned_chats", []);
  }
  function setPinnedIds(ids) {
    safeStore.setJSON("v36_pinned_chats", ids);
  }

  function filterSidebarChats() {
    try {
      const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
      if (!sidebar) return;
      const searchInput = sidebar.querySelector("input[type='search'], input[placeholder*='Search' i], #chatSearchInput");
      const listContainer =
        document.getElementById("chatHistoryList") ||
        sidebar.querySelector(".chat-history, .chat-list, .session-list, #sessionList");
      if (!listContainer) return;

      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      const items = Array.from(listContainer.querySelectorAll(".chat-item, [data-session-id]"));
      let visibleCount = 0;

      items.forEach((item) => {
        const titleEl = item.querySelector(".chat-title, .session-title, span") || item;
        const titleText = (titleEl.textContent || "").toLowerCase();
        const match = !query || titleText.includes(query);
        item.style.display = match ? "" : "none";
        if (match) visibleCount++;
      });

      let emptyMsg = document.getElementById("v36NoSearchMatch");
      if (query && visibleCount === 0) {
        if (!emptyMsg) {
          emptyMsg = document.createElement("div");
          emptyMsg.id = "v36NoSearchMatch";
          emptyMsg.className = "v36-no-match";
          emptyMsg.textContent = "No matching chats";
          listContainer.appendChild(emptyMsg);
        }
        emptyMsg.style.display = "block";
      } else if (emptyMsg) {
        emptyMsg.style.display = "none";
      }
    } catch (_) {}
  }

  function enhanceSidebarItems() {
    try {
      const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
      if (!sidebar) return;

      const searchInput = sidebar.querySelector("input[type='search'], input[placeholder*='Search' i], #chatSearchInput");
      if (searchInput && !searchInput.dataset.v36Bound) {
        searchInput.dataset.v36Bound = "1";
        searchInput.addEventListener("input", filterSidebarChats);
      }

      const listContainer =
        document.getElementById("chatHistoryList") ||
        sidebar.querySelector(".chat-history, .chat-list, .session-list, #sessionList");
      if (!listContainer) return;

      const pinned = getPinnedIds();
      const customTitles = safeStore.getJSON("v36_custom_titles", {});
      const items = Array.from(listContainer.querySelectorAll(".chat-item, [data-session-id]"));

      items.forEach((item, idx) => {
        const sid = item.getAttribute("data-session-id") || item.dataset.id || `chat_${idx}`;
        item.dataset.v36Sid = sid;

        const titleEl = item.querySelector(".chat-title, .session-title, span:first-child");
        if (titleEl && customTitles[sid] && titleEl.textContent !== customTitles[sid]) {
          titleEl.textContent = customTitles[sid];
        }

        const isPinned = pinned.includes(sid);
        item.classList.toggle("v36-pinned", isPinned);

        if (!item.querySelector(".v36-chat-dots-btn")) {
          const dotsBtn = document.createElement("button");
          dotsBtn.type = "button";
          dotsBtn.className = "v36-chat-dots-btn";
          dotsBtn.setAttribute("aria-label", "Chat options");
          dotsBtn.innerHTML = SVG.dots;
          dotsBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            openChatItemMenu(dotsBtn, item, sid, titleEl);
          });
          item.appendChild(dotsBtn);
        }
      });

      /* Reorder pinned items to top smoothly without breaking DOM */
      pinned.slice().reverse().forEach((pid) => {
        const target = items.find((el) => el.dataset.v36Sid === pid);
        if (target && listContainer.firstChild !== target) {
          listContainer.insertBefore(target, listContainer.firstChild);
        }
      });

      filterSidebarChats();
    } catch (_) {}
  }

  function openChatItemMenu(anchorBtn, item, sid, titleEl) {
    try {
      document.getElementById("v36ItemDropdown")?.remove();
      const menu = document.createElement("div");
      menu.id = "v36ItemDropdown";
      menu.className = "v36-dropdown-menu";
      const isPinned = getPinnedIds().includes(sid);

      menu.innerHTML = `
        <button type="button" data-act="pin">${SVG.pin}<span>${isPinned ? "Unpin chat" : "Pin chat"}</span></button>
        <button type="button" data-act="rename">${SVG.edit}<span>Rename</span></button>
      `;
      document.body.appendChild(menu);

      const rect = anchorBtn.getBoundingClientRect();
      menu.style.top = Math.min(window.innerHeight - 100, rect.bottom + 4) + "px";
      menu.style.left = Math.max(12, Math.min(window.innerWidth - 165, rect.right - 150)) + "px";

      menu.querySelector('[data-act="pin"]').addEventListener("click", (e) => {
        e.stopPropagation();
        let list = getPinnedIds();
        if (list.includes(sid)) {
          list = list.filter((x) => x !== sid);
          showToast("Chat unpinned");
        } else {
          list.unshift(sid);
          showToast("Chat pinned to top");
        }
        setPinnedIds(list);
        menu.remove();
        enhanceSidebarItems();
      });

      menu.querySelector('[data-act="rename"]').addEventListener("click", (e) => {
        e.stopPropagation();
        menu.remove();
        const currentName = titleEl ? titleEl.textContent.trim() : "Chat";
        const nextName = window.prompt("Rename chat:", currentName);
        if (nextName && nextName.trim()) {
          const clean = nextName.trim();
          if (titleEl) titleEl.textContent = clean;
          const map = safeStore.getJSON("v36_custom_titles", {});
          map[sid] = clean;
          safeStore.setJSON("v36_custom_titles", map);
          try {
            const rawSessions = safeStore.get("codeon_sessions");
            if (rawSessions) {
              const parsed = JSON.parse(rawSessions);
              if (Array.isArray(parsed)) {
                const found = parsed.find((s) => s.id === sid);
                if (found) {
                  found.title = clean;
                  safeStore.set("codeon_sessions", JSON.stringify(parsed));
                }
              }
            }
          } catch (_) {}
          showToast("Chat renamed");
        }
      });

      setTimeout(() => {
        const closeFn = (ev) => {
          if (!menu.contains(ev.target)) {
            menu.remove();
            document.removeEventListener("click", closeFn);
          }
        };
        document.addEventListener("click", closeFn);
      }, 10);
    } catch (_) {}
  }

  /* 4. SIDEBAR PROFILE FOOTER STATUS ("Signed in" instead of "Sign in required") */
  function fixSidebarFooterStatus() {
    try {
      const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
      if (!sidebar) return;

      let userEmail = "";
      let isLoggedIn = false;

      try {
        if (window.firebase?.auth?.().currentUser) {
          isLoggedIn = true;
          userEmail = window.firebase.auth().currentUser.email || "";
        }
      } catch (_) {}

      if (!isLoggedIn) {
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i) || "";
            if (k.startsWith("firebase:authUser:")) {
              const u = JSON.parse(localStorage.getItem(k) || "{}");
              if (u && (u.uid || u.email)) {
                isLoggedIn = true;
                userEmail = u.email || "";
                break;
              }
            }
          }
        } catch (_) {}
      }

      const hasSignOutBtn = Array.from(sidebar.querySelectorAll("button")).some((b) =>
        /sign\s*out|log\s*out/i.test(b.textContent || "")
      );
      if (hasSignOutBtn) isLoggedIn = true;

      if (!isLoggedIn) return;

      const walker = document.createTreeWalker(sidebar, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        if (/sign\s*in\s*required/i.test(node.nodeValue || "")) {
          node.nodeValue = userEmail ? userEmail : "Signed in";
        }
      }
    } catch (_) {}
  }

  /* 5. COMPOSER ENHANCEMENTS: + ATTACHMENT MENU, VOICE POSITIONING, WEB SEARCH & SAVED PROMPTS */
  const state = {
    webSearch: false,
    imageMode: false,
    attachedDocName: "",
    attachedDocText: "",
    attachedImageName: ""
  };

  function renderComposerStatusBar() {
    try {
      const bar = document.getElementById("v36ComposerStatusBar");
      if (!bar) return;
      const pills = [];

      if (state.webSearch) {
        pills.push(`<span class="v36-chip active">${SVG.globe}<span>Web Search On</span><button type="button" data-clear="web">${SVG.close}</button></span>`);
      }
      if (state.imageMode) {
        pills.push(`<span class="v36-chip active">${SVG.imageGen}<span>Create Image</span><button type="button" data-clear="imgmode">${SVG.close}</button></span>`);
      }
      if (state.attachedImageName) {
        pills.push(`<span class="v36-chip">${SVG.photo}<span>${state.attachedImageName}</span><button type="button" data-clear="photo">${SVG.close}</button></span>`);
      }
      if (state.attachedDocName) {
        pills.push(`<span class="v36-chip">${SVG.doc}<span>${state.attachedDocName}</span><button type="button" data-clear="doc">${SVG.close}</button></span>`);
      }

      bar.innerHTML = pills.join("");
      bar.style.display = pills.length ? "flex" : "none";

      bar.querySelectorAll("button[data-clear]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const type = btn.getAttribute("data-clear");
          if (type === "web") {
            state.webSearch = false;
            document.getElementById("v36WebSearchToggle")?.classList.remove("active");
          } else if (type === "imgmode") {
            state.imageMode = false;
          } else if (type === "photo") {
            state.attachedImageName = "";
            window.__pendingImageDataUrl = null;
          } else if (type === "doc") {
            state.attachedDocName = "";
            state.attachedDocText = "";
          }
          renderComposerStatusBar();
        });
      });
    } catch (_) {}
  }

  function openLiveCameraCapture() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast("Camera not supported in this browser");
        triggerFallbackFile("image/*", "environment");
        return;
      }

      document.getElementById("v36CameraModal")?.remove();
      const modal = document.createElement("div");
      modal.id = "v36CameraModal";
      modal.className = "v36-modal-overlay";
      modal.innerHTML = `
        <div class="v36-modal-box" style="max-width:400px;">
          <div class="v36-modal-head">
            <strong>Camera</strong>
            <button type="button" class="v36-icon-btn" id="v36CamClose">${SVG.close}</button>
          </div>
          <div class="v36-cam-stage">
            <video id="v36CamVideo" autoplay playsinline muted></video>
          </div>
          <div class="v36-modal-actions">
            <button type="button" class="v36-btn-secondary" id="v36CamFlip">Flip</button>
            <button type="button" class="v36-btn-primary" id="v36CamSnap">Capture Photo</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const video = document.getElementById("v36CamVideo");
      let stream = null;
      let facing = "environment";

      const stop = () => {
        try { stream?.getTracks().forEach((t) => t.stop()); } catch (_) {}
      };
      const close = () => {
        stop();
        modal.remove();
      };

      const start = async () => {
        stop();
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false });
          video.srcObject = stream;
        } catch (_) {
          close();
          showToast("Camera permission blocked — opening file picker");
          triggerFallbackFile("image/*", "environment");
        }
      };

      document.getElementById("v36CamClose").addEventListener("click", close);
      modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
      document.getElementById("v36CamFlip").addEventListener("click", () => {
        facing = facing === "environment" ? "user" : "environment";
        start();
      });
      document.getElementById("v36CamSnap").addEventListener("click", () => {
        try {
          if (!video.videoWidth) return;
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, 1024 / Math.max(video.videoWidth, video.videoHeight));
          canvas.width = Math.round(video.videoWidth * scale);
          canvas.height = Math.round(video.videoHeight * scale);
          canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
          window.__pendingImageDataUrl = canvas.toDataURL("image/jpeg", 0.85);
          state.attachedImageName = "Camera Photo";
          renderComposerStatusBar();
          close();
          showToast("Photo attached");
        } catch (_) {
          close();
          showToast("Could not capture photo");
        }
      });

      start();
    } catch (_) {
      showToast("Unable to open camera");
    }
  }

  function triggerFallbackFile(accept, captureMode) {
    try {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = accept;
      if (captureMode) inp.setAttribute("capture", captureMode);
      inp.style.cssText = "position:fixed;left:-9999px;opacity:0;";
      document.body.appendChild(inp);

      inp.addEventListener("change", () => {
        try {
          const file = inp.files && inp.files[0];
          if (!file) return;

          if (accept.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = () => {
              window.__pendingImageDataUrl = reader.result;
              state.attachedImageName = file.name.slice(0, 18);
              renderComposerStatusBar();
              showToast("Image attached");
            };
            reader.onerror = () => showToast("Failed to read image");
            reader.readAsDataURL(file);
          } else {
            const reader = new FileReader();
            reader.onload = () => {
              const rawText = typeof reader.result === "string" ? reader.result : "";
              state.attachedDocName = file.name.slice(0, 20);
              state.attachedDocText = rawText.slice(0, 6000);
              renderComposerStatusBar();
              showToast(`Attached: ${file.name}`);
            };
            reader.onerror = () => showToast("Failed to read document");
            reader.readAsText(file);
          }
        } catch (_) {
          showToast("File attachment failed");
        } finally {
          inp.remove();
        }
      });

      inp.click();
    } catch (_) {
      showToast("File picker unavailable");
    }
  }

  function toggleAttachMenu(plusBtn) {
    try {
      const existing = document.getElementById("v36AttachMenu");
      if (existing) {
        existing.remove();
        return;
      }

      const menu = document.createElement("div");
      menu.id = "v36AttachMenu";
      menu.className = "v36-attach-menu";
      menu.innerHTML = `
        <button type="button" data-opt="photos">${SVG.photo}<span>Photos (Gallery)</span></button>
        <button type="button" data-opt="camera">${SVG.camera}<span>Camera</span></button>
        <button type="button" data-opt="doc">${SVG.doc}<span>Upload PDF / Document</span></button>
        <button type="button" data-opt="imgmode" class="${state.imageMode ? "active" : ""}">${SVG.imageGen}<span>Create Image ${state.imageMode ? "(On)" : ""}</span></button>
      `;
      document.body.appendChild(menu);

      const rect = plusBtn.getBoundingClientRect();
      menu.style.left = Math.max(12, rect.left) + "px";
      menu.style.bottom = Math.max(72, window.innerHeight - rect.top + 10) + "px";

      menu.querySelector('[data-opt="photos"]').addEventListener("click", (e) => {
        e.stopPropagation();
        menu.remove();
        triggerFallbackFile("image/*", null);
      });
      menu.querySelector('[data-opt="camera"]').addEventListener("click", (e) => {
        e.stopPropagation();
        menu.remove();
        openLiveCameraCapture();
      });
      menu.querySelector('[data-opt="doc"]').addEventListener("click", (e) => {
        e.stopPropagation();
        menu.remove();
        triggerFallbackFile(".pdf,.txt,.md,.csv,.json,application/pdf,text/plain", null);
      });
      menu.querySelector('[data-opt="imgmode"]').addEventListener("click", (e) => {
        e.stopPropagation();
        state.imageMode = !state.imageMode;
        menu.remove();
        renderComposerStatusBar();
        showToast(state.imageMode ? "Create Image mode enabled" : "Create Image mode off");
      });

      setTimeout(() => {
        const outside = (ev) => {
          if (!menu.contains(ev.target) && !plusBtn.contains(ev.target)) {
            menu.remove();
            document.removeEventListener("click", outside);
          }
        };
        document.addEventListener("click", outside);
      }, 10);
    } catch (_) {
      showToast("Could not open menu");
    }
  }

  /* Saved Prompts Modal */
  function openSavedPromptsModal() {
    try {
      closeSidebarDrawer();
      document.getElementById("v36PromptsModal")?.remove();
      const defaultPrompts = [
        { title: "Summarize Notes", text: "Summarize these notes into clear bullet points with key definitions:" },
        { title: "Debug Code", text: "Find the bug in this code, explain why it happens, and provide the fixed version:" },
        { title: "Exam Revision Quiz", text: "Ask me 5 important short-answer questions to test my understanding of:" }
      ];
      const saved = safeStore.getJSON("v36_saved_prompts", defaultPrompts);

      const modal = document.createElement("div");
      modal.id = "v36PromptsModal";
      modal.className = "v36-modal-overlay";
      modal.innerHTML = `
        <div class="v36-modal-box">
          <div class="v36-modal-head">
            <strong>Saved Prompts</strong>
            <button type="button" class="v36-icon-btn" id="v36PromptsClose">${SVG.close}</button>
          </div>
          <div class="v36-prompts-list" id="v36PromptsList"></div>
          <div class="v36-prompt-add">
            <input type="text" id="v36NewPromptInput" placeholder="Save current or new prompt..." />
            <button type="button" class="v36-btn-primary" id="v36SavePromptBtn">Save</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const listEl = document.getElementById("v36PromptsList");
      const inputEl = document.getElementById("v36NewPromptInput");
      const mainTextarea = document.getElementById("promptInput") || document.querySelector("textarea");
      if (mainTextarea && mainTextarea.value.trim()) {
        inputEl.value = mainTextarea.value.trim();
      }

      const renderList = () => {
        const items = safeStore.getJSON("v36_saved_prompts", defaultPrompts);
        listEl.innerHTML = items.map((p, i) => `
          <div class="v36-saved-item">
            <button type="button" class="v36-saved-use" data-idx="${i}">
              <strong>${p.title || "Saved Prompt"}</strong>
              <span>${p.text}</span>
            </button>
            <button type="button" class="v36-saved-del" data-del="${i}" aria-label="Delete">${SVG.close}</button>
          </div>
        `).join("");

        listEl.querySelectorAll(".v36-saved-use").forEach((btn) => {
          btn.addEventListener("click", () => {
            const item = items[Number(btn.dataset.idx)];
            if (item && mainTextarea) {
              mainTextarea.value = item.text + " ";
              mainTextarea.focus();
            }
            modal.remove();
          });
        });
        listEl.querySelectorAll(".v36-saved-del").forEach((btn) => {
          btn.addEventListener("click", () => {
            items.splice(Number(btn.dataset.del), 1);
            safeStore.setJSON("v36_saved_prompts", items);
            renderList();
          });
        });
      };

      renderList();

      document.getElementById("v36SavePromptBtn").addEventListener("click", () => {
        const val = inputEl.value.trim();
        if (!val) return;
        const items = safeStore.getJSON("v36_saved_prompts", defaultPrompts);
        items.unshift({ title: val.slice(0, 28) + (val.length > 28 ? "..." : ""), text: val });
        safeStore.setJSON("v36_saved_prompts", items);
        inputEl.value = "";
        renderList();
        showToast("Prompt saved");
      });

      document.getElementById("v36PromptsClose").addEventListener("click", () => modal.remove());
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.remove(); });
    } catch (_) {
      showToast("Could not open Saved Prompts");
    }
  }

  /* Safe Voice Input (Mic) with Listening Banner Above Input Bar */
  function initSafeVoiceInput() {
    try {
      const form = document.getElementById("chatForm") || document.querySelector("form");
      const textarea = document.getElementById("promptInput") || document.querySelector("textarea");
      if (!form || !textarea) return;

      const micBtn =
        document.getElementById("voiceInputBtn") ||
        document.getElementById("micBtn") ||
        Array.from(form.querySelectorAll("button")).find((b) =>
          /mic|voice/i.test((b.id || "") + " " + (b.getAttribute("aria-label") || ""))
        );
      if (!micBtn || micBtn.dataset.v36MicBound) return;

      const clone = micBtn.cloneNode(true);
      clone.dataset.v36MicBound = "1";
      micBtn.parentNode.replaceChild(clone, micBtn);

      let recognition = null;
      let isListening = false;

      const setListeningUI = (active) => {
        isListening = active;
        clone.classList.toggle("v36-mic-active", active);
        const banner = document.getElementById("v36ListeningBanner");
        if (banner) banner.style.display = active ? "flex" : "none";
      };

      clone.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
          const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (!SpeechRec) {
            showToast("Voice input is not supported in this browser");
            return;
          }
          if (isListening && recognition) {
            recognition.stop();
            setListeningUI(false);
            return;
          }
          recognition = new SpeechRec();
          recognition.lang = "en-IN";
          recognition.interimResults = true;
          recognition.continuous = false;

          const baseText = textarea.value ? textarea.value.trim() + " " : "";
          recognition.onstart = () => setListeningUI(true);
          recognition.onresult = (ev) => {
            try {
              let transcript = "";
              for (let i = ev.resultIndex; i < ev.results.length; i++) {
                transcript += ev.results[i][0].transcript;
              }
              textarea.value = baseText + transcript;
            } catch (_) {}
          };
          recognition.onerror = (ev) => {
            setListeningUI(false);
            const err = ev?.error || "";
            if (err === "not-allowed" || err === "service-not-allowed") {
              showToast("Microphone permission blocked. Allow mic access in browser settings.");
            } else if (err === "no-speech") {
              showToast("No speech detected. Try again.");
            } else {
              showToast("Voice input stopped (" + (err || "error") + ")");
            }
          };
          recognition.onend = () => setListeningUI(false);
          recognition.start();
        } catch (_) {
          setListeningUI(false);
          showToast("Unable to access microphone");
        }
      });
    } catch (_) {}
  }

  function setupComposerControls() {
    try {
      const form = document.getElementById("chatForm") || document.querySelector("form");
      const textarea = document.getElementById("promptInput") || document.querySelector("textarea");
      if (!form || !textarea) return;

      /* Top bar above input box for Listening indicator & active attachment/mode chips */
      if (!document.getElementById("v36ComposerTopWrapper")) {
        const topWrap = document.createElement("div");
        topWrap.id = "v36ComposerTopWrapper";
        topWrap.innerHTML = `
          <div id="v36ListeningBanner" class="v36-listening-pill" style="display:none;">
            <span class="v36-pulse-dot"></span><span>Listening... Speak now</span>
          </div>
          <div id="v36ComposerStatusBar" class="v36-status-bar" style="display:none;"></div>
        `;
        form.parentNode.insertBefore(topWrap, form);
      }

      /* Bind + Attachment Button cleanly */
      const plusBtn =
        document.getElementById("attachBtn") ||
        Array.from(form.querySelectorAll("button")).find((b) => (b.textContent || "").trim() === "+");

      if (plusBtn && !plusBtn.dataset.v36PlusBound) {
        const cleanPlus = plusBtn.cloneNode(true);
        cleanPlus.dataset.v36PlusBound = "1";
        plusBtn.parentNode.replaceChild(cleanPlus, plusBtn);
        cleanPlus.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleAttachMenu(cleanPlus);
        });

        /* Add compact Web Search pill & Saved Prompts bookmark button right next to + */
        if (!document.getElementById("v36WebSearchToggle")) {
          const webBtn = document.createElement("button");
          webBtn.type = "button";
          webBtn.id = "v36WebSearchToggle";
          webBtn.className = "v36-inline-pill";
          webBtn.innerHTML = `${SVG.globe}<span>Search</span>`;
          webBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            state.webSearch = !state.webSearch;
            webBtn.classList.toggle("active", state.webSearch);
            renderComposerStatusBar();
          });

          const savedBtn = document.createElement("button");
          savedBtn.type = "button";
          savedBtn.id = "v36SavedPromptsBtn";
          savedBtn.className = "v36-inline-icon";
          savedBtn.setAttribute("aria-label", "Saved Prompts");
          savedBtn.innerHTML = SVG.bookmark;
          savedBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            openSavedPromptsModal();
          });

          cleanPlus.insertAdjacentElement("afterend", webBtn);
          webBtn.insertAdjacentElement("afterend", savedBtn);
        }
      }

      /* Enrich outgoing prompt with Web Search / Image Mode / Doc context safely on submit */
      if (!form.dataset.v36SubmitBound) {
        form.dataset.v36SubmitBound = "1";
        form.addEventListener("submit", () => {
          try {
            let val = textarea.value.trim();
            if (!val) return;
            const prefixes = [];
            if (state.webSearch) prefixes.push("[Web Search Enabled]");
            if (state.imageMode) prefixes.push("[Create Image Request]");
            if (state.attachedDocText) {
              prefixes.push(`[Attached Document: ${state.attachedDocName}]\n${state.attachedDocText}\n---`);
            }
            if (prefixes.length) {
              textarea.value = prefixes.join("\n") + "\n" + val;
            }
            state.attachedDocName = "";
            state.attachedDocText = "";
            state.attachedImageName = "";
            renderComposerStatusBar();
          } catch (_) {}
        }, true);
      }

      initSafeVoiceInput();
    } catch (_) {}
  }

  /* 6. HOME SCREEN 4 COMPACT STARTER CARDS */
  function injectHomeStarterCards() {
    try {
      const welcome = document.getElementById("welcomeScreen") || document.querySelector(".welcome-screen, .home-empty");
      if (!welcome || document.getElementById("v36StarterGrid")) return;

      const cards = [
        { title: "Study Helper", icon: SVG.study, prompt: "Explain this topic step-by-step with simple examples: " },
        { title: "Code Fixer", icon: SVG.code, prompt: "Debug this code and give me the clean working fix: " },
        { title: "Email Writer", icon: SVG.mail, prompt: "Write a clear, professional email about: " },
        { title: "Daily Planner", icon: SVG.calendar, prompt: "Create a practical hour-by-hour daily schedule for: " }
      ];

      const grid = document.createElement("div");
      grid.id = "v36StarterGrid";
      grid.className = "v36-starter-grid";
      grid.innerHTML = cards.map((c, i) => `
        <button type="button" class="v36-starter-card" data-idx="${i}">
          <span class="v36-starter-icon">${c.icon}</span>
          <span class="v36-starter-label">${c.title}</span>
        </button>
      `).join("");

      welcome.appendChild(grid);

      grid.querySelectorAll(".v36-starter-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          try {
            const card = cards[Number(btn.dataset.idx)];
            const textarea = document.getElementById("promptInput") || document.querySelector("textarea");
            if (textarea && card) {
              textarea.value = card.prompt;
              textarea.focus();
            }
          } catch (_) {}
        });
      });
    } catch (_) {}
  }

  /* BOOT */
  /* V37_GUARD_START */
  function unmountSplashAndDeadOverlays() {
    try {
      // Completely remove splash screens once faded or after boot delay
      document.querySelectorAll("#splashScreen, .splash-screen, #bootSplash, [id*="splash" i], [class*="splash" i]").forEach((el) => {
        const st = window.getComputedStyle(el);
        if (
          el.classList.contains("hidden") ||
          el.classList.contains("fade-out") ||
          st.opacity === "0" ||
          st.display === "none"
        ) {
          el.style.display = "none";
          el.style.pointerEvents = "none";
          el.remove();
        }
      });

      // Ensure any closed backdrop or modal has pointer-events: none & display: none
      document.querySelectorAll(".modal, .modal-backdrop, .v29-modal-backdrop, .v36-modal-overlay, #sidebarBackdrop, .sidebar-backdrop, .drawer-backdrop").forEach((el) => {
        const st = window.getComputedStyle(el);
        if (el.classList.contains("hidden") || st.opacity === "0" || st.visibility === "hidden") {
          el.style.display = "none";
          el.style.pointerEvents = "none";
        } else {
          el.style.pointerEvents = "auto";
        }
      });
    } catch (_) {}
  }

  // Persist theme toggles cleanly across reloads
  document.addEventListener("click", (e) => {
    try {
      const btn = e.target.closest("#themeToggleBtn, #darkModeBtn, [id*="theme" i], [aria-label*="theme" i], [aria-label*="dark" i]");
      if (!btn) return;
      setTimeout(() => {
        const isDark =
          document.documentElement.classList.contains("dark") ||
          document.documentElement.classList.contains("dark-mode") ||
          document.body.classList.contains("dark") ||
          document.body.classList.contains("dark-mode") ||
          document.documentElement.getAttribute("data-theme") === "dark" ||
          document.body.getAttribute("data-theme") === "dark";
        const next = isDark ? "dark" : "light";
        safeStore.set("codeon_theme", next);
        safeStore.set("theme", next);
        safeStore.set("codeon-theme", next);
        document.documentElement.setAttribute("data-theme", next);
        document.body.setAttribute("data-theme", next);
        syncDarkMode();
      }, 30);
    } catch (_) {}
  }, true);

  // Failsafe splash unmount after animation window
  setTimeout(unmountSplashAndDeadOverlays, 1200);
  setTimeout(unmountSplashAndDeadOverlays, 2600);
  setInterval(unmountSplashAndDeadOverlays, 1500);
/* V37_GUARD_END */
  function boot() {
    unmountSplashAndDeadOverlays();
    try {
      initDarkModeObserver();
      initModalAndSidebarGuard();
      setupComposerControls();
      enhanceSidebarItems();
      fixSidebarFooterStatus();
      injectHomeStarterCards();

      const domObs = new MutationObserver(() => {
        enhanceSidebarItems();
        fixSidebarFooterStatus();
        injectHomeStarterCards();
      });
      domObs.observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
