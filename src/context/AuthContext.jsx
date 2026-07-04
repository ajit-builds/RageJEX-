import { createContext, useState } from 'react';


export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('auth_token') === 'mock-session-active';
  });
  
  const [user, setUser] = useState({
    name: 'Ajit Singh',
    initials: 'AS',
    email: 'admin@ragejextransit.com'
  });

  const login = (email, password) => {
    localStorage.setItem('auth_token', 'mock-session-active');
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, setIsAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

