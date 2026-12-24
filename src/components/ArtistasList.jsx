import { useState } from "react";

function ArtistasList() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState([]);

  return (
    <div>
      <h2 className="mb-4">Listado de Artistas</h2>
    </div>
  );
}
