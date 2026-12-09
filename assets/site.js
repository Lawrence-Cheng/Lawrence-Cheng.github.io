// The router figure on the home page, and the "go to" palette on every page.
(function () {
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- figure on the home page: real output of the C++ global router ---------- */
  var cv = document.getElementById("route");
  if (cv && window.drawRoutes) {
    var routes = drawRoutes(cv, { bg: "#0a0c10", grid: "#1a2029", h: "#4ea1ff", v: "#ff5d8f", pin: "#ffd166" }, { pad: 30, width: 2.6 });
    document.getElementById("replay").addEventListener("click", routes.play);
  }

  /* ---------- "go to" palette ---------- */
  var G = "https://github.com/Lawrence-Cheng";
  var items = [["About", "page", "index.html"], ["Projects", "page", "projects.html"], ["Experience", "page", "experience.html"], ["Playground", "page", "playground.html"],
    ["Run the global router", "demo", "playground.html#router"], ["Run the sorting race", "demo", "playground.html#sorting"], ["Run the planar chords", "demo", "playground.html#chords"],
    ["Run the RISC-V stepper", "demo", "playground.html#cpu"], ["Run the segmentation", "demo", "playground.html#seg"], ["Run the load balancer", "demo", "playground.html#proxy"],
    ["GitHub profile", "link", G], ["Code: Global_Router", "link", G + "/Global_Router"], ["Code: Single_Cycle_RISC_V", "link", G + "/Single_Cycle_RISC_V"],
    ["Code: Image_Segmentation", "link", G + "/Image_Segmentation"], ["Code: Maximum_Planar_Subset", "link", G + "/Maximum_Planar_Subset"], ["Code: Sorting_Algorithms", "link", G + "/Sorting_Algorithms"],
    ["Code: Load_Balancing_Proxy_Server", "link", G + "/Load_Balancing_Proxy_Server"], ["Code: Ergonomic_Posture_Monitor", "link", G + "/Ergonomic_Posture_Monitor"]];
  var dlg = document.createElement("dialog"); dlg.className = "pal"; dlg.setAttribute("aria-label", "Go to");
  dlg.innerHTML = '<input type="text" placeholder="Go to a page, a demo, or a repository" aria-label="Search"><ul role="listbox"></ul><p>Up and down to move, Enter to open, Esc to close</p>';
  document.body.appendChild(dlg);
  var input = dlg.querySelector("input"), list = dlg.querySelector("ul"), hits = [], sel = 0;
  function render() { var q = input.value.toLowerCase(); hits = items.filter(function (it) { return it[0].toLowerCase().indexOf(q) >= 0; }); sel = Math.min(sel, Math.max(0, hits.length - 1));
    list.innerHTML = hits.length ? hits.map(function (it, k) { return '<li role="option" data-k="' + k + '" aria-selected="' + (k === sel) + '">' + it[0] + "<small>" + it[1] + "</small></li>"; }).join("") : '<li><small>Nothing matches. Try "router" or "code".</small></li>';
    var on = list.querySelector("[aria-selected=true]"); if (on) on.scrollIntoView({ block: "nearest" }); }
  function go(k) { if (hits[k]) { dlg.close(); location.href = hits[k][2]; } }
  function open() { input.value = ""; sel = 0; render(); dlg.showModal(); }
  input.addEventListener("input", function () { sel = 0; render(); });
  input.addEventListener("keydown", function (e) { if (e.key === "ArrowDown") { sel = Math.min(sel + 1, hits.length - 1); render(); e.preventDefault(); } if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); } if (e.key === "Enter") go(sel); });
  list.addEventListener("click", function (e) { var li = e.target.closest("li[data-k]"); if (li) go(+li.dataset.k); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  document.getElementById("goto").addEventListener("click", open);
  document.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (dlg.open) dlg.close(); else open(); } });

  /* ---------- projects: filter by area ---------- */
  var filters = document.getElementById("filters");
  if (filters) filters.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    [].forEach.call(filters.querySelectorAll("button"), function (o) { o.setAttribute("aria-pressed", o === b); });
    [].forEach.call(document.querySelectorAll(".case"), function (c) { c.hidden = b.dataset.f !== "all" && c.dataset.cat !== b.dataset.f; });
  });

  /* ---------- playground: open the demo named in the address ---------- */
  function fromHash() { var h = location.hash.slice(1); if (h && window.showDemo && document.getElementById("dm-" + h)) window.showDemo(h); }
  if (document.querySelector("[data-demos]")) { fromHash(); window.addEventListener("hashchange", fromHash); }
})();
