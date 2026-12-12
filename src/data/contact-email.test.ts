import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { basename, extname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { normalizeContactEmail } from "./site.ts";

const SRC_DIR = join(import.meta.dirname, "..");
const PUBLIC_DIR = join(import.meta.dirname, "..", "..", "public");
const SITE_URL = pathToFileURL(join(import.meta.dirname, "site.ts")).href;
const CONTACT_SECTION = join(SRC_DIR, "components", "ContactSection.tsx");

/** Extensões de texto varridas em src/ e public/ (PDFs e imagens ficam de fora). */
const SCANNED_EXTENSIONS = new Set([".ts", ".tsx", ".css", ".svg", ".json", ".md", ".txt", ".html"]);
/** Qualquer e-mail, de qualquer domínio: parte local, @, domínio com ponto. */
const EMAIL_PATTERN = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;

/** Lista recursivamente todos os arquivos de um diretório. */
function listFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

/** Arquivos de texto de src/ e public/, sem os *.test.ts e sem .env.example. */
function scannedFiles(): string[] {
  return [SRC_DIR, PUBLIC_DIR].flatMap(listFiles).filter((file) => {
    const name = basename(file);
    if (name.endsWith(".test.ts") || name === ".env.example") return false;
    return SCANNED_EXTENSIONS.has(extname(file));
  });
}

/**
 * Lê SITE.email num processo novo, com a variável de ambiente controlada pelo teste.
 * SITE é avaliado na importação, então só um processo separado enxerga o valor exato.
 */
function readSiteEmail(value: string | undefined): string {
  const env: NodeJS.ProcessEnv = { ...process.env };
  if (value === undefined) delete env.NEXT_PUBLIC_CONTACT_EMAIL;
  else env.NEXT_PUBLIC_CONTACT_EMAIL = value;

  const script = "const { SITE } = await import(process.env.SITE_URL); process.stdout.write(JSON.stringify(SITE.email));";
  const result = spawnSync(process.execPath, ["--input-type=module", "-e", script], {
    env: { ...env, SITE_URL },
    encoding: "utf8",
  });
  assert.equal(result.status, 0, `processo filho falhou: ${result.stderr}`);
  return JSON.parse(result.stdout) as string;
}

describe("E-mail de contato fora do código-fonte", () => {
  test("Cenário 1 (Happy Path): nenhum arquivo de src/ nem public/ (exceto *.test.ts e .env.example) contém e-mail, de qualquer domínio", () => {
    const files = scannedFiles();
    assert.ok(files.some((file) => file.startsWith(SRC_DIR)), "a varredura de src/ não encontrou arquivos");
    assert.ok(files.some((file) => file.startsWith(PUBLIC_DIR)), "a varredura de public/ não encontrou arquivos");
    const offenders = files.filter((file) => EMAIL_PATTERN.test(readFileSync(file, "utf8")));
    assert.deepEqual(offenders, [], "e-mail literal em arquivo de src/ ou public/");
  });

  test("Cenário 2 (Edge Case): variável vazia faz SITE.email ficar vazio", () => {
    assert.equal(readSiteEmail(""), "");
  });

  test("Cenário 2b (Edge Case): variável ausente também faz SITE.email ficar vazio", () => {
    assert.equal(readSiteEmail(undefined), "");
  });

  test("Cenário 3 (Happy Path): variável definida é usada por SITE.email", () => {
    assert.equal(readSiteEmail("contato@example.com"), "contato@example.com");
  });

  test("Cenário 4 (Error Path): ContactSection só monta o mailto dentro do bloco condicional", () => {
    const src = readFileSync(CONTACT_SECTION, "utf8");
    const guard = src.indexOf("{SITE.email && (");
    const mailto = src.indexOf("mailto:");
    assert.ok(guard >= 0, "ContactSection precisa esconder o e-mail quando SITE.email está vazio");
    assert.ok(mailto > guard, "mailto: não pode existir fora do bloco condicional");
    assert.equal(src.split("mailto:").length - 1, 1, "esperava um único mailto:");
  });
});

describe("Normalização do e-mail de contato (trim + formato)", () => {
  test("Cenário 5 (Edge Case): só espaços vira vazio e o bloco não renderiza", () => {
    assert.equal(normalizeContactEmail("   "), "");
    assert.equal(readSiteEmail("   "), "");
  });

  test("Cenário 6 (Happy Path): espaços nas pontas são removidos", () => {
    assert.equal(normalizeContactEmail("  contato@example.com  "), "contato@example.com");
    assert.equal(readSiteEmail("  contato@example.com  "), "contato@example.com");
  });

  test("Cenário 7 (Error Path): valor sem formato de e-mail vira vazio", () => {
    assert.equal(normalizeContactEmail("not-an-email"), "");
    assert.equal(readSiteEmail("not-an-email"), "");
  });

  test("Cenário 8 (Edge Case): valor ausente continua vazio", () => {
    assert.equal(normalizeContactEmail(undefined), "");
  });

  test("Cenário 9 (Happy Path): formatos comuns de e-mail continuam aceitos", () => {
    assert.equal(normalizeContactEmail("contato.nome+tag@example.co.uk"), "contato.nome+tag@example.co.uk");
    assert.equal(normalizeContactEmail("contato_1-x@sub.example.com"), "contato_1-x@sub.example.com");
  });

  test("Cenário 10 (Error Path): ? # & , ; < > e espaços internos fazem o valor virar vazio (sem parâmetros extras no mailto)", () => {
    const rejected = [
      "contato@example.com?subject=oi",
      "contato@example.com#topo",
      "contato@example.com&cc=outro@example.com",
      "contato@example.com,outro@example.com",
      "contato@example.com;outro@example.com",
      "<contato@example.com>",
      "contato@example.com>",
      "con tato@example.com",
      "contato@exa mple.com",
    ];
    for (const value of rejected) {
      assert.equal(normalizeContactEmail(value), "", `deveria rejeitar: ${value}`);
    }
  });
});

describe("Minimização de dados em public/ (banners do LinkedIn removidos em 12/12/2026)", () => {
  test("Cenário 11 (Error Path): public/ não contém nenhum arquivo cujo nome comece com linkedin-banner", () => {
    const leftovers = listFiles(PUBLIC_DIR)
      .map((file) => basename(file))
      .filter((name) => name.startsWith("linkedin-banner"));
    assert.deepEqual(leftovers, [], "banner do LinkedIn encontrado em public/ (mostra e-mail; ver ADR-001)");
  });
});
