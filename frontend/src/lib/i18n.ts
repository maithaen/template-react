import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from '../locales/en.json'
import lo from '../locales/lo.json'

const resources = {
  en: { translation: en },
  lo: { translation: lo },
}

// Get initial language from localStorage or default to 'en'
const getInitialLanguage = () => {
  const stored = localStorage.getItem('language-storage')
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      return parsed.state?.language || 'en'
    } catch {
      return 'en'
    }
  }
  return 'en'
}

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
})

export default i18n
