
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  MapPinned,
  History,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Images
} from "lucide-react";
import { atractivosCatalogo } from "./atractivos.catalogo";

interface Fotografia {
  url: string;
  descripcion: string;
  posicion?: string;
}

const galerias: Record<string, Fotografia[]> = {
  
  "mirador-acuchimay": [
    {
      url: "https://consultasenlinea.mincetur.gob.pe/fichaInventario/foto.aspx?cod=526914",
      descripcion: "Vista general del Mirador Turistico de Acuchimay"
    },
    {
      url: "https://cms.movilbus.pe/storage/01JNH7Z2B17WAKPGXKPZPZKWGQ.jpg",
      descripcion: "Arquerias decoradas y vista de la ciudad de Huamanga"
    },
    {
      url: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Mirador_del_Cerro_Acuchimay.jpg",
      descripcion: "Vista panoramica de las instalaciones del mirador"
    }
  ],


  "pampa-de-ayacucho": [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Obelisco%20de%20la%20Pampa%20de%20la%20Quinua.jpg",
      descripcion: "Obelisco de la Pampa de Ayacucho"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Campo%20de%20batalla%20-%20Pampa%20de%20la%20Quinua.jpg",
      descripcion: "Campo historico de batalla"
    },
    {
      url: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2F20415157-3c33-4274-9ebd-b2c562c4abf3",
      descripcion: "Monumento conmemorativo"
    }
  ],

  "complejo-arqueologico-wari": [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Complejo%20Arqueol%C3%B3gico%20Wari.jpg",
      descripcion: "Complejo arqueologico Wari"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ruinas%20Wari%20en%20Ayacucho%2C%20Peru.jpg",
      descripcion: "Ruinas de la antigua ciudad Wari"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Tomb%20at%20Wari%20ruins%20near%20Ayacucho.jpg",
      descripcion: "Estructuras arqueologicas de Wari"
    }
  ],

  "aguas-turquesas-millpu": [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Aguas%20Turquesas%20de%20Millpu.jpg",
      descripcion: "Aguas turquesas de Millpu"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Piscinas%20naturales%20de%20Circamarca%2C%20Ayacucho.jpg",
      descripcion: "Piscinas naturales de Circamarca"
    },
    {
      url: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2F5df8f346-7696-4871-8c85-aa7320f61a42",
      descripcion: "Pozas naturales entre formaciones rocosas"
    }
  ],

  "aguas-termales-ruqruqa": [
    {
      url: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2F1133e97c-b0ff-4835-a6b1-a231a85d72c3",
      descripcion: "Aguas termales de Ruqruqa - vista general",
      posicion: "center"
    },
    {
      url: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2F1133e97c-b0ff-4835-a6b1-a231a85d72c3",
      descripcion: "Aguas termales de Ruqruqa - encuadre superior",
      posicion: "top"
    },
    {
      url: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2F1133e97c-b0ff-4835-a6b1-a231a85d72c3",
      descripcion: "Aguas termales de Ruqruqa - encuadre inferior",
      posicion: "bottom"
    }
  ],

  "vilcashuaman": [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Vilcashuaman%20ruins%20and%20main%20plaza.jpg",
      descripcion: "Ruinas y plaza principal de Vilcashuaman"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pir%C3%A1mide%20o%20Ushnu%20de%20Vilcashuam%C3%A1n.jpg",
      descripcion: "Piramide ceremonial del Ushno"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Vilcashuam%C3%A1n%20Templo.jpg",
      descripcion: "Templo de Vilcashuaman"
    }
  ],

  "cueva-pikimachay": [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cueva%20de%20Pikimachay%20360.jpg",
      descripcion: "Vista panoramica de la cueva"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cueva-Ayacucho.jpg",
      descripcion: "Entrada y formaciones rocosas"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pikimachay%20drone%2024%201.jpg",
      descripcion: "Vista aerea de Pikimachay"
    }
  ]
};

