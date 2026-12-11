import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

// Deja pasar solo a usuarios logueados del tipo permitido
export const RutaProtegida = ({ tipoPermitido, children }) => {
  const { isAuthenticated, usuario } = useAuth();

  if (!isAuthenticated || usuario.tipo !== tipoPermitido) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
