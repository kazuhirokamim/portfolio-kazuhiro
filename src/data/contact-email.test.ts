import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { normalizeContactEmail } from "./site.ts";

const SRC_DIR = join(import.meta.dirname, "..");
const SITE_URL = pathToFileURL(join(import.meta.dirname, "site.ts")).href;
const CONTACT_SECTION = join(SRC_DIR, "components", "ContactSection.tsx");

/** Lista recursivamente os arquivos de src/ (ignora os *.test.ts). */
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return entry.name.endsWith(".test.ts") ? [] : [path];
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
  test("Cenário 1 (Happy Path): nenhum arquivo de src/ (exceto *.test.ts) contém @gmail.com", () => {
    const files = sourceFiles(SRC_DIR);
    assert.ok(files.length > 0, "a varredura de src/ não encontrou arquivos");
    const offenders = files.filter((file) => readFileSync(file, "utf8").includes("@gmail.com"));
    assert.deepEqual(offenders, [], "e-mail literal em código-fonte");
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
});
