import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import GaleriaPage from "./pages/GaleriaPage";
import ArtistaPage from "./pages/ArtistaPage";
import ArtistaForm from "./components/ArtistaForm";
import ArtistaDetail from "./components/ArtistaDetail";

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<GaleriaPage />} />
          <Route path="/artistas" element={<ArtistaPage />} />
          <Route path="/artistas/crear" element={<ArtistaForm />} />
          <Route path="/artistas/:id" element={<ArtistaDetail />} />
          <Route path="*" element={<p>Ruta no encontrada</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;