import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <NavLink className="navbar-brand" to="/" end>
        Galería de Arte
      </NavLink>

      <div className="navbar-nav">
        <NavLink className="nav-link" to="/" end>
          Artistas
        </NavLink>

        <NavLink className="nav-link" to="/artistas/crear">
          Crear Artista
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
