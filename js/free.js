/* AppNest Store: free period + share + product pages. Reads js/abdox-store-config.js (free, files, iconExt). */
(function () {
  "use strict";
  var S = window.ABDOX_STORE || {}, F = S.free || {}, ON = F.on === true;
  var D = window.ABDOX_PRODUCTS || {}, FILES = S.files || {};
  var cs = document.currentScript, BASE = cs ? cs.src.replace(/js\/free\.js.*$/, "") : "";
  var PAGE = document.body.classList.contains("prod-page");
  var SITE = "https://appneststore12.github.io/appnest-store/";
  var DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 20h16"/></svg>';
  var SH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
  var PL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none"/></svg>';
  var WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>';

  function pageUrl(id) { return SITE + "p/" + id + ".html"; }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast-free ar"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.classList.add("show"); }, 10);
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 300); }, 2200);
  }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, no) {
      try { var a = document.createElement("textarea"); a.value = text; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); document.execCommand("copy"); a.remove(); ok(); } catch (e) { no(e); }
    });
  }
  function share(id) {
    var d = D[id] || {}, url = pageUrl(id);
    var text = (d.name || id) + (d.en ? " (" + d.en + ")" : "") + " على AppNest Store" + (ON ? ": مجاني لفترة محدودة" : "");
    if (navigator.share) { navigator.share({ title: d.name || id, text: text, url: url }).catch(function () {}); return; }
    copy(url).then(function () { toast("تم نسخ اللينك، ابعته لصحابك"); }, function () { window.prompt("انسخ اللينك:", url); });
  }
  function shareBtn(id, cls) {
    var b = document.createElement("button"); b.type = "button"; b.className = "btn btn-ghost btn-share " + (cls || "");
    b.setAttribute("aria-label", "مشاركة"); b.innerHTML = SH + '<span class="ar">مشاركة</span>';
    b.addEventListener("click", function (e) { e.stopPropagation(); share(id); }); return b;
  }
  function dlLink(href, label, cls) {
    var a = document.createElement("a"); a.className = "btn btn-primary btn-dl " + (cls || ""); a.href = BASE + href;
    a.setAttribute("download", ""); a.rel = "noopener"; a.innerHTML = DL + '<span class="ar">' + label + "</span>"; return a;
  }
  function files(id) { var f = FILES[id] || {}, l = (D[id] || {}).labels || {}, out = []; ["android", "windows"].forEach(function (k) { if (f[k]) out.push({ k: k, href: f[k], label: l[k] || k }); }); return out; }
  function nameOf(id) { return (D[id] || {}).name || id; }

  /* the full action set for a product: downloads + share (+ browser version on the product page) */
  function fill(box, id, opts) {
    var fs = files(id), web = (D[id] || {}).web;
    if (opts.compact) {
      if (fs.length) box.appendChild(dlLink(fs[0].href, "تحميل مجاني", "btn-sm"));
      else if (!web) { var m = document.createElement("a"); m.className = "btn btn-primary btn-sm"; m.href = BASE + "p/" + id + ".html"; m.innerHTML = '<span class="ar">التفاصيل</span>'; box.appendChild(m); }
      var b = shareBtn(id, "btn-sm"); box.appendChild(b);
      var pg = document.createElement("a"); pg.className = "btn btn-ghost btn-sm btn-page"; pg.href = BASE + "p/" + id + ".html"; pg.innerHTML = '<span class="ar">صفحة المنتج</span>'; box.appendChild(pg);
      return;
    }
    fs.forEach(function (f) { box.appendChild(dlLink(f.href, "تحميل مجاني · " + f.label)); });
    if (opts.web && web) { var w = document.createElement("a"); w.className = "btn btn-ghost"; w.href = BASE + web; w.target = "_blank"; w.rel = "noopener"; w.innerHTML = PL + '<span class="ar">شغّلها في المتصفح</span>'; box.appendChild(w); }
    box.appendChild(shareBtn(id));
    if (opts.page) { var p = document.createElement("a"); p.className = "btn btn-ghost btn-page"; p.href = BASE + "p/" + id + ".html"; p.innerHTML = '<span class="ar">صفحة المنتج</span>'; box.appendChild(p); }
  }

  /* icon: shows only if assets/icons/<id>.<ext> exists */
  function iconSrc(id) { return BASE + "assets/icons/" + id + "." + (S.iconExt || "png"); }
  function addIcon(titles, id) {
    if (!titles || titles.querySelector(".prod-ico")) return;
    var i = new Image(); i.className = "prod-ico"; i.alt = ""; i.width = 44; i.height = 44; i.loading = "lazy";
    i.onload = function () { titles.insertBefore(i, titles.firstChild); titles.classList.add("has-ico"); };
    i.src = iconSrc(id);
  }

  function stripPaid(root) {
    root.querySelectorAll(".price-row, .btn-order, .price-note").forEach(function (n) { n.remove(); });
    root.querySelectorAll(".modal-note").forEach(function (n) { if (/إنستاباي|فودافون|واتساب/.test(n.textContent) && !/ZIP|APK|MB/.test(n.textContent)) n.remove(); });
  }

  function cards() {
    document.querySelectorAll(".card[data-id]").forEach(function (c) {
      var id = c.getAttribute("data-id");
      addIcon(c.querySelector(".card-titles"), id);
      var t = c.querySelector("template");
      if (ON) {
        c.setAttribute("data-free", "1");
        var body = c.querySelector(".card-body"); if (body) stripPaid(body);
        var act = c.querySelector(".card-actions");
        if (!act && body) { act = document.createElement("div"); act.className = "card-actions"; body.appendChild(act); }
        if (act) { var keep = [].slice.call(act.children); act.innerHTML = ""; fill(act, id, { compact: true }); keep.forEach(function (k) { if (k.tagName === "A" && /play\/|lifeos\//.test(k.getAttribute("href") || "")) act.appendChild(k); }); }
        var badge = c.querySelector(".card-cover"); if (badge && !badge.querySelector(".free-tag")) { var s = document.createElement("span"); s.className = "free-tag ar"; s.textContent = F.badge || "مجاني"; badge.appendChild(s); }
        if (t) {
          var r = t.content; stripPaid(r);
          var m = r.querySelector(".modal-actions");
          if (!m) { var mb = r.querySelector(".modal-body"); if (mb) { m = document.createElement("div"); m.className = "modal-actions"; mb.appendChild(m); } }
          if (m) { var keep2 = [].slice.call(m.children).filter(function (k) { return k.tagName === "A" && /play\/|lifeos\//.test(k.getAttribute("href") || ""); }); m.innerHTML = ""; fill(m, id, { page: true }); keep2.forEach(function (k) { m.appendChild(k); }); }
          addIcon(r.querySelector(".modal-titles"), id);
        }
      } else {
        /* free off: price.js already added price rows and order buttons; add share + page link next to them */
        var a2 = c.querySelector(".card-actions"); if (a2 && !a2.querySelector(".btn-share")) { a2.appendChild(shareBtn(id, "btn-sm")); }
        if (t) { var m2 = t.content.querySelector(".modal-actions"); if (m2 && !m2.querySelector(".btn-share")) { m2.appendChild(shareBtn(id)); } }
      }
    });
  }

  function chrome() {
    if (!ON) return;
    var bar = document.querySelector(".offer-bar");
    if (bar) {
      var tag = bar.querySelector(".offer-tag"); if (tag) tag.textContent = F.badge || "مجاني";
      var h = bar.querySelector("[data-offer-title]"); if (h) h.textContent = F.title || "";
      var n = bar.querySelector("[data-offer-note]"); if (n) n.textContent = (F.note || "") + (F.until ? " العرض لحد " + F.until + "." : "");
      bar.style.display = "";
    }
    var st = document.querySelector(".stat-num:not([id])"); if (st) st.textContent = "FREE";
    var sl = st && st.parentNode.querySelector(".stat-label"); if (sl) sl.textContent = "Limited Time";
    var buy = document.getElementById("buy"); if (buy) buy.style.display = "none";
    var steps = document.querySelectorAll("#downloads .guide-step p");
    var txt = ["اختار اللعبة أو التطبيق واضغط «تحميل مجاني». مفيش دفع ومفيش واتساب.", "على أندرويد: افتح الملف بعد التحميل. لو طلب إذن التثبيت من المتصفح، اسمح للمصدر ده بس، واقفل الإذن بعد التثبيت.", "على ويندوز: فك الضغط الأول وبعدين شغّل البرنامج. لو ظهر تحذير SmartScreen اختار More info وبعدين Run anyway.", "عجبك حاجة؟ اضغط «مشاركة» وابعت اللينك لصحابك. العرض لفترة محدودة."];
    steps.forEach(function (p, i) { if (txt[i]) p.textContent = txt[i]; });
    var nc = document.querySelector("#downloads .note-card p"); if (nc) nc.textContent = "الملفات بتتحمّل من المتجر نفسه. لو الملف وقف أو التثبيت رفض، كلّمني على واتساب وأساعدك.";
    var hd = document.querySelector(".hero-desc"); if (hd) hd.textContent = "ألعاب وتطبيقات: كلها مجانية لفترة محدودة. جرّبها في المتصفح على طول أو حمّل نسخة الأندرويد أو الويندوز.";
  }

  function productPage() {
    var id = document.body.getAttribute("data-id");
    var box = document.getElementById("prodActions"); if (!box) return;
    if (ON) { fill(box, id, { web: true }); var pill = document.querySelector("[data-free-pill]"); if (pill) { pill.hidden = false; pill.textContent = (F.badge || "مجاني") + " لفترة محدودة" + (F.until ? " · لحد " + F.until : ""); } }
    else {
      var web = (D[id] || {}).web;
      if (web) { var w = document.createElement("a"); w.className = "btn btn-ghost"; w.href = BASE + web; w.innerHTML = PL + '<span class="ar">شغّلها في المتصفح</span>'; box.appendChild(w); }
      var pr = (S.products || {})[id];
      if (pr && S.whatsappOrder) { var o = document.createElement("a"); o.className = "btn btn-order"; o.target = "_blank"; o.rel = "noopener"; var price = (S.offer && S.offer.on === false) ? pr.list : pr.sale; o.href = "https://wa.me/" + S.whatsappOrder + "?text=" + encodeURIComponent("أهلاً 👋 عايز أشتري «" + nameOf(id) + "» من AppNest Store بسعر " + price + " جنيه."); o.innerHTML = WA + '<span class="ar">اطلب على واتساب · ' + price + " " + (S.currency || "") + "</span>"; box.appendChild(o); }
      box.appendChild(shareBtn(id));
    }
    var ic = document.getElementById("prodIcon"); if (ic) { ic.onload = function () { ic.hidden = false; }; ic.src = iconSrc(id); }
  }

  function init() { if (PAGE) { productPage(); return; } chrome(); cards(); }
  /* run after price.js (same defer order) */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