const historias: Record<string, string> = {
  "mirador-acuchimay":
    "El cerro Acuchimay es uno de los puntos panoramicos mas conocidos de Huamanga. Desde este lugar se puede contemplar gran parte de la ciudad, sus iglesias, construcciones tradicionales y el paisaje andino que la rodea.",

  "pampa-de-ayacucho":
    "La Pampa de Ayacucho es un lugar fundamental en la historia del Peru. En este escenario se desarrollo la Batalla de Ayacucho, el 9 de diciembre de 1824, acontecimiento decisivo para consolidar la independencia del Peru y de Sudamerica. En el lugar destaca el obelisco conmemorativo.",

  "complejo-arqueologico-wari":
    "Wari fue el centro de una importante civilizacion andina que se desarrollo antes del predominio inca. Su antigua ciudad muestra evidencias de organizacion urbana, arquitectura y actividades ceremoniales.",

  "aguas-turquesas-millpu":
    "Millpu es un atractivo natural reconocido por sus pozas de aguas color turquesa, formadas entre paredes rocosas. Se encuentra en el entorno de la comunidad de Circamarca.",

  "aguas-termales-ruqruqa":
    "Ruqruqa es conocido por sus aguas termales ubicadas en Vilcashuaman. Sus pozas se encuentran dispuestas en terrazas naturales rodeadas de vegetacion andina.",

  "vilcashuaman":
    "Vilcashuaman fue un importante centro administrativo del Estado inca. Entre sus principales testimonios arqueologicos destacan el Ushno y el Templo del Sol y la Luna.",

  "cueva-pikimachay":
    "Pikimachay es un sitio arqueologico importante para el estudio de las primeras ocupaciones humanas en los Andes peruanos. Las investigaciones realizadas en esta cueva encontraron evidencias arqueologicas que contribuyen al conocimiento de la antiguedad y el desarrollo de las poblaciones en Ayacucho."
};

