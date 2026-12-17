import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, LocalizedText } from '../types/content';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (text: LocalizedText) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'ibn_khaldun_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ml' || saved === 'en' || saved === 'ar') return saved;
    return 'ml'; // Malayalam default
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.remove('lang-ml', 'lang-en', 'lang-ar');
    document.body.classList.add(`lang-${language}`);
  }, [language]);

  const t = (text: LocalizedText): string => text[language] || text.en || text.ml;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl: language === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
