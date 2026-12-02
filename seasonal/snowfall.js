(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function addSnowfall() {
    if (!document.body || document.querySelector(".cakery-snowfall")) return;

    var stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "/seasonal/snowfall.css";
    stylesheet.dataset.cakerySnowfall = "true";
    stylesheet.addEventListener("load", function () {
      var layer = document.createElement("div");
      layer.className = "cakery-snowfall";
      layer.setAttribute("aria-hidden", "true");

      for (var index = 0; index < 32; index += 1) {
        var flake = document.createElement("span");
        var duration = 9 + Math.random() * 10;

        flake.className = "cakery-snowflake";
        flake.style.setProperty("--snow-left", Math.random() * 100 + "%");
        flake.style.setProperty("--snow-size", 2 + Math.random() * 3 + "px");
        flake.style.setProperty("--snow-opacity", 0.2 + Math.random() * 0.4);
        flake.style.setProperty("--snow-duration", duration + "s");
        flake.style.setProperty("--snow-delay", -Math.random() * duration + "s");
        flake.style.setProperty("--snow-drift", Math.random() * 80 - 40 + "px");
        layer.appendChild(flake);
      }

      document.body.appendChild(layer);
    }, { once: true });

    document.head.appendChild(stylesheet);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addSnowfall, { once: true });
  } else {
    addSnowfall();
  }
})();