export default function AtractivoDetalle() {
  const location = useLocation();
  const slug = location.pathname.split("/").filter(Boolean).pop();

  const atractivo = atractivosCatalogo.find(
    (item) => item.slug === slug
  );

  const [fotoSeleccionada, setFotoSeleccionada] = useState<number | null>(null);

  const fotografias = atractivo
    ? galerias[atractivo.slug] || [
        {
          url: atractivo.imagen,
          descripcion: atractivo.nombre
        }
      ]
    : [];

  useEffect(() => {
    if (fotoSeleccionada === null) return;

    const manejarTeclado = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFotoSeleccionada(null);
      }

      if (event.key === "ArrowRight") {
        setFotoSeleccionada((actual) =>
          actual === null ? 0 : (actual + 1) % fotografias.length
        );
      }

      if (event.key === "ArrowLeft") {
        setFotoSeleccionada((actual) =>
          actual === null
            ? 0
            : (actual - 1 + fotografias.length) % fotografias.length
        );
      }
    };

    document.addEventListener("keydown", manejarTeclado);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", manejarTeclado);
      document.body.style.overflow = "";
    };
  }, [fotoSeleccionada, fotografias.length]);

  if (!atractivo) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-bold text-[#102b46]">
          Atractivo no encontrado
        </h1>
        <Link
          to="/"
          className="mt-6 rounded-full bg-[#102b46] px-7 py-3 font-semibold text-white transition hover:bg-[#1b4267]"
        >
          <ArrowLeft className="mr-2 inline" size={18} />
          Volver a los atractivos turisticos
        </Link>
      </main>
    );
  }

  const enlaceMapa = `https://www.google.com/maps/search/?api=1&query=${atractivo.latitud},${atractivo.longitud}`;

  const cambiarFoto = (direccion: number) => {
    setFotoSeleccionada((actual) => {
      if (actual === null) return 0;
      return (actual + direccion + fotografias.length) % fotografias.length;
    });
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 bg-[#102b46] px-5 py-4 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link to="/" className="text-2xl font-extrabold tracking-wide">
            HUAMANGA
            <span className="ml-2 hidden text-xs font-medium tracking-widest text-blue-200 sm:inline">
              DESTINO TURISTICO
            </span>
          </Link>

          <Link
            to="/#atractivos"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-[#102b46]"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Volver a los atractivos</span>
            <span className="sm:hidden">Volver</span>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
        <div className="mb-9">
          <p className="font-bold uppercase tracking-[.2em] text-[#b58b43]">
            DESCUBRE AYACUCHO
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-[#102b46] md:text-5xl">
            {atractivo.nombre}
          </h1>

          <span className="mt-4 inline-block rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">
            {atractivo.categoria}
          </span>
        </div>

        <div className="grid items-start gap-9 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Images className="text-[#b58b43]" size={22} />
                <h2 className="text-xl font-bold text-[#102b46]">
                  Galeria de fotografias
                </h2>
              </div>

              <span className="text-sm text-slate-500">
                {fotografias.length} {fotografias.length === 1 ? "foto" : "fotos"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {fotografias.map((foto, indice) => (
                <button
                  key={`${foto.url}-${indice}`}
                  type="button"
                  onClick={() => setFotoSeleccionada(indice)}
                  className={`group relative overflow-hidden rounded-2xl bg-slate-200 text-left shadow-md ${
                    indice === 0 ? "col-span-2" : ""
                  }`}
                  aria-label={`Ampliar fotografia: ${foto.descripcion}`}
                >
                  <img
                    src={foto.url}
                    alt={foto.descripcion}
                    loading={indice === 0 ? "eager" : "lazy"}
                    style={{ objectPosition: foto.posicion || "center" }}
                    className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                      indice === 0
                        ? "h-[260px] md:h-[390px]"
                        : "h-36 md:h-52"
                    }`}
                  />

                  <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/65 via-transparent to-transparent p-4 opacity-100 transition group-hover:from-black/75">
                    <span className="text-sm font-semibold text-white">
                      {foto.descripcion}
                    </span>
                    <span className="rounded-full bg-white/90 p-2 text-[#102b46] shadow">
                      <ZoomIn size={19} />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <p className="mt-3 text-sm text-slate-500">
              <ZoomIn className="mr-1 inline" size={16} />
              Haz clic en una fotografia para verla ampliada.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-[#102b46]">
              Sobre este destino
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              {atractivo.descripcion}
            </p>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0 text-[#b58b43]" />
                <div>
                  <h3 className="font-bold text-[#102b46]">Ubicacion</h3>
                  <p className="mt-1 text-slate-600">
                    {atractivo.ubicacion}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3">
                <MapPinned className="mt-1 shrink-0 text-[#b58b43]" />
                <div>
                  <h3 className="font-bold text-[#102b46]">
                    Coordenadas geograficas
                  </h3>
                  <p className="mt-1 text-slate-600">
                    {atractivo.latitud}, {atractivo.longitud}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={enlaceMapa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[#b58b43] px-7 py-3.5 font-bold text-white shadow-md transition hover:-translate-y-1 hover:bg-[#987333] hover:shadow-lg"
            >
              <MapPinned size={20} />
              Ver ubicacion en Google Maps
            </a>
          </div>
        </div>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
          <div className="flex items-center gap-3">
            <History className="text-[#b58b43]" size={28} />
            <h2 className="text-2xl font-extrabold text-[#102b46]">
              Historia e importancia cultural
            </h2>
          </div>

          <p className="mt-5 text-base leading-8 text-slate-600">
            {historias[atractivo.slug] ||
              "Este destino forma parte del patrimonio turistico y cultural de Ayacucho."}
          </p>
        </section>

        <div className="mt-10 text-center">
          <Link
            to="/#atractivos"
            className="inline-flex items-center gap-3 rounded-full bg-[#102b46] px-8 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#1b4267] hover:shadow-xl"
          >
            <ArrowLeft size={20} />
            Volver a los atractivos turisticos
          </Link>
        </div>
      </section>

      {fotoSeleccionada !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setFotoSeleccionada(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Visor de fotografias"
        >
          <button
            type="button"
            onClick={() => setFotoSeleccionada(null)}
            className="absolute right-5 top-5 z-50 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30"
            aria-label="Cerrar fotografia"
          >
            <X size={27} />
          </button>

          {fotografias.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                cambiarFoto(-1);
              }}
              className="absolute left-3 z-50 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30 md:left-8"
              aria-label="Fotografia anterior"
            >
              <ChevronLeft size={30} />
            </button>
          )}

          <div
            className="flex max-h-[90vh] max-w-6xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={fotografias[fotoSeleccionada].url}
              alt={fotografias[fotoSeleccionada].descripcion}
              className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            <p className="mt-4 text-center text-sm font-medium text-white">
              {fotografias[fotoSeleccionada].descripcion}
            </p>

            <p className="mt-1 text-xs text-slate-300">
              {fotoSeleccionada + 1} de {fotografias.length}
            </p>
          </div>

          {fotografias.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                cambiarFoto(1);
              }}
              className="absolute right-3 z-50 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30 md:right-8"
              aria-label="Fotografia siguiente"
            >
              <ChevronRight size={30} />
            </button>
          )}
        </div>
      )}
    </main>
  );
}


