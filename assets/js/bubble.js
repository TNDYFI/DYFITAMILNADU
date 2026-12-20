/* DYFI Tamil Nadu — Floating Dialogflow Messenger
 * Reuses the existing DYFI Dialogflow agent. SDK is loaded only on first open.
 */
(function () {
  "use strict";
  var d = document;
  if (d.getElementById("dyfi-chat-widget")) return;

  var AGENT_ID = "0ede04bf-57f2-49da-96bf-6050a3bbcbee";
  var CHAT_TITLE = "DYFI - தமிழ் மாநிலக் குழு";
  var scriptTag = d.currentScript;
  var SITE_BASE = scriptTag ? scriptTag.src.replace(/assets\/js\/bubble\.js(?:\?.*)?$/, "") : "./";
  var CHAT_ICON = SITE_BASE + "assets/images/white.png";
  var SDK_URL = "https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1";
  var sdkPromise = null;
  var messenger = null;
  var isOpen = false;

  var widget = d.createElement("div");
  widget.id = "dyfi-chat-widget";
  widget.className = "dyfi-chat-widget";

  var panel = d.createElement("section");
  panel.className = "dyfi-chat-panel";
  panel.id = "dyfi-chat-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "DYFI Tamil Nadu Dialogflow Assistant");
  panel.setAttribute("aria-modal", "false");

  var header = d.createElement("header");
  header.className = "dyfi-chat-header";
  header.innerHTML =
    '<span class="dyfi-chat-avatar" aria-hidden="true"><i class="fa-solid fa-comments"></i></span>' +
    '<span class="dyfi-chat-heading"><strong>DYFI உதவியாளர்</strong><small>தமிழ்நாடு மாநிலக் குழு</small></span>' +
    '<span class="dyfi-chat-actions">' +
      '<button type="button" class="dyfi-chat-control" data-action="minimize" aria-label="Minimize chat" title="Minimize"><i class="fa-solid fa-minus"></i></button>' +
      '<button type="button" class="dyfi-chat-control" data-action="close" aria-label="Close chat" title="Close"><i class="fa-solid fa-xmark"></i></button>' +
    '</span>';

  var body = d.createElement("div");
  body.className = "dyfi-chat-body";
  body.id = "dyfi-chat-body";
  var loading = d.createElement("div");
  loading.className = "dyfi-chat-loading";
  loading.textContent = "உதவியாளர் இணைக்கப்படுகிறார்…";
  body.appendChild(loading);

  panel.appendChild(header);
  panel.appendChild(body);

  var launcher = d.createElement("button");
  launcher.type = "button";
  launcher.className = "dyfi-chat-launcher";
  launcher.setAttribute("aria-label", "DYFI உதவியாளருடன் உரையாடுங்கள்");
  launcher.setAttribute("aria-controls", "dyfi-chat-panel");
  launcher.setAttribute("aria-expanded", "false");
  launcher.innerHTML =
    '<span class="dyfi-chat-launch-icon"><i class="fa-solid fa-comments" aria-hidden="true"></i></span>' +
    '<span class="dyfi-chat-launch-close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></span>' +
    '<span class="dyfi-chat-dot" aria-hidden="true"></span>';

  widget.appendChild(panel);
  widget.appendChild(launcher);
  d.body.appendChild(widget);

  function loadSdk() {
    if (window.customElements && window.customElements.get("df-messenger")) {
      return Promise.resolve();
    }
    if (sdkPromise) return sdkPromise;

    sdkPromise = new Promise(function (resolve, reject) {
      var existing = d.querySelector('script[data-dyfi-dialogflow-sdk="true"]');
      if (existing) {
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        if (window.customElements && window.customElements.get("df-messenger")) resolve();
        return;
      }
      var script = d.createElement("script");
      script.src = SDK_URL;
      script.async = true;
      script.dataset.dyfiDialogflowSdk = "true";
      script.onload = resolve;
      script.onerror = function () {
        sdkPromise = null;
        reject(new Error("Dialogflow SDK could not be loaded"));
      };
      d.head.appendChild(script);
    });
    return sdkPromise;
  }

  function mountMessenger() {
    if (messenger) return;
    messenger = d.createElement("df-messenger");
    messenger.setAttribute("intent", "");
    messenger.setAttribute("chat-title", CHAT_TITLE);
    messenger.setAttribute("agent-id", AGENT_ID);
    messenger.setAttribute("language-code", "en");
    messenger.setAttribute("chat-icon", CHAT_ICON);
    messenger.setAttribute("expand", "");
    body.innerHTML = "";
    body.appendChild(messenger);
  }

  function setOpen(open) {
    isOpen = !!open;
    panel.hidden = !isOpen;
    launcher.classList.toggle("is-open", isOpen);
    launcher.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (isOpen) {
      launcher.querySelector(".dyfi-chat-launch-icon").setAttribute("aria-hidden", "true");
      loadSdk().then(mountMessenger).catch(function () {
        body.innerHTML = '<div class="dyfi-chat-error">Dialogflow சேவையை இப்போது இணைக்க முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.</div>';
      });
    } else {
      launcher.querySelector(".dyfi-chat-launch-icon").removeAttribute("aria-hidden");
    }
  }

  launcher.addEventListener("click", function () { setOpen(!isOpen); });
  header.addEventListener("click", function (event) {
    var control = event.target.closest("[data-action]");
    if (!control) return;
    if (control.getAttribute("data-action") === "minimize" ||
        control.getAttribute("data-action") === "close") {
      setOpen(false);
      launcher.focus();
    }
  });
  d.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen) {
      setOpen(false);
      launcher.focus();
    }
  });
})();
