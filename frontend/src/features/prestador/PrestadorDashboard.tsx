
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

interface Establecimiento {
  id: number;
  nombre: string;
  direccion: string;
  estado: boolean;
}

interface Servicio {
  id: number;
  nombre: string;
  descripcion?: string;
  precio_referencial?: number | string;
  estado: boolean;
}

interface Categoria {
  id: number;
  nombre: string;
}

export default function PrestadorDashboard() {
  const navigate = useNavigate();

  const [establecimientos, setEstablecimientos] =
    useState<Establecimiento[]>([]);
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const [establecimientoId, setEstablecimientoId] = useState("");
  const [categoriaId, setCategoriaId] = useState("");
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const respuesta = await api.get(
          "/establecimientos/mis-establecimientos"
        );

        const lista: Establecimiento[] = respuesta.data.datos ?? [];
        setEstablecimientos(lista);

        const respuestasServicios = await Promise.all(
          lista.map((establecimiento) =>
            api.get(
              `/servicios-turisticos/mis-servicios/${establecimiento.id}`
            )
          )
        );

        setServicios(
          respuestasServicios.flatMap(
            (respuesta) => respuesta.data.datos ?? []
          )
        );
      } catch (err: any) {
        setError(
          err.response?.data?.mensaje ??
            "No se pudieron cargar tus establecimientos."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  const abrirFormulario = async () => {
    setError("");
    setMostrarFormulario(true);

    try {
      const respuesta = await api.get("/categorias-servicio");
      setCategorias(respuesta.data.datos ?? []);
    } catch (err: any) {
      setError(
        err.response?.data?.mensaje ??
          "No se pudieron cargar las categorías de servicios."
      );
    }
  };

  const registrarServicio = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!establecimientoId || !categoriaId || !nombre.trim()) {
      setError("Completa el establecimiento, la categoría y el nombre.");
      return;
    }

    if (precio.trim() && (!Number.isFinite(Number(precio)) || Number(precio) < 0)) {
      setError("Ingresa un precio válido mayor o igual a cero.");
      return;
    }

    try {
      setGuardando(true);

      const respuesta = await api.post("/servicios-turisticos", {
        establecimiento_id: Number(establecimientoId),
        categoria_id: Number(categoriaId),
        nombre: nombre.trim(),
        descripcion: descripcion.trim(),
        precio_referencial: precio.trim() ? Number(precio) : undefined,
      });

      const nuevoServicio: Servicio = respuesta.data.datos;

      if (nuevoServicio) {
        setServicios((actuales) => [...actuales, nuevoServicio]);
      }

      setNombre("");
      setDescripcion("");
      setPrecio("");
      setEstablecimientoId("");
      setCategoriaId("");
      setMostrarFormulario(false);

      alert("Servicio registrado correctamente.");
    } catch (err: any) {
      setError(
        err.response?.data?.mensaje ??
          "No se pudo registrar el servicio."
      );
    } finally {
      setGuardando(false);
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (cargando) {
    return (
      <p style={{ padding: 30, color: "#000" }}>
        Cargando tu panel...
      </p>
    );
  }

  return (
    <main style={estilos.contenedor}>
      <header style={estilos.header}>
        <div>
          <h1>Panel del prestador</h1>
          <p>Administra tus negocios turísticos</p>
        </div>

        <button style={estilos.botonSecundario} onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </header>

      {error && <p style={estilos.error}>{error}</p>}

      <section style={estilos.tarjetas}>
        <article style={estilos.tarjeta}>
          <p>Mis establecimientos</p>
          <strong>{establecimientos.length}</strong>
        </article>

        <article style={estilos.tarjeta}>
          <p>Mis servicios</p>
          <strong>{servicios.length}</strong>
        </article>
      </section>

      <section style={estilos.seccion}>
        <h2>Mis establecimientos</h2>

        {establecimientos.map((item) => (
          <article key={item.id} style={estilos.item}>
            <div>
              <strong>{item.nombre}</strong>
              <p>{item.direccion}</p>
            </div>

            <span>{item.estado ? "Activo" : "Inactivo"}</span>
          </article>
        ))}

        {establecimientos.length === 0 && (
          <p>Aún no tienes establecimientos registrados.</p>
        )}
      </section>

      <section style={estilos.seccion}>
        <h2>Mis servicios turísticos</h2>

        <div style={estilos.contenedorBoton}>
          <button
            style={estilos.botonAgregar}
            onClick={abrirFormulario}
            disabled={establecimientos.length === 0}
          >
            + Agregar servicio
          </button>
        </div>

        {mostrarFormulario && (
          <form style={estilos.formulario} onSubmit={registrarServicio}>
            <h3>Registrar nuevo servicio</h3>

            <label>Establecimiento</label>
            <select
              style={estilos.input}
              value={establecimientoId}
              onChange={(e) => setEstablecimientoId(e.target.value)}
              required
            >
              <option value="">Selecciona un establecimiento</option>
              {establecimientos
                .filter((item) => item.estado)
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nombre}
                  </option>
                ))}
            </select>

            <label>Categoría del servicio</label>
            <select
              style={estilos.input}
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              required
            >
              <option value="">Selecciona una categoría</option>
              {categorias.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.nombre}
                </option>
              ))}
            </select>

            {categorias.length === 0 && (
              <p style={estilos.ayuda}>
                No hay categorías disponibles. Verifica el módulo de categorías.
              </p>
            )}

            <label>Nombre del servicio</label>
            <input
              style={estilos.input}
              type="text"
              placeholder="Ej. Tour guiado por Huamanga"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <label>Descripción</label>
            <textarea
              style={estilos.textarea}
              placeholder="Describe las características del servicio..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              rows={4}
            />

            <label>Precio referencial (S/)</label>
            <input
              style={estilos.input}
              type="number"
              min="0"
              step="0.01"
              placeholder="Ej. 50.00"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />

            <div style={estilos.botonesFormulario}>
              <button
                type="submit"
                style={estilos.botonAgregar}
                disabled={guardando || categorias.length === 0}
              >
                {guardando ? "Guardando..." : "Guardar servicio"}
              </button>

              <button
                type="button"
                style={estilos.botonCancelar}
                onClick={() => setMostrarFormulario(false)}
                disabled={guardando}
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        {servicios.map((item) => (
          <article key={item.id} style={estilos.item}>
            <div>
              <strong>{item.nombre}</strong>
              {item.descripcion && <p>{item.descripcion}</p>}
            </div>

            <span>
              {item.precio_referencial != null
                ? `S/ ${item.precio_referencial}`
                : "Sin precio"}
            </span>
          </article>
        ))}

        {servicios.length === 0 && (
          <p>Aún no tienes servicios registrados.</p>
        )}
      </section>
    </main>
  );
}

