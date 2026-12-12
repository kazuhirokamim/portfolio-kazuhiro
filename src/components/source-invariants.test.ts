import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const SRC = join(import.meta.dirname, "..");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");

test("LanguageProvider vive só no layout raiz (sem flash PT->EN ao navegar)", () => {
  assert.ok(read("app/layout.tsx").includes("<LanguageProvider>"));
  for (const page of ["app/page.tsx", "app/case/motor-comercial/page.tsx"]) {
    assert.ok(!read(page).includes("LanguageProvider"), `${page} não deve criar outro provider`);
  }
});

test("CustomCursor: o efeito dos listeners não depende de visible e não chama setMounted", () => {
  const src = read("components/CustomCursor.tsx");
  const deps = src.match(/\},\s*\[([^\]]*)\]\);\s*\n\s*if \(/)?.[1] ?? "";
  assert.ok(deps.length > 0, "dependências do efeito não encontradas");
  assert.ok(!/\bvisible\b/.test(deps), "efeito não pode depender de visible");
  assert.ok(!src.includes("setMounted"));
  assert.ok(src.includes('closest("#contact")'), "cursor continua oculto em #contact");
});

test("ThemeSwitch e LanguageContext não usam useEffect para sincronizar estado", () => {
  for (const file of ["components/ThemeSwitch.tsx", "context/LanguageContext.tsx"]) {
    assert.ok(!/useEffect/.test(read(file)), `${file} não deve usar useEffect`);
  }
});

test("Sem código morto: Globe2/meta em marcos, kind case e índice como key", () => {
  assert.ok(!read("components/AboutSection.tsx").includes("Globe2"));
  assert.ok(!read("components/AboutSection.tsx").includes("item.meta"));
  assert.ok(!read("components/ProjectCard.tsx").includes('"case"'));
  assert.ok(!read("components/ProjectCard.tsx").includes("ArrowRight"));
  assert.ok(!read("components/ExperienceSection.tsx").includes("key={bIdx}"));
});

test("ProjectCard: dt é o rótulo e dd o valor da métrica", () => {
  const src = read("components/ProjectCard.tsx");
  assert.ok(src.indexOf("<dt") < src.indexOf("metric.label[language]"));
  assert.ok(src.indexOf("metric.label[language]") < src.indexOf("<dd"));
});
