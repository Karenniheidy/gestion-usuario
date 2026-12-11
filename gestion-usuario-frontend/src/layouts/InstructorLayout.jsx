import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export const InstructorLayout = () => {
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
          <Link className="navbar-brand fw-bold" to="/instructor">
            <i className="bi bi-easel2-fill me-2"></i>
            Portal Instructor
          </Link>

          <div className="d-flex align-items-center gap-3 text-white">
            <span className="small fw-semibold d-none d-md-inline">
              Prof. {persona.nombres} {persona.apellidos}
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
            <p className="panel-sidebar__titulo">Panel instructor</p>

            <NavLink to="/instructor" end className="panel-link mb-1">
              <i className="bi bi-speedometer2"></i> Dashboard
            </NavLink>
            <span className="panel-link inactivo mb-1">
              <i className="bi bi-people-fill"></i> Gestión de fichas
            </span>
            <span className="panel-link inactivo">
              <i className="bi bi-clipboard-data"></i> Aprendices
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
