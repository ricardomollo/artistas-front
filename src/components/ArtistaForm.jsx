import { useState } from "react";
import api from "../services/api";

function ArtistaForm({ onArtistaCreado }) {
  const [nombre, setNombre] = useState("");
  const [biografia, setBiografia] = useState("");
  const [contacto, setContacto] = useState("");
  const [imagen, setImagen] = useState(null);

  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  function validarFront() {
    const nuevosErrores = {};

    if (!nombre.trim()) {
      nuevosErrores.nombre = ["El nombre es obligatorio."];
    }

    if (contacto.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contacto.trim())) {
        nuevosErrores.contacto = ["Ingresa un correo electrónico válido."];
      }
    }

    return nuevosErrores;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrores({});
    setMensaje("");

    const erroresFront = validarFront();
    if (Object.keys(erroresFront).length > 0) {
      setErrores(erroresFront);
      return;
    }

    setEnviando(true);

    try {
      let payload;

      if (imagen) {
        payload = new FormData();
        payload.append("nombre", nombre.trim());
        if (biografia.trim()) payload.append("biografia", biografia.trim());
        if (contacto.trim()) payload.append("contacto", contacto.trim());
        payload.append("imagen", imagen);
      } else {
        payload = {
          nombre: nombre.trim(),
          biografia: biografia.trim(),
          contacto: contacto.trim(),
        };
      }

      const response = await api.post("/artistas/", payload);

      setMensaje(`Artista "${response.data.nombre}" creado.`);
      setNombre("");
      setBiografia("");
      setContacto("");
      setImagen(null);

      if (onArtistaCreado) onArtistaCreado(response.data);
    } catch (err) {
      if (!err.response) {
        setErrores({ general: "Error de red. No se pudo conectar con la API." });
      } else if (err.response.status === 400 && err.response.data) {
        setErrores(err.response.data);
      } else if (err.response.status === 404) {
        setErrores({ general: "No se encontró el recurso solicitado." });
      } else {
        setErrores({ general: "No se pudo crear el artista, revise su conexión e inténtelo nuevamente." });
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card card-body mb-4">
      <h2 className="h4 mb-3">Crear Artista</h2>

      {errores.general && (
        <div className="alert alert-danger">{errores.general}</div>
      )}
      {mensaje && <div className="alert alert-success">{mensaje}</div>}

      <div className="mb-3">
        <label className="form-label">Nombre *</label>
        <input
          type="text"
          className="form-control"
          maxLength={100}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        {errores.nombre && (
          <div className="text-danger small mt-1">{errores.nombre[0]}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Biografía</label>
        <textarea
          className="form-control"
          rows="2"
          value={biografia}
          onChange={(e) => setBiografia(e.target.value)}
        />
        {errores.biografia && (
          <div className="text-danger small mt-1">{errores.biografia[0]}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Contacto (correo)</label>
        <input
          type="email"
          className="form-control"
          value={contacto}
          onChange={(e) => setContacto(e.target.value)}
        />
        {errores.contacto && (
          <div className="text-danger small mt-1">{errores.contacto[0]}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Imagen (opcional)</label>
        <input
          type="file"
          accept="image/*"
          className="form-control"
          onChange={(e) => setImagen(e.target.files?.[0] ?? null)}
        />
        {errores.imagen && (
          <div className="text-danger small mt-1">{errores.imagen[0]}</div>
        )}
      </div>

      <button type="submit" className="btn btn-primary" disabled={enviando}>
        {enviando ? "Guardando..." : "Crear artista"}
      </button>
    </form>
  );
}

export default ArtistaForm;