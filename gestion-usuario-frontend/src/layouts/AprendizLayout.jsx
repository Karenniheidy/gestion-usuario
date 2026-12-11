import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export const AprendizLayout = () => {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const persona = usuario.persona;

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-dark panel-navbar shadow-sm">
        <div className="container-fluid px-4">
          <Link className="navbar-brand fw-bold" to="/aprendiz">
            <i className="bi bi-person-badge me-2"></i>
            Portal Aprendiz
          </Link>

          <div className="d-flex align-items-center gap-3 text-white">
            <span className="small fw-semibold d-none d-md-inline">
              {persona.nombres} {persona.apellidos}
            </span>
            <button onClick={handleLogout} className="btn btn-outline-light btn-sm rounded-pill px-3">
              <i className="bi bi-box-arrow-right me-1"></i> Salir
            </button>
          </div>
        </div>
      </nav>

      <div className="container-fluid flex-grow-1 p-0">
        <div className="row g-0">
          <aside className="col-md-3 col-lg-2 panel-sidebar p-3">
            <p className="panel-sidebar__titulo">Menú aprendiz</p>

            <NavLink to="/aprendiz" end className="panel-link mb-1">
              <i className="bi bi-house-door"></i> Inicio
            </NavLink>
            <span className="panel-link inactivo mb-1">
              <i className="bi bi-journal-check"></i> Mis evidencias
            </span>
            <span className="panel-link inactivo">
              <i className="bi bi-calendar-event"></i> Horarios
            </span>
          </aside>

          <main className="col-md-9 col-lg-10 panel-contenido p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
