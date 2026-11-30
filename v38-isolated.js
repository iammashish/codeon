(() => {
  "use strict";

  const SVG = {
    dots: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>`,
    pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/></svg>`,
    edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    study: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
  };

  function getStore(k, fb) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (_) { return fb; }
  }
  function setStore(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  /* 1. Close sidebar immediately when Memory & Preferences is clicked */
  function bindMemorySidebarClose() {
    document.addEventListener("click", (e) => {
      try {
        const btn = e.target.closest("button, a, [role='button']");
        if (!btn) return;
        const label = (btn.textContent || "").trim().toLowerCase();
        if (label.includes("memory & preferences") || btn.id === "openMemoryBtn") {
          const closeBtn = document.getElementById("closeSidebarBtn");
          if (closeBtn) closeBtn.click();
          const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
          if (sidebar) sidebar.classList.remove("open", "active", "show");
          const backdrop = document.getElementById("sidebarBackdrop") || document.querySelector(".sidebar-backdrop");
          if (backdrop) backdrop.classList.add("hidden");
        }
      } catch (_) {}
    }, true);
  }

  /* 2. Fix Sidebar Footer Auth Status Text ("Signed in" / email when logged in) */
  function syncSidebarAuthSubtitle() {
    try {
      const footer = document.querySelector(".sidebar-footer");
      if (!footer) return;
      const hasSignOut = Array.from(footer.querySelectorAll("button")).some((b) =>
        /sign\s*out|log\s*out/i.test(b.textContent || "")
      );
      let email = "";
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i) || "";
          if (key.startsWith("firebase:authUser:")) {
            const u = JSON.parse(localStorage.getItem(key) || "{}");
            if (u && u.email) { email = u.email; break; }
          }
        }
      } catch (_) {}

      const walker = document.createTreeWalker(footer, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const val = (node.nodeValue || "").trim();
        if (/^sign\s*in\s*required$/i.test(val) && (hasSignOut || email)) {
          node.nodeValue = email || "Signed in";
        }
      }
    } catch (_) {}
  }

  /* 3. Render 4 Starter Cards in 2x2 grid inside #welcomeScreen .bento-section */
  function renderStarterCards() {
    try {
      const welcome = document.getElementById("welcomeScreen");
      if (!welcome || document.getElementById("v38StarterGrid")) return;
      const target = welcome.querySelector(".bento-section") || welcome;

      const cards = [
        { title: "Study Helper", icon: SVG.study, prompt: "Explain this topic step-by-step with clear examples: " },
        { title: "Code Fixer", icon: SVG.code, prompt: "Debug this code and give me the clean working fix: " },
        { title: "Email Writer", icon: SVG.mail, prompt: "Write a clean, polite, and professional email about: " },
        { title: "Daily Planner", icon: SVG.calendar, prompt: "Create a structured daily schedule with time blocks for: " }
      ];

      const grid = document.createElement("div");
      grid.id = "v38StarterGrid";
      grid.className = "v38-starter-grid";
      grid.innerHTML = cards.map((c, i) => `
        <button type="button" class="v38-starter-card" data-idx="${i}">
          <span class="v38-starter-ico">${c.icon}</span>
          <span class="v38-starter-txt">${c.title}</span>
        </button>
      `).join("");

      target.appendChild(grid);

      grid.querySelectorAll(".v38-starter-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          try {
            const card = cards[Number(btn.dataset.idx)];
            const input = document.getElementById("promptInput");
            if (input && card) {
              input.value = card.prompt;
              input.dispatchEvent(new Event("input", { bubbles: true }));
              input.focus();
            }
          } catch (_) {}
        });
      });
    } catch (_) {}
  }

  /* 4. Add Pin / Rename 3-dot menu to #chatList items + reorder pinned */
  function enhanceChatListItems() {
    try {
      const list = document.getElementById("chatList");
      if (!list) return;

      const pinned = getStore("v38_pinned_chats", []);
      const customTitles = getStore("v38_renamed_chats", {});
      const rows = Array.from(list.children).filter((el) => el.id !== "v36NoSearchMatch");

      rows.forEach((row, idx) => {
        const titleEl = row.querySelector("span") || row;
        const rawKey = row.getAttribute("data-id") || row.getAttribute("data-session-id") || `row_${idx}_${(titleEl.textContent || "").trim().slice(0, 18)}`;
        const key = row.dataset.v38Key || rawKey;
        row.dataset.v38Key = key;

        if (customTitles[key] && titleEl.textContent !== customTitles[key]) {
          titleEl.textContent = customTitles[key];
        }

        const isPinned = pinned.includes(key);
        row.classList.toggle("v38-pinned-row", isPinned);

        if (!row.querySelector(".v38-dots-btn")) {
          row.style.display = "flex";
          row.style.alignItems = "center";
          row.style.justifyContent = "space-between";
          row.style.gap = "8px";

          if (titleEl !== row) {
            titleEl.style.flex = "1 1 auto";
            titleEl.style.minWidth = "0";
            titleEl.style.overflow = "hidden";
            titleEl.style.textOverflow = "ellipsis";
            titleEl.style.whiteSpace = "nowrap";
          }

          const dots = document.createElement("button");
          dots.type = "button";
          dots.className = "v38-dots-btn";
          dots.setAttribute("aria-label", "Chat options");
          dots.innerHTML = SVG.dots;
          dots.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            openRowMenu(dots, key, titleEl);
          });
          row.appendChild(dots);
        }
      });

      pinned.slice().reverse().forEach((pkey) => {
        const match = rows.find((r) => r.dataset.v38Key === pkey);
        if (match && list.firstChild !== match) {
          list.insertBefore(match, list.firstChild);
        }
      });
    } catch (_) {}
  }

  function openRowMenu(anchor, key, titleEl) {
    try {
      document.getElementById("v38RowDropdown")?.remove();
      const menu = document.createElement("div");
      menu.id = "v38RowDropdown";
      menu.className = "v38-row-menu";
      const isPinned = getStore("v38_pinned_chats", []).includes(key);

      menu.innerHTML = `
        <button type="button" data-act="pin">${SVG.pin}<span>${isPinned ? "Unpin" : "Pin"}</span></button>
        <button type="button" data-act="rename">${SVG.edit}<span>Rename</span></button>
      `;
      document.body.appendChild(menu);

      const rect = anchor.getBoundingClientRect();
      menu.style.top = Math.min(window.innerHeight - 95, rect.bottom + 4) + "px";
      menu.style.left = Math.max(12, Math.min(window.innerWidth - 150, rect.right - 135)) + "px";

      menu.querySelector('[data-act="pin"]').addEventListener("click", (e) => {
        e.stopPropagation();
        let list = getStore("v38_pinned_chats", []);
        list = list.includes(key) ? list.filter((k) => k !== key) : [key, ...list];
        setStore("v38_pinned_chats", list);
        menu.remove();
        enhanceChatListItems();
      });

      menu.querySelector('[data-act="rename"]').addEventListener("click", (e) => {
        e.stopPropagation();
        menu.remove();
        const cur = (titleEl.textContent || "").trim();
        const next = window.prompt("Rename chat:", cur);
        if (next && next.trim()) {
          const clean = next.trim();
          titleEl.textContent = clean;
          const map = getStore("v38_renamed_chats", {});
          map[key] = clean;
          setStore("v38_renamed_chats", map);
        }
      });

      setTimeout(() => {
        const close = (ev) => {
          if (!menu.contains(ev.target)) {
            menu.remove();
            document.removeEventListener("click", close);
          }
        };
        document.addEventListener("click", close);
      }, 10);
    } catch (_) {}
  }

  function boot() {
    bindMemorySidebarClose();
    syncSidebarAuthSubtitle();
    renderStarterCards();
    enhanceChatListItems();

    try {
      const obs = new MutationObserver(() => {
        syncSidebarAuthSubtitle();
        renderStarterCards();
        enhanceChatListItems();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
