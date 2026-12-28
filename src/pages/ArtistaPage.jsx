import { Link } from "react-router-dom";
import ArtistasList from "../components/ArtistasList";

function ArtistaPage() {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="mb-0">Gestión de Artistas</h1>
        <Link to="/artistas/crear" className="btn btn-primary">
          + Crear Artista
        </Link>
      </div>
      <ArtistasList />
    </div>
  );
}

export default ArtistaPage;