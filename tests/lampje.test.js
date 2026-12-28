/**
 * Unit tests voor Lampje.
 * Draai met: node tests/lampje.test.js
 */
"use strict";
const assert = require("assert");
const Lampje = require("../lampje.js");

let teller = 0;
function test(naam, fn) {
  fn();
  teller += 1;
  console.log("ok " + teller + " - " + naam);
}

const lampje = new Lampje();

test("lampje start in de status 'uit'", function () {
  assert.strictEqual(lampje.isAan(), false);
});

test("aan() zet het lampje aan", function () {
  lampje.aan();
  assert.strictEqual(lampje.isAan(), true);
});

test("aan() is idempotent (blijft aan)", function () {
  lampje.aan();
  assert.strictEqual(lampje.isAan(), true);
});

test("uit() zet het lampje uit", function () {
  lampje.uit();
  assert.strictEqual(lampje.isAan(), false);
});

test("wissel() schakelt aan -> uit -> aan", function () {
  lampje.wissel();
  assert.strictEqual(lampje.isAan(), true);
  lampje.wissel();
  assert.strictEqual(lampje.isAan(), false);
});

console.log("Alle " + teller + " tests geslaagd.");
