import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registrarUsuarioService } from '../../services/authService';
import { cerrarAlerta, esCorreoValido, mostrarCargando, mostrarError, mostrarExito } from '../../utils/alertas';

export const RegisterPage = () => {
  const [identificacion, setIdentificacion] = useState('');
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [correo, setCorreo] = useState('');
  const [username, setUsername] = useState('');
  const [tipo, setTipo] = useState('');
  const [foto, setFoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const archivo = e.target.files[0];

    if (archivo) {
      setFoto(archivo);
      setPreview(URL.createObjectURL(archivo));
    } else {
      setFoto(null);
      setPreview(null);
    }
  };

  const limpiarFormulario = () => {
    setIdentificacion('');
    setNombres('');
    setApellidos('');
    setCorreo('');
    setUsername('');
    setTipo('');
    setFoto(null);
    setPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const datos = {
      identificacion: identificacion.trim(),
      nombres: nombres.trim(),
      apellidos: apellidos.trim(),
      correo: correo.trim(),
      username: username.trim(),
      tipo: tipo,
    };

    if (!datos.identificacion || !datos.nombres || !datos.apellidos || !datos.correo || !datos.username || !datos.tipo) {
      mostrarError('Todos los campos marcados con * son obligatorios.');
      return;
    }

    if (!esCorreoValido(datos.correo)) {
      mostrarError('El correo electrónico no tiene un formato válido.');
      return;
    }

    setLoading(true);
    mostrarCargando('Registrando usuario...');

    try {
      const respuesta = await registrarUsuarioService(datos, foto);
      cerrarAlerta();
      await mostrarExito('Usuario registrado', respuesta.mensaje);
      limpiarFormulario();
    } catch (err) {
      cerrarAlerta();
      let mensaje = 'Error al registrar el usuario.';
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
        <h4>Registro de Usuario</h4>
        <small className="opacity-75">Completa tus datos para crear tu cuenta</small>
      </div>

      <div className="auth-card__body">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Identificación *</label>
              <input
                type="text"
                className="form-control"
                value={identificacion}
                onChange={(e) => setIdentificacion(e.target.value)}
                placeholder="Ej. 1061222222"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Tipo de usuario *</label>
              <select className="form-select" value={tipo} onChange={(e) => setTipo(e.target.value)}>
                <option value="">Seleccione una opción</option>
                <option value="Aprendiz">Aprendiz</option>
                <option value="Instructor">Instructor</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Nombres *</label>
              <input
                type="text"
                className="form-control"
                value={nombres}
                onChange={(e) => setNombres(e.target.value)}
                placeholder="Ej. Karen Heidy"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Apellidos *</label>
              <input
                type="text"
                className="form-control"
                value={apellidos}
                onChange={(e) => setApellidos(e.target.value)}
                placeholder="Ej. Pérez García"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Correo electrónico *</label>
              <input
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="Ej. tu@correo.com"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Nombre de usuario *</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ej. kperez"
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-semibold">Foto de perfil (opcional)</label>
              <input type="file" accept="image/*" className="form-control" onChange={handleFileChange} />

              {preview && (
                <div className="mt-2 text-center">
                  <img src={preview} alt="Vista previa" className="rounded-circle border" width="80" height="80" />
                </div>
              )}
            </div>
          </div>

          <div className="alert alert-success border-0 small mt-3 mb-4">
            <i className="bi bi-envelope-at me-2"></i>
            La contraseña temporal se genera sola y se envía a tu correo.
          </div>

          <button type="submit" className="btn btn-sena w-100" disabled={loading}>
            {loading ? 'Registrando...' : 'Crear cuenta'}
          </button>
        </form>
      </div>

      <div className="auth-card__footer">
        ¿Ya tienes credenciales? <Link to="/login">Inicia sesión aquí</Link>
      </div>
    </div>
  );
};
