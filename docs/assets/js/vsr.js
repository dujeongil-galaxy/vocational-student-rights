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

  function init() {
    buildTopbar();
    wrapTables();
    buildToc();
    buildBackTop();
  }

  initTheme();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();