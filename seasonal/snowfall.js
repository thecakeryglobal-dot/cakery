(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function addSnowfall() {
    if (!document.body || document.querySelector(".cakery-snowfall")) return;

    var isSmallScreen = window.matchMedia("(max-width: 700px)").matches;
    var flakeCount = isSmallScreen ? 12 : 32;
    var snowflakeCount = isSmallScreen ? 8 : 22;
    var stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "/seasonal/snowfall.css";
    stylesheet.dataset.cakerySnowfall = "true";
    stylesheet.addEventListener("load", function () {
      var layer = document.createElement("div");
      layer.className = "cakery-snowfall";
      layer.setAttribute("aria-hidden", "true");

      for (var index = 0; index < flakeCount; index += 1) {
        var flake = document.createElement("span");
        var duration = 9 + Math.random() * 10;
        var isSnowflake = index < snowflakeCount;

        flake.className = isSnowflake
          ? "cakery-snowflake cakery-snowflake-crystal"
          : "cakery-snowflake cakery-snowflake-particle";
        flake.style.setProperty("--snow-left", Math.random() * 100 + "%");
        flake.style.setProperty(
          "--snow-size",
          (isSnowflake ? 7 + Math.random() * 6 : 2 + Math.random() * 3) + "px"
        );
        flake.style.setProperty("--snow-opacity", 0.25 + Math.random() * 0.4);
        flake.style.setProperty("--snow-duration", duration + "s");
        flake.style.setProperty("--snow-delay", -Math.random() * duration + "s");
        flake.style.setProperty("--snow-drift", Math.random() * 80 - 40 + "px");

        if (isSnowflake) {
          flake.innerHTML =
            '<svg viewBox="0 0 100 100" aria-hidden="true">' +
            '<g transform="translate(50 50)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="7">' +
            '<path d="M0 0V-43 M0-23L-10-33 M0-23L10-33 M0-43L-6-34 M0-43L6-34"/>' +
            '<path transform="rotate(60)" d="M0 0V-43 M0-23L-10-33 M0-23L10-33 M0-43L-6-34 M0-43L6-34"/>' +
            '<path transform="rotate(120)" d="M0 0V-43 M0-23L-10-33 M0-23L10-33 M0-43L-6-34 M0-43L6-34"/>' +
            '<path transform="rotate(180)" d="M0 0V-43 M0-23L-10-33 M0-23L10-33 M0-43L-6-34 M0-43L6-34"/>' +
            '<path transform="rotate(240)" d="M0 0V-43 M0-23L-10-33 M0-23L10-33 M0-43L-6-34 M0-43L6-34"/>' +
            '<path transform="rotate(300)" d="M0 0V-43 M0-23L-10-33 M0-23L10-33 M0-43L-6-34 M0-43L6-34"/>' +
            "</g></svg>";
        }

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
