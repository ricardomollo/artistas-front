import { useState } from "react";

function ArtistasList() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState([]);

  return (
    <div>
      <h2>Listado de obras</h2>
    </div>
  );
}
