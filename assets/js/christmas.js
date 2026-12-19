/* FORGE — Christmas snowfall.
   Runs only from 1 December to 6 January, so it switches itself off
   after the holidays. Sits above the page but never blocks clicks.
   Respects reduced motion and pauses when the tab is hidden. */
(function () {
  "use strict";
  var now = new Date();
  var m = now.getMonth(), d = now.getDate();
  var festive = m === 11 || (m === 0 && d <= 6);
  if (!festive) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:250;";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, flakes = [], raf = 0;

  function make(top) {
    var r = 0.8 + Math.random() * 2.6;
    return {
      x: Math.random() * W,
      y: top ? -10 : Math.random() * H,
      r: r,
      vy: 0.35 + r * 0.32,
      sway: Math.random() * 6.28,
      swaySpeed: 0.004 + Math.random() * 0.01,
      a: 0.45 + Math.random() * 0.5,
    };
  }
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.min(160, Math.round((W * H) / 11000));
    while (flakes.length < target) flakes.push(make(false));
    flakes.length = target;
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.sway += f.swaySpeed;
      f.y += f.vy;
      f.x += Math.sin(f.sway) * 0.5;
      if (f.y > H + 10) flakes[i] = f = make(true);
      if (f.x > W + 10) f.x = -10;
      if (f.x < -10) f.x = W + 10;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fillStyle = "rgba(255,255,255," + f.a + ")";
      ctx.fill();
      // faint edge so flakes still show over the white sections
      ctx.strokeStyle = "rgba(120,120,130," + f.a * 0.35 + ")";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
    raf = requestAnimationFrame(frame);
  }
  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", function () {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(frame);
  });
  raf = requestAnimationFrame(frame);
})();
