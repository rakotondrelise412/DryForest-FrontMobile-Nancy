import React, { createContext, useContext, useEffect } from 'react';
import { useAuth } from '@/src/hooks/auth.hook';

// Crée le contexte
const AuthContext = createContext<ReturnType<typeof useAuth> | undefined>(undefined);

// Crée le Provider
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const auth = useAuth();

  useEffect(() => {
    auth.checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
};

// Crée le hook pour utiliser le contexte
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};