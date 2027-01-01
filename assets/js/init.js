/* ==========================================================================
   Pre-paint CRT Preference Initializer — AndersonCSM.github.io v0.7
   Carregado via script externo para manter politica CSP estrita sem inline.
   ========================================================================== */

(function () {
  try {
    var crt = localStorage.getItem("acsm_crt");
    if (crt === "on" || crt === "off") {
      document.documentElement.dataset.crt = crt;
    }
  } catch (e) {}
})();
