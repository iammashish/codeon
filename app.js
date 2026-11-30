import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCc-j-qqn0IJo12RAPDqetMgf4BVp5qb_k",
  authDomain: "codeon-407b9.firebaseapp.com",
  projectId: "codeon-407b9",
  storageBucket: "codeon-407b9.firebasestorage.app",
  messagingSenderId: "490819282691",
  appId: "1:490819282691:web:85e09d3a0c0e3efd5bab36"
};

let auth = null;
let db = null;
let currentUser = null;
let sessions = [];
let activeSessionId = null;
let userMemory = localStorage.getItem("codeon_memory") || "";

if (FIREBASE_CONFIG.apiKey) {
  const app = initializeApp(FIREBASE_CONFIG);
  auth = getAuth(app);
  db = getFirestore(app);
}

const el = {
  workspace: document.getElementById("workspace"),
  sidebar: document.getElementById("sidebar"),
  sidebarOverlay: document.getElementById("sidebarOverlay"),
  openSidebarBtn: document.getElementById("openSidebarBtn"),
  closeSidebarBtn: document.getElementById("closeSidebarBtn"),
  newChatBtn: document.getElementById("newChatBtn"),
  chatList: document.getElementById("chatList"),
  currentChatTitle: document.getElementById("currentChatTitle"),
  messagesArea: document.getElementById("messagesArea"),
  welcomeScreen: document.getElementById("welcomeScreen"),
  heroUserName: document.getElementById("heroUserName"),
  topAvatarBtn: document.getElementById("topAvatarBtn"),
  avatarInitial: document.getElementById("avatarInitial"),
  chatForm: document.getElementById("chatForm"),
  promptInput: document.getElementById("promptInput"),
  sendBtn: document.getElementById("sendBtn"),
  clearPromptBtn: document.getElementById("clearPromptBtn"),
  insertSnippetBtn: document.getElementById("insertSnippetBtn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  authBtn: document.getElementById("authBtn"),
  userName: document.getElementById("userName"),
  userQuota: document.getElementById("userQuota"),
  openMemoryBtn: document.getElementById("openMemoryBtn"),
  quickMemoryBtn: document.getElementById("quickMemoryBtn"),
  quickSandboxBtn: document.getElementById("quickSandboxBtn"),
  memoryModal: document.getElementById("memoryModal"),
  closeMemoryBtn: document.getElementById("closeMemoryBtn"),
  memoryInput: document.getElementById("memoryInput"),
  saveMemoryBtn: document.getElementById("saveMemoryBtn"),
  previewModal: document.getElementById("previewModal"),
  closePreviewBtn: document.getElementById("closePreviewBtn"),
  sandboxFrame: document.getElementById("sandboxFrame")
};

// Theme toggle
const savedTheme = localStorage.getItem("codeon_theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

// Sync Status Bar / PWA Theme Color for Light + Dark Fullscreen
function syncSystemThemeColor(theme) {
  const color = theme === "light" ? "#f8fafc" : "#090b10";
  let meta = document.querySelector("meta[name=\"theme-color\"]");
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", color);
}
syncSystemThemeColor(savedTheme);


el.themeToggleBtn?.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("codeon_theme", next);
  syncSystemThemeColor(next);
});

// Sidebar controls
function toggleSidebar(open) {
  el.sidebar.classList.toggle("open", open);
  el.sidebarOverlay.classList.toggle("hidden", !open);
}
el.openSidebarBtn?.addEventListener("click", () => toggleSidebar(true));
el.closeSidebarBtn?.addEventListener("click", () => toggleSidebar(false));
el.sidebarOverlay?.addEventListener("click", () => toggleSidebar(false));

// Memory modal
function openMemory() {
  el.memoryInput.value = userMemory;
  el.memoryModal.classList.remove("hidden");
}
el.openMemoryBtn?.addEventListener("click", openMemory);
el.quickMemoryBtn?.addEventListener("click", openMemory);
el.closeMemoryBtn?.addEventListener("click", () => el.memoryModal.classList.add("hidden"));
el.saveMemoryBtn?.addEventListener("click", async () => {
  userMemory = el.memoryInput.value.trim();
  localStorage.setItem("codeon_memory", userMemory);
  if (db && currentUser) {
    await setDoc(doc(db, "users", currentUser.uid), { memory: userMemory }, { merge: true });
  }
  el.memoryModal.classList.add("hidden");
});

