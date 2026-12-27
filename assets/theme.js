/* theme.js: one theme for the whole site. Load it in <head>, before the page is drawn.
   The look of each theme lives in site.css, under [data-theme="<id>"].
   The choice is stored on this device. Course pages get a menu in their top bar,
   and the landing page gets preview cards in .theme-cards. */
(function () {
  "use strict";
  var KEY = "lessons.site-theme", DEFAULT = "emerald";
  var THEMES = {
    emerald:  { label: "Emerald",  about: "Black and green" },
    paper:    { label: "Paper",    about: "Warm, like a book" },
    daylight: { label: "Daylight", about: "White and clean" },
    slate:    { label: "Slate",    about: "Soft dark grey" },
    terminal: { label: "Terminal", about: "Code editor" }
  };
  var root = document.documentElement;
  // Some browsers do not share storage between local files, so there the links carry the theme.
  var local = location.protocol === "file:";

  function known(id) { return Object.prototype.hasOwnProperty.call(THEMES, id) ? id : null; }
  function saved() { try { return known(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function fromUrl() { var m = /[?&]theme=([a-z]+)/.exec(location.search); return local && m ? known(m[1]) : null; }

  function show(id) {
    root.setAttribute("data-theme", id);
    document.querySelectorAll(".theme-select select").forEach(function (s) { s.value = id; });
    document.querySelectorAll(".theme-card").forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.theme === id)); });
    if (local) document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (/^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(h)) return;
      var parts = h.split("#");
      a.setAttribute("href", parts[0].split("?")[0] + "?theme=" + id + (parts[1] ? "#" + parts[1] : ""));
    });
  }
  function choose(id) { try { localStorage.setItem(KEY, id); } catch (e) {} show(id); }

  var current = fromUrl() || saved() || DEFAULT;
  show(current);

  document.addEventListener("DOMContentLoaded", function () {
    var cards = document.querySelector(".theme-cards"), nav = document.querySelector(".nav");
    if (cards) Object.keys(THEMES).forEach(function (id) {
      var b = document.createElement("button"), name = document.createElement("b"), about = document.createElement("span");
      b.type = "button"; b.className = "theme-card"; b.dataset.theme = id; // the card previews its own theme
      name.textContent = THEMES[id].label; about.textContent = THEMES[id].about;
      b.append(name, about, document.createElement("i"));
      b.addEventListener("click", function () { choose(id); });
      cards.appendChild(b);
    });
    else if (nav) {
      var label = document.createElement("label"), select = document.createElement("select");
      label.className = "theme-select"; label.append("Theme", select);
      Object.keys(THEMES).forEach(function (id) { select.add(new Option(THEMES[id].label, id)); });
      select.addEventListener("change", function () { choose(select.value); });
      nav.appendChild(label);
    }
    show(root.getAttribute("data-theme"));
  });
  // Follow a change made in another tab, or before coming back with the Back button.
  window.addEventListener("storage", function (e) { if (e.key === KEY) show(saved() || DEFAULT); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) show(saved() || root.getAttribute("data-theme")); });
})();
