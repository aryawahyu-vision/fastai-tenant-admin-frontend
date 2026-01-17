"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const defaultLanguage = "en";
const supportedLanguages = ["en", "zh", "ms", "id", "ta", "ja", "th", "yue"] as const;

export type LanguageCode = (typeof supportedLanguages)[number];

interface LanguageContextType {
  currentLanguage: LanguageCode;
  setLanguage: (languageCode: LanguageCode) => void;
  supportedLanguages: readonly LanguageCode[];
  defaultLanguage: LanguageCode;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguageState] = useState<LanguageCode>(() => {
    // Try to get language from localStorage on mount
    if (typeof window !== "undefined") {
      const savedLanguage = localStorage.getItem("app-language");
      if (savedLanguage && supportedLanguages.includes(savedLanguage as LanguageCode)) {
        return savedLanguage as LanguageCode;
      }
    }
    return defaultLanguage;
  });

  const setLanguage = (languageCode: LanguageCode) => {
    // Validate language code
    if (!supportedLanguages.includes(languageCode)) {
      console.warn(
        `Language "${languageCode}" is not supported. Falling back to "${defaultLanguage}".`
      );
      setCurrentLanguageState(defaultLanguage);
      if (typeof window !== "undefined") {
        localStorage.setItem("app-language", defaultLanguage);
      }
      return;
    }

    setCurrentLanguageState(languageCode);
    // Persist to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("app-language", languageCode);
    }
  };

  // Sync with localStorage changes (for multi-tab support)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "app-language" && e.newValue) {
        const newLanguage = e.newValue as LanguageCode;
        if (supportedLanguages.includes(newLanguage)) {
          setCurrentLanguageState(newLanguage);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const value: LanguageContextType = {
    currentLanguage,
    setLanguage,
    supportedLanguages,
    defaultLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
