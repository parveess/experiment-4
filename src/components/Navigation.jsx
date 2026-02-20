import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

// Navigation Component
// Provides navigation between Context API and Redux Toolkit apps
const Navigation = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold">⚛️</span>
            <span className="text-xl font-bold">State Management Lab</span>
          </div>
          
          <div className="flex space-x-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                isActive('/')
                  ? 'bg-blue-500 text-white'
                  : theme === 'dark'
                  ? 'hover:bg-gray-700'
                  : 'hover:bg-gray-100'
              }`}
            >
              {t('contextApp')}
            </Link>
            <Link
              to="/redux"
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                isActive('/redux')
                  ? 'bg-blue-500 text-white'
                  : theme === 'dark'
                  ? 'hover:bg-gray-700'
                  : 'hover:bg-gray-100'
              }`}
            >
              {t('reduxApp')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
