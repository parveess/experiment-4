import { createContext, useContext, useState } from 'react';

// Create the AuthContext  
// This context will hold authentication state (logged in/out and user info)
const AuthContext = createContext();

// Custom hook to consume the AuthContext
// This makes it easier to use the context in components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// AuthProvider component that wraps the app and provides authentication state
export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Function to handle login
  const login = (username) => {
    setIsLoggedIn(true);
    setUser({ name: username });
  };

  // Function to handle logout
  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  // The value object contains all the state and functions we want to share
  const value = {
    isLoggedIn,
    user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
