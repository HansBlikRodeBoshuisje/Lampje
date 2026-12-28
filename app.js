/**
 * UI-koppeling van Lampje: knoppen Aan/Uit en klik op de lamp zelf.
 * Alleen actief in de browser.
 */
(function () {
  "use strict";
  if (typeof document === "undefined") {
    return; // Draait onder Node (tests): geen DOM, niets te koppelen.
  }

  const lampje = new Lampje();
  const lampEl = document.getElementById("lampje");
  const statusEl = document.getElementById("status");
  const knopAan = document.getElementById("knop-aan");
  const knopUit = document.getElementById("knop-uit");

  function toonStatus() {
    const aan = lampje.isAan();
    lampEl.classList.toggle("aan", aan);
    lampEl.setAttribute("aria-pressed", String(aan));
    statusEl.textContent = aan ? "Lampje is aan" : "Lampje is uit";
    knopAan.disabled = aan;
    knopUit.disabled = !aan;
  }

  knopAan.addEventListener("click", () => {
    lampje.aan();
    toonStatus();
  });
  knopUit.addEventListener("click", () => {
    lampje.uit();
    toonStatus();
  });
  lampEl.addEventListener("click", () => {
    lampje.wissel();
    toonStatus();
  });

  toonStatus();
})();
