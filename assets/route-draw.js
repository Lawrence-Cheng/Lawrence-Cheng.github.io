// Draws window.ROUTES on a canvas, one net after another. Used by all three pages.
function drawRoutes(canvas, colors, opts) {
  opts = opts || {};
  var data = window.ROUTES, ctx = canvas.getContext("2d");
  var Wd = canvas.width, Ht = canvas.height, pad = opts.pad || 24;
  var side = Math.min(Wd, Ht) - 2 * pad;
  var ox = (Wd - side) / 2, oy = (Ht - side) / 2;
  var sx = side / (data.cols - 1), sy = side / (data.rows - 1);
  function x(c) { return ox + c * sx; } function y(r) { return oy + r * sy; }
  var nets = data.nets.map(function (f) {
    var segs = [];
    for (var i = 3; i < f.length; i += 3)
      if (f[i - 3] === f[i]) segs.push([f[i - 2], f[i - 1], f[i + 1], f[i + 2]]);
    return { segs: segs, pins: [[f[1], f[2]], [f[f.length - 2], f[f.length - 1]]] };
  });
  function grid() {
    ctx.clearRect(0, 0, Wd, Ht);
    if (colors.bg) { ctx.fillStyle = colors.bg; ctx.fillRect(0, 0, Wd, Ht); }
    ctx.fillStyle = colors.grid;
    for (var r = 0; r < data.rows; r++) for (var c = 0; c < data.cols; c++) ctx.fillRect(x(c) - 1, y(r) - 1, 2, 2);
  }
  function net(n) {
    ctx.lineWidth = opts.width || 2.4; ctx.lineCap = "round"; ctx.globalAlpha = 0.85;
    n.segs.forEach(function (s) {
      ctx.strokeStyle = s[1] === s[3] ? colors.h : colors.v;
      ctx.beginPath(); ctx.moveTo(x(s[0]), y(s[1])); ctx.lineTo(x(s[2]), y(s[3])); ctx.stroke();
    });
    ctx.globalAlpha = 1; ctx.fillStyle = colors.pin;
    n.pins.forEach(function (p) { ctx.fillRect(x(p[0]) - 3.5, y(p[1]) - 3.5, 7, 7); });
  }
  var frame = null;
  function play() {
    if (frame) cancelAnimationFrame(frame);
    grid(); var done = 0, per = Math.max(1, Math.round(nets.length / 150));
    (function tick() {
      for (var k = 0; k < per && done < nets.length; k++) net(nets[done++]);
      if (done < nets.length) frame = requestAnimationFrame(tick);
    })();
  }
  function all() { grid(); nets.forEach(net); }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || opts.still) all(); else play();
  return { play: play, all: all };
}
