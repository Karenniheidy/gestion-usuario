import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginService } from '../../services/authService';
import { useAuth } from '../../context/useAuth';
import { cerrarAlerta, mostrarCargando, mostrarError, mostrarExito } from '../../utils/alertas';

export const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (username.trim() === '' || password === '') {
      mostrarError('Debe ingresar el usuario y la contraseña.');
      return;
    }

    setLoading(true);
    mostrarCargando('Validando credenciales...');

    try {
      const datos = await loginService({ username: username.trim(), password: password });

      iniciarSesion(datos.tokenAcceso, datos.usuario);
      cerrarAlerta();

      await mostrarExito('Bienvenido', 'Hola, ' + datos.usuario.persona.nombres);

      if (datos.usuario.tipo === 'Instructor') {
        navigate('/instructor', { replace: true });
      } else {
        navigate('/aprendiz', { replace: true });
      }
    } catch (err) {
      cerrarAlerta();
      let mensaje = 'Credenciales inválidas o error de conexión.';
      if (err.response && err.response.data) {
        mensaje = err.response.data.error;
      }
      mostrarError(mensaje);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card__header">
        <h4>Iniciar Sesión</h4>
        <small className="opacity-75">Ingresa con tu usuario institucional</small>
      </div>

      <div className="auth-card__body">
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label fw-semibold">Usuario</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ej. cmcuellar"
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tu contraseña"
            />
          </div>

          <button type="submit" className="btn btn-sena w-100" disabled={loading}>
            {loading ? 'Verificando...' : 'Ingresar'}
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        <p className="mb-2">
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </p>
        <p className="mb-2">
          <Link to="/recuperar-password">¿Olvidaste tu contraseña?</Link>
        </p>
        <p className="mb-0">
          <Link to="/consulta-usuario">Consultar si un usuario es Aprendiz o Instructor</Link>
        </p>
      </div>
    </div>
  );
};
