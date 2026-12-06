import {
  CalendarDays,
  MapPin,
  ExternalLink,
  Play,
} from "lucide-react";

const festividades = [
  {
    id: 1,
    nombre: "Carnaval Ayacuchano",
    categoria: "Cultura y tradicion",
    fecha: "Febrero - marzo",
    lugar: "Centro historico de Huamanga",
    descripcion:
      "Tradicional celebracion popular con comparsas, musica, guitarras, cantos, coplas y coloridos trajes. Representa la identidad y alegria del pueblo ayacuchano.",
    imagen:
      "https://portal.andina.pe/EDPfotografia3/Thumbnail/2019/03/07/000569124W.jpg",
    alt: "Comparsas tradicionales del Carnaval Ayacuchano",
    youtubeUrl: "https://www.youtube.com/watch?v=4S-Va_Yy21Q",
  },
  {
    id: 2,
    nombre: "Semana Santa Ayacuchana",
    categoria: "Religion y cultura",
    fecha: "Marzo - abril",
    lugar: "Templos y Plaza Mayor de Huamanga",
    descripcion:
      "Una de las celebraciones religiosas mas importantes del Peru. Comprende procesiones, misas y recorridos por los templos historicos. Destacan las procesiones del Encuentro y del Señor de la Resurreccion.",
    imagen:
      "https://trexperienceperu.com/sites/default/files/semana-santa-ayacucho_2.webp",
    alt: "Procesion del Señor de la Resurreccion en Ayacucho",
    youtubeUrl: "https://www.youtube.com/watch?v=Ugtrsol_yOg",
  },
  {
    id: 3,
    nombre: "Aniversario de Huamanga",
    categoria: "Historia y cultura",
    fecha: "25 de abril",
    lugar: "Plaza Mayor de Huamanga",
    descripcion:
      "Conmemora la fundacion de la ciudad de Huamanga, ocurrida el 25 de abril de 1540. Se realizan desfiles civicos, ceremonias, presentaciones artisticas y actividades culturales.",
    imagen:
      "https://portal.andina.pe/EDPfotografia3/Thumbnail/2026/04/25/001274633M.webp",
    alt: "Desfile por el aniversario de Huamanga",
    youtubeUrl: "https://www.youtube.com/watch?v=IJqPZaD45x8",
  },
  {
    id: 4,
    nombre: "Fiesta de las Cruces",
    categoria: "Religion y tradicion",
    fecha: "Mayo",
    lugar: "Luricocha, provincia de Huanta, Ayacucho",
    descripcion:
      "Celebracion tradicional en homenaje a la Santa Cruz, con expresiones religiosas, musica, danzas y encuentros comunitarios. Es una festividad representativa de la region Ayacucho.",
    imagen:
      "https://www.ytuqueplanes.com/imagenes/images/notas/Meta_fiesta_cruces_ayacucho_900.webp",
    alt: "Celebracion tradicional de la Fiesta de las Cruces en Ayacucho",
    youtubeUrl: "https://www.youtube.com/watch?v=EW37SGSp1-Y",
  },
  {
    id: 5,
    nombre: "Fiesta de Santa Ana",
    categoria: "Fiesta patronal",
    fecha: "26 de julio y ultimo domingo de agosto",
    lugar: "Barrio de Santa Ana, Huamanga",
    descripcion:
      "Celebracion patronal del tradicional barrio de Santa Ana. Incluye procesiones de Santa Ana, San Joaquin, la Reina Chiquita y San Jose, reuniendo a fieles y vecinos.",
    imagen: "https://img.youtube.com/vi/BdVcraED2MA/hqdefault.jpg",
    alt: "Celebracion patronal de Santa Ana en Huamanga",
    youtubeUrl: "https://www.youtube.com/watch?v=BdVcraED2MA",
  },
  {
    id: 6,
    nombre: "Todos los Santos",
    categoria: "Tradicion y cultura popular",
    fecha: "1 y 2 de noviembre",
    lugar: "Cementerio General y hogares de Huamanga",
    descripcion:
      "Tradicion familiar dedicada al recuerdo de los seres queridos. Se realizan visitas al cementerio y se preparan ofrendas, panes tradicionales, wawas y caballos.",
    imagen:
      "https://i.ibb.co/6gYzxhD/Fiesta-de-Todos-los-Santos-en-Ayacucho-una-celebraci-n-ancestral-y-costumbrista.jpg",
    alt: "Wawas tradicionales de Todos los Santos en Ayacucho",
    youtubeUrl: "https://www.youtube.com/watch?v=xladusbPWsU",
  },
];

export default function FestividadesAyacucho() {
  return (
    <section
      id="eventos"
      className="bg-slate-50 py-16 px-4 md:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* ENCABEZADO */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-bold uppercase tracking-widest text-amber-700">
            Cultura, historia y tradicion
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
            Eventos y festividades de Ayacucho
          </h2>

          <p className="text-slate-600 mt-4 max-w-2xl mx-auto leading-relaxed">
            Conoce las celebraciones religiosas, culturales y tradicionales
            que mantienen viva la identidad del pueblo ayacuchano.
          </p>
        </div>

        {/* TARJETAS DE FESTIVIDADES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {festividades.map((festividad) => (
            <article
              key={festividad.id}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-300 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-black"
            >
              {/* FOTOGRAFIA */}
              <div className="relative h-56 bg-slate-200 overflow-hidden">
                <img
                  src={festividad.imagen}
                  alt={festividad.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <span className="absolute bottom-3 left-3 bg-black/65 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {festividad.categoria}
                </span>
              </div>

              {/* INFORMACION */}
              <div className="flex flex-col flex-1 p-6">

                <h3 className="text-black mt-4 max-w-2xl mx-auto leading-relaxed">
                  {festividad.nombre}
                </h3>

               <p
  className="text-base leading-7 mb-6"
  style={{
    color: "#374151",
    opacity: 1,
    visibility: "visible",
    display: "block",
  }}
>
  {festividad.descripcion}
</p>
                {/* FECHA */}
                <div className="flex items-start gap-3 text-sm text-slate-600 mb-4">
                  <CalendarDays
                    size={19}
                    className="text-amber-700 shrink-0 mt-0.5"
                  />
                  <div>
                    <span className="block text-xs text-slate-400 font-semibold uppercase mb-1">
                      Fecha
                    </span>
                    <span>{festividad.fecha}</span>
                  </div>
                </div>

                {/* UBICACION */}
                <div className="flex items-start gap-3 text-sm text-slate-600 mb-6">
                  <MapPin
                    size={19}
                    className="text-amber-700 shrink-0 mt-0.5"
                  />
                  <div>
                    <span className="block text-xs text-slate-400 font-semibold uppercase mb-1">
                      Lugar
                    </span>
                    <span>{festividad.lugar}</span>
                  </div>
                </div>

                {/* BOTON YOUTUBE */}
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <a
                    href={festividad.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver video de ${festividad.nombre} en YouTube`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors duration-300"
                  >
                    <Play size={21} fill="currentColor" />
                    Ver video en YouTube
                    <ExternalLink size={15} />
                  </a>
                </div>

              </div>
            </article>
          ))}

        </div>

        {/* NOTA INFORMATIVA */}
        <p className="text-black mt-4 max-w-2xl mx-auto leading-relaxed">
          Las fechas de algunas festividades varian cada año.
          Las fotografias son referenciales y corresponden a las
          celebraciones o tradiciones descritas.
        </p>

      </div>
    </section>
  );
}
