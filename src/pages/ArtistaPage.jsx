import { useState } from "react";
import ArtistasList from "../components/ArtistasList";

function ArtistaPage() {
  const [recargar, setRecargar] = useState(0);

  return (
    <main>
      <h1>Gestión de Artistas</h1>
      <ArtistasList key={recargar} />
    </main>
  );
}

export default ArtistaPage;