
import "./App.css";

import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import Login from "./features/auth/Login";
import AdminDashboard from "./features/admin/AdminDashboard";
import PrestadorDashboard from "./features/prestador/PrestadorDashboard";

import {
  Compass,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Hotel,
  Utensils,
  Mountain,
  CalendarDays,
} from "lucide-react";

import {
  obtenerAtractivos,
  type AtractivoTuristico,
} from "./features/atractivos/atractivos.service";

import { atractivosCatalogo } from "./features/atractivos/atractivos.catalogo";
import AtractivoDetalle from "./features/atractivos/AtractivoDetalle";

import RestaurantesDestacados from "./features/restaurantes/RestaurantesDestacados";
import HotelesDestacados from "./features/hoteles/HotelesDestacados";
import FestividadesAyacucho from "./features/eventos/FestividadesAyacucho";

type Categoria =
  | "hoteles"
  | "restaurantes"
  | "lugares"
  | "eventos"
  | null;

const IMAGEN_PORTADA =
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=2200&q=90";

function App() {
  const location = useLocation();

  const [categoriaActiva, setCategoriaActiva] = useState<Categoria>(null);
  const [atractivos, setAtractivos] = useState<AtractivoTuristico[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Cargar atractivos solamente en las páginas públicas principales
  useEffect(() => {
    if (
      location.pathname === "/login" ||
      location.pathname === "/admin" ||
      location.pathname === "/prestador" ||
      location.pathname.startsWith("/atractivos/")
    ) {
      setCargando(false);
      return;
    }

    const cargarAtractivos = async () => {
      try {
        const datos = await obtenerAtractivos();
        setAtractivos(datos);
        setError("");
      } catch (error) {
        console.error("Error al cargar atractivos:", error);
        setError("No se pudieron cargar los atractivos turísticos.");
      } finally {
        setCargando(false);
      }
    };

    cargarAtractivos();
  }, [location.pathname]);

  // Pantalla de inicio de sesión
  if (location.pathname === "/login") {
    return <Login />;
  }

  // Panel del administrador
  if (location.pathname === "/admin") {
    return <AdminDashboard />;
  }

  // Panel del prestador turístico
  if (location.pathname === "/prestador") {
    return <PrestadorDashboard />;
  }

  // Detalle de atractivos turísticos
  if (location.pathname.startsWith("/atractivos/")) {
    return <AtractivoDetalle />;
  }

  const volverCategorias = () => {
    setCategoriaActiva(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const seleccionarCategoria = (categoria: Categoria) => {
    setCategoriaActiva(categoria);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const categorias = [
    {
      id: "hoteles" as const,
      numero: "01",
      nombre: "Hoteles",
      descripcion: "Encuentra el alojamiento ideal para tu visita.",
      imagen:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=85",
      icono: Hotel,
    },
    {
      id: "restaurantes" as const,
      numero: "02",
      nombre: "Restaurantes",
      descripcion: "Descubre los sabores de la gastronomía ayacuchana.",
      imagen:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=85",
      icono: Utensils,
    },
    {
      id: "lugares" as const,
      numero: "03",
      nombre: "Lugares turísticos",
      descripcion: "Explora paisajes, historia y patrimonio cultural.",
      imagen:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=85",
      icono: Mountain,
    },
    {
      id: "eventos" as const,
      numero: "04",
      nombre: "Eventos",
      descripcion: "Vive las fiestas y tradiciones de Ayacucho.",
      imagen:
        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1000&q=85",
      icono: CalendarDays,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6f7] text-slate-800">
      {/* ENCABEZADO */}
      <header className="sticky top-0 z-50 bg-[#102b46] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            onClick={volverCategorias}
            className="flex items-center gap-3"
          >
            <Compass className="text-[#d6ad60]" size={36} />

            <div>
              <h1 className="text-lg font-bold tracking-wide">HUAMANGA</h1>
              <p className="text-xs tracking-[.2em] text-[#d6ad60]">
                DESTINO TURÍSTICO
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm md:flex">
            <button
              onClick={volverCategorias}
              className="hover:text-[#d6ad60]"
            >
              Inicio
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("categorias")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-[#d6ad60]"
            >
              Explorar
            </button>
          </nav>

          <Link
            to="/login"
            className="rounded-full bg-[#d6ad60] px-5 py-2.5 text-sm font-bold text-[#102b46] transition hover:bg-white"
          >
            Acceso al sistema
          </Link>
        </div>
      </header>

      <main>
        {/* PORTADA */}
        <section
          id="inicio"
          className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(5,22,38,.82), rgba(5,22,38,.25)), url('${IMAGEN_PORTADA}')`,
          }}
        >
          <div className="mx-auto w-full max-w-7xl px-6 py-24">
            <div className="mx-auto max-w-4xl text-center">
              <span className="mb-7 inline-block rounded-full border border-[#e7c986]/70 bg-black/20 px-6 py-3 text-sm font-semibold tracking-[.18em] text-[#f4d99c] backdrop-blur-sm">
                AVENTURA · CULTURA · DESCUBRIMIENTO
              </span>

              <h2 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
                Tu próxima aventura comienza en
                <span className="mt-2 block text-[#e7c986]">
                  Huamanga
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/90 md:text-xl">
                Recorre paisajes extraordinarios, descubre lugares llenos de
                historia, disfruta nuestra gastronomía y vive las tradiciones
                de Ayacucho.
              </p>

              <button
                onClick={() =>
                  document
                    .getElementById("categorias")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#d6ad60] px-9 py-4 font-bold text-[#102b46] shadow-xl transition hover:-translate-y-1 hover:bg-white"
              >
                Comenzar a explorar
                <ArrowRight size={21} />
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-[#f5f6f7] to-transparent" />
        </section>

        {/* CUATRO CARTAS */}
        {!categoriaActiva && (
          <section
            id="categorias"
            className="w-full bg-[#f5f6f7] px-5 py-20"
          >
            <div className="mx-auto mb-12 max-w-4xl text-center">
              <p className="font-bold uppercase tracking-[.22em] text-[#b58b43]">
                Tu próxima experiencia comienza aquí
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#102b46] md:text-4xl">
                Explora nuestros destinos
              </h2>

              <p className="mt-4 text-slate-500">
                Elige una categoría y descubre todo lo que Huamanga tiene
                preparado para ti.
              </p>
            </div>

            <div className="mx-auto flex w-full max-w-[1500px] items-stretch justify-center gap-5 overflow-x-auto pb-5">
              {categorias.map((categoria) => {
                const Icono = categoria.icono;

                return (
                  <button
                    key={categoria.id}
                    onClick={() => seleccionarCategoria(categoria.id)}
                    className="group relative h-[390px] min-w-[250px] flex-1 basis-0 overflow-hidden rounded-3xl text-left shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
                  >
                    <img
                      src={categoria.imagen}
                      alt={categoria.nombre}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#071a2b] via-[#071a2b]/40 to-transparent" />

                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-white/15 text-white backdrop-blur-md">
                      <Icono size={23} />
                    </div>

                    <span className="absolute right-5 top-4 text-4xl font-light text-white/70">
                      {categoria.numero}
                    </span>

                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[.18em] text-[#e7c986]">
                        Descubre Huamanga
                      </p>

                      <h3 className="text-xl font-extrabold leading-tight text-white">
                        {categoria.nombre}
                      </h3>

                      <p className="mt-3 text-sm leading-5 text-white/85">
                        {categoria.descripcion}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/70 px-4 py-2.5 text-xs font-bold text-white transition group-hover:border-[#d6ad60] group-hover:bg-[#d6ad60] group-hover:text-[#102b46]">
                        Explorar
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* CONTENIDO DE CADA CATEGORIA */}
        {categoriaActiva && (
          <section className="min-h-[650px] pb-16">
            <div className="mx-auto max-w-7xl px-6 pt-10">
              <button
                onClick={volverCategorias}
                className="inline-flex items-center gap-2 rounded-full border border-[#102b46]/20 bg-white px-6 py-3 text-sm font-bold text-[#102b46] shadow-sm transition hover:bg-[#102b46] hover:text-white"
              >
                <ArrowLeft size={19} />
                Volver a categorías
              </button>
            </div>

            {categoriaActiva === "hoteles" && (
              <div id="hoteles" className="pt-5">
                <HotelesDestacados />
              </div>
            )}

            {categoriaActiva === "restaurantes" && (
              <div id="restaurantes" className="pt-5">
                <RestaurantesDestacados />
              </div>
            )}

            {categoriaActiva === "lugares" && (
              <section
                id="atractivos"
                className="mx-auto max-w-7xl px-6 py-16"
              >
                <div className="mb-12 text-center">
                  <p className="font-bold uppercase tracking-[.2em] text-[#b58b43]">
                    Lugares que debes conocer
                  </p>

                  <h2 className="mt-3 text-3xl font-extrabold text-[#102b46] md:text-5xl">
                    Atractivos turísticos
                  </h2>

                  <p className="mx-auto mt-4 max-w-2xl text-slate-500">
                    Descubre los paisajes, la historia y el patrimonio cultural
                    de Ayacucho.
                  </p>
                </div>

                {cargando && (
                  <p className="py-4 text-center text-slate-500">
                    Consultando información actualizada...
                  </p>
                )}

                {error && (
                  <p className="py-4 text-center text-amber-700">
                    {error}
                  </p>
                )}

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {atractivosCatalogo.map((destino) => {
                    const datoBD = atractivos.find(
                      (item) =>
                        item.nombre.toLowerCase().includes("acuchimay") &&
                        destino.slug === "mirador-acuchimay"
                    );

                    return (
                      <article
                        key={destino.slug}
                        className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl"
                      >
                        <Link
                          to={`/atractivos/${destino.slug}`}
                          className="block"
                          aria-label={`Ver detalles de ${destino.nombre}`}
                        >
                          <div className="h-60 overflow-hidden bg-slate-200">
                            <img
                              src={destino.imagen}
                              alt={destino.nombre}
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                          </div>

                          <div className="p-6">
                            <p className="text-sm font-semibold text-[#b58b43]">
                              {destino.categoria}
                            </p>

                            <h3 className="mt-2 text-xl font-bold text-[#102b46]">
                              {destino.nombre}
                            </h3>

                            <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                              {datoBD?.descripcion || destino.descripcion}
                            </p>

                            <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                              <MapPin size={16} />
                              {datoBD?.direccion || destino.ubicacion}
                            </p>

                            {datoBD && (
                              <p className="mt-2 text-sm font-medium text-[#102b46]">
                                Entrada: S/{" "}
                                {Number(datoBD.costo_entrada).toFixed(2)}
                              </p>
                            )}

                            <span className="mt-5 inline-flex items-center gap-2 font-bold text-[#b58b43]">
                              Ver detalles
                              <ArrowRight size={18} />
                            </span>
                          </div>
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {categoriaActiva === "eventos" && (
              <div className="pt-5">
                <FestividadesAyacucho />
              </div>
            )}
          </section>
        )}
      </main>

      {/* PIE DE PAGINA */}
      <footer className="bg-[#091d30] px-6 py-9 text-center text-sm text-slate-300">
        <p>2026 Sistema Integral de Gestión Turística de Huamanga.</p>
        <p className="mt-2 text-[#d6ad60]">
          Cultura, historia y tradición de Ayacucho.
        </p>
      </footer>
    </div>
  );
}

export default App;
