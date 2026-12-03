/* ==========================================================================
   CODEON V29 MODULAR SUITE (Isolated, Error-Safe, Zero-Emoji Monochrome SVG)
   Preserves all existing V28 UI, solid themes, API keys, and auth settings.
   ========================================================================== */
(function () {
  "use strict";

  const SVG = {
    doc: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
    imgGen: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    mic: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`,
    search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    shareChat: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`,
    memory: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
    close: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    book: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`,
    code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    calendar: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`
  };

  function toast(msg) {
    try {
      if (typeof window.showCodeonToast === "function") {
        window.showCodeonToast(msg);
        return;
      }
      let t = document.getElementById("codeonToast");
      if (!t) {
        t = document.createElement("div");
        t.id = "codeonToast";
        t.className = "codeon-toast";
        document.body.appendChild(t);
      }
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(t._timer);
      t._timer = setTimeout(() => t.classList.remove("show"), 2200);
    } catch (_) {}
  }

  /* ========================================================================
     1. LIGHTWEIGHT USER MEMORY (Name, Role, Language + Hinglish Mirroring)
     ======================================================================== */
  const MEM_KEY = "codeon_light_memory_v1";
  function getUserMem() {
    try {
      return JSON.parse(localStorage.getItem(MEM_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }
  function saveUserMem(obj) {
    try {
      localStorage.setItem(MEM_KEY, JSON.stringify(obj));
    } catch (_) {}
  }

  function buildSystemContextNote() {
    const m = getUserMem();
    const parts = [
      "Naturally mirror the user's language (English, Hindi, or natural Hinglish)."
    ];
    if (m.name) parts.push(`User Name: ${m.name}.`);
    if (m.role) parts.push(`User Role/Class: ${m.role}.`);
    if (m.lang) parts.push(`Preferred Language: ${m.lang}.`);
    return parts.join(" ");
  }

  function initMemoryUI() {
    try {
      const sidebar = document.getElementById("sidebar");
      if (!sidebar || document.getElementById("openMemoryBtn")) return;

      const memBtn = document.createElement("button");
      memBtn.type = "button";
      memBtn.id = "openMemoryBtn";
      memBtn.className = "v29-sidebar-mem-btn";
      memBtn.innerHTML = `${SVG.memory}<span>Memory & Preferences</span>`;

      const footer = sidebar.querySelector(".sidebar-footer") || sidebar.lastElementChild;
      if (footer && footer.parentNode === sidebar) {
        sidebar.insertBefore(memBtn, footer);
      } else {
        sidebar.appendChild(memBtn);
      }

      const modal = document.createElement("div");
      modal.id = "codeonMemModal";
      modal.className = "v29-modal-backdrop hidden";
      modal.innerHTML = `
        <div class="v29-modal-card" role="dialog" aria-label="User Memory">
          <div class="v29-modal-head">
            <strong>User Memory</strong>
            <button type="button" id="closeMemModalBtn" class="v29-icon-close">${SVG.close}</button>
          </div>
          <p class="v29-modal-sub">Saved locally to personalize Codeon across chats.</p>
          <label class="v29-field"><span>Name</span><input type="text" id="memNameInput" placeholder="e.g. Ashish" /></label>
          <label class="v29-field"><span>Role / Focus</span><input type="text" id="memRoleInput" placeholder="e.g. Class 10 Student / Developer" /></label>
          <label class="v29-field"><span>Language Style</span>
            <select id="memLangInput">
              <option value="Auto (Mirror User)">Auto (Mirror User)</option>
              <option value="Hinglish">Hinglish</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </label>
          <div class="v29-modal-actions">
            <button type="button" id="clearMemBtn" class="v29-btn-ghost">Clear</button>
            <button type="button" id="saveMemBtn" class="v29-btn-primary">Save</button>
          </div>
        </div>`;
      document.body.appendChild(modal);

      memBtn.addEventListener("click", () => {
        const m = getUserMem();
        document.getElementById("memNameInput").value = m.name || "";
        document.getElementById("memRoleInput").value = m.role || "";
        document.getElementById("memLangInput").value = m.lang || "Auto (Mirror User)";
        modal.classList.remove("hidden");
      });
      document.getElementById("closeMemModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
      document.getElementById("saveMemBtn").addEventListener("click", () => {
        saveUserMem({
          name: document.getElementById("memNameInput").value.trim(),
          role: document.getElementById("memRoleInput").value.trim(),
          lang: document.getElementById("memLangInput").value
        });
        modal.classList.add("hidden");
        toast("Memory saved");
      });
      document.getElementById("clearMemBtn").addEventListener("click", () => {
        saveUserMem({});
        document.getElementById("memNameInput").value = "";
        document.getElementById("memRoleInput").value = "";
        document.getElementById("memLangInput").value = "Auto (Mirror User)";
        toast("Memory cleared");
      });
    } catch (err) {
      console.warn("Memory UI init skipped:", err);
    }
  }

  /* ========================================================================
     2. SIDEBAR LIVE CHAT HISTORY SEARCH
     ======================================================================== */
  function initSidebarSearch() {
    try {
      const sidebar = document.getElementById("sidebar");
      if (!sidebar || document.getElementById("sidebarSearchInput")) return;

      const wrap = document.createElement("div");
      wrap.className = "v29-sb-search-wrap";
      wrap.innerHTML = `${SVG.search}<input type="search" id="sidebarSearchInput" placeholder="Search chats..." autocomplete="off" />`;

      const newBtn = sidebar.querySelector("#newChatBtn, .new-chat-btn");
      if (newBtn && newBtn.parentNode) {
        newBtn.parentNode.insertBefore(wrap, newBtn.nextSibling);
      } else {
        sidebar.prepend(wrap);
      }

      const input = document.getElementById("sidebarSearchInput");
      input.addEventListener("input", () => {
        const q = input.value.trim().toLowerCase();
        sidebar.querySelectorAll(".chat-item, [data-session-id]").forEach((el) => {
          const txt = (el.textContent || "").toLowerCase();
          el.style.display = !q || txt.includes(q) ? "" : "none";
        });
      });
    } catch (err) {
      console.warn("Sidebar search init skipped:", err);
    }
  }

  /* ========================================================================
     3. QUICK-START TEMPLATES (4 Clickable Cards on Empty New-Chat Screen)
     ======================================================================== */
  function initQuickStartTemplates() {
    try {
      const messagesArea = document.getElementById("messagesArea");
      if (!messagesArea || document.getElementById("v29StarterGrid")) return;

      const templates = [
        {
          icon: SVG.book,
          title: "Study Helper",
          desc: "Explain concepts simply with examples",
          prompt: "Help me understand a topic step-by-step with simple examples and key points: "
        },
        {
          icon: SVG.mail,
          title: "Email Writer",
          desc: "Draft clear, professional messages",
          prompt: "Write a clean, polite, and professional email/application for: "
        },
        {
          icon: SVG.calendar,
          title: "Daily Planner",
          desc: "Organize tasks into a focused schedule",
          prompt: "Create a realistic, time-blocked daily study and task schedule for me today based on: "
        }
      ];

      const grid = document.createElement("div");
      grid.id = "v29StarterGrid";
      grid.className = "v29-starter-grid";
      templates.forEach((tpl) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "v29-starter-card";
        card.innerHTML = `<div class="v29-starter-icon">${tpl.icon}</div><div class="v29-starter-text"><strong>${tpl.title}</strong><span>${tpl.desc}</span></div>`;
        card.addEventListener("click", () => {
          const input = document.getElementById("promptInput");
          if (input) {
            input.value = tpl.prompt;
            input.focus();
            input.setSelectionRange(input.value.length, input.value.length);
          }
        });
        grid.appendChild(card);
      });

      const welcome = messagesArea.querySelector(".welcome-screen, .empty-state") || messagesArea;
      welcome.appendChild(grid);

      const syncVisibility = () => {
        const hasMsgs = messagesArea.querySelectorAll(".thread-item").length > 0;
        grid.style.display = hasMsgs ? "none" : "grid";
      };
      syncVisibility();
      new MutationObserver(syncVisibility).observe(messagesArea, { childList: true, subtree: true });
    } catch (err) {
      console.warn("Starter templates init skipped:", err);
    }
  }

  /* ========================================================================
     4. PDF / DOCUMENT UPLOAD + CREATE IMAGE MODE + VOICE INPUT (MIC)
     ======================================================================== */
  window.__v29DocContext = null;
  window.__v29CreateImageMode = false;

  async function extractTextFromFile(file) {
    if (!file) return "";
    const name = file.name.toLowerCase();
    if (name.endsWith(".txt") || file.type === "text/plain") {
      return await file.text();
    }
    if (name.endsWith(".pdf") || file.type === "application/pdf") {
      try {
        if (!window.pdfjsLib) {
          await new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
          });
          if (window.pdfjsLib) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc =
              "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          }
        }
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        let fullText = "";
        const maxPages = Math.min(pdf.numPages, 12);
        for (let p = 1; p <= maxPages; p++) {
          const page = await pdf.getPage(p);
          const content = await page.getTextContent();
          fullText += content.items.map((it) => it.str).join(" ") + "\n";
        }
        return fullText.trim();
      } catch (e) {
        console.warn("PDF.js fallback:", e);
        const raw = await file.text();
        return raw.replace(/[^\x20-\x7E\n]/g, " ").replace(/\s+/g, " ").slice(0, 6000);
      }
    }
    return await file.text();
  }

  function renderAttachmentChips() {
    const bar = document.getElementById("imagePreviewBar");
    if (!bar) return;
    const hasImg = !!window.__pendingImageDataUrl;
    const doc = window.__v29DocContext;
    const imgMode = window.__v29CreateImageMode;

    if (!hasImg && !doc && !imgMode) {
      bar.innerHTML = "";
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");

    // Preserve existing image thumbnail if present, append doc/mode pills
    let html = "";
    if (hasImg) {
      html += `
        <div class="img-thumb-wrap">
          <img src="${window.__pendingImageDataUrl}" alt="Selected attachment" />
          <button type="button" class="img-thumb-remove" id="removeAttachedImgBtn" aria-label="Remove image">${SVG.close}</button>
        </div>`;
    }
    if (doc) {
      html += `
        <div class="v29-chip-pill">
          ${SVG.doc}
          <span class="v29-chip-name">${doc.name}</span>
          <button type="button" id="removeDocChipBtn" aria-label="Remove document">${SVG.close}</button>
        </div>`;
    }
    if (imgMode) {
      html += `
        <div class="v29-chip-pill v29-chip-active">
          ${SVG.imgGen}
          <span>Create Image Mode</span>
          <button type="button" id="disableImgModeBtn" aria-label="Exit image mode">${SVG.close}</button>
        </div>`;
    }
    bar.innerHTML = html;

    document.getElementById("removeAttachedImgBtn")?.addEventListener("click", () => {
      if (typeof window.setPendingImage === "function") window.setPendingImage(null);
      else window.__pendingImageDataUrl = null;
      renderAttachmentChips();
    });
    document.getElementById("removeDocChipBtn")?.addEventListener("click", () => {
      window.__v29DocContext = null;
      renderAttachmentChips();
    });
    document.getElementById("disableImgModeBtn")?.addEventListener("click", () => {
      window.__v29CreateImageMode = false;
      renderAttachmentChips();
    });
  }

  function initMultimodalAndVoice() {
    try {
      const popover = document.getElementById("attachPopover");
      const chatForm = document.getElementById("chatForm");
      const tools = document.querySelector(".composer-tools");
      const sendBtn = document.getElementById("sendBtn");
      const promptInput = document.getElementById("promptInput");

      if (popover && !document.getElementById("pickDocBtn")) {
        const docInput = document.createElement("input");
        docInput.type = "file";
        docInput.id = "docFileInput";
        docInput.accept = ".pdf,.txt,application/pdf,text/plain";
        docInput.className = "hidden";
        chatForm?.appendChild(docInput);

        const docBtn = document.createElement("button");
        docBtn.type = "button";
        docBtn.className = "attach-opt";
        docBtn.id = "pickDocBtn";
        docBtn.innerHTML = `${SVG.doc}<span>PDF / Document</span>`;

        const imgGenBtn = document.createElement("button");
        imgGenBtn.type = "button";
        imgGenBtn.className = "attach-opt";
        imgGenBtn.id = "toggleCreateImgBtn";
        imgGenBtn.innerHTML = `${SVG.imgGen}<span>Create Image</span>`;

        popover.append(docBtn, imgGenBtn);

        docBtn.addEventListener("click", () => {
          popover.classList.add("hidden");
          docInput.click();
        });

        docInput.addEventListener("change", async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (!file) return;
          toast("Reading document...");
          try {
            const text = await extractTextFromFile(file);
            if (!text || text.length < 3) {
              toast("Could not extract readable text from file");
              return;
            }
            window.__v29DocContext = {
              name: file.name,
              text: text.slice(0, 12000)
            };
            renderAttachmentChips();
            toast(`Attached: ${file.name}`);
          } catch (_) {
            toast("Unable to read document");
          }
        });

        imgGenBtn.addEventListener("click", () => {
          popover.classList.add("hidden");
          window.__v29CreateImageMode = !window.__v29CreateImageMode;
          renderAttachmentChips();
          if (window.__v29CreateImageMode && promptInput) {
            promptInput.placeholder = "Describe the image you want to create...";
            promptInput.focus();
          } else if (promptInput) {
            promptInput.placeholder = "Ask Codeon anything...";
          }
        });
      }

      // Speech-to-Text Mic Button in Input Bar
      if (tools && !document.getElementById("voiceMicBtn")) {
        const micBtn = document.createElement("button");
        micBtn.type = "button";
        micBtn.className = "tool-icon";
        micBtn.id = "voiceMicBtn";
        micBtn.title = "Voice Input (English / Hindi)";
        micBtn.setAttribute("aria-label", "Voice Input");
        micBtn.innerHTML = SVG.mic;
        tools.appendChild(micBtn);

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        let recognition = null;
        let listening = false;

        micBtn.addEventListener("click", () => {
          if (!SpeechRec) {
            toast("Voice input not supported in this browser");
            return;
          }
          if (listening && recognition) {
            try { recognition.stop(); } catch (_) {}
            return;
          }
          try {
            recognition = new SpeechRec();
            recognition.lang = "en-IN";
            recognition.interimResults = true;
            recognition.continuous = false;
            const baseVal = promptInput ? promptInput.value : "";

            recognition.onstart = () => {
              listening = true;
              micBtn.classList.add("v29-mic-active");
              toast("Listening (English / Hinglish)...");
            };
            recognition.onresult = (ev) => {
              let transcript = "";
              for (let i = ev.resultIndex; i < ev.results.length; i++) {
                transcript += ev.results[i][0].transcript;
              }
              if (promptInput) {
                promptInput.value = (baseVal ? baseVal + " " : "") + transcript;
              }
            };
            recognition.onerror = (ev) => {
              if (ev.error !== "aborted") toast("Mic error: " + ev.error);
            };
            recognition.onend = () => {
              listening = false;
              micBtn.classList.remove("v29-mic-active");
            };
            recognition.start();
          } catch (_) {
            toast("Could not start microphone");
          }
        });
      }

      // Intercept submit in capture phase to inject document context or handle Create Image mode
      chatForm?.addEventListener("submit", async (e) => {
        // Guest Trial Mode check (3 free messages before requiring login)
        const isAuthed = localStorage.getItem("codeon_was_authed") === "1";
        if (!isAuthed) {
          const count = parseInt(localStorage.getItem("codeon_guest_msgs") || "0", 10);
          if (count >= 3) {
            e.preventDefault();
            e.stopImmediatePropagation();
            const gate = document.getElementById("authGate");
            if (gate) {
              gate.classList.remove("is-authenticated");
              gate.style.display = "flex";
            }
            toast("Sign in to continue after 3 free messages");
            return;
          }
          localStorage.setItem("codeon_guest_msgs", String(count + 1));
        }

        // Create Image Mode handler (isolated with graceful fallback)
        const __v29ImgRe = /^(generate|create|draw|make|design|render|paint)\s+(an?\s+)?(image|picture|photo|illustration|art|logo|wallpaper|poster|sketch)\b|\b(image|photo|picture|tasveer)\s+(banao|bana\s*do|generate\s*karo|create\s*karo)\b/i;
      if ((window.__v29CreateImageMode || (promptInput && __v29ImgRe.test(promptInput.value.trim()))) && promptInput && promptInput.value.trim()) {
          e.preventDefault();
          e.stopImmediatePropagation();
          const imgPrompt = promptInput.value.trim();
          promptInput.value = "";
          window.__v29CreateImageMode = false;
          promptInput.placeholder = "Ask Codeon anything...";
          renderAttachmentChips();

          if (typeof window.appendThreadItem === "function") {
            window.appendThreadItem("user", `Create image: ${imgPrompt}`);
          }
          const messagesArea = document.getElementById("messagesArea");
          const placeholder = document.createElement("div");
          placeholder.className = "thread-item";
          placeholder.innerHTML = `<div class="thread-header"><span class="thread-avatar ai">C</span><span>Codeon</span></div><div class="thread-body"><span class="v29-typing-dots">Generating image...</span></div>`;
          messagesArea?.appendChild(placeholder);

          try {
            const res = await fetch("/api/image", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ prompt: imgPrompt })
            });
            if (!res.ok) throw new Error("Image endpoint unavailable");
            const data = await res.json();
            const imgUrl = data.image || data.url || data.b64_json;
            if (!imgUrl) throw new Error("No image returned");
            const finalSrc = imgUrl.startsWith("data:") || imgUrl.startsWith("http")
              ? imgUrl
              : `data:image/png;base64,${imgUrl}`;

            placeholder.querySelector(".thread-body").innerHTML = `
              <div class="v29-gen-img-card">
                <img src="${finalSrc}" alt="${imgPrompt.replace(/"/g, "")}" />
                <a href="${finalSrc}" download="codeon-image.png" class="v29-dl-img-btn">${SVG.download}<span>Download</span></a>
              </div>`;
          } catch (_) {
            placeholder.querySelector(".thread-body").textContent =
              "Image generation backend is not connected yet. Connect an image model endpoint (/api/image) to generate images directly in chat.";
            toast("Image generation API not connected yet");
          }
          return;
        }

        // Attach extracted PDF/TXT content cleanly to prompt
        if (window.__v29DocContext && promptInput) {
          const doc = window.__v29DocContext;
          const userQ = promptInput.value.trim() || "Summarize this document.";
          promptInput.value = `[Attached Document: ${doc.name}]\n"""\n${doc.text}\n"""\n\nQuestion: ${userQ}`;
          window.__v29DocContext = null;
          renderAttachmentChips();
        }
      }, true);
    } catch (err) {
      console.warn("Multimodal/Voice init skipped:", err);
    }
  }

  /* ========================================================================
     5. GUEST TRIAL MODE (Allow 3 Free Messages Before Showing Auth Gate)
     ======================================================================== */
  function initGuestTrialMode() {
    try {
      const isAuthed = localStorage.getItem("codeon_was_authed") === "1";
      const count = parseInt(localStorage.getItem("codeon_guest_msgs") || "0", 10);
      const gate = document.getElementById("authGate");
      if (gate && !isAuthed && count < 3 && !window.location.hash.startsWith("#share=")) {
        gate.style.display = "none";
      }
    } catch (_) {}
  }

  /* ========================================================================
     6. SHAREABLE CHAT LINK (Top Header Button + Read-Only Shared View)
     ======================================================================== */
  function initShareableChatLink() {
    try {
      const topRight = document.querySelector(".topbar-right");
      if (topRight && !document.getElementById("shareChatHeaderBtn")) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "shareChatHeaderBtn";
        btn.className = "icon-btn";
        btn.title = "Share Chat Link";
        btn.setAttribute("aria-label", "Share Chat Link");
        btn.innerHTML = SVG.shareChat;

        const themeBtn = document.getElementById("themeToggleBtn");
        if (themeBtn) topRight.insertBefore(btn, themeBtn);
        else topRight.prepend(btn);

        btn.addEventListener("click", async () => {
          const items = Array.from(document.querySelectorAll("#messagesArea .thread-item"));
          if (!items.length) {
            toast("Start a conversation first to share");
            return;
          }
          const convo = items.slice(-20).map((it) => ({
            r: it.querySelector(".ai-msg-actions") ? "a" : "u",
            t: (it.querySelector(".thread-body")?.innerText || "").slice(0, 1500)
          }));
          const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(convo))));
          const shareUrl = `${window.location.origin}${window.location.pathname}#share=${encoded}`;

          if (navigator.share) {
            try {
              await navigator.share({ title: "Codeon Shared Chat", url: shareUrl });
              return;
            } catch (_) {}
          }
          try {
            await navigator.clipboard.writeText(shareUrl);
            toast("Shareable chat link copied");
          } catch (_) {
            toast("Unable to copy share link");
          }
        });
      }

      // Render read-only view if opened via #share=...
      if (window.location.hash.startsWith("#share=")) {
        const rawHash = window.location.hash.slice(7);
        const parsed = JSON.parse(decodeURIComponent(escape(atob(rawHash))));
        if (Array.isArray(parsed) && parsed.length) {
          const gate = document.getElementById("authGate");
          if (gate) gate.style.display = "none";
          const area = document.getElementById("messagesArea");
          if (area) {
            area.innerHTML = `<div class="v29-shared-banner">Read-only shared conversation &middot; <a href="${window.location.pathname}">Start your own chat</a></div>`;
            parsed.forEach((m) => {
              if (typeof window.appendThreadItem === "function") {
                window.appendThreadItem(m.r === "a" ? "assistant" : "user", m.t);
              }
            });
          }
        }
      }
    } catch (err) {
      console.warn("Shareable chat init skipped:", err);
    }
  }

  /* ========================================================================
     7. SMOOTH WORD-BY-WORD STREAMING & LANGUAGE CONTEXT INJECTION
     ======================================================================== */
  function initStreamingAndFetchHook() {
    try {
      // Wrap fetch non-destructively to append lightweight memory & Hinglish mirror note
      /* Fetch left 100% untouched so existing API keys & backend schema never break */

      // Smooth word-by-word reveal when a new assistant message appears
      const area = document.getElementById("messagesArea");
      if (!area) return;
      const obs = new MutationObserver((mutations) => {
        for (const mut of mutations) {
          for (const node of mut.addedNodes) {
            if (
              node.nodeType === 1 &&
              node.classList?.contains("thread-item") &&
              node.querySelector(".ai-msg-actions") &&
              !node.dataset.streamed
            ) {
              node.dataset.streamed = "1";
              const body = node.querySelector(".thread-body");
              if (!body || body.querySelector("pre, table, img")) continue;
              const finalHtml = body.innerHTML;
              const plain = body.textContent || "";
              if (plain.length < 25 || plain.length > 2600) continue;

              const words = plain.split(/(\s+)/);
              let idx = 0;
              body.textContent = "";
              const timer = setInterval(() => {
                idx += 4;
                if (idx >= words.length) {
                  clearInterval(timer);
                  body.innerHTML = finalHtml;
                  area.scrollTop = area.scrollHeight;
                } else {
                  body.textContent = words.slice(0, idx).join("");
                  if (area.scrollHeight - area.scrollTop - area.clientHeight < 180) area.scrollTop = area.scrollHeight;
                }
              }, 18);
            }
          }
        }
      });
      obs.observe(area, { childList: true });
    } catch (err) {
      console.warn("Streaming hook skipped:", err);
    }
  }

  
  /* ========================================================================
     8. IN-APP LIVE CAMERA CAPTURE (WebRTC getUserMedia + File Fallback)
     ======================================================================== */
  function openLiveCameraModal() {
    const fallbackInput = document.getElementById("cameraInput");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      fallbackInput?.click();
      return;
    }
    let modal = document.getElementById("v29CameraModal");
    if (modal) modal.remove();

    modal = document.createElement("div");
    modal.id = "v29CameraModal";
    modal.className = "v29-modal-backdrop";
    modal.innerHTML = `
      <div class="v29-modal-card" style="max-width:420px;padding:14px;">
        <div class="v29-modal-head">
          <strong>Camera</strong>
          <button type="button" id="closeCamModalBtn" class="v29-icon-close">${SVG.close}</button>
        </div>
        <div style="position:relative;border-radius:12px;overflow:hidden;background:#000;aspect-ratio:3/4;max-height:56vh;">
          <video id="v29CamVideo" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover;display:block;"></video>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:4px;">
          <button type="button" id="flipCamBtn" class="v29-btn-ghost">Flip</button>
          <button type="button" id="snapCamBtn" class="v29-btn-primary" style="flex:1;">Capture Photo</button>
        </div>
      </div>`;
    document.body.appendChild(modal);

    const video = document.getElementById("v29CamVideo");
    let stream = null;
    let facing = "environment";

    const stopStream = () => {
      try { stream?.getTracks().forEach((t) => t.stop()); } catch (_) {}
    };
    const closeModal = () => {
      stopStream();
      modal.remove();
    };

    const startCam = async () => {
      stopStream();
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facing },
          audio: false
        });
        video.srcObject = stream;
      } catch (_) {
        closeModal();
        fallbackInput?.click();
      }
    };

    document.getElementById("closeCamModalBtn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.getElementById("flipCamBtn").addEventListener("click", () => {
      facing = facing === "environment" ? "user" : "environment";
      startCam();
    });
    document.getElementById("snapCamBtn").addEventListener("click", () => {
      if (!video.videoWidth) return;
      const maxDim = 1024;
      let w = video.videoWidth, h = video.videoHeight;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(video, 0, 0, w, h);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      closeModal();
      if (typeof window.setPendingImage === "function") window.setPendingImage(dataUrl);
      else window.__pendingImageDataUrl = dataUrl;
      renderAttachmentChips();
    });

    startCam();
  }

  document.addEventListener("click", (e) => {
    const camBtn = e.target.closest("#pickCameraBtn");
    if (camBtn) {
      e.preventDefault();
      e.stopPropagation();
      document.getElementById("attachPopover")?.classList.add("hidden");
      openLiveCameraModal();
    }
  }, true);

  function bootV29() {
    initGuestTrialMode();
    initSidebarSearch();
    initMemoryUI();
    initQuickStartTemplates();
    initMultimodalAndVoice();
    initShareableChatLink();
    initStreamingAndFetchHook();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootV29);
  } else {
    bootV29();
  }
})();
