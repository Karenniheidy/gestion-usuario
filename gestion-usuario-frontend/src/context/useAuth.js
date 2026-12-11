import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);

export const useAuth = () => {
  const contexto = useContext(AuthContext);

  if (contexto === null) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }

  return contexto;
};
