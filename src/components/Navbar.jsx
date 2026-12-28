import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3 mb-4">
      <NavLink className="navbar-brand" to="/" end>
        Galería de Arte App
      </NavLink>

      <div className="navbar-nav">
        <NavLink className="nav-link" to="/" end>
          Galería
        </NavLink>
        <NavLink className="nav-link" to="/artistas" end>
          Artistas
        </NavLink>
        <NavLink className="nav-link" to="/artistas/crear">
          Crear Artista
        </NavLink>
        <NavLink className="nav-link" to="/exposiciones">
          Exposiciones
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