// Sandbox modal
el.quickSandboxBtn?.addEventListener("click", () => {
  el.sandboxFrame.srcdoc = `<!DOCTYPE html><html><body style="font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:90vh;color:#334155;"><h3>Codeon Live Sandbox Ready — Run any HTML/JS snippet from chat!</h3></body></html>`;
  el.previewModal.classList.remove("hidden");
});
el.closePreviewBtn?.addEventListener("click", () => {
  el.sandboxFrame.srcdoc = "";
  el.previewModal.classList.add("hidden");
});

// Prompt tools
el.clearPromptBtn?.addEventListener("click", () => {
  el.promptInput.value = "";
  el.promptInput.focus();
});
el.insertSnippetBtn?.addEventListener("click", () => {
  el.promptInput.value += "\n```\n\n```";
  el.promptInput.focus();
});

// Sessions
async function loadSessions() {
  if (db && currentUser) {
    const snap = await getDocs(collection(db, "users", currentUser.uid, "sessions"));
    sessions = snap.docs.map((d) => {
      const data = d.data() || {};
      return {
        ...data,
        id: data.id || d.id,
        title: data.title || "Untitled Chat",
        messages: Array.isArray(data.messages) ? data.messages : [],
        updatedAt: data.updatedAt || 0
      };
    }).sort((a, b) => b.updatedAt - a.updatedAt);
    const profile = await getDoc(doc(db, "users", currentUser.uid));
    if (profile.exists() && profile.data().memory !== undefined) {
      userMemory = profile.data().memory;
    }
  } else {
    sessions = JSON.parse(localStorage.getItem("codeon_sessions") || "[]");
  }
  renderSidebar();
  createNewSession();
}

async function saveSession(session) {
  session.updatedAt = Date.now();
  const idx = sessions.findIndex((s) => s.id === session.id);
  if (idx >= 0) sessions[idx] = session;
  else sessions.unshift(session);

  if (db && currentUser) {
    await setDoc(doc(db, "users", currentUser.uid, "sessions", session.id), session);
  } else {
    localStorage.setItem("codeon_sessions", JSON.stringify(sessions));
  }
  renderSidebar();
}

function createNewSession() {
  const id = "sess_" + Date.now();
  const session = { id, title: "New Session", messages: [], updatedAt: Date.now() };
  sessions.unshift(session);
  activeSessionId = id;
  renderSidebar();
  renderMessages();
  toggleSidebar(false);
}

function selectSession(id) {
  activeSessionId = id;
  renderSidebar();
  renderMessages();
  toggleSidebar(false);
}

function renderSidebar() {
  el.chatList.innerHTML = "";
  sessions.forEach((s) => {
    const item = document.createElement("div");
    item.className = "chat-item" + (s.id === activeSessionId ? " active" : "");
    item.textContent = s.title;
    item.addEventListener("click", () => selectSession(s.id));
    el.chatList.appendChild(item);
  });
}

function renderMessages() {
  const session = sessions.find((s) => s.id === activeSessionId);
  el.messagesArea.innerHTML = "";

  if (!session || session.messages.length === 0) {
    el.workspace.classList.remove("mode-chat");
    el.workspace.classList.add("mode-home");
    el.currentChatTitle.textContent = "";
    el.promptInput.rows = 2;
    el.messagesArea.appendChild(el.welcomeScreen);
    return;
  }

  el.workspace.classList.remove("mode-home");
  el.workspace.classList.add("mode-chat");
  el.currentChatTitle.textContent = session.title;
  el.promptInput.rows = 1;

  session.messages.forEach((m) => appendThreadItem(m.role, m.content));
  el.messagesArea.scrollTop = el.messagesArea.scrollHeight;
}

