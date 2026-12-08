// Aplomb — protections de base (GitHub Pages ne permet pas d'envoyer d'en-têtes HTTP)
// 1) Anti-clickjacking : la page refuse d'être affichée dans le cadre d'un autre site.
(function () {
  if (window.top !== window.self) {
    try { window.top.location = window.self.location.href; }
    catch (e) { document.documentElement.style.display = "none"; }
  }
})();
