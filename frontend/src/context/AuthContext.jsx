import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [member, setMember] = useState(() => {
    const saved = localStorage.getItem('fitzone_member');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('fitzone_token') || null;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('fitzone_role') || 'Member';
  });

  const login = (userData, userToken) => {
    setMember(userData);
    setToken(userToken);
    setRole(userData.role || 'Member');

    localStorage.setItem('fitzone_member', JSON.stringify(userData));
    localStorage.setItem('fitzone_token', userToken);
    localStorage.setItem('fitzone_role', userData.role || 'Member');
  };

  const logout = () => {
    setMember(null);
    setToken(null);
    setRole('Member');

    localStorage.removeItem('fitzone_member');
    localStorage.removeItem('fitzone_token');
    localStorage.removeItem('fitzone_role');
  };

  return (
    <AuthContext.Provider value={{ member, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
