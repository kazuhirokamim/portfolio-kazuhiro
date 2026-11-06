import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { SITE, CONTENT } from "./site-data.ts";

describe("Duda Base + Scharp Physics Fusion Integrity Suite (TDD)", () => {
  // 1. Caminho Feliz (Happy Path)
  test("Cenário 1 (Happy Path): SITE e CONTENT possuem dados e metadados bilíngues completos", () => {
    assert.equal(SITE.name, "Philip Kazuhiro");
    assert.ok(SITE.email.includes("@"));
    assert.ok(SITE.linkedin.startsWith("https://www.linkedin.com/in/"));
    assert.equal(
      SITE.linkedin,
      "https://www.linkedin.com/in/philip-kazuhiro-k-023225333/"
    );
    assert.ok(SITE.github.startsWith("https://github.com/"));
    assert.equal(SITE.github, "https://github.com/kazuhirokamim");

    // Validação de privacidade / LGPD (telefone não exposto)
    assert.equal("phone" in SITE, false, "Telefone não deve estar exposto no objeto público SITE");

    // Validação de idiomas
    assert.ok(CONTENT.hero.greeting.pt.length > 0);
    assert.ok(CONTENT.hero.greeting.en.length > 0);
    assert.notEqual(CONTENT.hero.greeting.pt, CONTENT.hero.greeting.en);

    // Validação da ausência de '60 FPS' no posicionamento
    assert.ok(
      !CONTENT.hero.subtitle.pt.includes("60 FPS"),
      "Hero subtitle PT não deve conter '60 FPS'"
    );
    assert.ok(
      !CONTENT.hero.subtitle.en.includes("60 FPS"),
      "Hero subtitle EN não deve conter '60 FPS'"
    );
  });

  // 2. Casos de Borda (Edge Cases)
  test("Cenário 2 (Edge Cases): Projetos e Habilidades contêm suporte estrito a PT e EN", () => {
    assert.ok(CONTENT.projects.items.length >= 3, "Deve possuir no mínimo 3 projetos");

    for (const proj of CONTENT.projects.items) {
      assert.ok(proj.title.length > 0);
      assert.ok(proj.category.pt.length > 0);
      assert.ok(proj.category.en.length > 0);
      assert.ok(proj.description.pt.length > 0);
      assert.ok(proj.description.en.length > 0);
      assert.ok(proj.metrics.value.length > 0);
      assert.ok(proj.metrics.label.pt.length > 0);
      assert.ok(proj.metrics.label.en.length > 0);
      assert.ok(proj.tags.length > 0);
    }

    for (const group of CONTENT.experience.groups) {
      assert.ok(group.title.pt.length > 0);
      assert.ok(group.title.en.length > 0);
      assert.ok(group.skills.length > 0);
      for (const s of group.skills) {
        assert.ok(s.name.length > 0);
        assert.ok(s.level.pt.length > 0);
        assert.ok(s.level.en.length > 0);
      }
    }
  });

  // 3. Tratamento de Erro / Integridade de Navegação (Error & Boundaries)
  test("Cenário 3 (Error Path): Navegação e Footer não contêm rotas ou rótulos indefinidos", () => {
    const nav = CONTENT.nav;
    assert.ok(nav.about.pt && nav.about.en);
    assert.ok(nav.experience.pt && nav.experience.en);
    assert.ok(nav.projects.pt && nav.projects.en);
    assert.ok(nav.contact.pt && nav.contact.en);

    const footer = CONTENT.footer;
    assert.ok(footer.rights.pt && footer.rights.en);
    assert.ok(footer.madeBy.pt && footer.madeBy.en);

    // Validação de caminhos de assets e avatar
    assert.ok(typeof SITE.fullName === "string" && SITE.fullName.length > 0);
    assert.ok(SITE.name === "Philip Kazuhiro");

    // Validação de sanidade de conteúdo (sem badges indevidos ou alucinações)
    assert.ok(!CONTENT.hero.greeting.pt.includes("Disponível"));
    assert.ok(!CONTENT.hero.greeting.en.includes("Available"));
  });
});
