import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function ArtistaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [artista, setArtista] = useState(null);
  const [obras, setObras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorGeneral, setErrorGeneral] = useState("");

  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState("");
  const [biografia, setBiografia] = useState("");
  const [contacto, setContacto] = useState("");
  const [erroresForm, setErroresForm] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  async function cargarDatos() {
    setCargando(true);
    setErrorGeneral("");

    try {
      const [resArtista, resObras] = await Promise.all([
        api.get(`/artistas/${id}/`),
        api.get(`/obras/`, { params: { artista: id } }),
      ]);

      setArtista(resArtista.data);
      setObras(resObras.data);

      setNombre(resArtista.data.nombre || "");
      setBiografia(resArtista.data.biografia || "");
      setContacto(resArtista.data.contacto || "");
    } catch (err) {
      if (!err.response) {
        setErrorGeneral("Error de red. No se pudo conectar con la API.");
      } else if (err.response.status === 404) {
        setErrorGeneral("El artista solicitado no existe (404).");
      } else {
        setErrorGeneral("No se pudo cargar la información del artista.");
      }
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, [id]);

  async function handleGuardar(e) {
    e.preventDefault();
    setErroresForm({});
    setMensaje("");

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
    if (Object.keys(nuevosErrores).length > 0) {
      setErroresForm(nuevosErrores);
      return;
    }

    setGuardando(true);
    try {
      const res = await api.patch(`/artistas/${id}/`, {
        nombre: nombre.trim(),
        biografia: biografia.trim(),
        contacto: contacto.trim(),
      });

      setArtista(res.data);
      setEditando(false);
      setMensaje("Artista actualizado correctamente.");
    } catch (err) {
      if (!err.response) {
        setErroresForm({ general: "Error de red al actualizar." });
      } else if (err.response.status === 400 && err.response.data) {
        setErroresForm(err.response.data);
      } else if (err.response.status === 404) {
        setErroresForm({ general: "El artista ya no existe (404)." });
      } else {
        setErroresForm({ general: "No se pudo actualizar el artista." });
      }
    } finally {
      setGuardando(false);
    }
  }

  async function handleEliminar() {
    const confirmado = window.confirm(
      `¿Eliminar a "${artista.nombre}"? : también se eliminarán sus obras.`
    );
    if (!confirmado) return;

    try {
      await api.delete(`/artistas/${id}/`);
      navigate("/artistas");
    } catch (err) {
      if (!err.response) {
        setErrorGeneral("Error de red al eliminar el artista.");
      } else if (err.response.status === 404) {
        setErrorGeneral("El artista seleccionado no existe.");
      } else {
        setErrorGeneral("No se pudo eliminar el artista.");
      }
    }
  }

  if (cargando) return <p>Cargando perfil del artista...</p>;
  if (errorGeneral) {
    return (
      <div>
        <p className="text-danger">{errorGeneral}</p>
        <Link to="/artistas" className="btn btn-secondary">
          Volver a Artistas
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/artistas" className="btn btn-link ps-0 mb-3">
        ← Volver a Artistas
      </Link>

      {mensaje && <div className="alert alert-success">{mensaje}</div>}

      <div className="card mb-4">
        <div className="card-body">
          {!editando ? (
            <>
              <div className="d-flex justify-content-between align-items-start gap-3">
                <div>
                  <h2>{artista.nombre}</h2>
                  <p>
                    <strong>Biografía:</strong>{" "}
                    {artista.biografia || "No registrada"}
                  </p>
                  <p>
                    <strong>Contacto:</strong>{" "}
                    {artista.contacto || "No registrado"}
                  </p>
                </div>
                {artista.imagen && (
                  <img
                    src={artista.imagen}
                    alt={artista.nombre}
                    style={{
                      maxHeight: "400px",
                      objectFit: "cover",
                    }}
                  />
                )}
              </div>

              <div className="d-flex gap-2 mt-3">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setEditando(true)}
                >
                  Editar artista
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleEliminar}
                >
                  Eliminar artista
                </button>
              </div>
            </>
          ) : (
            <form onSubmit={handleGuardar}>
              <h3>Editar Artista</h3>

              {erroresForm.general && (
                <p className="text-danger">{erroresForm.general}</p>
              )}

              <div className="mb-3">
                <label className="form-label">Nombre *</label>
                <input
                  type="text"
                  className="form-control"
                  value={nombre}
                  maxLength={100}
                  onChange={(e) => setNombre(e.target.value)}
                />
                {erroresForm.nombre && (
                  <small className="text-danger">{erroresForm.nombre[0]}</small>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Biografía</label>
                <textarea
                  className="form-control"
                  value={biografia}
                  onChange={(e) => setBiografia(e.target.value)}
                />
                {erroresForm.biografia && (
                  <small className="text-danger">
                    {erroresForm.biografia[0]}
                  </small>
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
                {erroresForm.contacto && (
                  <small className="text-danger">
                    {erroresForm.contacto[0]}
                  </small>
                )}
              </div>

              <div className="d-flex gap-2">
                <button
                  type="submit"
                  className="btn btn-success"
                  disabled={guardando}
                >
                  {guardando ? "Guardando..." : "Guardar cambios"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditando(false);
                    setErroresForm({});
                  }}
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <h3>Obras de {artista.nombre}</h3>
      {obras.length === 0 ? (
        <p>Este artista aún no tiene obras registradas.</p>
      ) : (
        <div className="row">
          {obras.map((obra) => (
            <div className="col-md-4 mb-3" key={obra.id}>
              <div className="card h-100">
                {obra.imagen && (
                  <img
                    src={obra.imagen}
                    alt={obra.titulo}
                    className="card-img-top"
                    style={{ height: "160px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body">
                  <h4 className="card-title h5">{obra.titulo}</h4>
                  <p className="card-text">
                    <strong>Categoría:</strong>{" "}
                    {obra.categoria ? obra.categoria.nombre : "Sin categoría"}
                  </p>
                  <Link
                    to={`/obras/${obra.id}`}
                    className="btn btn-outline-primary btn-sm"
                  >
                    Ver obra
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

export default ArtistaDetail;