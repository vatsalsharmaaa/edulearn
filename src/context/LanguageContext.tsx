import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type LanguageCode, getTranslation } from '../i18n/translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  isLanguageModalOpen: boolean;
  openLanguageModal: () => void;
  closeLanguageModal: () => void;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('edulearn_language');
      if (saved === 'en' || saved === 'hi' || saved === 'mr') {
        return saved as LanguageCode;
      }
    } catch (e) {
      console.warn('Error reading language from localStorage:', e);
    }
    return 'en';
  });

  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState<boolean>(() => {
    try {
      const hasChosen = localStorage.getItem('edulearn_language_chosen');
      return !hasChosen;
    } catch (e) {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('edulearn_language', language);
    } catch (e) {
      console.warn('Error saving language to localStorage:', e);
    }
  }, [language]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('edulearn_language', lang);
      localStorage.setItem('edulearn_language_chosen', 'true');
    } catch (e) {
      console.warn('Error marking language as chosen:', e);
    }
  };

  const openLanguageModal = () => {
    setIsLanguageModalOpen(true);
  };

  const closeLanguageModal = () => {
    try {
      localStorage.setItem('edulearn_language_chosen', 'true');
    } catch (e) {
      console.warn('Error marking language as chosen:', e);
    }
    setIsLanguageModalOpen(false);
  };

  const t = (key: string, fallback?: string): string => {
    return getTranslation(key, language, fallback);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        isLanguageModalOpen,
        openLanguageModal,
        closeLanguageModal,
        t
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
