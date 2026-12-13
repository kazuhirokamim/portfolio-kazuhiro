import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { SITE, CONTENT } from "./site-data.ts";
import { CASE_STUDY } from "./case-study-data.ts";

const PUBLIC_DIR = join(import.meta.dirname, "..", "..", "public");
const MAX_IMAGE_BYTES = 400 * 1024;

/**
 * Texto real de um PDF (pdfjs-dist, build legacy para Node): o texto visível de todas as páginas
 * mais as URLs das anotações de link (/URI). Lê glyph IDs via /ToUnicode, ao contrário de uma
 * busca em bytes crus, que não enxerga PDFs gerados pelo Chrome/Skia.
 */
async function extractPdf(pdf: Uint8Array): Promise<{ text: string; uris: string[] }> {
  const task = getDocument({ data: pdf, verbosity: 0 });
  try {
    const doc = await task.promise;
    const parts: string[] = [];
    const uris: string[] = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const content = await page.getTextContent();
      for (const item of content.items) if ("str" in item) parts.push(item.str);
      for (const annotation of await page.getAnnotations()) {
        if (typeof annotation.url === "string") {
          parts.push(annotation.url);
          uris.push(annotation.url);
        }
      }
    }
    return { text: parts.join(" "), uris };
  } finally {
    await task.destroy();
  }
}

function allText(value: unknown): string {
  return JSON.stringify(value);
}

/** Percorre recursivamente objetos/arrays e chama `visit` para cada objeto encontrado. */
function walk(value: unknown, visit: (obj: Record<string, unknown>, path: string) => void, path = "$"): void {
  if (Array.isArray(value)) {
    value.forEach((v, i) => walk(v, visit, `${path}[${i}]`));
  } else if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    visit(obj, path);
    for (const [k, v] of Object.entries(obj)) walk(v, visit, `${path}.${k}`);
  }
}

/** Todos os valores string de href, em qualquer profundidade. */
function collectHrefs(value: unknown): string[] {
  const hrefs: string[] = [];
  walk(value, (obj) => {
    if (typeof obj.href === "string") hrefs.push(obj.href);
  });
  return hrefs;
}

