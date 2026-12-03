(function () {
  "use strict";

  var hatUrl = "/seasonal/assets/santa-hat.png";

  var cardSelector = ".product-card, .best-card, .wishlist-card";

  function addHat(card) {
    if (card.querySelector(":scope > .cakery-santa-hat")) return;

    var hat = document.createElement("img");
    hat.className = "cakery-santa-hat";
    hat.src = hatUrl;
    hat.alt = "";
    hat.loading = "lazy";
    hat.decoding = "async";
    hat.setAttribute("aria-hidden", "true");
    card.appendChild(hat);
  }

  function addHats(root) {
    if (root.matches && root.matches(cardSelector)) addHat(root);
    root.querySelectorAll(cardSelector).forEach(addHat);
  }

  addHats(document);

  var observer = new MutationObserver(function (records) {
    records.forEach(function (record) {
      var parentCard = record.target.closest && record.target.closest(cardSelector);
      if (parentCard) addHat(parentCard);

      record.addedNodes.forEach(function (node) {
        if (node.nodeType === Node.ELEMENT_NODE) addHats(node);
      });
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();
