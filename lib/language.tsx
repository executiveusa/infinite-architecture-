"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "es";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const restoreLanguage = () => {
      const q = new URLSearchParams(window.location.search).get("lang");
      let next: Lang | null = q === "es" || q === "en" ? q : null;
      try {
        if (next === null) {
          const saved = localStorage.getItem("ia-lang");
          next = saved === "es" || saved === "en" ? saved : null;
        } else {
          localStorage.setItem("ia-lang", next);
        }
      } catch {
        // URL language still applies if storage is unavailable.
      }
      if (next !== null) {
        setLangState(next);
        document.documentElement.lang = next;
      }
    };
    restoreLanguage();
    window.addEventListener("popstate", restoreLanguage);
    return () => window.removeEventListener("popstate", restoreLanguage);
  }, [pathname]);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);
    try {
      localStorage.setItem("ia-lang", next);
    } catch {
      // Storage unavailable
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
