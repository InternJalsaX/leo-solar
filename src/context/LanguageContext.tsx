import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('leo_solar_lang');
    return (saved === 'te' ? 'te' : 'en') as Language;
  });

  useEffect(() => {
    localStorage.setItem('leo_solar_lang', language);
    // Dynamically update document html lang attribute for jalsy-i18n CSS typography targeting
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const t = (key: string): string => {
    const dict = translations[language] || translations['en'];
    return dict[key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
