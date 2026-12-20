/* 职校生权益保护指南 — 站点交互脚本
 * 说明：GitHub Pages 的 jekyll-build-pages 会把 HTML 压成单行，
 * 内联脚本里的 "//" 行注释会吞掉后续全部代码，因此脚本独立成文件。
 * 配置由 head_custom.html 通过 window.VSR_CFG 注入。
 */
(function () {
  "use strict";

  var CFG = window.VSR_CFG || {};
  var BASE = CFG.base || "";
  var SITE_TITLE = CFG.title || "职校生权益保护指南";
  var NAV = Array.isArray(CFG.nav) ? CFG.nav : [];

  function withBase(u) {
    if (!u) return BASE || "/";
    if (/^https?:\/\//i.test(u)) return u;
    return (BASE || "") + u;
  }

  function normalise(p) {
    try { return decodeURI(p).replace(/\/+$/, ""); } catch (e) { return p; }
  }

  /* ---------- 顶部固定导航栏 ---------- */
  function buildTopbar() {
    if (document.querySelector(".vsr-topbar") || !document.body) return;

    var bar = document.createElement("nav");
    bar.className = "vsr-topbar";
    bar.setAttribute("aria-label", "站点导航");

    var brand = document.createElement("a");
    brand.className = "vsr-topbar__brand";
    brand.href = withBase("/index.html");
    var mark = document.createElement("span");
    mark.className = "vsr-topbar__mark";
    mark.textContent = "VSR";
    brand.appendChild(mark);
    var name = document.createElement("span");
    name.textContent = SITE_TITLE;
    brand.appendChild(name);
    bar.appendChild(brand);

    var links = document.createElement("div");
    links.className = "vsr-topbar__links";
    var here = normalise(location.pathname);
    NAV.forEach(function (item) {
      if (!item || !item.title || !item.url) return;
      var a = document.createElement("a");
      a.href = withBase(item.url);
      a.textContent = item.title;
      if (normalise(a.pathname) === here) a.className = "is-active";
      links.appendChild(a);
    });
    bar.appendChild(links);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vsr-topbar__theme";
    btn.setAttribute("aria-label", "切换深浅色主题");
    btn.textContent = "Aa";
    btn.addEventListener("click", toggleTheme);
    bar.appendChild(btn);

    document.body.insertBefore(bar, document.body.firstChild);
  }

  /* ---------- 暗色模式 ---------- */
  function applyTheme(mode) {
    if (mode === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  function toggleTheme() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var next = dark ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("vsr-theme", next); } catch (e) {}
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("vsr-theme"); } catch (e) {}
    if (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      saved = "dark";
    }
    applyTheme(saved === "dark" ? "dark" : "light");
  }

  /* ---------- 宽表格横向滚动容器 ---------- */
  function wrapTables() {
    var content = document.querySelector(".main-content");
    if (!content) return;
    Array.prototype.forEach.call(content.querySelectorAll("table"), function (t) {
      var p = t.parentElement;
      if (p && /(^|\s)(table-wrap|table-wrapper)(\s|$)/.test(p.className || "")) return;
      var box = document.createElement("div");
      box.className = "table-wrap";
      p.insertBefore(box, t);
      box.appendChild(t);
    });
  }

  /* ---------- 正文目录 ---------- */
  function buildToc() {
    var content = document.querySelector(".main-content");
    if (!content || document.querySelector(".vsr-toc")) return;

    var heads = content.querySelectorAll("h2, h3");
    if (heads.length < 2) return;

    var box = document.createElement("aside");
    box.className = "vsr-toc";
    box.setAttribute("aria-label", "本页目录");

    var title = document.createElement("div");
    title.className = "vsr-toc__title";
    title.textContent = "本页目录";
    box.appendChild(title);

    var ul = document.createElement("ul");
    var items = [];

    Array.prototype.forEach.call(heads, function (h, i) {
      if (!h.id) h.id = "sec-" + (i + 1);
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = (h.textContent || "").trim();
      if (h.tagName === "H3") a.className = "toc-h3";
      li.appendChild(a);
      ul.appendChild(li);
      items.push({ el: h, link: a });
    });

    box.appendChild(ul);

    var host = content.parentElement;
    if (!host || !/(^|\s)main-content-wrap(\s|$)/.test(host.className || "")) host = document.body;
    host.appendChild(box);

    if (!("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        items.forEach(function (it) {
          it.link.classList.toggle("is-active", it.el === entry.target);
        });
      });
    }, { rootMargin: "-72px 0px -70% 0px", threshold: 0 });

    items.forEach(function (it) { observer.observe(it.el); });
  }

  /* ---------- 回到顶部 ---------- */
  function buildBackTop() {
    if (document.querySelector(".vsr-backtop") || !document.body) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vsr-backtop";
    btn.setAttribute("aria-label", "回到顶部");
    btn.textContent = "↑";
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(btn);

    function onScroll() {
      btn.classList.toggle("is-visible", window.scrollY > 360);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---- 站内搜索增强：lunr 无中文分词，改为子串检索，并在清空时关闭结果面板 ----
  function initSearch() {
    var input = document.getElementById("search-input");
    var panel = document.getElementById("search-results");
    if (!input || !panel) return;

    var docsData = null;
    var loading = false;
    var pending = null;

    function closePanel() {
      panel.innerHTML = "";
      panel.style.display = "none";
      document.documentElement.classList.remove("search-active");
    }

    function openPanel() {
      panel.style.display = "";
      document.documentElement.classList.add("search-active");
    }

    function loadDocs(cb) {
      if (docsData) return cb();
      pending = cb;
      if (loading) return;
      loading = true;
      var xhr = new XMLHttpRequest();
      xhr.open("GET", (window.VSR_CFG && VSR_CFG.base ? VSR_CFG.base : "") + "/assets/js/search-data.json");
      xhr.onload = function () {
        try {
          var raw = JSON.parse(xhr.responseText);
          docsData = [];
          Object.keys(raw).forEach(function (k) { docsData.push(raw[k]); });
        } catch (e) {
          docsData = [];
        }
        loading = false;
        if (pending) { var f = pending; pending = null; f(); }
      };
      xhr.onerror = function () { loading = false; docsData = []; };
      xhr.send();
    }

    function score(doc, terms) {
      var t = (doc.title || "").toLowerCase();
      var d = (doc.doc || "").toLowerCase();
      var c = (doc.content || "").toLowerCase();
      var s = 0;
      for (var i = 0; i < terms.length; i++) {
        var term = terms[i];
        var inTitle = t.indexOf(term) > -1;
        var inDoc = d.indexOf(term) > -1;
        var inBody = c.indexOf(term) > -1;
        if (!inTitle && !inDoc && !inBody) return -1;
        if (inTitle) s += 6;
        if (inDoc) s += 2;
        if (inBody) s += 1;
      }
      return s;
    }

    function render(hits, q) {
      panel.innerHTML = "";
      openPanel();
      if (!hits.length) {
        var none = document.createElement("div");
        none.classList.add("search-no-result");
        none.innerText = "没有找到与“" + q + "”相关的内容";
        panel.appendChild(none);
        return;
      }
      var list = document.createElement("ul");
      list.classList.add("search-results-list");
      hits.slice(0, 10).forEach(function (doc) {
        var li = document.createElement("li");
        li.classList.add("search-results-list-item");
        var a = document.createElement("a");
        a.classList.add("search-result");
        a.setAttribute("href", doc.url);
        var title = document.createElement("div");
        title.classList.add("search-result-title");
        title.textContent = doc.title || doc.doc || "";
        var parent = document.createElement("div");
        parent.classList.add("search-result-doc-title");
        parent.textContent = doc.doc || "";
        if (doc.doc && doc.doc !== doc.title) title.appendChild(parent);
        a.appendChild(title);
        li.appendChild(a);
        list.appendChild(li);
      });
      panel.appendChild(list);
    }

    function runSearch(q) {
      var terms = q.toLowerCase().split(/\s+/).filter(function (x) { return x; });
      var hits = [];
      (docsData || []).forEach(function (doc) {
        var s = score(doc, terms);
        if (s >= 0) hits.push({ doc: doc, s: s });
      });
      hits.sort(function (a, b) { return b.s - a.s; });
      render(hits.map(function (h) { return h.doc; }), q);
    }

    // 捕获阶段接管，避免主题 lunr 覆盖中文结果
    document.addEventListener("input", function (e) {
      if (e.target !== input) return;
      if (e.stopPropagation) e.stopPropagation();
      var q = (input.value || "").trim();
      if (!q) { closePanel(); return; }
      loadDocs(function () { runSearch(q); });
    }, true);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePanel();
    });

    // 主题 updateSearchFocus 在 relatedTarget 为 null 时会读 null.id 报错，此处拦截该路径
    document.addEventListener("focusout", function (e) {
      if (e.target === input && !e.relatedTarget && e.stopPropagation) {
        e.stopPropagation();
      }
    }, true);

    var overlay = document.querySelector(".search-overlay");
    if (overlay) overlay.addEventListener("click", closePanel);
  }

  // 主标题固定单行：按可用宽度等比缩小字号；缩到下限仍放不下才允许折行
  var MIN_HEADLINE = 15;

  // scrollWidth 会取整且受绝对定位元素干扰，这里用 Range 量真实文本宽度
  function textWidthOf(el) {
    var range = document.createRange();
    range.selectNodeContents(el);
    var w = range.getBoundingClientRect().width;
    if (range.detach) range.detach();
    return w;
  }

  function fitHeadline() {
    var h = document.querySelector(".main-content h1");
    if (!h) return;

    h.classList.remove("vsr-h1-wrap");
    h.style.removeProperty("font-size");
    h.style.removeProperty("white-space");

    var base = parseFloat(window.getComputedStyle(h).fontSize) || 0;
    var avail = h.clientWidth;
    if (!base || !avail) return;

    // 锚点图标是绝对定位的装饰元素，不参与单行判定，测量时临时排除
    var anchor = h.querySelector(".anchor-heading");
    var prevDisp = anchor ? anchor.style.display : null;
    if (anchor) anchor.style.display = "none";

    h.style.setProperty("white-space", "nowrap", "important");

    if (textWidthOf(h) > avail) {
      // 标题里可能含固定宽度元素，单次按比例换算不准，改为迭代收敛
      for (var i = 0; i < 8; i++) {
        var cur = parseFloat(window.getComputedStyle(h).fontSize) || 0;
        var need = textWidthOf(h);
        if (!cur || need <= avail || cur <= MIN_HEADLINE) break;
        var next = Math.floor(cur * (avail / need) * 0.99 * 10) / 10;
        if (next < MIN_HEADLINE) next = MIN_HEADLINE;
        h.style.setProperty("font-size", next + "px", "important");
      }

      if (textWidthOf(h) > avail) {
        // 缩到下限仍放不下，恢复折行避免裁字
        h.style.removeProperty("white-space");
        if (base > MIN_HEADLINE) {
          h.style.setProperty("font-size", MIN_HEADLINE + "px", "important");
        } else {
          h.style.removeProperty("font-size");
        }
        h.classList.add("vsr-h1-wrap");
      }
    } else {
      // 单行本来就放得下，恢复默认换行策略
      h.style.removeProperty("white-space");
    }

    if (anchor) anchor.style.display = prevDisp || "";
  }

  var _fitTimer = null;
  function fitHeadlineSoon() {
    if (_fitTimer) window.clearTimeout(_fitTimer);
    _fitTimer = window.setTimeout(fitHeadline, 80);
  }

  // 侧栏站点标题：必须单行（如「职校生权益保护指南」不能把「指南」折到第二行）。
  // 宽度由 CSS 锁在侧栏内，这里只在放不下时按可用宽度等比缩小字号，并留 3% 余量。
  var MIN_SITETITLE = 13;
  function fitSiteTitle() {
    var t = document.querySelector(".side-bar .site-title");
    if (!t) return;
    t.style.removeProperty("font-size");
    var cs = window.getComputedStyle(t);
    var base = parseFloat(cs.fontSize) || 0;
    var avail = t.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    if (!base || avail <= 0) return;
    t.style.setProperty("white-space", "nowrap", "important");
    for (var i = 0; i < 6; i++) {
      var cur = parseFloat(window.getComputedStyle(t).fontSize) || 0;
      var need = textWidthOf(t);
      if (!cur || !need || need <= avail || cur <= MIN_SITETITLE) break;
      var next = Math.floor(cur * (avail / need) * 0.97 * 10) / 10;
      if (next < MIN_SITETITLE) next = MIN_SITETITLE;
      t.style.setProperty("font-size", next + "px", "important");
    }
  }

  var _siteTimer = null;
  function fitSiteTitleSoon() {
    if (_siteTimer) window.clearTimeout(_siteTimer);
    _siteTimer = window.setTimeout(fitSiteTitle, 80);
  }

  function watchHeadline() {
    fitHeadline();
    fitSiteTitle();
    window.addEventListener("resize", fitHeadlineSoon);
    window.addEventListener("resize", fitSiteTitleSoon);
    window.addEventListener("orientationchange", fitHeadlineSoon);
    window.addEventListener("orientationchange", fitSiteTitleSoon);
    // 字体加载完成后文字宽度会变，重算一次
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { fitSiteTitle(); });
    }
    if (window.ResizeObserver) {
      var box = document.querySelector(".main-content");
      if (box) {
        var lastW = -1;
        new window.ResizeObserver(function (entries) {
          // 只关心宽度变化，避免改字号导致高度回流时自我触发循环
          var w = Math.round(entries[0].contentRect.width);
          if (w === lastW) return;
          lastW = w;
          fitHeadlineSoon();
        }).observe(box);
      }
      var bar = document.querySelector(".side-bar");
      if (bar) {
        var lastBarW = -1;
        new window.ResizeObserver(function (entries) {
          var w = Math.round(entries[0].contentRect.width);
          if (w === lastBarW) return;
          lastBarW = w;
          fitSiteTitleSoon();
        }).observe(bar);
      }
    }
  }

  function init() {
    buildTopbar();
    wrapTables();
    buildToc();
    buildBackTop();
    initSearch();
    watchHeadline();
  }

  initTheme();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();