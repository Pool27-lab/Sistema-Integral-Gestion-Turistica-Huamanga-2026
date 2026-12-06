
import { useEffect, useMemo, useState } from "react";
import type { FormEvent, CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  BriefcaseBusiness,
  LogOut,
  Plus,
  Search,
  RefreshCw,
  X,
  MapPin,
  UserPlus,
  Hotel,
  Wrench,
  CheckCircle2,
  AlertCircle,
  Menu,
} from "lucide-react";
import api from "../../services/api";

interface Usuario {
  id: number;
  nombres: string;
  apellidos: string;
  correo: string;
  rol_nombre: string;
  estado: boolean;
}

interface Establecimiento {
  id: number;
  nombre: string;
  direccion: string;
  telefono?: string;
  correo?: string;
  estado: boolean;
  estado_publicacion?: string;
}

interface Servicio {
  id: number;
  establecimiento_id?: number;
  nombre: string;
  establecimiento?: string;
  precio_referencial?: number;
  estado: boolean;
}

interface Categoria {
  id: number;
  nombre: string;
}

type Vista = "inicio" | "usuarios" | "establecimientos" | "servicios";
type Modal = "prestador" | "establecimiento" | "servicio" | null;

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [establecimientos, setEstablecimientos] = useState<Establecimiento[]>([]);
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [categoriasEstablecimiento, setCategoriasEstablecimiento] = useState<Categoria[]>([]);
  const [categoriasServicio, setCategoriasServicio] = useState<Categoria[]>([]);

  const [vista, setVista] = useState<Vista>("inicio");
  const [modal, setModal] = useState<Modal>(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [menuMovil, setMenuMovil] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [datosFormulario, setDatosFormulario] = useState<Record<string, string>>({});

  const cargarDatos = async () => {
    setCargando(true);
    setError("");

    try {
      const [u, e, s] = await Promise.all([
        api.get("/usuarios"),
        api.get("/establecimientos"),
        api.get("/servicios-turisticos"),
      ]);

      setUsuarios(u.data.datos ?? []);
      setEstablecimientos(e.data.datos ?? []);
      setServicios(s.data.datos ?? []);

      const [ce, cs] = await Promise.allSettled([
        api.get("/categorias-establecimiento"),
        api.get("/categorias-servicio"),
      ]);

      if (ce.status === "fulfilled") {
        setCategoriasEstablecimiento(ce.value.data.datos ?? []);
      }

      if (cs.status === "fulfilled") {
        setCategoriasServicio(cs.value.data.datos ?? []);
      }
    } catch (err) {
      const apiError = err as {
        response?: { data?: { mensaje?: string } };
      };
      setError(
        apiError.response?.data?.mensaje ??
        "No se pudieron cargar los datos del administrador."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarDatos();
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const abrirModal = (tipo: Modal) => {
    setError("");
    setMensaje("");
    setDatosFormulario({});
    setModal(tipo);
  };

  const cerrarModal = () => {
    if (guardando) return;
    setModal(null);
    setDatosFormulario({});
  };

  const cambiarCampo = (campo: string, valor: string) => {
    setDatosFormulario((actual) => ({
      ...actual,
      [campo]: valor,
    }));
  };

  const registrarDatos = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setGuardando(true);
    setError("");
    setMensaje("");

    try {
      if (modal === "prestador") {
        await api.post("/usuarios/prestadores", {
          nombres: datosFormulario.nombres,
          apellidos: datosFormulario.apellidos,
          correo: datosFormulario.correo,
          password: datosFormulario.password,
          razon_social: datosFormulario.razon_social,
          telefono: datosFormulario.telefono,
          direccion: datosFormulario.direccion,
        });
      }

      if (modal === "establecimiento") {
        await api.post("/establecimientos/admin", {
          prestador_usuario_id: Number(datosFormulario.prestador_usuario_id),
          categoria_id: Number(datosFormulario.categoria_id),
          nombre: datosFormulario.nombre,
          descripcion: datosFormulario.descripcion,
          direccion: datosFormulario.direccion,
          telefono: datosFormulario.telefono,
          correo: datosFormulario.correo,
        });
      }

      if (modal === "servicio") {
        await api.post("/servicios-turisticos/admin", {
          establecimiento_id: Number(datosFormulario.establecimiento_id),
          categoria_id: Number(datosFormulario.categoria_id),
          nombre: datosFormulario.nombre,
          descripcion: datosFormulario.descripcion,
          precio_referencial:
            datosFormulario.precio_referencial === ""
              ? null
              : Number(datosFormulario.precio_referencial),
        });
      }

      setMensaje("Registro realizado correctamente.");
      setModal(null);
      setDatosFormulario({});
      await cargarDatos();
    } catch (err) {
      const apiError = err as {
        response?: { data?: { mensaje?: string } };
      };
      setError(
        apiError.response?.data?.mensaje ??
        "No se pudo completar el registro. Verifica los datos."
      );
    } finally {
      setGuardando(false);
    }
  };

  const prestadores = usuarios.filter(
    (u) => u.rol_nombre?.toUpperCase() === "PRESTADOR" && u.estado
  );

  const usuariosFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase();
    return usuarios.filter((u) =>
      `${u.nombres} ${u.apellidos} ${u.correo} ${u.rol_nombre}`
        .toLowerCase()
        .includes(texto)
    );
  }, [usuarios, busqueda]);

  const establecimientosFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase();
    return establecimientos.filter((e) =>
      `${e.nombre} ${e.direccion}`.toLowerCase().includes(texto)
    );
  }, [establecimientos, busqueda]);

  const serviciosFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase();
    return servicios.filter((s) =>
      `${s.nombre} ${s.establecimiento ?? ""}`.toLowerCase().includes(texto)
    );
  }, [servicios, busqueda]);

  const cambiarVista = (nuevaVista: Vista) => {
    setVista(nuevaVista);
    setBusqueda("");
    setMenuMovil(false);
    setError("");
  };

  const titulos: Record<Vista, string> = {
    inicio: "Panel principal",
    usuarios: "Usuarios registrados",
    establecimientos: "Establecimientos",
    servicios: "Servicios turísticos",
  };

  return (
    <div style={estilos.aplicacion}>
      <aside style={{
        ...estilos.sidebar,
        ...(menuMovil ? estilos.sidebarMovil : {}),
      }}>
        <div style={estilos.logo}>
          <div style={estilos.logoIcono}>
            <MapPin size={25} />
          </div>
          <div>
            <strong>HUAMANGA</strong>
            <span style={estilos.logoSubtitulo}>GESTION TURISTICA</span>
          </div>
          <button
            style={estilos.cerrarMenuMovil}
            onClick={() => setMenuMovil(false)}
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>

        <div style={estilos.separadorMenu} />
        <p style={estilos.menuTitulo}>MENU PRINCIPAL</p>

        <nav style={estilos.navegacion}>
          <BotonMenu icono={<LayoutDashboard size={19} />} texto="Panel principal"
            activo={vista === "inicio"} onClick={() => cambiarVista("inicio")} />
          <BotonMenu icono={<Users size={19} />} texto="Usuarios"
            activo={vista === "usuarios"} onClick={() => cambiarVista("usuarios")} />
          <BotonMenu icono={<Building2 size={19} />} texto="Establecimientos"
            activo={vista === "establecimientos"} onClick={() => cambiarVista("establecimientos")} />
          <BotonMenu icono={<BriefcaseBusiness size={19} />} texto="Servicios turísticos"
            activo={vista === "servicios"} onClick={() => cambiarVista("servicios")} />
        </nav>

        <div style={estilos.sidebarInferior}>
          <div style={estilos.adminIdentidad}>
            <div style={estilos.avatarAdmin}>A</div>
            <div>
              <strong>Administrador</strong>
              <span style={estilos.logoSubtitulo}>Acceso total</span>
            </div>
          </div>
          <button style={estilos.botonSalir} onClick={cerrarSesion}>
            <LogOut size={18} /> Cerrar sesión
          </button>
        </div>
      </aside>

      <main style={estilos.contenido}>
        <header style={estilos.encabezado}>
          <div style={estilos.encabezadoIzquierdo}>
            <button
              style={estilos.botonMenuMovil}
              onClick={() => setMenuMovil(true)}
              aria-label="Abrir menú"
            >
              <Menu size={23} />
            </button>
            <div>
              <span style={estilos.migas}>SISTEMA / ADMINISTRACION</span>
              <h1 style={estilos.titulo}>{titulos[vista]}</h1>
              <p style={estilos.subtitulo}>
                Sistema Integral de Gestión Turística de Huamanga
              </p>
            </div>
          </div>

          <button style={estilos.botonActualizar} onClick={() => void cargarDatos()} disabled={cargando}>
            <RefreshCw size={17} /> Actualizar
          </button>
        </header>

        {error && (
          <div style={estilos.alertaError}>
            <AlertCircle size={19} /> {error}
          </div>
        )}

        {mensaje && (
          <div style={estilos.alertaExito}>
            <CheckCircle2 size={19} /> {mensaje}
          </div>
        )}

        {cargando ? (
          <div style={estilos.cargando}>
            <RefreshCw size={28} />
            <p>Cargando información del sistema...</p>
          </div>
        ) : (
          <>
            <section style={estilos.estadisticas}>
              <TarjetaEstadistica titulo="Usuarios registrados" cantidad={usuarios.length}
                descripcion="Cuentas del sistema" icono={<Users size={24} />} fondo="#e8efff" />
              <TarjetaEstadistica titulo="Establecimientos" cantidad={establecimientos.length}
                descripcion="Negocios turísticos" icono={<Building2 size={24} />} fondo="#e6f6ed" />
              <TarjetaEstadistica titulo="Servicios turísticos" cantidad={servicios.length}
                descripcion="Servicios registrados" icono={<BriefcaseBusiness size={24} />} fondo="#fff2df" />
              <TarjetaEstadistica titulo="Prestadores activos" cantidad={prestadores.length}
                descripcion="Cuentas habilitadas" icono={<CheckCircle2 size={24} />} fondo="#f1eaff" />
            </section>

            {vista === "inicio" && (
              <>
                <section style={estilos.seccion}>
                  <div style={estilos.seccionEncabezado}>
                    <div>
                      <h2 style={estilos.subtituloSeccion}>Accesos rápidos</h2>
                      <p style={estilos.descripcionSeccion}>
                        Administra la información turística de Huamanga.
                      </p>
                    </div>
                  </div>

                  <div style={estilos.accesos}>
                    <AccesoRapido icono={<UserPlus size={25} />}
                      titulo="Registrar prestador"
                      descripcion="Crear una cuenta para un nuevo prestador."
                      color="#e8efff" onClick={() => abrirModal("prestador")} />
                    <AccesoRapido icono={<Hotel size={25} />}
                      titulo="Nuevo establecimiento"
                      descripcion="Registrar un negocio y asignar su prestador."
                      color="#e6f6ed" onClick={() => abrirModal("establecimiento")} />
                    <AccesoRapido icono={<Wrench size={25} />}
                      titulo="Nuevo servicio"
                      descripcion="Agregar un servicio a un establecimiento."
                      color="#fff2df" onClick={() => abrirModal("servicio")} />
                  </div>
                </section>

                <section style={estilos.dosColumnas}>
                  <div style={estilos.seccion}>
                    <div style={estilos.seccionEncabezado}>
                      <h2 style={estilos.subtituloSeccion}>Usuarios recientes</h2>
                      <button style={estilos.enlace} onClick={() => cambiarVista("usuarios")}>Ver todos</button>
                    </div>
                    {usuarios.slice(0, 5).map((u) => (
                      <div key={u.id} style={estilos.filaReciente}>
                        <div style={estilos.avatarPequeno}>{u.nombres?.charAt(0)?.toUpperCase() ?? "U"}</div>
                        <div style={{ flex: 1 }}>
                          <strong>{u.nombres} {u.apellidos}</strong>
                          <p style={estilos.textoSecundario}>{u.correo}</p>
                        </div>
                        <Estado estado={u.estado} />
                      </div>
                    ))}
                    {usuarios.length === 0 && <p style={estilos.vacio}>No hay usuarios registrados.</p>}
                  </div>

                  <div style={estilos.seccion}>
                    <div style={estilos.seccionEncabezado}>
                      <h2 style={estilos.subtituloSeccion}>Establecimientos recientes</h2>
                      <button style={estilos.enlace} onClick={() => cambiarVista("establecimientos")}>Ver todos</button>
                    </div>
                    {establecimientos.slice(0, 5).map((e) => (
                      <div key={e.id} style={estilos.filaReciente}>
                        <div style={estilos.avatarPequenoVerde}><Building2 size={18} /></div>
                        <div style={{ flex: 1 }}>
                          <strong>{e.nombre}</strong>
                          <p style={estilos.textoSecundario}>{e.direccion}</p>
                        </div>
                        <Estado estado={e.estado} />
                      </div>
                    ))}
                    {establecimientos.length === 0 && <p style={estilos.vacio}>No hay establecimientos registrados.</p>}
                  </div>
                </section>
              </>
            )}

            {vista === "usuarios" && (
              <section style={estilos.seccion}>
                <EncabezadoTabla titulo="Gestión de usuarios"
                  descripcion="Consulta las cuentas y los roles registrados."
                  boton="Registrar prestador" onClick={() => abrirModal("prestador")} />
                <Buscador valor={busqueda} cambiar={setBusqueda} placeholder="Buscar por nombre, correo o rol..." />
                <div style={estilos.tablaContenedor}>
                  <table style={estilos.tabla}>
                    <thead><tr><th>ID</th><th>Usuario</th><th>Correo electrónico</th><th>Rol</th><th>Estado</th></tr></thead>
                    <tbody>
                      {usuariosFiltrados.map((u) => (
                        <tr key={u.id}>
                          <td>#{u.id}</td>
                          <td><strong>{u.nombres} {u.apellidos}</strong></td>
                          <td>{u.correo}</td>
                          <td><span style={estilos.etiquetaRol}>{u.rol_nombre}</span></td>
                          <td><Estado estado={u.estado} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {usuariosFiltrados.length === 0 && <p style={estilos.vacio}>No se encontraron usuarios.</p>}
                </div>
              </section>
            )}

            {vista === "establecimientos" && (
              <section style={estilos.seccion}>
                <EncabezadoTabla titulo="Gestión de establecimientos"
                  descripcion="Administra los negocios turísticos registrados."
                  boton="Nuevo establecimiento" onClick={() => abrirModal("establecimiento")} />
                <Buscador valor={busqueda} cambiar={setBusqueda} placeholder="Buscar establecimiento o dirección..." />
                <div style={estilos.tablaContenedor}>
                  <table style={estilos.tabla}>
                    <thead><tr><th>ID</th><th>Establecimiento</th><th>Dirección</th><th>Publicación</th><th>Estado</th></tr></thead>
                    <tbody>
                      {establecimientosFiltrados.map((e) => (
                        <tr key={e.id}>
                          <td>#{e.id}</td>
                          <td><strong>{e.nombre}</strong></td>
                          <td>{e.direccion}</td>
                          <td>{e.estado_publicacion ?? "Sin información"}</td>
                          <td><Estado estado={e.estado} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {establecimientosFiltrados.length === 0 && <p style={estilos.vacio}>No se encontraron establecimientos.</p>}
                </div>
              </section>
            )}

            {vista === "servicios" && (
              <section style={estilos.seccion}>
                <EncabezadoTabla titulo="Gestión de servicios turísticos"
                  descripcion="Consulta y registra los servicios ofrecidos."
                  boton="Nuevo servicio" onClick={() => abrirModal("servicio")} />
                <Buscador valor={busqueda} cambiar={setBusqueda} placeholder="Buscar servicio o establecimiento..." />
                <div style={estilos.tablaContenedor}>
                  <table style={estilos.tabla}>
                    <thead><tr><th>ID</th><th>Servicio</th><th>Establecimiento</th><th>Precio referencial</th><th>Estado</th></tr></thead>
                    <tbody>
                      {serviciosFiltrados.map((s) => (
                        <tr key={s.id}>
                          <td>#{s.id}</td>
                          <td><strong>{s.nombre}</strong></td>
                          <td>{s.establecimiento ?? `ID ${s.establecimiento_id ?? "-"}`}</td>
                          <td>{s.precio_referencial != null ? `S/ ${Number(s.precio_referencial).toFixed(2)}` : "No especificado"}</td>
                          <td><Estado estado={s.estado} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {serviciosFiltrados.length === 0 && <p style={estilos.vacio}>No se encontraron servicios.</p>}
                </div>
              </section>
            )}
          </>
        )}

        <footer style={estilos.footer}>
          Sistema Integral de Gestión Turística de Huamanga
          <span>Panel administrativo</span>
        </footer>
      </main>

      {modal && (
        <div style={estilos.fondoModal} onClick={cerrarModal}>
          <section style={estilos.modal} onClick={(e) => e.stopPropagation()}>
            <div style={estilos.modalEncabezado}>
              <div>
                <span style={estilos.migas}>ADMINISTRACION</span>
                <h2 style={estilos.modalTitulo}>
                  {modal === "prestador" && "Registrar prestador"}
                  {modal === "establecimiento" && "Nuevo establecimiento"}
                  {modal === "servicio" && "Nuevo servicio turístico"}
                </h2>
              </div>
              <button style={estilos.botonCerrarModal} onClick={cerrarModal} disabled={guardando}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={registrarDatos} style={estilos.formulario}>
              {modal === "prestador" && (
                <>
                  <Campo etiqueta="Nombres *" valor={datosFormulario.nombres ?? ""}
                    cambiar={(v) => cambiarCampo("nombres", v)} requerido />
                  <Campo etiqueta="Apellidos *" valor={datosFormulario.apellidos ?? ""}
                    cambiar={(v) => cambiarCampo("apellidos", v)} requerido />
                  <Campo etiqueta="Correo electrónico *" tipo="email" valor={datosFormulario.correo ?? ""}
                    cambiar={(v) => cambiarCampo("correo", v)} requerido />
                  <Campo etiqueta="Contraseña *" tipo="password" valor={datosFormulario.password ?? ""}
                    cambiar={(v) => cambiarCampo("password", v)} requerido />
                  <Campo etiqueta="Razón social *" valor={datosFormulario.razon_social ?? ""}
                    cambiar={(v) => cambiarCampo("razon_social", v)} requerido />
                  <Campo etiqueta="Teléfono *" valor={datosFormulario.telefono ?? ""}
                    cambiar={(v) => cambiarCampo("telefono", v)} requerido />
                  <Campo etiqueta="Dirección *" valor={datosFormulario.direccion ?? ""}
                    cambiar={(v) => cambiarCampo("direccion", v)} requerido />
                </>
              )}

              {modal === "establecimiento" && (
                <>
                  <CampoSelect etiqueta="Prestador responsable *"
                    valor={datosFormulario.prestador_usuario_id ?? ""}
                    cambiar={(v) => cambiarCampo("prestador_usuario_id", v)}
                    opciones={prestadores.map((p) => ({
                      id: p.id,
                      nombre: `${p.nombres} ${p.apellidos}`,
                    }))} />
                  {prestadores.length === 0 && (
                    <small style={estilos.ayuda}>No hay prestadores activos disponibles.</small>
                  )}
                  <CampoSelect etiqueta="Categoría *" valor={datosFormulario.categoria_id ?? ""}
                    cambiar={(v) => cambiarCampo("categoria_id", v)}
                    opciones={categoriasEstablecimiento} />
                  <Campo etiqueta="Nombre del establecimiento *" valor={datosFormulario.nombre ?? ""}
                    cambiar={(v) => cambiarCampo("nombre", v)} requerido />
                  <Campo etiqueta="Descripción" multilinea valor={datosFormulario.descripcion ?? ""}
                    cambiar={(v) => cambiarCampo("descripcion", v)} />
                  <Campo etiqueta="Dirección *" valor={datosFormulario.direccion ?? ""}
                    cambiar={(v) => cambiarCampo("direccion", v)} requerido />
                  <Campo etiqueta="Teléfono" valor={datosFormulario.telefono ?? ""}
                    cambiar={(v) => cambiarCampo("telefono", v)} />
                  <Campo etiqueta="Correo electrónico" tipo="email" valor={datosFormulario.correo ?? ""}
                    cambiar={(v) => cambiarCampo("correo", v)} />
                </>
              )}

              {modal === "servicio" && (
                <>
                  <CampoSelect etiqueta="Establecimiento *"
                    valor={datosFormulario.establecimiento_id ?? ""}
                    cambiar={(v) => cambiarCampo("establecimiento_id", v)}
                    opciones={establecimientos.map((e) => ({ id: e.id, nombre: e.nombre }))} />
                  <CampoSelect etiqueta="Categoría del servicio *"
                    valor={datosFormulario.categoria_id ?? ""}
                    cambiar={(v) => cambiarCampo("categoria_id", v)}
                    opciones={categoriasServicio} />
                  <Campo etiqueta="Nombre del servicio *" valor={datosFormulario.nombre ?? ""}
                    cambiar={(v) => cambiarCampo("nombre", v)} requerido />
                  <Campo etiqueta="Descripción" multilinea valor={datosFormulario.descripcion ?? ""}
                    cambiar={(v) => cambiarCampo("descripcion", v)} />
                  <Campo etiqueta="Precio referencial (S/)" tipo="number"
                    valor={datosFormulario.precio_referencial ?? ""}
                    cambiar={(v) => cambiarCampo("precio_referencial", v)} />
                </>
              )}

              <div style={estilos.botonesFormulario}>
                <button type="button" style={estilos.botonCancelar} onClick={cerrarModal} disabled={guardando}>
                  Cancelar
                </button>
                <button type="submit" style={estilos.botonPrimario}
                  disabled={
                    guardando ||
                    (modal === "establecimiento" && prestadores.length === 0) ||
                    (modal === "servicio" && establecimientos.length === 0)
                  }>
                  {guardando ? "Guardando..." : "Guardar registro"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function BotonMenu({ icono, texto, activo, onClick }: {
  icono: React.ReactNode;
  texto: string;
  activo: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} style={{
      ...estilos.botonMenu,
      ...(activo ? estilos.botonMenuActivo : {}),
    }}>
      {icono}<span>{texto}</span>
    </button>
  );
}

function TarjetaEstadistica({ titulo, cantidad, descripcion, icono, fondo }: {
  titulo: string;
  cantidad: number;
  descripcion: string;
  icono: React.ReactNode;
  fondo: string;
}) {
  return (
    <article style={estilos.tarjetaEstadistica}>
      <div style={{ ...estilos.iconoEstadistica, background: fondo }}>{icono}</div>
      <p style={estilos.textoSecundario}>{titulo}</p>
      <strong style={estilos.numeroEstadistica}>{cantidad}</strong>
      <span style={estilos.textoSecundario}>{descripcion}</span>
    </article>
  );
}

function AccesoRapido({ icono, titulo, descripcion, color, onClick }: {
  icono: React.ReactNode;
  titulo: string;
  descripcion: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button style={estilos.accesoRapido} onClick={onClick}>
      <div style={{ ...estilos.iconoAcceso, background: color }}>{icono}</div>
      <strong>{titulo}</strong>
      <p style={estilos.textoSecundario}>{descripcion}</p>
      <span style={estilos.accesoEnlace}>Crear registro <Plus size={15} /></span>
    </button>
  );
}

function Estado({ estado }: { estado: boolean }) {
  return (
    <span style={{
      ...estilos.estado,
      background: estado ? "#e5f6eb" : "#fce9e9",
    }}>
      <span style={{
        ...estilos.puntoEstado,
        background: estado ? "#16834a" : "#c43d3d",
      }} />
      {estado ? "Activo" : "Inactivo"}
    </span>
  );
}

function Buscador({ valor, cambiar, placeholder }: {
  valor: string;
  cambiar: (valor: string) => void;
  placeholder: string;
}) {
  return (
    <div style={estilos.buscador}>
      <Search size={19} />
      <input value={valor} onChange={(e) => cambiar(e.target.value)}
        placeholder={placeholder} style={estilos.inputBuscador} />
    </div>
  );
}

function EncabezadoTabla({ titulo, descripcion, boton, onClick }: {
  titulo: string;
  descripcion: string;
  boton: string;
  onClick: () => void;
}) {
  return (
    <div style={estilos.seccionEncabezado}>
      <div>
        <h2 style={estilos.subtituloSeccion}>{titulo}</h2>
        <p style={estilos.descripcionSeccion}>{descripcion}</p>
      </div>
      <button style={estilos.botonPrimario} onClick={onClick}>
        <Plus size={18} /> {boton}
      </button>
    </div>
  );
}

function Campo({ etiqueta, valor, cambiar, tipo = "text", requerido = false, multilinea = false }: {
  etiqueta: string;
  valor: string;
  cambiar: (valor: string) => void;
  tipo?: string;
  requerido?: boolean;
  multilinea?: boolean;
}) {
  return (
    <div style={estilos.grupoCampo}>
      <label>{etiqueta}</label>
      {multilinea ? (
        <textarea value={valor} onChange={(e) => cambiar(e.target.value)}
          style={estilos.textarea} />
      ) : (
        <input type={tipo} value={valor} required={requerido}
          min={tipo === "number" ? "0" : undefined}
          step={tipo === "number" ? "0.01" : undefined}
          minLength={tipo === "password" ? 6 : undefined}
          onChange={(e) => cambiar(e.target.value)} style={estilos.input} />
      )}
    </div>
  );
}

function CampoSelect({ etiqueta, valor, cambiar, opciones }: {
  etiqueta: string;
  valor: string;
  cambiar: (valor: string) => void;
  opciones: { id: number; nombre: string }[];
}) {
  return (
    <div style={estilos.grupoCampo}>
      <label>{etiqueta}</label>
      <select required value={valor} onChange={(e) => cambiar(e.target.value)} style={estilos.input}>
        <option value="">Seleccionar...</option>
        {opciones.map((o) => <option key={o.id} value={o.id}>{o.nombre}</option>)}
      </select>
    </div>
  );
}

const estilos: Record<string, CSSProperties> = {
  aplicacion: {
    display: "flex", minHeight: "100vh", background: "#f4f6fa",
    color: "#111827", fontFamily: "Arial, Helvetica, sans-serif",
  },
  sidebar: {
    width: 255, minWidth: 255, background: "#fff", borderRight: "1px solid #e5e7eb",
    padding: "25px 18px", display: "flex", flexDirection: "column",
    minHeight: "100vh", position: "sticky", top: 0, height: "100vh",
    boxSizing: "border-box", zIndex: 20,
  },
  sidebarMovil: { display: "flex" },
  logo: { display: "flex", alignItems: "center", gap: 12, minHeight: 55 },
  logoIcono: {
    width: 45, height: 45, borderRadius: 13, background: "#e8efff",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  logoSubtitulo: {
    display: "block", color: "#111827", fontSize: 11, marginTop: 4, letterSpacing: 0.6,
  },
  separadorMenu: { height: 1, background: "#e5e7eb", margin: "25px 0" },
  menuTitulo: {
    fontSize: 11, fontWeight: 700, color: "#111827", letterSpacing: 1,
    margin: "0 0 13px 10px",
  },
  navegacion: { display: "grid", gap: 8 },
  botonMenu: {
    display: "flex", alignItems: "center", gap: 13, width: "100%",
    padding: "13px 14px", border: 0, borderRadius: 9, background: "transparent",
    color: "#111827", cursor: "pointer", fontSize: 14, fontWeight: 600, textAlign: "left",
  },
  botonMenuActivo: { background: "#e8efff", color: "#111827", boxShadow: "inset 3px 0 #315fbb" },
  sidebarInferior: { marginTop: "auto", borderTop: "1px solid #e5e7eb", paddingTop: 20 },
  adminIdentidad: { display: "flex", alignItems: "center", gap: 11, marginBottom: 18 },
  avatarAdmin: {
    width: 40, height: 40, borderRadius: "50%", background: "#e8efff",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 800, color: "#111827",
  },
  botonSalir: {
    width: "100%", display: "flex", gap: 12, alignItems: "center", padding: 12,
    border: "1px solid #e5e7eb", borderRadius: 9, background: "#fff",
    color: "#111827", cursor: "pointer", fontWeight: 700,
  },
  contenido: { flex: 1, minWidth: 0, padding: "30px 35px", boxSizing: "border-box" },
  encabezado: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    flexWrap: "wrap", gap: 20, marginBottom: 28,
  },
  encabezadoIzquierdo: { display: "flex", alignItems: "center", gap: 12 },
  migas: {
    display: "block", color: "#111827", fontSize: 10, fontWeight: 700,
    letterSpacing: 1.2, marginBottom: 7,
  },
  titulo: { fontSize: 27, lineHeight: 1.2, color: "#111827", margin: 0, fontWeight: 800 },
  subtitulo: { color: "#111827", margin: "7px 0 0", fontSize: 13 },
  botonActualizar: {
    display: "flex", alignItems: "center", gap: 9, padding: "11px 16px",
    border: "1px solid #d9dee8", borderRadius: 9, background: "#fff",
    color: "#111827", cursor: "pointer", fontWeight: 700,
  },
  estadisticas: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: 17, marginBottom: 25,
  },
  tarjetaEstadistica: {
    background: "#fff", border: "1px solid #e8eaf0", borderRadius: 13,
    padding: 20, boxShadow: "0 3px 12px #11182708",
    display: "flex", flexDirection: "column", gap: 9, color: "#111827",
  },
  iconoEstadistica: {
    width: 45, height: 45, borderRadius: 12, display: "flex",
    alignItems: "center", justifyContent: "center", color: "#111827", marginBottom: 5,
  },
  numeroEstadistica: { fontSize: 30, color: "#111827", fontWeight: 800 },
  textoSecundario: { color: "#111827", fontSize: 12, margin: 0 },
  seccion: {
    background: "#fff", border: "1px solid #e8eaf0", borderRadius: 13,
    padding: 23, boxShadow: "0 3px 12px #11182708", minWidth: 0, color: "#111827",
  },
  seccionEncabezado: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    flexWrap: "wrap", gap: 15, marginBottom: 20,
  },
  subtituloSeccion: { fontSize: 18, fontWeight: 800, color: "#111827", margin: 0 },
  descripcionSeccion: { fontSize: 12, color: "#111827", margin: "6px 0 0" },
  accesos: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 15 },
  accesoRapido: {
    background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12,
    padding: 18, textAlign: "left", cursor: "pointer", color: "#111827",
  },
  iconoAcceso: {
    width: 47, height: 47, borderRadius: 12, display: "flex",
    alignItems: "center", justifyContent: "center", color: "#111827", marginBottom: 14,
  },
  accesoEnlace: {
    display: "flex", alignItems: "center", gap: 5, marginTop: 15,
    color: "#111827", fontWeight: 700, fontSize: 12,
  },
  dosColumnas: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 20, marginTop: 22,
  },
  enlace: { border: 0, background: "transparent", color: "#111827", fontWeight: 700, cursor: "pointer", fontSize: 12 },
  filaReciente: {
    display: "flex", alignItems: "center", gap: 11, padding: "13px 0",
    borderBottom: "1px solid #edf0f4", color: "#111827",
  },
  avatarPequeno: {
    width: 37, height: 37, borderRadius: 10, background: "#e8efff",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 800, color: "#111827",
  },
  avatarPequenoVerde: {
    width: 37, height: 37, borderRadius: 10, background: "#e6f6ed",
    display: "flex", alignItems: "center", justifyContent: "center", color: "#111827",
  },
  estado: {
    display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 9px",
    borderRadius: 20, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", color: "#111827",
  },
  puntoEstado: { width: 7, height: 7, borderRadius: "50%" },
  etiquetaRol: {
    display: "inline-block", padding: "6px 9px", borderRadius: 7,
    background: "#edf0f7", color: "#111827", fontSize: 11, fontWeight: 700,
  },
  buscador: {
    display: "flex", alignItems: "center", gap: 10, maxWidth: 450,
    padding: "0 13px", border: "1px solid #dfe3eb", borderRadius: 9,
    background: "#fff", color: "#111827", marginBottom: 20,
  },
  inputBuscador: {
    flex: 1, minWidth: 0, border: 0, outline: 0, padding: "12px 0",
    color: "#111827", background: "transparent", fontSize: 13,
  },
  tablaContenedor: { width: "100%", overflowX: "auto" },
  tabla: { width: "100%", borderCollapse: "collapse", color: "#111827", fontSize: 13, textAlign: "left" },
  vacio: { color: "#111827", textAlign: "center", padding: 25, fontSize: 13 },
  cargando: {
    minHeight: 250, display: "flex", flexDirection: "column",
    justifyContent: "center", alignItems: "center", color: "#111827", gap: 12,
  },
  alertaError: {
    display: "flex", alignItems: "center", gap: 10, background: "#fce9e9",
    border: "1px solid #f2c5c5", color: "#111827", borderRadius: 9,
    padding: 13, marginBottom: 18, fontSize: 13,
  },
  alertaExito: {
    display: "flex", alignItems: "center", gap: 10, background: "#e5f6eb",
    border: "1px solid #bde5ca", color: "#111827", borderRadius: 9,
    padding: 13, marginBottom: 18, fontSize: 13,
  },
  botonPrimario: {
    display: "inline-flex", justifyContent: "center", alignItems: "center",
    gap: 8, padding: "11px 15px", border: "1px solid #d6dce8",
    borderRadius: 9, background: "#e8efff", color: "#111827",
    fontSize: 12, fontWeight: 800, cursor: "pointer",
  },
  footer: {
    display: "flex", justifyContent: "space-between", flexWrap: "wrap",
    gap: 10, padding: "25px 5px 5px", marginTop: 15, color: "#111827", fontSize: 11,
  },
  fondoModal: {
    position: "fixed", inset: 0, background: "#11182788", display: "flex",
    alignItems: "center", justifyContent: "center", padding: 18, zIndex: 100, overflowY: "auto",
  },
  modal: {
    width: "100%", maxWidth: 550, maxHeight: "90vh", overflowY: "auto",
    background: "#fff", borderRadius: 15, padding: 25,
    boxShadow: "0 15px 50px #00000030", color: "#111827",
  },
  modalEncabezado: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    gap: 15, borderBottom: "1px solid #e5e7eb", paddingBottom: 17, marginBottom: 20,
  },
  modalTitulo: { fontSize: 21, color: "#111827", margin: 0 },
  botonCerrarModal: {
    display: "flex", alignItems: "center", justifyContent: "center",
    width: 38, height: 38, border: "1px solid #e5e7eb",
    borderRadius: 9, background: "#fff", color: "#111827", cursor: "pointer",
  },
  formulario: { display: "grid", gap: 15 },
  grupoCampo: { display: "grid", gap: 7 },
  input: {
    width: "100%", boxSizing: "border-box", padding: "11px 12px",
    border: "1px solid #d9dee8", borderRadius: 8, outline: "none",
    background: "#fff", color: "#111827", fontSize: 13,
  },
  textarea: {
    width: "100%", minHeight: 80, boxSizing: "border-box", padding: 12,
    border: "1px solid #d9dee8", borderRadius: 8, outline: "none",
    resize: "vertical", background: "#fff", color: "#111827",
    fontSize: 13, fontFamily: "Arial, sans-serif",
  },
  ayuda: { color: "#111827", fontSize: 11 },
  botonesFormulario: {
    display: "flex", justifyContent: "flex-end", flexWrap: "wrap",
    gap: 10, borderTop: "1px solid #e5e7eb", paddingTop: 18, marginTop: 8,
  },
  botonCancelar: {
    padding: "11px 16px", border: "1px solid #d9dee8",
    borderRadius: 9, background: "#fff", color: "#111827",
    fontWeight: 700, cursor: "pointer",
  },
  botonMenuMovil: {
    display: "none", alignItems: "center", justifyContent: "center",
    width: 40, height: 40, border: "1px solid #d9dee8",
    borderRadius: 9, background: "#fff", color: "#111827", cursor: "pointer",
  },
  cerrarMenuMovil: {
    display: "none", marginLeft: "auto", border: 0,
    background: "transparent", color: "#111827", cursor: "pointer",
  },
};