const estilos: Record<string, React.CSSProperties> = {
  contenedor: {
    minHeight: "100vh",
    padding: "35px",
    background: "#f4f6f8",
    color: "#000000",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 15,
    marginBottom: 30,
    color: "#000000",
  },
  botonSecundario: {
    padding: "12px 20px",
    border: "1px solid #000",
    borderRadius: 8,
    background: "#fff",
    color: "#000",
    cursor: "pointer",
  },
  tarjetas: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 18,
  },
  tarjeta: {
    background: "#fff",
    color: "#000",
    padding: 22,
    borderRadius: 12,
    border: "1px solid #e5e7eb",
  },
  seccion: {
    marginTop: 30,
    padding: 22,
    background: "#fff",
    color: "#000",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
  },
  contenedorBoton: {
    display: "flex",
    justifyContent: "center",
    margin: "25px 0",
  },
  botonAgregar: {
    padding: "13px 25px",
    border: "1px solid #000",
    borderRadius: 8,
    background: "#f0f0f0",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
  },
  botonCancelar: {
    padding: "13px 25px",
    border: "1px solid #000",
    borderRadius: 8,
    background: "#fff",
    color: "#000",
    cursor: "pointer",
  },
  formulario: {
    maxWidth: 650,
    margin: "20px auto 30px",
    padding: 25,
    border: "1px solid #d1d5db",
    borderRadius: 12,
    background: "#fafafa",
    color: "#000",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  input: {
    width: "100%",
    padding: 12,
    border: "1px solid #999",
    borderRadius: 7,
    background: "#fff",
    color: "#000",
    fontSize: 15,
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: 12,
    border: "1px solid #999",
    borderRadius: 7,
    background: "#fff",
    color: "#000",
    fontSize: 15,
    resize: "vertical",
    boxSizing: "border-box",
  },
  botonesFormulario: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 12,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 15,
    padding: 15,
    marginTop: 10,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    color: "#000",
  },
  error: {
    padding: 12,
    background: "#fff0f0",
    border: "1px solid #e0aaaa",
    borderRadius: 8,
    color: "#000",
  },
  ayuda: {
    color: "#000",
    fontSize: 13,
  },
};
