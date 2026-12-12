// @tear-proof portfolio-conteudo
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  STORAGE_KEY,
  createLanguageStore,
  isLanguageStorageKey,
  resolveLanguage,
  type LanguageEnv,
} from "./language-store.ts";

/** Ambiente falso: storage em Map, com falhas injetáveis em getItem/setItem. */
function fakeEnv(opts: {
  saved?: string | null;
  browser?: string | (() => string);
  setItemThrows?: boolean;
  getItemThrows?: boolean;
} = {}) {
  const data = new Map<string, string>();
  if (opts.saved != null) data.set(STORAGE_KEY, opts.saved);
  const state = { setItemThrows: opts.setItemThrows ?? false };
  const env: LanguageEnv = {
    getItem(key) {
      if (opts.getItemThrows) throw new Error("SecurityError");
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      if (state.setItemThrows) throw new DOMException("cheio", "QuotaExceededError");
      data.set(key, value);
    },
    navigatorLanguage: () =>
      typeof opts.browser === "function" ? opts.browser() : (opts.browser ?? "pt-BR"),
  };
  return { env, data, state };
}

describe("resolveLanguage", () => {
  test("Cenário 1 (feliz): valor salvo vence; sem valor salvo usa o idioma do navegador", () => {
    assert.equal(resolveLanguage(fakeEnv({ saved: "en", browser: "pt-BR" }).env, null), "en");
    assert.equal(resolveLanguage(fakeEnv({ browser: "en-US" }).env, null), "en");
    assert.equal(resolveLanguage(fakeEnv({ browser: "pt-BR" }).env, null), "pt");
  });

  test("Cenário 2 (borda): valor salvo inválido e idioma não suportado caem em pt", () => {
    assert.equal(resolveLanguage(fakeEnv({ saved: "fr", browser: "de-DE" }).env, null), "pt");
    assert.equal(resolveLanguage(fakeEnv({ saved: "EN", browser: "pt" }).env, null), "pt");
  });

  test("Cenário 3 (erro): getItem e navigator lançando devolvem pt sem propagar", () => {
    const { env } = fakeEnv({
      getItemThrows: true,
      browser: () => {
        throw new Error("sem navigator");
      },
    });
    assert.equal(resolveLanguage(env, null), "pt");
    assert.equal(resolveLanguage(fakeEnv({ getItemThrows: true, browser: "en" }).env, null), "en");
  });
});

describe("createLanguageStore", () => {
  test("Cenário 1 (feliz): set grava no storage, lê de volta e notifica os assinantes", () => {
    const { env, data } = fakeEnv({ browser: "pt-BR" });
    const store = createLanguageStore(env);
    let calls = 0;
    const unsubscribe = store.subscribe(() => calls++);

    store.set("en");
    assert.equal(data.get(STORAGE_KEY), "en");
    assert.equal(store.read(), "en");
    assert.equal(calls, 1);

    unsubscribe();
    store.set("pt");
    assert.equal(calls, 1, "assinante removido não é mais notificado");
  });

  test("Cenário 2 (borda): quando o storage volta a aceitar gravação, ele reassume o controle", () => {
    const { env, data, state } = fakeEnv({ saved: "pt", setItemThrows: true });
    const store = createLanguageStore(env);

    store.set("en");
    assert.equal(store.read(), "en");

    state.setItemThrows = false;
    store.set("pt");
    assert.equal(data.get(STORAGE_KEY), "pt");
    assert.equal(store.read(), "pt");

    data.set(STORAGE_KEY, "en"); // outra aba mudou o idioma: agora vale o storage de novo
    assert.equal(store.read(), "en");
  });

  // Regressão: setItem lança (QuotaExceeded/modo privado) mas getItem ainda devolve um valor antigo.
  test("Cenário 3 (erro): setItem lançando mantém a escolha em memória, mesmo com valor antigo no storage", () => {
    const { env, data } = fakeEnv({ saved: "pt", setItemThrows: true });
    const store = createLanguageStore(env);
    let calls = 0;
    store.subscribe(() => calls++);

    store.set("en");

    assert.equal(data.get(STORAGE_KEY), "pt", "o storage antigo continua intacto");
    assert.equal(store.read(), "en", "a escolha em memória deve prevalecer sobre o valor antigo");
    assert.equal(calls, 1, "a UI precisa ser notificada mesmo com a gravação falhando");

    store.set("pt");
    assert.equal(store.read(), "pt");
  });
});

describe("memoryChoice e eventos externos", () => {
  test("Cenário 1 (feliz): evento storage de outra aba com valor válido limpa a escolha em memória", () => {
    const { env, data } = fakeEnv({ saved: "pt", setItemThrows: true });
    const store = createLanguageStore(env);
    store.set("en");
    assert.equal(store.read(), "en");

    data.set(STORAGE_KEY, "pt"); // a outra aba gravou "pt"
    store.syncExternal(STORAGE_KEY, "pt");
    assert.equal(store.read(), "pt", "o valor externo deve prevalecer sobre a memória");
  });

  test("Cenário 2 (borda): outra chave, clear (key null) e valor nulo não limpam a escolha em memória", () => {
    const { env } = fakeEnv({ saved: "pt", setItemThrows: true });
    const store = createLanguageStore(env);
    store.set("en");

    store.syncExternal("theme", "pt");
    store.syncExternal(null, null);
    store.syncExternal(STORAGE_KEY, null);
    assert.equal(store.read(), "en");
  });

  test("Cenário 3 (erro): valor externo inválido é ignorado e memoryChoice inválida não é devolvida", () => {
    const { env } = fakeEnv({ saved: "pt", setItemThrows: true });
    const store = createLanguageStore(env);
    store.set("en");
    store.syncExternal(STORAGE_KEY, "fr");
    assert.equal(store.read(), "en", "valor inválido não derruba a escolha em memória");

    // allowlist fail-closed: memoryChoice fora do domínio cai no storage
    assert.equal(resolveLanguage(fakeEnv({ saved: "en" }).env, "fr" as never), "en");
    assert.equal(resolveLanguage(fakeEnv({ browser: "pt-BR" }).env, "<script>" as never), "pt");
  });
});

describe("isLanguageStorageKey", () => {
  test("filtra eventos de storage pela chave preferred_lang (e clear, key null)", () => {
    assert.equal(isLanguageStorageKey("preferred_lang"), true);
    assert.equal(isLanguageStorageKey(null), true);
    assert.equal(isLanguageStorageKey("theme"), false);
    assert.equal(isLanguageStorageKey(""), false);
  });
});
