import { useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { consultarTipoUsuarioService } from '../../services/authService';
import { cerrarAlerta, mostrarCargando, mostrarError } from '../../utils/alertas';

export const ConsultaPage = () => {
  const [buscarPor, setBuscarPor] = useState('username');
  const [valor, setValor] = useState('');
  const [loading, setLoading] = useState(false);

  const esUsuario = buscarPor === 'username';

  const cambiarBusqueda = (opcion) => {
    setBuscarPor(opcion);
    setValor('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (valor.trim() === '') {
      mostrarError('Debe escribir un valor para consultar.');
      return;
    }

    setLoading(true);
    mostrarCargando('Consultando...');

    try {
      const datos = await consultarTipoUsuarioService(buscarPor, valor.trim());
      cerrarAlerta();

      Swal.fire({
        icon: 'info',
        title: datos.nombres + ' ' + datos.apellidos,
        html: '<p>Usuario: <b>' + datos.username + '</b></p>' +
              '<p>Tipo: <b>' + datos.tipo + '</b></p>' +
              '<p>Estado: <b>' + datos.estado + '</b></p>',
        confirmButtonColor: '#007832',
      });
    } catch (err) {
      cerrarAlerta();
      let mensaje = 'No fue posible realizar la consulta.';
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
        <h4>Consultar Tipo de Usuario</h4>
        <small className="opacity-75">Verifica si un usuario es Aprendiz o Instructor</small>
      </div>

      <div className="auth-card__body">
        <form onSubmit={handleSubmit} noValidate>
          <div className="btn-group w-100 mb-4">
            <button
              type="button"
              className={esUsuario ? 'btn btn-sena' : 'btn btn-outline-secondary'}
              onClick={() => cambiarBusqueda('username')}
            >
              Por usuario
            </button>
            <button
              type="button"
              className={!esUsuario ? 'btn btn-sena' : 'btn btn-outline-secondary'}
              onClick={() => cambiarBusqueda('identificacion')}
            >
              Por identificación
            </button>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">
              {esUsuario ? 'Usuario (Username)' : 'Identificación'}
            </label>
            <input
              type="text"
              className="form-control"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder={esUsuario ? 'Ej. cmcuellar' : 'Ej. 1061222222'}
            />
          </div>

          <button type="submit" className="btn btn-sena w-100" disabled={loading}>
            {loading ? 'Consultando...' : 'Consultar'}
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        <Link to="/login">Volver al inicio de sesión</Link>
      </div>
    </div>
  );
};
