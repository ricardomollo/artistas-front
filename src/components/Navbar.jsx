import { NavLink } from "react-router-dom";

function Navbar() {
    return(
        <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
            <NavLink className="navbar-brand" to="/" end>
                Galería de Arte
            </NavLink>

            <div className="navbar-nav">
                <NavLink className="nav-link" to="/" end>
                    Lista de Obras
                </NavLink>

            </div>
        </nav>
    );
}

export default Navbar;