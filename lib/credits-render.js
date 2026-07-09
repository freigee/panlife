(function () {
  "use strict";

  function escHTML(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render(credits) {
    var list = document.querySelector("[data-credits]");
    if (!list) return;
    var items = Object.keys(credits).map(function (id) {
      var c = credits[id];
      var creatorHtml = c.creator_url
        ? '<a href="' + escHTML(c.creator_url) + '" target="_blank" rel="noopener">' + escHTML(c.creator) + "</a>"
        : escHTML(c.creator);
      return (
        "<li><strong>" + escHTML(c.title) + "</strong>" +
        "por " + creatorHtml + " (" + escHTML(c.source) + ") · " +
        '<a href="' + escHTML(c.license_url) + '" target="_blank" rel="noopener">' +
        escHTML((c.license || "").toUpperCase()) + " " + escHTML(c.license_version || "") + "</a> · " +
        '<a href="' + escHTML(c.foreign_landing_url) + '" target="_blank" rel="noopener">Ver original ↗</a></li>'
      );
    });
    list.innerHTML = items.join("");
  }

  function boot() {
    var list = document.querySelector("[data-credits]");
    if (!list) return;
    fetch("assets/credits.json")
      .then(function (r) { return r.json(); })
      .then(render)
      .catch(function () {
        list.innerHTML = "<li>No se pudieron cargar los créditos automáticamente. Abrí <code>assets/credits.json</code> para verlos, o mirá esta página desde el sitio publicado.</li>";
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
