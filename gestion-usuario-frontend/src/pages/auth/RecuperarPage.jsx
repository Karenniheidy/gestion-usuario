import { useState } from 'react';
import { Link } from 'react-router-dom';
import { recuperarPasswordService } from '../../services/authService';
import { cerrarAlerta, esCorreoValido, mostrarCargando, mostrarError, mostrarExito } from '../../utils/alertas';

export const RecuperarPage = () => {
  const [correo, setCorreo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (correo.trim() === '') {
      mostrarError('Debe ingresar el correo electrónico.');
      return;
    }

    if (!esCorreoValido(correo.trim())) {
      mostrarError('El correo electrónico no tiene un formato válido.');
      return;
    }

    setLoading(true);
    mostrarCargando('Enviando correo...');

    try {
      const datos = await recuperarPasswordService(correo.trim());
      cerrarAlerta();
      await mostrarExito('Correo enviado', datos.mensaje);
      setCorreo('');
    } catch (err) {
      cerrarAlerta();
      let mensaje = 'No fue posible recuperar la contraseña.';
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
        <h4>Recuperar Contraseña</h4>
        <small className="opacity-75">Te enviaremos una contraseña temporal</small>
      </div>

      <div className="auth-card__body">
        <p className="text-muted small mb-4">
          Escribe el correo electrónico con el que te registraste.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label className="form-label fw-semibold">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="Ej. tu@correo.com"
            />
          </div>

          <button type="submit" className="btn btn-sena w-100" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar contraseña temporal'}
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        <Link to="/login">Volver al inicio de sesión</Link>
      </div>
    </div>
  );
};
