import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { SITE, CONTENT } from "./site-data.ts";
import { CASE_STUDY } from "./case-study-data.ts";

const PUBLIC_DIR = join(import.meta.dirname, "..", "..", "public");
const MAX_IMAGE_BYTES = 400 * 1024;

function allText(value: unknown): string {
  return JSON.stringify(value);
}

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
  test("Cenário 2 (Edge Cases): Projetos, Experiência e Habilidades contêm suporte estrito a PT e EN", () => {
    const { items } = CONTENT.projects;
    assert.equal(items.length, 4, "Deve haver os 4 projetos principais");
    assert.deepEqual(
      items.map((p) => p.id),
      ["fitgesty", "neoindustria", "doc2fill", "clickspot"]
    );

    for (const proj of items) {
      assert.ok(proj.title.length > 0);
      assert.ok(proj.category.pt.length > 0);
      assert.ok(proj.category.en.length > 0);
      assert.ok(proj.description.pt.length > 0);
      assert.ok(proj.description.en.length > 0);
      assert.ok(proj.tags.length > 0);
      assert.ok(proj.metrics.length > 0);
      for (const m of proj.metrics) {
        assert.ok(m.value.length > 0);
        assert.ok(m.label.pt.length > 0);
        assert.ok(m.label.en.length > 0);
      }
      for (const h of proj.highlights) {
        assert.ok(h.pt.length > 0 && h.en.length > 0);
      }
      assert.ok(proj.links.length > 0, `${proj.id} precisa de ao menos um link/estado`);
    }

    for (const job of CONTENT.experience.items) {
      assert.ok(job.company.length > 0);
      assert.ok(job.role.pt.length > 0 && job.role.en.length > 0);
      assert.ok(job.period.pt.length > 0 && job.period.en.length > 0);
      assert.ok(job.bullets.length > 0);
      for (const b of job.bullets) {
        assert.ok(b.pt.length > 0 && b.en.length > 0);
      }
    }
    assert.deepEqual(
      CONTENT.experience.items.map((j) => j.id),
      ["pulsense", "dpt"]
    );
    assert.ok(CONTENT.experience.earlier.text.pt.includes("Exército Brasileiro"));

    assert.deepEqual(
      CONTENT.skills.groups.map((g) => g.title.en),
      ["Languages", "Frontend", "Backend & Data", "Quality & Tools"]
    );
    for (const group of CONTENT.skills.groups) {
      assert.ok(group.title.pt.length > 0);
      assert.ok(group.skills.pt.length > 0);
      assert.equal(group.skills.pt.length, group.skills.en.length);
    }

    const milestoneIds = CONTENT.about.milestones.items.map((m) => m.id);
    for (const id of ["ucdb", "soka", "agu", "alura"]) {
      assert.ok(milestoneIds.includes(id), `Marco ausente: ${id}`);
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

  // 4. Regras de conteúdo definidas pelo founder
  test("Cenário 4 (Conteúdo): sem '250.000 eventos', sem byte.burger, sem telefone e sem menção a IA como autoria", () => {
    const everything = allText({ CONTENT, CASE_STUDY });
    assert.ok(!/250[.,]000/.test(everything), "Não deve conter 250.000/250,000");
    assert.ok(!/byte\.burger/i.test(everything), "byte.burger foi removido");
    assert.ok(!/whatsapp:|\+55|\(\d{2}\)\s?9\d{4}/i.test(JSON.stringify(SITE)), "Sem telefone/WhatsApp em SITE");
    assert.ok(!/gerad[oa] por (ia|ai)|generated (by|with)|claude|gemini|chatgpt/i.test(everything));
  });

  test("Cenário 5 (Projetos): links e estados conforme o founder", () => {
    const byId = Object.fromEntries(CONTENT.projects.items.map((p) => [p.id, p]));
    const hrefs = (id: string) => byId[id].links.map((l) => l.href);

    assert.ok(hrefs("fitgesty").includes("https://github.com/kazuhirokamim/FitGesty"));
    assert.ok(byId.fitgesty.note?.pt.includes("v1 pública"));
    assert.ok(byId.fitgesty.note?.en.includes("v1 is public"));

    assert.ok(hrefs("neoindustria").includes("https://github.com/kazuhirokamim/neoindustria-totem-cruzr-v2"));
    assert.ok(allText(byId.neoindustria).includes("Android 5.1"));
    assert.ok(allText(byId.neoindustria).includes("ES5"));

    // Doc2Fill: repositório privado, sem link de código.
    assert.ok(byId.doc2fill.links.every((l) => l.kind === "pending" && !l.href));
    assert.equal(byId.doc2fill.links[0].label.pt, "Código em revisão");
    assert.equal(byId.doc2fill.links[0].label.en, "Code under review");

    assert.deepEqual(hrefs("clickspot"), ["https://github.com/kazuhirokamim/clickspot"]);
    assert.equal(byId.clickspot.image?.src, "/projects/clickspot.jpg");

    // Motor Comercial saiu dos destaques; o estudo de caso é acessado pelo card da Pulsense.
    assert.ok(!("motor-comercial" in byId), "Motor Comercial não deve estar nos destaques");
    const pulsense = CONTENT.experience.items.find((j) => j.id === "pulsense");
    assert.equal(pulsense?.caseLink?.href, "/case/motor-comercial");
  });

  test("Cenário 6 (Assets): imagens, CVs e alt PT/EN existem em public/ e respeitam o limite de tamanho", () => {
    const withImage = CONTENT.projects.items.filter((p) => p.image);
    assert.deepEqual(
      withImage.map((p) => p.id),
      ["fitgesty", "neoindustria", "doc2fill", "clickspot"]
    );
    for (const p of withImage) {
      const file = join(PUBLIC_DIR, p.image!.src);
      assert.ok(existsSync(file), `Imagem ausente: ${p.image!.src}`);
      assert.ok(statSync(file).size < MAX_IMAGE_BYTES, `${p.image!.src} excede 400 KB`);
      assert.ok(p.image!.alt.pt.length > 20 && p.image!.alt.en.length > 20);
    }

    for (const lang of ["pt", "en"] as const) {
      assert.ok(existsSync(join(PUBLIC_DIR, SITE.cv[lang])), `CV ${lang} ausente`);
      assert.ok(SITE.cv[lang].endsWith(`_${lang.toUpperCase()}.pdf`));
    }
    assert.ok(CONTENT.hero.ctaCv.pt && CONTENT.hero.ctaCv.en);
  });

  test("Cenário 7 (Estudo de caso): seções bilíngues completas e sem dados sensíveis", () => {
    assert.equal(CASE_STUDY.slug, "motor-comercial");
    assert.deepEqual(
      CASE_STUDY.sections.map((s) => s.id),
      ["problem", "constraints", "built", "decisions", "result", "learned"]
    );
    for (const s of CASE_STUDY.sections) {
      assert.ok(s.title.pt && s.title.en);
      assert.ok((s.paragraphs?.length ?? 0) + (s.items?.length ?? 0) > 0);
      for (const it of s.items ?? []) {
        assert.ok(it.text.pt.length > 0 && it.text.en.length > 0);
      }
    }
    assert.equal(CASE_STUDY.sections.find((s) => s.id === "built")?.items?.length, 5);
    assert.ok(allText(CASE_STUDY).includes("Playwright"));
    // Sem lista de contas, número de lojas mapeadas ou checklist interna.
    assert.ok(!/100 lojas|100 online stores|checklist antes de publicar/i.test(allText(CASE_STUDY)));
  });
});
