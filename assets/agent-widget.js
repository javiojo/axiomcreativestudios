/* Axiom Creative Studios: site-wide floating AI Agent widget (ElevenLabs).
   Loaded from /assets/nav.js so every EN and /es/ page gets the launcher.
   Hides itself while an inline voice demo widget is on the page.
   Attribution inside the widget shadow root is handled by /assets/widget-brand.js. */
(function () {
  "use strict";

  var AGENT_ID = "agent_9801ma1aewqafnpb7f3tk9kwbsbf";
  var EMBED_SRC = "https://unpkg.com/@elevenlabs/convai-widget-embed";
  var SITE_ATTR = "data-axiom-site";
  var started = false;
  var paused = false;

  function pageLang() {
    var htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.indexOf("es") === 0) return "es";
    var path = location.pathname || "";
    if (path === "/es" || path.indexOf("/es/") === 0) return "es";
    return "en";
  }

  function competingWidget() {
    var nodes = document.querySelectorAll("elevenlabs-convai");
    for (var i = 0; i < nodes.length; i++) {
      if (!nodes[i].hasAttribute(SITE_ATTR)) return true;
    }
    return false;
  }

  function siteWidget() {
    return document.querySelector("elevenlabs-convai[" + SITE_ATTR + "]");
  }

  function loadEmbed() {
    if (document.querySelector('script[src="' + EMBED_SRC + '"]')) return;
    var s = document.createElement("script");
    s.src = EMBED_SRC;
    s.async = true;
    s.type = "text/javascript";
    document.body.appendChild(s);
  }

  function removeSiteWidget() {
    var nodes = document.querySelectorAll("elevenlabs-convai[" + SITE_ATTR + "]");
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
    }
    document.documentElement.classList.remove("axiom-agent-ready");
  }

  var BRAND_SRC = "/assets/widget-brand.js";

  function loadBrand(then) {
    if (window.AxiomWidgetBrand) {
      if (then) then();
      return;
    }
    var existing = document.querySelector('script[src="' + BRAND_SRC + '"]');
    if (existing) {
      if (window.AxiomWidgetBrand) {
        if (then) then();
        return;
      }
      existing.addEventListener("load", function () {
        if (then) then();
      });
      return;
    }
    var s = document.createElement("script");
    s.src = BRAND_SRC;
    s.async = false;
    s.onload = function () {
      if (then) then();
    };
    (document.head || document.documentElement).appendChild(s);
  }

  function watchPoweredByBanner(el) {
    loadBrand(function () {
      if (window.AxiomWidgetBrand) window.AxiomWidgetBrand.watch(el);
    });
  }

  function watchAllWidgets() {
    loadBrand(function () {
      if (window.AxiomWidgetBrand) window.AxiomWidgetBrand.watchAll();
    });
  }

  function applyCopy(el, lang) {
    el.setAttribute("agent-id", AGENT_ID);
    el.setAttribute(SITE_ATTR, "1");
    el.setAttribute("variant", "compact");
    el.setAttribute("start-collapsed", "mobile");
    el.setAttribute("disable-banner", "true");
    el.setAttribute("override-language", lang);
    if (lang === "es") {
      el.setAttribute("action-text", "Hablar con Axiom AI");
      el.setAttribute("start-call-text", "Iniciar llamada");
      el.setAttribute("end-call-text", "Terminar");
      el.setAttribute("expand-text", "Abrir chat");
      el.setAttribute("listening-text", "Escuchando\u2026");
      el.setAttribute("speaking-text", "Hable para interrumpir");
    } else {
      el.setAttribute("action-text", "Talk to Axiom AI");
      el.setAttribute("start-call-text", "Start a call");
      el.setAttribute("end-call-text", "End");
      el.setAttribute("expand-text", "Open chat");
      el.setAttribute("listening-text", "Listening\u2026");
      el.setAttribute("speaking-text", "Talk to interrupt");
    }
  }

  function mount() {
    if (!document.body) return;
    if (paused || competingWidget() || document.documentElement.classList.contains("axiom-voice-demo-active")) {
      removeSiteWidget();
      if (competingWidget() || paused) document.documentElement.classList.add("axiom-voice-demo-active");
      return;
    }
    if (siteWidget()) {
      document.documentElement.classList.add("axiom-agent-ready");
      watchAllWidgets();
      return;
    }
    var w = document.createElement("elevenlabs-convai");
    applyCopy(w, pageLang());
    document.body.appendChild(w);
    watchPoweredByBanner(w);
    document.documentElement.classList.add("axiom-agent-ready");
    loadEmbed();
  }

  function start() {
    if (started) {
      mount();
      return;
    }
    started = true;
    mount();
    if (window.MutationObserver && document.body) {
      var obs = new MutationObserver(function () {
        mount();
      });
      obs.observe(document.body, { childList: true });
      watchAllWidgets();
    }
  }

  function schedule() {
    var run = function () {
      if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 1800 });
      else window.setTimeout(start, 1);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
  }

  window.AxiomAgentWidget = {
    sync: mount,
    hide: function () {
      paused = true;
      document.documentElement.classList.add("axiom-voice-demo-active");
      removeSiteWidget();
    },
    show: function () {
      paused = false;
      document.documentElement.classList.remove("axiom-voice-demo-active");
      mount();
    }
  };

  schedule();
})();
