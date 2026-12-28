/**
 * UI-koppeling van Lampje: knoppen Aan/Uit en klik op de lamp zelf.
 * Alleen actief in de browser.
 */
(function () {
  "use strict";
  if (typeof document === "undefined") {
    return; // Draait onder Node (tests): geen DOM, niets te koppelen.
  }

  var lampje = new Lampje();
  var lampEl = document.getElementById("lampje");
  var statusEl = document.getElementById("status");
  var knopAan = document.getElementById("knop-aan");
  var knopUit = document.getElementById("knop-uit");

  function toonStatus() {
    var aan = lampje.isAan();
    lampEl.classList.toggle("aan", aan);
    lampEl.setAttribute("aria-pressed", String(aan));
    statusEl.textContent = aan ? "Lampje is aan" : "Lampje is uit";
    knopAan.disabled = aan;
    knopUit.disabled = !aan;
  }

  knopAan.addEventListener("click", function () {
    lampje.aan();
    toonStatus();
  });
  knopUit.addEventListener("click", function () {
    lampje.uit();
    toonStatus();
  });
  lampEl.addEventListener("click", function () {
    lampje.wissel();
    toonStatus();
  });

  toonStatus();
})();
