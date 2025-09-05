import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ml' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (englishText: string, malayalamText: string, hindiText: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (englishText: string, malayalamText: string, hindiText: string) => {
    switch (language) {
      case 'en':
        return englishText;
      case 'ml':
        return malayalamText;
      case 'hi':
        return hindiText;
      default:
        return englishText;
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}