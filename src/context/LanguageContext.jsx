import React, { createContext, useState, useContext } from 'react';
import { en } from '../i18n/en';
import { es } from '../i18n/es';

const LanguageContext = createContext();

const dictionaries = { en, es };

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('es');

  const t = dictionaries[lang];

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