function appendThreadItem(role, content) {
  const item = document.createElement("div");
  item.className = "thread-item";
  const header = document.createElement("div");
  header.className = "thread-header";
  if (role === "user") {
    const first = currentUser?.displayName ? currentUser.displayName.split(" ")[0] : "You";
    header.innerHTML = `<span class="thread-avatar">${escapeHtml(first[0].toUpperCase())}</span><span>${escapeHtml(first)}</span>`;
  } else {
    header.innerHTML = `<span class="thread-avatar ai"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg></span><span>Codeon</span>`;
  }
  const body = document.createElement("div");
  body.className = "thread-body";
  if (role === "user") {
    body.textContent = content;
  } else {
    try {
      const rawHtml = typeof marked !== "undefined" ? marked.parse(content) : escapeHtml(content);
      body.innerHTML = typeof DOMPurify !== "undefined" ? DOMPurify.sanitize(rawHtml) : rawHtml;
      if (typeof enhanceCodeBlocks === "function") enhanceCodeBlocks(body);
    } catch (_) {
      body.textContent = content;
    }
  }
  item.appendChild(header);
  item.appendChild(body);
  if (role === "assistant" && content !== "Thinking..." && typeof buildAiActionBar === "function") {
    try { item.appendChild(buildAiActionBar(item, content)); } catch (_) {}
  }
  item.classList.add("turn-animate");
  el.messagesArea.appendChild(item);
  el.messagesArea.scrollTo({ top: el.messagesArea.scrollHeight, behavior: "smooth" });
  return body;
}

function enhanceCodeBlocks(container) {
  container.querySelectorAll("pre code").forEach((block) => {
    hljs.highlightElement(block);
    const pre = block.parentElement;
    const langClass = [...block.classList].find((c) => c.startsWith("language-")) || "language-code";
    const lang = langClass.replace("language-", "");
    const rawCode = block.textContent;

    const wrapper = document.createElement("div");
    wrapper.className = "code-wrapper";

    const header = document.createElement("div");
    header.className = "code-header";
    header.innerHTML = `<span>${escapeHtml(lang.toUpperCase())}</span>`;

    const actions = document.createElement("div");
    actions.className = "code-actions";

    const copyBtn = document.createElement("button");
    copyBtn.className = "code-btn";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(rawCode);
      copyBtn.textContent = "Copied";
      setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
    });
    actions.appendChild(copyBtn);

    if (["html", "xml", "svg", "javascript", "js"].includes(lang.toLowerCase())) {
      const runBtn = document.createElement("button");
      runBtn.className = "code-btn run-btn";
      runBtn.textContent = "▶ Run";
      runBtn.addEventListener("click", () => {
        const docHtml = lang.toLowerCase().includes("js")
          ? `<!DOCTYPE html><html><body style="font-family:sans-serif;padding:16px;"><script>${rawCode}<\/script></body></html>`
          : rawCode;
        el.sandboxFrame.srcdoc = docHtml;
        el.previewModal.classList.remove("hidden");
      });
      actions.appendChild(runBtn);
    }

    header.appendChild(actions);
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(header);
    wrapper.appendChild(pre);
  });
}

async function sendMessage(text) {
  const prompt = text.trim();
  if (!prompt) return;

  let session = sessions.find((s) => s.id === activeSessionId);
  if (!session) {
    createNewSession();
    session = sessions.find((s) => s.id === activeSessionId);
  }

  if (session.messages.length === 0) {
    session.title = prompt.slice(0, 32) + (prompt.length > 32 ? "..." : "");
    el.welcomeScreen.remove();
    el.workspace.classList.remove("mode-home");
    el.workspace.classList.add("mode-chat");
    el.currentChatTitle.textContent = session.title;
    el.promptInput.rows = 1;
  }

  session.messages.push({ role: "user", content: prompt });
  appendThreadItem("user", prompt);
  el.promptInput.value = "";
  el.sendBtn.disabled = true;

  const thinkingBody = appendThreadItem("assistant", "Thinking...");
  try {
  const modeStatusMap = {
    spark: "Spark is thinking",
    sense: "Sense is routing",
    nexus: "Nexus is analyzing",
    forge: "Forge is coding"
  };
  thinkingBody.innerHTML = `
    <div class="ai-thinking-box">
      <div class="ai-thinking-header">
        <span class="ai-orb">◈</span>
        <span>${modeStatusMap[currentAiMode] || "Codeon is thinking"}</span>
        <span class="ai-dots"><span></span><span></span><span></span></span>
      </div>
      <div class="ai-shimmer-lines">
        <div class="ai-shimmer-line w-90"></div>
        <div class="ai-shimmer-line w-70"></div>
      </div>
    </div>
  `;
    const token = currentUser ? await currentUser.getIdToken() : "";
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({
        messages: session.messages,
        memory: userMemory,
        mode: currentAiMode
      })
    });

    const rawText = await res.text();
    let data = {};
    try {
      data = JSON.parse(rawText);
    } catch (_) {
      throw new Error("Server busy tha, please ek baar phir Send dabao.");
    }
    if (!res.ok) throw new Error(data.error || "Request failed");

    thinkingBody.parentElement.remove();
    session.messages.push({ role: "assistant", content: data.reply });
    appendThreadItem("assistant", data.reply);

    if (data.remaining !== undefined) {
      el.userQuota.textContent = data.isOwner ? "Owner • Unlimited" : `${data.remaining} msgs left today`;
    }
    await saveSession(session);
  } catch (err) {
    if (thinkingBody) thinkingBody.textContent = "Error: " + (err?.message || err);
  } finally {
    el.sendBtn.disabled = false;
  }
}

