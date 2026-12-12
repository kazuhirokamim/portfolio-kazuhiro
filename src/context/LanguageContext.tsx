"use client";

import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import type { Language } from "@/data/types";
import { createLanguageStore, isLanguageStorageKey } from "./language-store";

interface LanguageContextProps {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

// Fonte externa: localStorage (ou, sem ele, a escolha em memória) e o idioma do navegador.
const store = createLanguageStore({
  getItem: (key) => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
  navigatorLanguage: () => navigator.language,
});

function subscribe(callback: () => void) {
  const unsubscribe = store.subscribe(callback);
  const onStorage = (event: StorageEvent) => {
    if (!isLanguageStorageKey(event.key)) return;
    store.syncExternal(event.key, event.newValue);
    callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    unsubscribe();
    window.removeEventListener("storage", onStorage);
  };
}

const setLanguage = store.set;

const LanguageContext = createContext<LanguageContextProps>({
  language: "pt",
  toggleLanguage: () => {},
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // O servidor sempre renderiza "pt"; no cliente o snapshot real entra logo após a hidratação.
  const language = useSyncExternalStore(subscribe, store.read, () => "pt" as Language);

  const toggleLanguage = useCallback(
    () => setLanguage(language === "pt" ? "en" : "pt"),
    [language]
  );

  const value = useMemo(
    () => ({ language, toggleLanguage, setLanguage }),
    [language, toggleLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
