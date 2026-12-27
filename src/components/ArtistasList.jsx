import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ArtistasList() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  async function cargarArtistas() {
    setCargando(true);
    setError("");

    try {
      const response = await api.get("/artistas/");
      setArtistas(response.data);
    } catch (err) {
      console.log(err.response?.status);
      console.log(err.response?.data);

      if (!err.response) {
        setError("Error de red. No se pudo conectar con la API.");
      } else if (err.response.status === 404) {
        setError("No se encontró el listado de artistas (404).");
      } else {
        setError("No se pudieron cargar los artistas.");
      }
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarArtistas();
  }, []);

  if (cargando) {
    return <p>Cargando Artistas...</p>;
  }

  if (error) {
    return <p className="text-danger">{error}</p>;
  }

  return (
    <div>
      <h2 className="mb-4">Listado de Artistas</h2>

      {artistas.length === 0 ? (
        <p>No se encuentran artistas registrados</p>
      ) : (
        <div className="row">
          {artistas.map((artista) => (
            <div className="col-md-4 mb-4" key={artista.id}>
              <div className="card h-100">
                {artista.imagen && (
                  <img
                    src={artista.imagen}
                    alt={artista.nombre}
                    className="card-img-top"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body">
                  <h3 className="card-title">{artista.nombre}</h3>
                  <p className="card-text">
                    <strong>Biografía:</strong>{" "}
                    {artista.biografia || "No registrada"}
                    <br />
                    <strong>Contacto:</strong>{" "}
                    {artista.contacto || "No registrado"}
                  </p>

                  <Link
                    className="btn btn-primary"
                    to={`/artistas/${artista.id}`}
                  >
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

export default ArtistasList;
