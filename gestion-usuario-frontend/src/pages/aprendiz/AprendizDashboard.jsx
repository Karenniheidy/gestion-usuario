import { useAuth } from '../../context/useAuth';

export const AprendizDashboard = () => {
  const { usuario, token } = useAuth();
  const persona = usuario.persona;

  return (
    <div>
      <div className="saludo mb-4">
        <h3 className="mb-2">Bienvenido, {persona.nombres} {persona.apellidos}</h3>
        <p className="mb-0">Tu rol en la plataforma es <strong>{usuario.tipo}</strong>.</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono">
              <i className="bi bi-person-badge"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Tipo de usuario</p>
              <p className="tarjeta-stat__valor">{usuario.tipo}</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono azul">
              <i className="bi bi-at"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Usuario</p>
              <p className="tarjeta-stat__valor">{usuario.username}</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono">
              <i className="bi bi-shield-check"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Estado</p>
              <span className="badge bg-success">{usuario.estado}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tarjeta-seccion mb-4">
        <div className="tarjeta-seccion__titulo">Información de perfil</div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-muted">Correo</span>
            <span>{persona.correo}</span>
          </li>
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-muted">Identificación</span>
            <span>{persona.identificacion}</span>
          </li>
        </ul>
      </div>

      <div className="tarjeta-seccion">
        <div className="tarjeta-seccion__titulo">Sesión activa</div>
        <div className="p-3">
          <code className="token-caja">{token}</code>
        </div>
      </div>
    </div>
  );
};
