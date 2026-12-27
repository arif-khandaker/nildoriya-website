/* নীল দরিয়া — "একটু পড়ে দেখুন": বইয়ের মাপের পাতা পরপর স্ক্রল, জুম করা যায়।
   তথ্য আসে /samples/<slug>.json থেকে (বই জংশনের নমুনা পাতা, ওয়াটারমার্কে নীল দরিয়ার লোগো)। */
(function () {
  "use strict";
  var bn = function (n) { return String(n).replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var wm = '<div class="wm" aria-hidden="true"><img src="/wm-logo.png?v=3" alt=""></div>';

  function pageHtml(d, p) {
    var h = "", cls = "nr-pg " + p.k + (d.v2 ? " v2" : "") + (d.v3 ? " v3" : "") + (d.v5 ? " v5" : "") + (d.v2 && p.art && !d.th ? (p.n === 7 ? " t1" : " t2") : "") + (p.cls ? " " + p.cls : ""), art = 'style="background-image:url(' + esc(d.art || d.cover) + ')"';
    if (p.k === "half") h = "<p>" + esc(p.t) + "</p>";
    else if (p.k === "title" && p.abs) return '<div class="' + cls + '" data-n="' + p.n + '"><p class="ab g" style="' + ((p.sty || {}).g || "") + '">' + esc(p.genre) + '</p><h2 class="ab tt" style="' + ((p.sty || {}).tt || "") + '">' + esc(p.t) + '</h2><p class="ab au" style="' + ((p.sty || {}).au || "") + '">' + esc(p.by) + '</p><div class="ar" style="' + ((p.sty || {}).ar || "") + ";background-image:url(" + esc(d.art || d.cover) + ')"></div><p class="ab pu" style="' + ((p.sty || {}).pu || "") + '">' + esc(p.pub) + "</p>" + wm + '<div class="no">' + bn(p.n) + "</div></div>";
    else if (p.k === "title" && p.byFirst) h = '<p class="by">' + esc(p.by) + "</p><h2 class=\"c\">" + esc(p.tt || p.t).replace(/\n/g, "<br>") + '</h2><div class="art" ' + art + '></div><p class="pub">' + esc(p.pub) + "</p>";
    else if (p.k === "title") h = "<small>" + esc(p.genre) + "</small><h2>" + esc(p.t) + '</h2><p class="by">' + esc(p.by) + '</p><div class="art" ' + art + '></div><p class="pub">' + esc(p.pub) + "</p>";
    else if (p.k === "credits") h = p.lines.map(function (l) { return (l === "" || l === "---") ? '<div class="gap"></div>' : '<p class="' + (/^[A-Za-z0-9]/.test(l) ? "en" : "") + '">' + esc(l) + "</p>"; }).join("");
    else if (p.k === "img") return '<div class="' + cls + '" data-n="' + p.n + '" style="background:#fff url(' + esc(p.src) + ') center/cover no-repeat">' + wm + "</div>";
    else if (p.k === "toc") { var col = function (a) { return a.map(function (r) { return '<div class="r"><span>' + esc(r[0]) + "</span><i>" + esc(r[1]) + "</i></div>"; }).join(""); }; h = "<h3>" + esc(p.h) + '</h3><div class="toc"><div class="c1">' + col(p.c1) + '</div><div class="c2">' + col(p.c2) + "</div></div>"; }
    else if (p.k === "raw") return '<div class="' + cls + '" data-n="' + p.n + '"' + (p.pgs ? ' style="' + p.pgs + '"' : "") + ">" + p.html + wm + (p.nonum ? "" : '<div class="no" style="' + (p.nos || "") + '">' + bn(p.n) + "</div>") + "</div>";
    else if (p.k === "blank") h = "";
    else {
      if (p.art) h += '<div class="art thumb" ' + (d.th ? 'style="background-image:url(' + esc(d.art || d.cover) + ");" + d.th + '"' : art) + "></div>";
      if (p.h) h += "<h3>" + esc(p.h) + "</h3>";
      h += (p.p || []).map(function (t, i) { return t === "" ? '<p class="sp"></p>' : "<p" + (p.pc && p.pc[i] ? ' class="' + p.pc[i] + '"' : (i === 0 && p.ind ? ' class="i"' : "")) + ">" + esc(t).replace(/\n/g, "<br>") + "</p>"; }).join("");
      if (p.sig) h += '<p class="sig">' + esc(p.sig[0]) + "<span>" + esc(p.sig[1] || "") + "</span></p>";
    }
    return '<div class="' + cls + '" data-n="' + p.n + '"' + (p.pgs ? ' style="' + p.pgs + '"' : "") + '><div class="tx"' + (p.txs ? ' style="' + p.txs + '"' : "") + ">" + h + "</div>" + wm + (p.nonum ? "" : '<div class="no"' + (p.nos ? ' style="' + p.nos + '"' : "") + '>' + (p.no ? esc(p.no) : bn(p.n)) + "</div>") + "</div>";
  }

  var host = null, keyH = null, cache = {};
  function close() { if (host) { host.remove(); host = null; document.documentElement.style.overflow = ""; document.removeEventListener("keydown", keyH); } }

  function open(slug, o) {
    o = o || {};
    close();
    host = document.createElement("div"); host.className = "nr-rd"; host.setAttribute("role", "dialog");
    host.innerHTML = '<button type="button" class="nr-x" data-x aria-label="বন্ধ করুন">×</button><div class="nr-ld">লোড হচ্ছে…</div>';
    document.body.appendChild(host); document.documentElement.style.overflow = "hidden";
    var h0 = host;
    keyH = function (e) { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", keyH);
    h0.addEventListener("click", function (e) { if (e.target.closest("[data-x]")) close(); });
    (cache[slug] ? Promise.resolve(cache[slug]) : fetch("/samples/" + encodeURIComponent(slug) + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) { cache[slug] = d; return d; }))
      .then(function (d) {
        if (host !== h0) return;
        h0.setAttribute("aria-label", d.title + " — একটু পড়ে দেখুন");
        var cta = '<button type="button" class="btn cart" data-one="' + esc(slug) + '" data-x' + (o.out ? " disabled" : "") + '>' + esc(o.label || "⚡ এক ক্লিকে অর্ডার") + "</button>";
        h0.innerHTML = '<button type="button" class="nr-x" data-x aria-label="বন্ধ করুন">×</button>'
          + '<div class="nr-z"><button type="button" data-z="-1" aria-label="ছোট">−</button><button type="button" data-z="1" aria-label="বড়">+</button></div>'
          + '<div class="nr-rd-sc"><div class="nr-rd-in">' + d.pages.map(function (p) { return pageHtml(d, p); }).join("")
          + '<div class="nr-end">নমুনা এখানেই শেষ। পুরোটা পড়তে বইটি সংগ্রহ করুন।</div></div></div>'
          + '<div class="nr-bar">' + cta + '<button type="button" class="btn back" data-x>বইয়ে ফিরুন</button></div>';
        var zoom = 1, inner = h0.querySelector(".nr-rd-in");
        try { if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
          var sc0 = h0.querySelector(".nr-rd-sc"), pgs = h0.querySelectorAll(".nr-pg");
          var io0 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("pt-in"); io0.unobserve(e.target); } }); }, { root: sc0, threshold: 0.12 });
          pgs.forEach(function (pg, i) { if (i > 0) { pg.classList.add("pt"); io0.observe(pg); } });
        } } catch (e1) {}
        h0.addEventListener("click", function (e) {
          var z = e.target.closest("[data-z]");
          if (z) { zoom = Math.max(1, Math.min(3, zoom + (+z.dataset.z) * 0.5)); inner.style.width = "min(" + (zoom * 100) + "%," + (820 * zoom) + "px)"; if (zoom === 1) inner.style.width = ""; }
        });
      })
      .catch(function () { if (host === h0) h0.innerHTML = '<button type="button" class="nr-x" data-x aria-label="বন্ধ করুন">×</button><div class="nr-ld">পাতা আনা যায়নি। একটু পরে আবার চেষ্টা করুন।</div>'; });
    return true;
  }
  window.ndReader = { open: open, close: close };
})();
