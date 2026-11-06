import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { SITE, CASES, SKILLS, TIMELINE, NAV } from "./site-data.ts";

describe("Site Data & Portfolio Integrity Suite (TDD)", () => {
  // 1. Caminho Feliz (Happy Path)
  test("Cenário 1 (Happy Path): SITE contém metadados pessoais válidos e completos", () => {
    assert.equal(SITE.name, "Philip Kazuhiro");
    assert.equal(SITE.fullName, "Philip Kazuhiro Kamimura");
    assert.ok(SITE.email.includes("@"));
    assert.ok(SITE.email.endsWith(".com"));
    assert.ok(SITE.linkedin.startsWith("https://www.linkedin.com/in/"));
    assert.ok(SITE.github.startsWith("https://github.com/"));
    assert.ok(SITE.portraitAside.text.length > 20);
    // Validação de que 60 FPS foi removido conforme solicitação explícita do usuário
    assert.ok(!SITE.portraitAside.text.includes("60 FPS"), "Texto do aside não deve conter '60 FPS'");
    // Validação de que não é 'Full Stack' genérico
    assert.notEqual(SITE.roleTitle, "Full Stack");
  });

  // 2. Casos de Borda (Edge Cases)
  test("Cenário 2 (Edge Cases): CASES contém layouts válidos e métricas com valores não nulos", () => {
    assert.ok(CASES.length >= 3, "Deve possuir pelo menos 3 cases principais");

    for (const c of CASES) {
      assert.ok(["full", "half"].includes(c.layout), `Layout inválido para ${c.slug}: ${c.layout}`);
      assert.ok(c.headline.length > 0, `Headline vazia em ${c.slug}`);
      assert.ok(c.tags.length > 0, `Tags vazias em ${c.slug}`);
      assert.ok(c.insights.length > 0, `Insights vazios em ${c.slug}`);

      for (const insight of c.insights) {
        assert.ok(insight.value.trim().length > 0, "Valor do insight não pode ser vazio");
        assert.ok(insight.label.trim().length > 0, "Label do insight não pode ser vazio");
      }
    }
  });

  // 3. Tratamento de Erro / Invariantes de Design (Error & Boundaries)
  test("Cenário 3 (Error Path): SKILLS e NAV não contêm estilos ou rotas indefinidas", () => {
    const validStyles = [
      "filled",
      "outline",
      "serif",
      "dot",
      "bold",
      "rot-left",
      "rot-right",
      "circle-sm",
      "circle-lg",
    ];

    for (const s of SKILLS) {
      assert.ok(
        validStyles.includes(s.style),
        `Estilo inválido '${s.style}' na skill '${s.label}'`
      );
      assert.ok(s.label.trim().length > 0, "Label de skill não pode ser string vazia");
    }

    for (const n of NAV) {
      assert.ok(n.href.startsWith("#") || n.href.startsWith("/"), `Href inválido: ${n.href}`);
      assert.ok(n.label.length > 0, "Label de navegação não pode ser vazio");
    }

    assert.ok(TIMELINE.length > 0, "Timeline não pode estar vazia");
  });
});
