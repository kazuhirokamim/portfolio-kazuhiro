import type { Language } from "../data/types.ts";

export const STORAGE_KEY = "preferred_lang";

/** Fontes externas lidas sob demanda: cada acesso pode lançar (modo privado, cota, SSR). */
export interface LanguageEnv {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  navigatorLanguage: () => string;
}

export function isLanguage(value: unknown): value is Language {
  return value === "pt" || value === "en";
}

/** Eventos "storage" de outras chaves não mudam o idioma; key null é o localStorage.clear(). */
export function isLanguageStorageKey(key: string | null): boolean {
  return key === null || key === STORAGE_KEY;
}

/**
 * Ordem de prioridade: escolha em memória (feita quando o localStorage recusou gravar)
 * > valor salvo > idioma do navegador > "pt".
 */
export function resolveLanguage(env: LanguageEnv, memoryChoice: Language | null): Language {
  if (isLanguage(memoryChoice)) return memoryChoice; // allowlist: valor inesperado é ignorado
  try {
    const saved = env.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // storage indisponível: cai para o idioma do navegador
  }
  try {
    return env.navigatorLanguage().toLowerCase().startsWith("en") ? "en" : "pt";
  } catch {
    return "pt";
  }
}

export function createLanguageStore(env: LanguageEnv) {
  const listeners = new Set<() => void>();
  let memoryChoice: Language | null = null;

  const notify = () => listeners.forEach((listener) => listener());

  return {
    read: (): Language => resolveLanguage(env, memoryChoice),
    set(lang: Language) {
      try {
        env.setItem(STORAGE_KEY, lang);
        memoryChoice = null; // o storage voltou a ser a fonte da verdade
      } catch {
        memoryChoice = lang; // QuotaExceeded / modo privado: a escolha vale só nesta sessão
      }
      notify();
    },
    /**
     * Evento "storage" de outra aba: um valor válido para a chave do idioma vira a fonte da
     * verdade e descarta a escolha em memória. Outras chaves, clear (key null) e valores
     * inválidos não alteram a escolha em memória.
     */
    syncExternal(key: string | null, newValue: string | null) {
      if (key === STORAGE_KEY && isLanguage(newValue)) memoryChoice = null;
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
