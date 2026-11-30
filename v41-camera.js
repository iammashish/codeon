(() => {
  "use strict";

  const CAM_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
  const CLOSE_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
  const sentBubbleImages = [];

  function clearPreviewBar() {
    window.__pendingImageDataUrl = null;
    const previewBar = document.getElementById("imagePreviewBar");
    if (previewBar) {
      previewBar.innerHTML = "";
      previewBar.classList.add("hidden");
      previewBar.style.display = "none";
    }
  }

  function attachCapturedImage(dataUrl) {
    try {
      window.__pendingImageDataUrl = dataUrl;
      const previewBar = document.getElementById("imagePreviewBar");
      if (previewBar) {
        previewBar.classList.remove("hidden");
        previewBar.style.display = "flex";
        previewBar.style.alignItems = "center";
        previewBar.style.gap = "8px";
        previewBar.style.padding = "6px 8px";
        previewBar.innerHTML = `
          <img src="${dataUrl}" alt="Captured" style="width:44px;height:44px;object-fit:cover;border-radius:8px;border:1px solid rgba(128,128,128,0.3);" />
          <span style="font-size:12px;opacity:0.85;flex:1;">Camera photo attached</span>
          <button type="button" id="v41RemovePhotoBtn" style="background:none;border:none;color:inherit;cursor:pointer;padding:4px;" aria-label="Remove">${CLOSE_ICON}</button>
        `;
        document.getElementById("v41RemovePhotoBtn")?.addEventListener("click", clearPreviewBar);
      }
      document.getElementById("promptInput")?.focus();
    } catch (_) {}
  }

  function renderImagesAboveUserBubbles() {
    try {
      if (!sentBubbleImages.length) return;
      const area = document.getElementById("messagesArea") || document.querySelector(".messages-area");
      if (!area) return;
      const items = Array.from(area.querySelectorAll(".thread-item, .message, [class*='user']"));
      sentBubbleImages.forEach((entry, idx) => {
        const markerId = "v41-chat-img-" + idx;
        if (document.getElementById(markerId)) return;
        const target = items.slice().reverse().find((el) =>
          !el.querySelector(".v41-sent-img-wrap") &&
          entry.text &&
          (el.innerText || "").includes(entry.text.slice(0, 40))
        );
        if (target) {
          const wrap = document.createElement("div");
          wrap.id = markerId;
          wrap.className = "v41-sent-img-wrap";
          wrap.style.cssText = "margin:6px 0 8px auto;max-width:210px;border-radius:12px;overflow:hidden;border:1px solid rgba(128,128,128,0.25);box-shadow:0 4px 12px rgba(0,0,0,0.12);";
          wrap.innerHTML = `<img src="${entry.img}" alt="Sent photo" style="width:100%;max-height:220px;object-fit:cover;display:block;" />`;
          const bodyNode = target.querySelector(".thread-body, .message-content, p") || target.lastElementChild;
          if (bodyNode && bodyNode.parentNode) {
            bodyNode.parentNode.insertBefore(wrap, bodyNode);
          } else {
            target.appendChild(wrap);
          }
        }
      });
    } catch (_) {}
  }

  // Intercept /api/chat ONLY when a camera photo is attached
  if (!window.__v41FetchPatched) {
    window.__v41FetchPatched = true;
    const origFetch = window.fetch.bind(window);
    window.fetch = async (input, init) => {
      try {
        const url = typeof input === "string" ? input : (input && input.url) || "";
        if (url.includes("/api/chat") && init && typeof init.body === "string" && window.__pendingImageDataUrl) {
          const imgData = window.__pendingImageDataUrl;
          const parsed = JSON.parse(init.body);
          parsed.image = imgData;
          let lastUserText = "";
          if (Array.isArray(parsed.messages)) {
            for (let i = parsed.messages.length - 1; i >= 0; i--) {
              if (parsed.messages[i] && parsed.messages[i].role === "user") {
                lastUserText = String(parsed.messages[i].content || "");
                parsed.messages[i].image = imgData;
                break;
              }
            }
          }
          sentBubbleImages.push({ text: lastUserText.trim(), img: imgData });
          clearPreviewBar();
          setTimeout(renderImagesAboveUserBubbles, 40);
          setTimeout(renderImagesAboveUserBubbles, 250);
          init = Object.assign({}, init, { body: JSON.stringify(parsed) });
        }
      } catch (_) {}
      return origFetch(input, init);
    };
  }

  function bindNativeFallback() {
    try {
      const camInput = document.getElementById("cameraInput");
      if (!camInput || camInput.dataset.v41Bound) return;
      camInput.dataset.v41Bound = "1";
      camInput.addEventListener("change", () => {
        try {
          const file = camInput.files && camInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") attachCapturedImage(reader.result);
          };
          reader.readAsDataURL(file);
          camInput.value = "";
        } catch (_) {}
      });
    } catch (_) {}
  }

  function openCameraSystem() {
    try {
      bindNativeFallback();
      const fallbackInput = document.getElementById("cameraInput");

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        fallbackInput?.click();
        return;
      }

      document.getElementById("v41CameraModal")?.remove();
      const modal = document.createElement("div");
      modal.id = "v41CameraModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.75);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;";
      modal.innerHTML = `
        <div style="width:100%;max-width:400px;background:#161922;color:#f8fafc;border:1px solid rgba(255,255,255,0.14);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 45px rgba(0,0,0,0.45);">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <strong style="font-size:15px;">Camera</strong>
            <button type="button" id="v41CamClose" style="background:transparent;border:1px solid rgba(255,255,255,0.2);color:inherit;width:30px;height:30px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;">${CLOSE_ICON}</button>
          </div>
          <div style="background:#000;border-radius:12px;overflow:hidden;aspect-ratio:3/4;max-height:58vh;position:relative;">
            <video id="v41CamVideo" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover;display:block;"></video>
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" id="v41CamFlip" style="padding:10px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.25);background:transparent;color:inherit;font-size:13.5px;cursor:pointer;">Flip</button>
            <button type="button" id="v41CamCapture" style="flex:1;padding:10px 14px;border-radius:10px;border:none;background:#f8fafc;color:#0f172a;font-size:13.5px;font-weight:600;cursor:pointer;">Capture Photo</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const video = document.getElementById("v41CamVideo");
      let stream = null;
      let facing = "environment";

      const stopStream = () => {
        try { stream?.getTracks().forEach((t) => t.stop()); } catch (_) {}
      };
      const closeModal = () => {
        stopStream();
        modal.remove();
      };

      const startStream = async () => {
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

      document.getElementById("v41CamClose").addEventListener("click", closeModal);
      modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
      document.getElementById("v41CamFlip").addEventListener("click", () => {
        facing = facing === "environment" ? "user" : "environment";
        startStream();
      });
      document.getElementById("v41CamCapture").addEventListener("click", () => {
        try {
          if (!video.videoWidth) return;
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
          canvas.width = Math.round(video.videoWidth * scale);
          canvas.height = Math.round(video.videoHeight * scale);
          canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
          closeModal();
          attachCapturedImage(dataUrl);
        } catch (_) {
          closeModal();
        }
      });

      startStream();
    } catch (_) {
      document.getElementById("cameraInput")?.click();
    }
  }

  function injectDirectCameraButton() {
    try {
      const form = document.getElementById("chatForm");
      if (!form || document.getElementById("v41DirectCamBtn")) return;

      const micBtn =
        document.getElementById("voiceInputBtn") ||
        document.getElementById("micBtn") ||
        Array.from(form.querySelectorAll("button")).find((b) =>
          /mic|voice/i.test((b.id || "") + " " + (b.getAttribute("aria-label") || "") + " " + (b.title || ""))
        );

      const camBtn = document.createElement("button");
      camBtn.type = "button";
      camBtn.id = "v41DirectCamBtn";
      camBtn.setAttribute("aria-label", "Open Camera");
      camBtn.title = "Open Camera";
      camBtn.innerHTML = CAM_ICON;
      camBtn.style.cssText = "display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;border:none;background:transparent;color:inherit;cursor:pointer;flex-shrink:0;";
      camBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openCameraSystem();
      });

      if (micBtn && micBtn.parentNode) {
        micBtn.insertAdjacentElement("afterend", camBtn);
      } else {
        const plusBtn = form.querySelector("button");
        if (plusBtn) plusBtn.insertAdjacentElement("afterend", camBtn);
      }
    } catch (_) {}
  }

  function boot() {
    bindNativeFallback();
    injectDirectCameraButton();
    try {
      new MutationObserver(() => {
        injectDirectCameraButton();
        renderImagesAboveUserBubbles();
      }).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
