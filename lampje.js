/**
 * Lampje
 * Een lampje dat aan en uit gezet kan worden.
 * Kernlogica zonder DOM-afhankelijkheden: te gebruiken in de browser en te testen in Node.
 */
class Lampje {
  constructor() {
    this._aan = false;
  }

  /**
   * Zet het lampje aan.
   * @returns {boolean} de nieuwe status (true = aan)
   */
  aan() {
    this._aan = true;
    return this._aan;
  }

  /**
   * Zet het lampje uit.
   * @returns {boolean} de nieuwe status (false = uit)
   */
  uit() {
    this._aan = false;
    return this._aan;
  }

  /**
   * Wisselt de status: aan wordt uit, uit wordt aan.
   * @returns {boolean} de nieuwe status
   */
  wissel() {
    this._aan = !this._aan;
    return this._aan;
  }

  /**
   * @returns {boolean} true als het lampje aan is
   */
  isAan() {
    return this._aan;
  }
}

// Exporteer voor Node (tests); in de browser blijft Lampje een globaal.
if (typeof module !== "undefined" && module.exports) {
  module.exports = Lampje;
}