el.chatForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  sendMessage(el.promptInput.value);
});

el.promptInput?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage(el.promptInput.value);
  }
});

document.querySelectorAll(".starter-chip").forEach((chip) => {
  chip.addEventListener("click", () => sendMessage(chip.dataset.prompt));
});

el.newChatBtn?.addEventListener("click", createNewSession);

function triggerAuth() {
  if (!auth) {
    alert("Add your Firebase Web Config in app.js to enable Google Sign-In & Cloud Sync!");
    return;
  }
  if (currentUser) signOut(auth);
  else signInWithPopup(auth, new GoogleAuthProvider());
}

el.authBtn?.addEventListener("click", triggerAuth);
el.topAvatarBtn?.addEventListener("click", triggerAuth);

if (auth) {
  onAuthStateChanged(auth, async (user) => {
  const _gate = document.getElementById("authGate");
  if (_gate) {
    if (user) {
      localStorage.setItem("codeon_was_authed", "1");
      document.documentElement.classList.add("fast-authed");
      _gate.classList.add("is-authenticated");
      _gate.style.display = "none";
    } else {
      localStorage.removeItem("codeon_was_authed");
      document.documentElement.classList.remove("fast-authed");
      _gate.classList.remove("is-authenticated");
      _gate.style.display = "flex";
    }
  }
    currentUser = user;
    if (user) {
      const firstName = (user.displayName || "Coder").split(" ")[0];
      el.userName.textContent = user.displayName || user.email;
      el.heroUserName.textContent = firstName;
      if (el.authBtn) el.authBtn.textContent = "Sign Out";
    const gate = document.getElementById("authGate");
    if (gate) gate.classList.add("is-authenticated");
      if (user.photoURL) {
        el.topAvatarBtn.innerHTML = `<img src="${user.photoURL}" alt="User" />`;
      } else {
        el.avatarInitial.textContent = firstName[0].toUpperCase();
      }
    } else {
      el.userName.textContent = "Guest Coder";
      el.heroUserName.textContent = "Coder";
      if (el.authBtn) el.authBtn.textContent = "Sign In";
    const gate = document.getElementById("authGate");
    if (gate) { gate.classList.remove("is-authenticated"); }
      el.topAvatarBtn.innerHTML = `<span id="avatarInitial">C</span>`;
    }
    loadSessions();
  });
} else {
  loadSessions();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

// AI Mode Selector Logic
let currentAiMode = localStorage.getItem("codeon_ai_mode") || "spark";
(function initModeSelector() {
  const pillBtn = document.getElementById("modePillBtn");
  const menu = document.getElementById("modeMenu");
  const pillIcon = document.getElementById("modePillIcon");
  const pillLabel = document.getElementById("modePillLabel");
  const options = document.querySelectorAll(".mode-option");
  if (!pillBtn || !menu) return;

  function applyMode(mode) {
    const valid = ["sense", "spark", "nexus", "forge"].includes(mode) ? mode : "spark";
    currentAiMode = valid;
    localStorage.setItem("codeon_ai_mode", valid);
    options.forEach((opt) => {
      const match = opt.dataset.mode === valid;
      opt.classList.toggle("active", match);
      if (match) {
        pillIcon.textContent = opt.dataset.icon;
        pillLabel.textContent = opt.dataset.label;
      }
    });
  }

  applyMode(currentAiMode);

  pillBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
  });

  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      applyMode(opt.dataset.mode);
      menu.hidden = true;
    });
  });

  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && e.target !== pillBtn) menu.hidden = true;
  });
})();

