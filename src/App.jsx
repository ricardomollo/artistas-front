import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ArtistaPage from './pages/ArtistaPage';

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<ArtistaPage />} />
          <Route path="/artistas" element={<ArtistaPage />} />
          <Route path="/artistas/:id" element={<ArtistaPage />} />
          <Route path="*" element={<p>Ruta no encontrada</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
