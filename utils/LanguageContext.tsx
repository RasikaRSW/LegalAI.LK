"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { Language } from "./i18n";
import LanguageSelector from "@/components/LanguageSelector";

const STORAGE_KEY = "legalaik-lang";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);
  const [showSelector, setShowSelector] = useState(false);
  const [exiting, setExiting] = useState(false);

  // Load saved language preference from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved === "en" || saved === "si") {
      setLang(saved);
      setShowSelector(false);
    } else {
      // First-time visitor — show language selector
      setShowSelector(true);
    }
    setMounted(true);
  }, []);

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === "en" ? "si" : "en";
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  };

  const handleLanguageSelect = useCallback((selected: Language) => {
    setLang(selected);
    localStorage.setItem(STORAGE_KEY, selected);
    // Animate out then hide
    setExiting(true);
    setTimeout(() => {
      setShowSelector(false);
      setExiting(false);
    }, 450);
  }, []);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {showSelector && (
        <div className={exiting ? "lang-exit" : ""}>
          <LanguageSelector onSelect={handleLanguageSelect} />
        </div>
      )}
      {!showSelector && children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
