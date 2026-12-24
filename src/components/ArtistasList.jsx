import { useState } from "react";

function ArtistasList() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("")

  async function cargarArtistas() {
    setCargando(true);
    setError("");
  }

  return (
    <div>
      <h2 className="mb-4">Listado de Artistas</h2>

      {artistas.lenght === 0 ? (
        <p>No se encuentran artistas registrados</p>
      ) : (
        <div className="row">
          {artistas.map((artista) => (
            <div className="col-md-4 mb-4" key={artista.id}>
              <div className="card h-100">
                <div className="card-body">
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