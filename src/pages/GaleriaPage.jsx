import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function GaleriaPage() {
  const [obras, setObras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarObras() {
      setCargando(true);
      setError("");
      try {
        const res = await api.get("/obras/");
        setObras(res.data);
      } catch (err) {
        if (!err.response) setError("Error de conexión al cargar obras.");
        else if (err.response.status === 404) setError("No se encontraron obras disponibles.");
        else setError("No se pudieron cargar las obras.");
      } finally {
        setCargando(false);
      }
    }
    cargarObras();
  }, []);

  if (cargando) return <p>Cargando galería...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <h1 className="mb-4">Galería de Obras</h1>
      {obras.length === 0 ? (
        <p>No hay obras registradas.</p>
      ) : (
        <div className="row">
          {obras.map((obra) => (
            <div className="col-md-4 mb-4" key={obra.id}>
              <div className="card h-100">
                {obra.imagen && (
                  <img
                    src={obra.imagen}
                    alt={obra.titulo}
                    className="card-img-top"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body">
                  <h2 className="card-title h5">{obra.titulo}</h2>
                  <p className="card-text">
                    <strong>Artista:</strong> {obra.artista_nombre || obra.artista?.nombre || obra.artista}
                    <br />
                    <strong>Categoría:</strong>{" "}
                    {obra.categoria_nombre || obra.categoria?.nombre || "Sin categoría"}
                  </p>
                  <Link to={`/obras/${obra.id}`} className="btn btn-primary btn-sm">
                    Ver detalle
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GaleriaPage;