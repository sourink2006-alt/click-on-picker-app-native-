import { useCallback } from 'react';
import { useAuthStore } from '../store/authStore';
import { translations } from '../i18n/translations';

export type TranslationKey = keyof typeof translations.English;

export const useTranslation = () => {
  const language = useAuthStore((state) => state.language) as keyof typeof translations;
  
  const t = useCallback((key: TranslationKey): string => {
    const langDict = translations[language] || translations.English;
    return langDict[key] || translations.English[key] || key;
  }, [language]);
  
  return { t, language };
};
