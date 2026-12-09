// Mobile menu and video loader
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  document.querySelectorAll(".video").forEach(function (box) {
    var button = box.querySelector(".video__poster");
    if (!button) return;
    button.addEventListener("click", function () {
      box.classList.add("is-loading");
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.videoId + "?autoplay=1&rel=0";
      frame.title = box.dataset.title;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.addEventListener("load", function () {
        box.classList.remove("is-loading");
        button.remove();
      });
      box.appendChild(frame);
    });
  });
})();

// Light/dark theme. The head script sets data-theme before first paint.
// Without a saved choice, the theme follows the system setting and keeps following it.
(function () {
  var root = document.documentElement;
  var button = document.querySelector("[data-theme-toggle]");
  var meta = document.querySelector('meta[name="theme-color"]');
  var query = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  var saved = function () {
    try {
      var s = localStorage.getItem("theme");
      return s === "light" || s === "dark" ? s : null;
    } catch (e) {
      return null;
    }
  };
  var apply = function (theme) {
    root.dataset.theme = theme;
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f2ec" : "#070908");
    if (button) {
      var label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    }
  };
  if (button) {
    button.hidden = false;
    button.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* storage unavailable: keep for this page only */
      }
      apply(next);
    });
  }
  if (query) {
    var follow = function () {
      if (!saved()) apply(query.matches ? "light" : "dark");
    };
    if (query.addEventListener) query.addEventListener("change", follow);
  }
  apply(root.dataset.theme || "dark");
})();
