import { createContext, useContext, useState } from 'react';

// Create the LanguageContext
// This context will manage language preferences (English/Spanish)
const LanguageContext = createContext();

// Custom hook to consume the LanguageContext
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translation dictionaries for different languages
const translations = {
  en: {
    welcome: 'Welcome',
    login: 'Login',
    logout: 'Logout',
    username: 'Username',
    theme: 'Theme',
    language: 'Language',
    contextApp: 'Context API App',
    reduxApp: 'Redux Toolkit App',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    toggleTheme: 'Toggle Theme',
    changeLanguage: 'Change Language',
    userAuth: 'User Authentication',
    notLoggedIn: 'Not logged in',
    enterUsername: 'Enter your username',
  },
  es: {
    welcome: 'Bienvenido',
    login: 'Iniciar sesión',
    logout: 'Cerrar sesión',
    username: 'Nombre de usuario',
    theme: 'Tema',
    language: 'Idioma',
    contextApp: 'App de Context API',
    reduxApp: 'App de Redux Toolkit',
    darkMode: 'Modo oscuro',
    lightMode: 'Modo claro',
    toggleTheme: 'Cambiar tema',
    changeLanguage: 'Cambiar idioma',
    userAuth: 'Autenticación de usuario',
    notLoggedIn: 'No has iniciado sesión',
    enterUsername: 'Ingresa tu nombre de usuario',
  },
};

// LanguageProvider component that wraps the app and provides language state
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  // Function to change language
  const changeLanguage = (lang) => {
    setLanguage(lang);
  };

  // Function to get translated text
  // Usage: t('welcome') returns 'Welcome' or 'Bienvenido' based on current language
  const t = (key) => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    changeLanguage,
    t, // Translation function
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
