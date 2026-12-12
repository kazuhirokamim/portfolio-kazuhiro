import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  CONTACT_SELECTOR,
  INTERACTIVE_SELECTOR,
  createCursorTracker,
  cursorModeForTarget,
  isCursorEnabled,
  type ClosestCapable,
} from "./cursor-logic.ts";

/** Elemento falso: `matches` lista os seletores para os quais closest() acha um ancestral. */
function fakeElement(matches: string[]) {
  const calls: string[] = [];
  const el: ClosestCapable & { calls: string[] } = {
    calls,
    closest(selector) {
      calls.push(selector);
      return matches.includes(selector) ? {} : null;
    },
  };
  return el;
}

describe("isCursorEnabled", () => {
  test("Cenário 1 (feliz): ativo só com ponteiro fino e sem reduced-motion", () => {
    assert.equal(isCursorEnabled({ finePointer: true, reducedMotion: false }), true);
  });

  test("Cenário 2 (borda): reduced-motion desativa mesmo com mouse", () => {
    assert.equal(isCursorEnabled({ finePointer: true, reducedMotion: true }), false);
  });

  test("Cenário 3 (erro/ausência): toque (sem ponteiro fino) nunca ativa", () => {
    assert.equal(isCursorEnabled({ finePointer: false, reducedMotion: false }), false);
    assert.equal(isCursorEnabled({ finePointer: false, reducedMotion: true }), false);
  });
});

describe("cursorModeForTarget", () => {
  test("Cenário 1 (feliz): link/botão => hover; área comum => idle", () => {
    assert.equal(cursorModeForTarget(fakeElement([INTERACTIVE_SELECTOR])), "hover");
    assert.equal(cursorModeForTarget(fakeElement([])), "idle");
  });

  test("Cenário 2 (borda): dentro de #contact o cursor some, mesmo sobre um link", () => {
    assert.equal(cursorModeForTarget(fakeElement([CONTACT_SELECTOR])), "hidden");
    assert.equal(
      cursorModeForTarget(fakeElement([CONTACT_SELECTOR, INTERACTIVE_SELECTOR])),
      "hidden"
    );
  });

  test("Cenário 3 (erro): alvo que não é Element (null) cai em idle sem lançar", () => {
    assert.equal(cursorModeForTarget(null), "idle");
  });
});

describe("createCursorTracker", () => {
  test("Cenário 1 (feliz): o mesmo alvo não repete closest(); alvo novo recalcula", () => {
    const tracker = createCursorTracker();
    const link = fakeElement([INTERACTIVE_SELECTOR]);
    const text = fakeElement([]);

    assert.equal(tracker.resolve(link), "hover");
    const callsAfterFirst = link.calls.length;
    for (let i = 0; i < 100; i++) tracker.resolve(link); // 100 pointermove no mesmo elemento
    assert.equal(link.calls.length, callsAfterFirst, "sem closest() extra no mesmo alvo");

    assert.equal(tracker.resolve(text), "idle");
    assert.equal(text.calls.length, 2, "alvo novo: uma consulta por seletor");
  });

  test("Cenário 2 (borda): reset força recomputar o mesmo elemento (reentrada na janela)", () => {
    const tracker = createCursorTracker();
    const contact = fakeElement([CONTACT_SELECTOR]);

    assert.equal(tracker.resolve(contact), "hidden");
    tracker.reset();
    const before = contact.calls.length;
    assert.equal(tracker.resolve(contact), "hidden");
    assert.ok(contact.calls.length > before, "após reset, closest() roda de novo");
  });

  test("Cenário 3 (erro): primeira resolução com null devolve idle e é cacheada", () => {
    const tracker = createCursorTracker();
    assert.equal(tracker.resolve(null), "idle");
    assert.equal(tracker.resolve(null), "idle");
  });
});
