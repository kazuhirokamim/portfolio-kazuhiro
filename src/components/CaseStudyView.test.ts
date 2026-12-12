import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = readFileSync(join(import.meta.dirname, "CaseStudyView.tsx"), "utf8");

test("CaseStudyView: os dois links de volta apontam para a Experiência (card da Pulsense)", () => {
  const backLinks = source.match(/href="\/#[a-z]+"/g) ?? [];
  assert.equal(backLinks.length, 2, "Esperava o link de topo e o de rodapé");
  assert.deepEqual([...new Set(backLinks)], ['href="/#experience"']);
  assert.ok(!source.includes("/#projects"), "Motor Comercial não fica mais em Projetos");
});