/** Todos os caminhos de assets (/algo.ext) referenciados nos dados. */
function collectAssetPaths(value: unknown): string[] {
  return [...new Set(allText(value).match(/"\/[^"\s]+\.(?:jpg|jpeg|png|svg|pdf|webp)"/g) ?? [])].map((m) =>
    m.slice(1, -1)
  );
}

/** Telefone/WhatsApp BR: com ou sem DDI/DDD/separadores. O trecho final pega celular sem separador (11 dígitos, 9 após o DDD). */
const PHONE_PATTERN =
  /wa\.me|api\.whatsapp|whatsapp:|tel:|\+\s?55|\(\d{2}\)\s?9?\d{4}[-\s]?\d{4}|\b\d{2}[\s.-]9\d{4}[-\s.]?\d{4}\b|\b9\d{4}[-\s.]\d{4}\b|\b(?:55)?\d{2}9\d{8}\b/i;

/** URIs que os PDFs de CV podem carregar. GitHub, LinkedIn e o FitGesty publicado, o site e o mailto de contato. Qualquer outra URI falha. */
const ALLOWED_PDF_URIS = [
  /^https:\/\/github\.com\/kazuhirokamim(\/|$)/,
  /^https:\/\/www\.linkedin\.com\/in\/philip-kazuhiro(\/|$)/,
  /^https:\/\/fitgesty-2\.onrender\.com(\/|$)/,
  /^https:\/\/portfolio-kazuhiro\.netlify\.app(\/|$)/,
  /^mailto:/,
];

const PUBLIC_DATA = { SITE, CONTENT, CASE_STUDY };

type CvTexto = { text: string; uris: string[] };
let cvsMemo: Promise<Record<"PT" | "EN", CvTexto>> | undefined;

/** Texto e URIs dos CVs PT/EN: extraídos uma vez (memoizado) e reaproveitados pelos cenários 10, 10c e 12. */
function lerCvs(): Promise<Record<"PT" | "EN", CvTexto>> {
  cvsMemo ??= (async () => {
    const out = {} as Record<"PT" | "EN", CvTexto>;
    for (const lang of ["PT", "EN"] as const) {
      out[lang] = await extractPdf(new Uint8Array(readFileSync(join(PUBLIC_DIR, "cv", `CV_Philip_Kazuhiro_${lang}.pdf`))));
    }
    return out;
  })();
  return cvsMemo;
}

/** Linha exata da formação UCDB, como o extrator a devolve (espaços normalizados). */
const FORMACAO_UCDB_LINHA = {
  PT: "UCDB — Formação em Análise e Desenvolvimento de Sistemas | conclusão: 2026",
  EN: "Universidade Católica Dom Bosco (UCDB) — Degree in Systems Analysis and Development | completed: 2026",
} as const;

/** Termos de formação ainda não concluída: proibidos nos dois CVs (case-insensitive). */
const FORMACAO_PROIBIDA = /previs|prevista|expected|anticipated/i;

/** Falhas da formação UCDB num texto de CV. Lista vazia = aprovado. */
function falhasFormacaoUcdb(lang: "PT" | "EN", text: string): string[] {
  const normalizado = text.replace(/\s+/g, " ");
  const falhas: string[] = [];
  if (!normalizado.includes(FORMACAO_UCDB_LINHA[lang])) falhas.push(`${lang}: linha exata da formação UCDB ausente`);
  const proibido = FORMACAO_PROIBIDA.exec(normalizado);
  if (proibido) falhas.push(`${lang}: termo proibido no PDF (formação não concluída): "${proibido[0]}"`);
  return falhas;
}

describe("Duda Base + Scharp Physics Fusion Integrity Suite (TDD)", () => {
  // 1. Caminho Feliz (Happy Path)
  test("Cenário 1 (Happy Path): SITE e CONTENT possuem dados e metadados bilíngues completos", () => {
    assert.equal(SITE.name, "Philip Kazuhiro");
    // E-mail vem do ambiente (NEXT_PUBLIC_CONTACT_EMAIL): vazio é válido; preenchido precisa ser um e-mail.
    assert.ok(SITE.email === "" || SITE.email.includes("@"));
    assert.ok(SITE.linkedin.startsWith("https://www.linkedin.com/in/"));
    assert.equal(SITE.linkedin, "https://www.linkedin.com/in/philip-kazuhiro/");
    assert.ok(!allText(PUBLIC_DATA).includes("philip-kazuhiro-k-"), "URL antiga do LinkedIn não pode permanecer");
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
    for (const m of CONTENT.about.milestones.items) {
      assert.ok(m.title.pt.trim() && m.title.en.trim(), `Marco ${m.id} sem título PT/EN`);
      assert.ok(m.detail.pt.trim() && m.detail.en.trim(), `Marco ${m.id} sem detalhe PT/EN`);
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
    const everything = allText(PUBLIC_DATA);
    assert.ok(!/250[.,]000/.test(everything), "Não deve conter 250.000/250,000");
    assert.ok(!/byte\.burger/i.test(everything), "byte.burger foi removido");
    assert.ok(!PHONE_PATTERN.test(everything), "Sem telefone/WhatsApp em SITE, CONTENT e CASE_STUDY");
    assert.ok(!/gerad[oa] por (ia|ai)|generated (by|with)|claude|gemini|chatgpt/i.test(everything));
  });

  test("Cenário 4b (Telefone): PHONE_PATTERN pega telefone BR com ou sem separador e ignora anos e números curtos", () => {
    const phones = [
      "67999999999",
      "5567999999999",
      "+55 67 99999-9999",
      "+5567999999999",
      "(67) 99999-9999",
      "67 99999-9999",
      "tel: 67999999999",
    ];
    for (const phone of phones) {
      assert.ok(PHONE_PATTERN.test(phone), `deveria detectar telefone: ${phone}`);
    }

    const notPhones = ["2024", "2019-2024", "705", "250.000", "1234567890", "12345678", "R$ 1.200,00", "CV 2026"];
    for (const value of notPhones) {
      assert.ok(!PHONE_PATTERN.test(value), `não deveria detectar telefone: ${value}`);
    }
  });

  test("Cenário 5 (Projetos): links e estados conforme o founder", () => {
    const byId = Object.fromEntries(CONTENT.projects.items.map((p) => [p.id, p]));
    const hrefs = (id: string) => byId[id].links.map((l) => l.href);

    assert.ok(hrefs("fitgesty").includes("https://github.com/kazuhirokamim/FitGesty"));
    assert.ok(byId.fitgesty.note?.pt.includes("v2 publicada no GitHub"));
    assert.ok(byId.fitgesty.note?.en.includes("v2 published on GitHub"));
    assert.equal(byId.fitgesty.metrics[0].value, "705");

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

  test("Cenário 8 (Bilíngue): todo par PT/EN em CONTENT e CASE_STUDY é não vazio", () => {
    let pairs = 0;
    walk({ CONTENT, CASE_STUDY }, (obj, path) => {
      if (!("pt" in obj) && !("en" in obj)) return;
      pairs++;
      assert.deepEqual(Object.keys(obj).sort(), ["en", "pt"], `${path}: par PT/EN incompleto`);
      for (const lang of ["pt", "en"] as const) {
        const v = obj[lang];
        if (typeof v === "string") assert.ok(v.trim().length > 0, `${path}.${lang} vazio`);
        else if (Array.isArray(v)) assert.ok(v.length > 0 && v.every((x) => typeof x === "string" && x.trim()), `${path}.${lang} vazio`);
        else assert.fail(`${path}.${lang} com tipo inesperado`);
      }
      if (Array.isArray(obj.pt)) assert.equal(obj.pt.length, (obj.en as unknown[]).length, `${path}: PT/EN com tamanhos diferentes`);
    });
    assert.ok(pairs > 50, "Esperava muitos pares PT/EN; o percorrimento não encontrou dados");
    for (const field of [CASE_STUDY.back, CASE_STUDY.eyebrow, CASE_STUDY.title]) {
      assert.ok(field.pt.trim() && field.en.trim());
    }
    assert.ok(CASE_STUDY.meta.length > 0);
  });

  test("Cenário 9 (Assets): todo arquivo referenciado nos dados e no hero existe em public/ com tamanho > 0", () => {
    const assets = new Set([...collectAssetPaths(PUBLIC_DATA), "/images/philip-portrait.jpg"]);
    assert.ok(assets.size >= 7, "Esperava imagens de projetos, CVs e retrato");
    for (const asset of assets) {
      const file = join(PUBLIC_DIR, asset);
      assert.ok(existsSync(file), `Arquivo ausente: ${asset}`);
      assert.ok(statSync(file).size > 0, `Arquivo vazio: ${asset}`);
    }
  });

  test("Cenário 10 (CV): o texto extraído dos PDFs tem os marcadores esperados e nenhum dado proibido", async () => {
    const cvs = await lerCvs();
    for (const lang of ["PT", "EN"] as const) {
      const { text, uris } = cvs[lang];
      // Marcadores: provam que o extrator enxerga o texto (sem isso, as ausências abaixo não valem nada).
      assert.ok(text.includes("Kazuhiro"), `${lang}: extrator não leu o nome`);
      assert.ok(text.includes("Pulsense"), `${lang}: extrator não leu a experiência`);
      assert.ok(uris.includes("https://www.linkedin.com/in/philip-kazuhiro/"), `${lang}: extrator não leu o link /URI`);
      for (const uri of uris) {
        assert.ok(ALLOWED_PDF_URIS.some((allowed) => allowed.test(uri)), `${lang}: URI fora da allowlist no PDF: ${uri}`);
      }
      // Guarda explícita: o repo doc2fill é privado e fica sob github.com/kazuhirokamim, dentro da allowlist.
      assert.ok(!uris.some((uri) => uri.includes("doc2fill")), `${lang}: link do doc2fill no PDF`);
      assert.ok(!text.includes("philip-kazuhiro-k-"), `${lang}: LinkedIn antigo no PDF`);
      assert.ok(!PHONE_PATTERN.test(text), `${lang}: telefone/WhatsApp no PDF`);
    }
  });

  // @tear-proof link-portfolio-cv
  test("Cenário 10c (CV): nenhum PDF aponta para o endereço sem hífen do portfolio (responde 404)", async () => {
    const cvs = await lerCvs();
    for (const lang of ["PT", "EN"] as const) {
      const { text, uris } = cvs[lang];
      assert.ok(text.includes("Kazuhiro"), `${lang}: extrator não leu o nome`);
      assert.ok(!uris.some((uri) => uri.includes("portfoliokazuhiro")), `${lang}: URI com endereço sem hífen no PDF`);
      assert.ok(!text.includes("portfoliokazuhiro"), `${lang}: endereço sem hífen no texto do PDF`);
      assert.ok(
        uris.includes("https://portfolio-kazuhiro.netlify.app/"),
        `${lang}: o PDF deve apontar exatamente para https://portfolio-kazuhiro.netlify.app/ (URIs: ${uris.join(", ")})`,
      );
    }
  });

  test("Cenário 10b (CV): o extrator rejeita bytes que não são um PDF em vez de devolver texto vazio", async () => {
    await assert.rejects(extractPdf(new TextEncoder().encode("isto nao e um pdf")));
  });

  // @tear-proof formacao-ucdb-cv
  test("Cenário 12 (CV/Formação): PT e EN trazem a linha exata da formação UCDB (conclusão 2026) e nenhum termo de formação não concluída", async () => {
    const cvs = await lerCvs();
    // Marcador: prova que o extrator leu o texto antes das asserções de presença/ausência.
    assert.ok(cvs.PT.text.includes("Kazuhiro"), "PT: extrator não leu o nome");
    assert.ok(cvs.EN.text.includes("Kazuhiro"), "EN: extrator não leu o nome");
    for (const lang of ["PT", "EN"] as const) {
      assert.deepEqual(falhasFormacaoUcdb(lang, cvs[lang].text), [], `${lang}: formação UCDB reprovada`);
    }
  });

  test("Cenário 12b (CV/Formação, erro): a mesma validação reprova 'Previsão de conclusão' (PT) e 'Anticipated completion' (EN)", async () => {
    const cvs = await lerCvs();
    const ptNorm = cvs.PT.text.replace(/\s+/g, " ");
    const enNorm = cvs.EN.text.replace(/\s+/g, " ");
    const mutPT = ptNorm.replace("| conclusão: 2026", "| Previsão de conclusão: 2026");
    const mutEN = enNorm.replace("| completed: 2026", "| Anticipated completion: 2026");
    // Sem isto, a mutação poderia não ter sido aplicada e o caso de erro passaria por vacuidade.
    assert.notEqual(mutPT, ptNorm, "mutação PT não aplicou: a linha real mudou");
    assert.notEqual(mutEN, enNorm, "mutação EN não aplicou: a linha real mudou");
    for (const [lang, mutado] of [["PT", mutPT], ["EN", mutEN]] as const) {
      const falhas = falhasFormacaoUcdb(lang, mutado);
      assert.ok(falhas.length > 0, `${lang}: texto mutado deveria reprovar`);
      assert.ok(falhas.some((f) => f.includes("termo proibido")), `${lang}: reprovação sem o termo proibido`);
    }
  });

  test("Cenário 11 (Links): externos em https://, internos começam com / e nada de javascript:", () => {
    const hrefs = [...collectHrefs(PUBLIC_DATA), SITE.linkedin, SITE.github, SITE.cv.pt, SITE.cv.en];
    assert.ok(hrefs.length >= 8, "Esperava links de projetos, experiência e SITE");
    for (const href of hrefs) {
      assert.ok(!/^\s*(javascript|data|vbscript):/i.test(href), `Esquema proibido: ${href}`);
      const external = /^[a-z][a-z0-9+.-]*:/i.test(href);
      if (external) assert.ok(href.startsWith("https://"), `Link externo sem https://: ${href}`);
      else assert.ok(href.startsWith("/") && !href.startsWith("//"), `Link interno inválido: ${href}`);
    }
  });
});