// PWA Service Worker & Install Prompt
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

(function setupSmartInstall() {
  const floatBtn = document.getElementById("floatingInstallBtn");
  const sideBtn = document.getElementById("installAppBtn");

  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true ||
    localStorage.getItem("codeon_installed") === "1";

  const hideAll = () => {
    if (floatBtn) floatBtn.style.display = "none";
    if (sideBtn) sideBtn.style.display = "none";
  };

  const showAll = () => {
    if (isStandalone()) return hideAll();
    if (floatBtn) floatBtn.style.display = "inline-flex";
    if (sideBtn) sideBtn.style.display = "flex";
  };

  if (isStandalone()) {
    hideAll();
    return;
  }

  // Show immediately on browser visit
  showAll();

  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showAll();
  });

  const triggerInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (outcome === "accepted") {
        localStorage.setItem("codeon_installed", "1");
        hideAll();
      }
    } else {
      alert("Browser menu (⋮ ya Share icon) khol kar \"Install app\" ya \"Add to Home screen\" par tap karein.");
    }
  };

  if (floatBtn) floatBtn.onclick = triggerInstall;
  if (sideBtn) sideBtn.onclick = triggerInstall;

  window.addEventListener("appinstalled", () => {
    localStorage.setItem("codeon_installed", "1");
    deferredPrompt = null;
    hideAll();
  });
})();

