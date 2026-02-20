import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import './index.css';
import App from './App.jsx';

/*
 * Main Entry Point
 * 
 * This file sets up the complete provider hierarchy for the application:
 * 1. Redux Provider - Provides Redux store to all components (useSelector, useDispatch)
 * 2. AuthProvider - Provides authentication context (useAuth)
 * 3. ThemeProvider - Provides theme context (useTheme)
 * 4. LanguageProvider - Provides language context (useLanguage)
 * 
 * The order matters: Redux Provider wraps everything, then Context providers
 */

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <ThemeProvider>
          <LanguageProvider>
            <App />
          </LanguageProvider>
        </ThemeProvider>
      </AuthProvider>
    </Provider>
  </StrictMode>,
);
