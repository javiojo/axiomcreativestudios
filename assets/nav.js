/* Axiom Creative Studios: main navigation dropdowns and mobile menu. */
(function () {
  "use strict";

  /* Site-wide AI Agent widget: every content page already loads this file. */
  if (!document.querySelector("script[data-axiom-agent-widget]")) {
    var agentScript = document.createElement("script");
    agentScript.src = "/assets/agent-widget.js";
    agentScript.defer = true;
    agentScript.setAttribute("data-axiom-agent-widget", "1");
    (document.head || document.documentElement).appendChild(agentScript);
  }

  var nav = document.querySelector(".nav");
  if (!nav) return;
  nav.classList.add("nav-js");

  var toggle = nav.querySelector(".nav-toggle");
  var menu = nav.querySelector(".nav-menu");
  var drops = Array.prototype.slice.call(nav.querySelectorAll(".nav-drop"));
  var desktopMq = window.matchMedia("(min-width: 62rem)");

  function isDesktop() {
    return desktopMq.matches;
  }

  function setExpanded(el, open) {
    if (el) el.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function isDropOpen(drop) {
    if (drop.classList.contains("is-closed")) return false;
    if (drop.classList.contains("is-open")) return true;
    if (!isDesktop()) return false;
    return drop.matches(":hover") || drop.contains(document.activeElement);
  }

  function closeDrop(drop, force) {
    drop.classList.remove("is-open");
    if (force) drop.classList.add("is-closed");
    setExpanded(drop.querySelector(".nav-drop-btn"), false);
  }

  function closeAllDrops(except) {
    drops.forEach(function (drop) {
      if (drop !== except) closeDrop(drop, isDesktop());
    });
  }

  function openDrop(drop) {
    closeAllDrops(drop);
    drop.classList.remove("is-closed");
    drop.classList.add("is-open");
    setExpanded(drop.querySelector(".nav-drop-btn"), true);
  }

  function closeMobileMenu() {
    nav.classList.remove("is-open");
    setExpanded(toggle, false);
    drops.forEach(function (drop) {
      drop.classList.remove("is-open", "is-closed");
      setExpanded(drop.querySelector(".nav-drop-btn"), false);
    });
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      setExpanded(toggle, open);
      if (!open) closeMobileMenu();
    });
  }

  drops.forEach(function (drop) {
    var btn = drop.querySelector(".nav-drop-btn");
    if (!btn) return;

    btn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (isDropOpen(drop)) closeDrop(drop, true);
      else openDrop(drop);
      if (event.detail > 0) btn.blur();
    });

    drop.addEventListener("mouseenter", function () {
      if (isDesktop()) openDrop(drop);
    });

    drop.addEventListener("mouseleave", function () {
      if (!isDesktop()) return;
      if (!drop.contains(document.activeElement)) {
        drop.classList.remove("is-closed");
        closeDrop(drop, false);
      }
    });

    drop.addEventListener("focusin", function () {
      if (isDesktop() && !drop.classList.contains("is-closed")) openDrop(drop);
    });

    drop.addEventListener("focusout", function (event) {
      if (!isDesktop()) return;
      var next = event.relatedTarget;
      if (!next || !drop.contains(next)) {
        drop.classList.remove("is-closed");
        closeDrop(drop, false);
      }
    });
  });

  if (menu) {
    menu.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (!link) return;
      if (!isDesktop()) closeMobileMenu();
      else closeAllDrops();
    });
  }

  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target)) {
      drops.forEach(function (drop) {
        closeDrop(drop, isDesktop());
        drop.classList.remove("is-closed");
      });
      if (!isDesktop()) closeMobileMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var openDropEl = drops.filter(isDropOpen)[0];
    if (openDropEl) {
      var btn = openDropEl.querySelector(".nav-drop-btn");
      closeDrop(openDropEl, true);
      if (btn) btn.focus();
      return;
    }
    if (nav.classList.contains("is-open") && toggle) {
      closeMobileMenu();
      toggle.focus();
    }
  });

  function onViewportChange() {
    drops.forEach(function (drop) {
      drop.classList.remove("is-open", "is-closed");
      setExpanded(drop.querySelector(".nav-drop-btn"), false);
    });
    if (isDesktop()) closeMobileMenu();
  }

  if (desktopMq.addEventListener) desktopMq.addEventListener("change", onViewportChange);
  else if (desktopMq.addListener) desktopMq.addListener(onViewportChange);
})();
