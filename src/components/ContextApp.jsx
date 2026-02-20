import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

// Context API Demo Dashboard Component
// This component demonstrates the usage of useContext hook to access
// multiple context providers (Auth, Theme, Language)
const ContextApp = () => {
  // Using the useAuth hook to access authentication context
  const { isLoggedIn, user, login, logout } = useAuth();
  
  // Using the useTheme hook to access theme context
  const { theme, toggleTheme } = useTheme();
  
  // Using the useLanguage hook to access language context
  const { language, changeLanguage, t } = useLanguage();

  const [username, setUsername] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      login(username);
      setUsername('');
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-center">{t('contextApp')}</h1>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* User Authentication Card */}
          <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h2 className="text-2xl font-semibold mb-4">{t('userAuth')}</h2>
            {isLoggedIn ? (
              <div>
                <p className="mb-4">
                  {t('welcome')}, <span className="font-bold">{user.name}</span>!
                </p>
                <button
                  onClick={logout}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition"
                >
                  {t('logout')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleLogin}>
                <p className="mb-4 text-gray-500">{t('notLoggedIn')}</p>
                <input
                  type="text"
                  placeholder={t('enterUsername')}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={`w-full mb-4 px-4 py-2 rounded border ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                />
                <button
                  type="submit"
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition"
                >
                  {t('login')}
                </button>
              </form>
            )}
          </div>

          {/* Theme Toggle Card */}
          <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h2 className="text-2xl font-semibold mb-4">{t('theme')}</h2>
            <p className="mb-4">
              Current theme: <span className="font-bold">{theme === 'dark' ? t('darkMode') : t('lightMode')}</span>
            </p>
            <button
              onClick={toggleTheme}
              className={`w-full font-bold py-2 px-4 rounded transition ${
                theme === 'dark'
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-gray-900'
                  : 'bg-gray-800 hover:bg-gray-900 text-white'
              }`}
            >
              {t('toggleTheme')}
            </button>
            <div className="mt-4 flex items-center justify-center">
              {theme === 'dark' ? (
                <span className="text-4xl">🌙</span>
              ) : (
                <span className="text-4xl">☀️</span>
              )}
            </div>
          </div>

          {/* Language Toggle Card */}
          <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <h2 className="text-2xl font-semibold mb-4">{t('language')}</h2>
            <p className="mb-4">
              Current language: <span className="font-bold">{language === 'en' ? 'English' : 'Español'}</span>
            </p>
            <div className="space-y-2">
              <button
                onClick={() => changeLanguage('en')}
                className={`w-full font-bold py-2 px-4 rounded transition ${
                  language === 'en'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                English 🇬🇧
              </button>
              <button
                onClick={() => changeLanguage('es')}
                className={`w-full font-bold py-2 px-4 rounded transition ${
                  language === 'es'
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                Español 🇪🇸
              </button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className={`mt-8 p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className="text-xl font-semibold mb-3">About Context API</h3>
          <p className="mb-2">
            This demo showcases React's Context API for simple state management. The contexts used here are:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>AuthContext:</strong> Manages user authentication state (login/logout)</li>
            <li><strong>ThemeContext:</strong> Handles light/dark mode switching</li>
            <li><strong>LanguageContext:</strong> Provides internationalization support (English/Spanish)</li>
          </ul>
          <p className="mt-3 text-sm text-gray-500">
            All components can access these contexts directly using the <code>useContext</code> hook,
            eliminating prop drilling and making global state management simple.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContextApp;
