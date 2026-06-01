import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('bhel_token'));
  const [hrName, setHrName] = useState(localStorage.getItem('bhel_hr_name'));

  const login = (token, name) => {
    localStorage.setItem('bhel_token', token);
    localStorage.setItem('bhel_hr_name', name);
    setToken(token);
    setHrName(name);
  };

  const logout = () => {
    localStorage.removeItem('bhel_token');
    localStorage.removeItem('bhel_hr_name');
    setToken(null);
    setHrName(null);
  };

  return (
    <AuthContext.Provider value={{ token, hrName, login, logout, isLoggedIn: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);