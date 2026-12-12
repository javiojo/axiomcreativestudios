/* Axiom Creative Studios: subtle animated background (drifting teal/gray data particles).
   Lightweight vanilla JS, no dependencies. Skips animation for prefers-reduced-motion,
   uses fewer particles on small screens, and pauses while the tab is hidden. */
(function () {
  "use strict";
  if (!window.requestAnimationFrame || !document.body) return;
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  if (mq && mq.matches) return;

  var canvas = document.createElement("canvas");
  canvas.className = "bg-motion";
  canvas.setAttribute("aria-hidden", "true");
  var ctx = canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;
  document.body.insertBefore(canvas, document.body.firstChild);

  var colors = ["0,158,153", "0,158,153", "0,122,118", "128,128,128"];
  var parts = [], links = [], W = 0, H = 0, dpr = 1;
  var raf = 0, last = 0, running = false;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function build() {
    var small = W < 700;
    var area = W * H;
    var nP = small ? Math.round(Math.min(24, Math.max(20, area / 15000))) : Math.round(Math.min(70, Math.max(60, area / 18000)));
    var nL = small ? 4 : 8;
    parts = []; links = [];
    for (var i = 0; i < nP; i++) {
      parts.push({
        x: Math.random() * W, y: Math.random() * H,
        r: (function () { var t = Math.random(); return t < 0.6 ? rand(2, 3.4) : t < 0.9 ? rand(3.4, 5) : rand(5, small ? 6.5 : 7.5); })(),
        vx: rand(4, 12) * (Math.random() < 0.5 ? -1 : 1) * 0.6,
        vy: -rand(6, 16),
        a: rand(0.5, 0.8),
        c: colors[Math.floor(Math.random() * colors.length)],
        ph: Math.random() * Math.PI * 2, sw: rand(0.2, 0.6), amp: rand(4, 14)
      });
    }
    for (var j = 0; j < nL; j++) {
      links.push({
        x: Math.random() * W, y: Math.random() * H,
        r: rand(small ? 26 : 34, small ? 48 : 70),
        vx: rand(3, 8) * (Math.random() < 0.5 ? -1 : 1),
        vy: rand(2, 6) * (Math.random() < 0.5 ? -1 : 1),
        a: rand(0.16, 0.24),
        n: 3 + Math.floor(Math.random() * 3),
        rot: Math.random() * Math.PI * 2, vr: rand(-0.05, 0.05),
        sq: rand(0.55, 0.8)
      });
    }
  }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, W < 700 ? 1.5 : 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (!running) draw(0);
  }

  function wrap(v, max, pad) {
    if (v < -pad) return max + pad;
    if (v > max + pad) return -pad;
    return v;
  }

  function draw(dt) {
    ctx.clearRect(0, 0, W, H);
    var i, p, L, k, ang, nx, ny;
    for (i = 0; i < links.length; i++) {
      L = links[i];
      L.x = wrap(L.x + L.vx * dt, W, L.r);
      L.y = wrap(L.y + L.vy * dt, H, L.r);
      L.rot += L.vr * dt;
      var pts = [];
      for (k = 0; k < L.n; k++) {
        ang = L.rot + (k / L.n) * Math.PI * 2;
        pts.push([L.x + Math.cos(ang) * L.r, L.y + Math.sin(ang) * L.r * L.sq]);
      }
      ctx.strokeStyle = "rgba(0,158,153," + L.a.toFixed(3) + ")";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      for (k = 0; k < pts.length; k++) {
        nx = pts[(k + 1) % pts.length][0]; ny = pts[(k + 1) % pts.length][1];
        ctx.moveTo(pts[k][0], pts[k][1]); ctx.lineTo(nx, ny);
        if (pts.length > 3 && k % 2 === 0) { ctx.lineTo(L.x, L.y); }
      }
      ctx.stroke();
      ctx.fillStyle = "rgba(0,158,153," + (L.a * 2.2).toFixed(3) + ")";
      for (k = 0; k < pts.length; k++) {
        ctx.beginPath(); ctx.arc(pts[k][0], pts[k][1], 2.8, 0, Math.PI * 2); ctx.fill();
      }
    }
    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      p.ph += p.sw * dt;
      p.x = wrap(p.x + (p.vx + Math.cos(p.ph) * p.amp * 0.3) * dt, W, 6);
      p.y = wrap(p.y + p.vy * dt, H, 6);
      ctx.fillStyle = "rgba(" + p.c + "," + p.a.toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function frame(t) {
    if (!running) return;
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    draw(dt);
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running || document.hidden) return;
    running = true; last = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  var rt = 0;
  window.addEventListener("resize", function () {
    clearTimeout(rt); rt = setTimeout(resize, 150);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });
  if (mq && mq.addEventListener) {
    mq.addEventListener("change", function (e) {
      if (e.matches) { stop(); ctx.clearRect(0, 0, W, H); canvas.style.display = "none"; }
      else { canvas.style.display = ""; start(); }
    });
  }
  resize();
  start();
})();
