import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Language = "en" | "ar";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

import { translations } from "../lib/translations";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem("botjourney-lang") as Language;
    if (stored) return stored;
    return navigator.language.startsWith("ar") ? "ar" : "en";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (language === "ar") {
      root.dir = "rtl";
      root.lang = "ar";
      root.style.setProperty("--app-font-sans", "'IBM Plex Sans Arabic', sans-serif");
    } else {
      root.dir = "ltr";
      root.lang = "en";
      root.style.setProperty("--app-font-sans", "'Inter', sans-serif");
    }
    localStorage.setItem("botjourney-lang", language);
  }, [language]);

  const t = (key: string): string => {
    const keys = key.split(".");
    let val: any = translations[language];
    for (const k of keys) {
      if (val && typeof val === "object" && k in val) {
        val = val[k];
      } else {
        return key;
      }
    }
    return val as string;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
