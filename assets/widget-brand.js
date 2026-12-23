/* Axiom Creative Studios: replace the ElevenLabs widget banner with our attribution.
   The public embed ignores disable-banner and renders "AI powered by ElevenAgents"
   inside an open shadow root. This keeps that line hidden and shows one compact
   "Powered by Axiom Creative Studios" link at the bottom of the launcher/panel. */
(function () {
  "use strict";

  if (window.AxiomWidgetBrand) return;

  var HIDE_STYLE_ID = "axiom-hide-powered-by";
  var BADGE_STYLE_ID = "axiom-powered-by-style";
  var BADGE_ID = "axiom-powered-by";
  var LABEL = "Powered by Axiom Creative Studios";
  var HREF = "https://axiomcreativestudios.com/";
  var HIDE_CSS =
    'a[href*="elevenlabs.io/agents"],p:has(a[href*="elevenlabs.io/agents"]){display:none!important;visibility:hidden!important;height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;pointer-events:none!important}';
  var BADGE_CSS =
    "#" + BADGE_ID + "{position:fixed;z-index:2147483646;display:none;align-items:center;justify-content:center;margin:0;padding:0;pointer-events:none;box-sizing:border-box}" +
    "#" + BADGE_ID + " a{pointer-events:auto;display:inline-block;max-width:calc(100vw - 16px);margin:0;padding:1px 7px;border-radius:999px;background:rgba(245,245,243,.92);color:#5C5C5C;font:600 11px/1.25 Montserrat,system-ui,-apple-system,\"Segoe UI\",sans-serif;letter-spacing:.01em;text-decoration:none;white-space:nowrap;box-shadow:0 0 0 1px rgba(28,28,30,.06)}" +
    "#" + BADGE_ID + " a:hover,#" + BADGE_ID + " a:focus-visible{color:#007A76;background:#fff}" +
    "#" + BADGE_ID + " a:focus-visible{outline:2px solid #009E99;outline-offset:2px}";

  var applying = false;
  var placeTimer = 0;

  function bannerText(node) {
    return ((node && node.textContent) || "").replace(/\s+/g, " ").trim();
  }

  function isPoweredByBanner(node) {
    if (!node || node.nodeType !== 1) return false;
    var tag = node.tagName;
    if (tag !== "P" && tag !== "A" && tag !== "SPAN") return false;
    var text = bannerText(node);
    if (!text || text.length > 64) return false;
    return /powered by eleven/i.test(text) || /^elevenagents$/i.test(text);
  }

  function isElevenLabsLink(node) {
    if (!node || node.tagName !== "A") return false;
    return /elevenlabs\.io/i.test(node.getAttribute("href") || "");
  }

  function hideElevenLabsBanner(root) {
    if (!root.getElementById(HIDE_STYLE_ID)) {
      var style = document.createElement("style");
      style.id = HIDE_STYLE_ID;
      style.textContent = HIDE_CSS;
      root.appendChild(style);
    }
    var nodes = root.querySelectorAll("p, a, span");
    for (var i = 0; i < nodes.length; i++) {
      if (!isPoweredByBanner(nodes[i]) && !isElevenLabsLink(nodes[i])) continue;
      if (nodes[i].id === BADGE_ID || (nodes[i].closest && nodes[i].closest("#" + BADGE_ID))) continue;
      nodes[i].style.setProperty("display", "none", "important");
      nodes[i].setAttribute("aria-hidden", "true");
    }
  }

  function ensureBadgeStyle(root) {
    if (root.getElementById(BADGE_STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = BADGE_STYLE_ID;
    style.textContent = BADGE_CSS;
    root.appendChild(style);
  }

  function ensureBadge(root) {
    ensureBadgeStyle(root);
    var badges = root.querySelectorAll("#" + BADGE_ID);
    var badge = badges[0] || null;
    for (var i = 1; i < badges.length; i++) {
      if (badges[i].parentNode) badges[i].parentNode.removeChild(badges[i]);
    }
    if (!badge) {
      badge = document.createElement("div");
      badge.id = BADGE_ID;
      var link = document.createElement("a");
      link.href = HREF;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = LABEL;
      badge.appendChild(link);
      root.appendChild(badge);
    } else {
      var existing = badge.querySelector("a");
      if (!existing) {
        existing = document.createElement("a");
        badge.textContent = "";
        badge.appendChild(existing);
      }
      if (existing.getAttribute("href") !== HREF) existing.setAttribute("href", HREF);
      if (existing.getAttribute("target") !== "_blank") existing.setAttribute("target", "_blank");
      if (existing.getAttribute("rel") !== "noopener") existing.setAttribute("rel", "noopener");
      if (existing.textContent !== LABEL) existing.textContent = LABEL;
    }
    return badge;
  }

  function isVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var rect = el.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return false;
    var cs = window.getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden" && cs.opacity !== "0";
  }

  function findAnchor(root) {
    var sheet = root.querySelector(".sheet");
    if (isVisible(sheet)) return sheet;
    var launcher = root.querySelector(".launcher");
    if (isVisible(launcher)) return launcher;
    var buttons = root.querySelectorAll("button");
    var fallback = null;
    for (var i = 0; i < buttons.length; i++) {
      if (!isVisible(buttons[i])) continue;
      var label = ((buttons[i].getAttribute("aria-label") || "") + " " + (buttons[i].textContent || "")).toLowerCase();
      if (/open chat|collapse|start a call|message/.test(label)) return buttons[i];
      if (!fallback) fallback = buttons[i];
    }
    return fallback;
  }

  function lowestChromeBottom(root, anchor) {
    var bottom = anchor ? anchor.getBoundingClientRect().bottom : 0;
    var nodes = root.querySelectorAll(".sheet, .launcher, button");
    for (var i = 0; i < nodes.length; i++) {
      if (!isVisible(nodes[i])) continue;
      var rect = nodes[i].getBoundingClientRect();
      if (rect.bottom > bottom) bottom = rect.bottom;
    }
    return bottom;
  }

  function placeBadge(root, badge) {
    var anchor = findAnchor(root);
    if (!anchor) {
      if (badge.style.display !== "none") badge.style.display = "none";
      return;
    }
    if (badge.style.display !== "flex") badge.style.display = "flex";
    var anchorRect = anchor.getBoundingClientRect();
    var badgeRect = badge.getBoundingClientRect();
    var width = badgeRect.width || badge.offsetWidth || 0;
    var height = badgeRect.height || badge.offsetHeight || 16;
    var left = anchorRect.left + (anchorRect.width - width) / 2;
    var maxLeft = Math.max(8, window.innerWidth - width - 8);
    if (left < 8) left = 8;
    if (left > maxLeft) left = maxLeft;

    var chromeBottom = lowestChromeBottom(root, anchor);
    var top = chromeBottom + 3;
    var maxTop = window.innerHeight - height - 2;
    if (top > maxTop) top = Math.max(2, maxTop);
    if (top < 2) top = 2;

    var nextLeft = Math.round(left) + "px";
    var nextTop = Math.round(top) + "px";
    if (badge.style.left !== nextLeft) badge.style.left = nextLeft;
    if (badge.style.top !== nextTop) badge.style.top = nextTop;
  }

  function apply(el) {
    if (!el || !el.shadowRoot || applying) return;
    applying = true;
    try {
      var root = el.shadowRoot;
      hideElevenLabsBanner(root);
      var badge = ensureBadge(root);
      placeBadge(root, badge);
    } finally {
      applying = false;
    }
  }

  function schedulePlace(el) {
    apply(el);
    if (placeTimer) window.clearTimeout(placeTimer);
    placeTimer = window.setTimeout(function () {
      placeTimer = 0;
      apply(el);
    }, 220);
  }

  function watch(el) {
    if (!el) return;
    if (el.getAttribute("data-axiom-banner-watch") === "1") {
      schedulePlace(el);
      return;
    }
    el.setAttribute("data-axiom-banner-watch", "1");

    var attach = function () {
      if (!el.shadowRoot) return false;
      schedulePlace(el);
      if (window.MutationObserver) {
        var obs = new MutationObserver(function () {
          schedulePlace(el);
        });
        obs.observe(el.shadowRoot, { childList: true, subtree: true, characterData: true });
      }
      return true;
    };

    if (!attach()) {
      var tries = 0;
      var timer = window.setInterval(function () {
        tries += 1;
        if (attach() || tries > 50) window.clearInterval(timer);
      }, 120);
    }
  }

  function watchAll() {
    var nodes = document.querySelectorAll("elevenlabs-convai");
    for (var i = 0; i < nodes.length; i++) watch(nodes[i]);
  }

  window.addEventListener("resize", watchAll);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", watchAll);

  window.AxiomWidgetBrand = {
    watch: watch,
    watchAll: watchAll
  };
})();
