(() => {
  if (document.getElementById("siteChatButton")) return;

  const style = document.createElement("style");
  style.textContent = `
    .chat-btn {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 9999;
      display: grid;
      width: 48px;
      height: 48px;
      place-items: center;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: #d4a644;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
      color: #111111;
      cursor: pointer;
      transition: transform 0.28s ease, opacity 0.28s ease;
    }
    .chat-btn svg { width: 22px; height: 22px; }
    .chat-btn:focus-visible { outline: 3px solid #111111; outline-offset: 3px; }
    .chat-btn--hidden {
      transform: translateY(80px) scale(0.85);
      opacity: 0;
      pointer-events: none;
    }
  `;
  document.head.append(style);

  const button = document.createElement("button");
  button.id = "siteChatButton";
  button.className = "chat-btn";
  button.type = "button";
  button.setAttribute("aria-label", "Open live chat");
  button.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.7 8.7 0 0 1-3.6-.8L4 20l1.2-3.8A7.4 7.4 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z"/>
      <path d="M8 12h.01M12 12h.01M16 12h.01"/>
    </svg>
  `;
  document.body.append(button);

  function openExistingChat() {
    const trigger = document.querySelector("[data-live-chat-trigger]");
    if (trigger) {
      trigger.click();
      return true;
    }

    const widget = document.querySelector(
      "[data-live-chat-widget], #liveChatModal, #chatModal, .live-chat-widget, .chat-widget"
    );
    if (typeof HTMLDialogElement !== "undefined" && widget instanceof HTMLDialogElement) {
      if (!widget.open) widget.showModal();
      return true;
    }
    if (widget) {
      widget.hidden = false;
      widget.setAttribute("aria-hidden", "false");
      widget.classList.add("open");
      return true;
    }
    return false;
  }

  button.addEventListener("click", () => {
    if (openExistingChat()) return;

    const support = document.querySelector("#support");
    if (support) {
      support.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    window.location.href = new URL("faq.html#support", document.baseURI).href;
  });

  let lastScrollY = window.scrollY;
  let hiddenForScroll = false;
  function isVisibleOverlay(element) {
    for (let node = element; node && node !== document.body; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (node.hidden || node.getAttribute("aria-hidden") === "true" || style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
    }
    return true;
  }
  function hasOpenOverlay() {
    return [...document.querySelectorAll(
      ".article-modal, .menu-popover, dialog, [data-overlay], [data-live-chat-widget], #liveChatModal, #chatModal, .live-chat-widget, .chat-widget, [role='dialog'][aria-modal='true']"
    )].some(element => {
      if (element.matches(".article-modal")) return element.classList.contains("open");
      if (typeof HTMLDialogElement !== "undefined" && element instanceof HTMLDialogElement) return element.open;
      if (element.classList.contains("open") || element.getAttribute("aria-hidden") === "false") return true;
      return isVisibleOverlay(element);
    });
  }
  function updateButtonVisibility() {
    button.classList.toggle("chat-btn--hidden", hiddenForScroll || hasOpenOverlay());
  }
  const overlayObserver = new MutationObserver(updateButtonVisibility);
  overlayObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ["aria-hidden", "class", "hidden", "open", "style"],
    childList: true,
    subtree: true
  });
  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 120) hiddenForScroll = true;
    else if (currentScrollY < lastScrollY || currentScrollY <= 120) hiddenForScroll = false;
    lastScrollY = currentScrollY;
    updateButtonVisibility();
  }, { passive: true });
  updateButtonVisibility();
})();
