import { useState } from 'react';
import { AuthContext } from './useAuth';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('tokenAcceso'));
  const [usuario, setUsuario] = useState(JSON.parse(localStorage.getItem('usuario')));

  const iniciarSesion = (tokenAcceso, datosUsuario) => {
    localStorage.setItem('tokenAcceso', tokenAcceso);
    localStorage.setItem('usuario', JSON.stringify(datosUsuario));
    setToken(tokenAcceso);
    setUsuario(datosUsuario);
  };

  const cerrarSesion = () => {
    localStorage.removeItem('tokenAcceso');
    localStorage.removeItem('usuario');
    setToken(null);
    setUsuario(null);
  };

  const estaAutenticado = token !== null && usuario !== null;

  const valor = {
    token: token,
    usuario: usuario,
    isAuthenticated: estaAutenticado,
    iniciarSesion: iniciarSesion,
    cerrarSesion: cerrarSesion,
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
};
