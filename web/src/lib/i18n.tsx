"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "bn" | "en";
export type Bi = { bn: string; en: string };

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "bn",
  setLang: () => {},
});

const STORAGE_KEY = "shikor-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("bn");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore saved preference after hydration
    if (saved === "bn" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Render one string in the active language. */
export function T({ bn, en }: Bi) {
  const { lang } = useLang();
  return <>{lang === "bn" ? bn : en}</>;
}

/** Translate a Bi object inside client components. */
export function useT() {
  const { lang } = useLang();
  return (s: Bi) => (lang === "bn" ? s.bn : s.en);
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Convert ASCII digits in a string to Bangla digits. */
export function bnNum(input: string | number) {
  return String(input).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

/** A number shown in the active script. */
export function N({ v }: { v: string | number }) {
  const { lang } = useLang();
  return <>{lang === "bn" ? bnNum(v) : String(v)}</>;
}
