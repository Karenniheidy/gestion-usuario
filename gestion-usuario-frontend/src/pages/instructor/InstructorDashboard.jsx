import { useAuth } from '../../context/useAuth';

export const InstructorDashboard = () => {
  const { usuario, token } = useAuth();
  const persona = usuario.persona;

  return (
    <div>
      <div className="saludo mb-4">
        <h3 className="mb-2">Panel de control</h3>
        <p className="mb-0">Bienvenido, Prof. {persona.nombres} {persona.apellidos}.</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="tarjeta-stat">
            <div className="tarjeta-stat__icono azul">
              <i className="bi bi-person-workspace"></i>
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
              <i className="bi bi-envelope"></i>
            </div>
            <div>
              <p className="tarjeta-stat__etiqueta">Correo</p>
              <p className="tarjeta-stat__valor">{persona.correo}</p>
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

      <div className="tarjeta-seccion">
        <div className="tarjeta-seccion__titulo">Sesión activa</div>
        <div className="p-3">
          <code className="token-caja">{token}</code>
        </div>
      </div>
    </div>
  );
};