// Drawer Chat Filter
const chatSearchInput = document.getElementById("chatSearchInput");
if (chatSearchInput) {
  chatSearchInput.addEventListener("input", () => {
    const q = chatSearchInput.value.trim().toLowerCase();
    document.querySelectorAll("#chatList > *").forEach((item) => {
      item.style.display = item.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  });
}

// === Animated Google Sign-In Gate Controller ===
(function initGoogleAuthGate() {
  const gate = document.getElementById("authGate");
  const orbTrigger = document.getElementById("liquidOrbTrigger");
  const swipeCue = document.getElementById("swipeCue");
  const googleBtn = document.getElementById("googleGateSignInBtn");
  const googleBtnText = document.getElementById("googleGateBtnText");
  const statusMsg = document.getElementById("authStatusMsg");

  if (!gate) return;

  const revealSignIn = () => {
    gate.classList.add("is-revealed");
  };

  // Swipe up gesture detection
  let touchStartY = null;
  gate.addEventListener("touchstart", (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  gate.addEventListener("touchmove", (e) => {
    if (touchStartY === null) return;
    const deltaY = touchStartY - e.touches[0].clientY;
    if (deltaY > 36) {
      revealSignIn();
      touchStartY = null;
    }
  }, { passive: true });

  gate.addEventListener("wheel", (e) => {
    if (e.deltaY > 15) revealSignIn();
  }, { passive: true });

  if (orbTrigger) orbTrigger.addEventListener("click", revealSignIn);
  if (swipeCue) swipeCue.addEventListener("click", revealSignIn);

  // Handle redirect result (for mobile standalone PWA)
  if (typeof getRedirectResult === "function" && typeof auth !== "undefined" && auth) {
    getRedirectResult(auth).catch((err) => {
      if (statusMsg && err?.message) statusMsg.textContent = err.message;
    });
  }

  if (googleBtn) {
    googleBtn.addEventListener("click", async () => {
      if (typeof auth === "undefined" || !auth) {
        if (statusMsg) statusMsg.textContent = "Firebase Auth config missing in app.js";
        return;
      }
      googleBtn.disabled = true;
      if (googleBtnText) googleBtnText.textContent = "Connecting to Google...";
      if (statusMsg) statusMsg.textContent = "";

      try {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        await signInWithPopup(auth, provider);
      } catch (err) {
        // Fallback to redirect if popup is blocked on mobile browser/PWA
        if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
          try {
            const provider = new GoogleAuthProvider();
            await signInWithRedirect(auth, provider);
            return;
          } catch (redirErr) {
            if (statusMsg) statusMsg.textContent = redirErr.message || "Google Sign-In failed.";
          }
        } else if (err && err.code !== "auth/popup-closed-by-user") {
          if (statusMsg) statusMsg.textContent = err.message || "Google Sign-In failed.";
        }
        googleBtn.disabled = false;
        if (googleBtnText) googleBtnText.textContent = "Continue with Google";
      }
    });
  }
})();


// === V27: Professional SVG Speaker & Dynamic Keyboard Lift ===
let activeSpeakBtn = null;
const ICON_SPEAK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
const ICON_STOP = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"></rect></svg>`;

function toggleSpeakResponse(btn, rawText) {
  if (!("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;

  if (activeSpeakBtn === btn && synth.speaking) {
    synth.cancel();
    btn.classList.remove("speaking");
    btn.innerHTML = ICON_SPEAK;
    activeSpeakBtn = null;
    return;
  }

  synth.cancel();
  if (activeSpeakBtn) {
    activeSpeakBtn.classList.remove("speaking");
    activeSpeakBtn.innerHTML = ICON_SPEAK;
  }

  const cleanText = String(rawText || "")
    .replace(/```[\s\S]*?```/g, " Code block. ")
    .replace(/[#*_`~>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanText) return;

  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = /[\u0900-\u097F]/.test(cleanText) ? "hi-IN" : "en-IN";
  utter.rate = 1.0;

  btn.classList.add("speaking");
  btn.innerHTML = ICON_STOP;
  activeSpeakBtn = btn;

  const resetBtn = () => {
    btn.classList.remove("speaking");
    btn.innerHTML = ICON_SPEAK;
    if (activeSpeakBtn === btn) activeSpeakBtn = null;
  };

  utter.onend = resetBtn;
  utter.onerror = resetBtn;
  synth.speak(utter);
}

(function initDynamicComposerLift() {
  const composer = document.querySelector("footer.composer-wrap");
  const input = document.getElementById("promptInput");
  if (!composer || !input) return;

  const updateLift = () => {
    if (window.visualViewport) {
      const vv = window.visualViewport;
      const kbHeight = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      if (kbHeight > 60) {
        composer.classList.add("composer-raised");
        composer.style.setProperty("--kb-offset", kbHeight + "px");
      } else {
        composer.classList.remove("composer-raised");
        composer.style.setProperty("--kb-offset", "0px");
      }
    }
  };

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", updateLift);
    window.visualViewport.addEventListener("scroll", updateLift);
  }
  input.addEventListener("focus", () => {
    composer.classList.add("composer-focused");
    setTimeout(updateLift, 110);
  });
  input.addEventListener("blur", () => {
    composer.classList.remove("composer-focused", "composer-raised");
    composer.style.setProperty("--kb-offset", "0px");
  });
})();

/* CODEON_IMG_RENDERER */
(function() {
  function enhanceImgs() {
    const root = document.getElementById("chatThread") || document.querySelector(".chat-thread, main") || document.body;
    root.querySelectorAll("img").forEach((img) => {
      if (img.src && img.src.startsWith("data:image/") && !img.closest(".codeon-gen-box") && !img.closest(".user-msg")) {
        const box = document.createElement("div");
        box.className = "codeon-gen-box";
        box.style.cssText = "margin:10px 0;display:flex;flex-direction:column;gap:8px;max-width:340px;";
        img.style.cssText = "width:100%;border-radius:14px;border:1px solid rgba(128,128,128,0.25);box-shadow:0 6px 20px rgba(0,0,0,0.2);display:block;";
        const btn = document.createElement("a");
        btn.href = img.src;
        btn.download = "codeon-image-" + Date.now() + ".png";
        btn.textContent = "Download Image";
        btn.style.cssText = "align-self:flex-start;padding:7px 14px;border-radius:10px;font-size:13px;font-weight:600;text-decoration:none;background:#4f46e5;color:#fff;";
        img.parentNode.insertBefore(box, img);
        box.appendChild(img);
        box.appendChild(btn);
      }
    });
  }
  function initObs() {
    const obs = new MutationObserver(() => enhanceImgs());
    obs.observe(document.getElementById("chatThread") || document.body, { childList: true, subtree: true });
    enhanceImgs();
  }
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initObs);
  } else {
    initObs();
  }
})();
