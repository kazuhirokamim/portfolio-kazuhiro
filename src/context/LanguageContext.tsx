"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { Language } from "@/data/site-data";

interface LanguageContextProps {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

const STORAGE_KEY = "preferred_lang";

// Fonte externa: localStorage (ou, sem ele, a escolha em memória) e o idioma do navegador.
const listeners = new Set<() => void>();
let inMemoryChoice: Language | null = null;

function readLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {}
  if (inMemoryChoice) return inMemoryChoice;
  try {
    return navigator.language.toLowerCase().startsWith("en") ? "en" : "pt";
  } catch {
    return "pt";
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function setLanguage(lang: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    inMemoryChoice = lang;
  }
  listeners.forEach((notify) => notify());
}

const LanguageContext = createContext<LanguageContextProps>({
  language: "pt",
  toggleLanguage: () => {},
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // O servidor sempre renderiza "pt"; no cliente o snapshot real entra logo após a hidratação.
  const language = useSyncExternalStore(subscribe, readLanguage, () => "pt" as Language);

  const toggleLanguage = () => setLanguage(language === "pt" ? "en" : "pt");

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
