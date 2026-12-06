(function () {
  var cfg = window.SITE_CONFIG || {};
  var roblox = (cfg.ROBLOX_GAME_URL || "").trim();
  var links = document.querySelectorAll("[data-play-link]");
  for (var i = 0; i < links.length; i++) {
    if (!roblox) {
      links[i].hidden = true;
    } else {
      links[i].href = roblox;
    }
  }
})();
