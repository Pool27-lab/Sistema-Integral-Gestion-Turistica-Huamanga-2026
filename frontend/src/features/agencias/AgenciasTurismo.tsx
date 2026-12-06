
import { MapPin, ExternalLink } from "lucide-react";

const agencias = [
  {
    id: 1,
    nombre: "Ayacucho Viajes - Urpillay Tours",
    descripcion:
      "Agencia tour operador especializada en experiencias culturales, historicas y naturales de Ayacucho.",
    direccion: "Portal Independencia 67, Plaza Mayor",
    telefono: "+51 966 648 047",
    web: "https://ayacuchoviajes.com/",
    enlace:
      "https://www.google.com/maps/search/?api=1&query=Ayacucho+Urpillay+Tours+Portal+Independencia+67+Ayacucho",
    imagenes: [
      "https://ayacuchoemprende.munihuamanga.gob.pe/wp-content/uploads/2023/12/URPILLAY-TURISMO-FOTO-1000x1000-px.jpg",
    ],
  },
  {
    id: 2,
    nombre: "Viajes Mancilla",
    descripcion:
      "Operador turistico local que organiza recorridos culturales y experiencias por los atractivos de Ayacucho.",
    direccion: "Jr. 9 de Diciembre 130, Ayacucho",
    telefono: "+51 993 458 410",
    web: "https://www.viajesmancilla.com/",
    enlace:
      "https://www.google.com/maps/search/?api=1&query=Viajes+Mancilla+Jr+9+de+Diciembre+130+Ayacucho",
    imagenes: [
      "https://ayacuchoemprende.munihuamanga.gob.pe/wp-content/uploads/2023/12/VIAJES-MANCILLA-FOTOS-1000x1000-px.jpg",
    ],
  },
  {
    id: 3,
    nombre: "Ayacucho Travel",
    descripcion:
      "Agencia de viajes y turismo que ofrece paquetes y recorridos guiados por los destinos de la region.",
    direccion: "Portal Constitucion 16, Ayacucho",
    telefono: "+51 982 869 725",
    web: "https://www.ayacuchotravel.com/",
    enlace:
      "https://www.google.com/maps/search/?api=1&query=Ayacucho+Travel+Portal+Constitucion+16+Ayacucho",
    imagenes: [
      "https://ayacuchoemprende.munihuamanga.gob.pe/wp-content/uploads/2023/12/AYACUCHO-TRAVEL-PERSONAL-1000x1000-px.jpg",
    ],
  },
  {
    id: 4,
    nombre: "Huancaraylla Travel",
    descripcion:
      "Agencia local con excursiones a Millpu, Wari, Quinua, Vilcashuaman y servicio de guia turistico.",
    direccion: "Portal Independencia 70, Ayacucho",
    telefono: "+51 941 956 688",
    web: "https://www.huancarayllatravel.com/",
    enlace:
      "https://www.google.com/maps/search/?api=1&query=Huancaraylla+Travel+Portal+Independencia+70+Ayacucho",
    imagenes: [
      "https://www.huancarayllatravel.com/images/personal1.jpg",
    ],
  },
  {
    id: 5,
    nombre: "Sisari Travel Peru",
    descripcion:
      "Operador turistico que organiza experiencias culturales, historicas y naturales en Ayacucho y otras regiones.",
    direccion: "Jiron Lima 148, Ayacucho",
    telefono: "+51 925 000 100",
    web: "https://sisaritravel.net/",
    enlace:
      "https://www.google.com/maps/search/?api=1&query=Sisari+Travel+Jiron+Lima+148+Ayacucho",
    imagenes: [
      "https://ayacuchoemprende.munihuamanga.gob.pe/wp-content/uploads/2023/12/TURISMO-SISARI-TRAVEL-1000x1000-px.jpg",
    ],
  },
];

export default function AgenciasTurismo() {
  return (
    <section
      id="agencias"
      className="py-16 px-4 md:px-8 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Descubre Ayacucho
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
            Agencias de turismo y guias
          </h2>

          <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
            Encuentra agencias locales para organizar tus recorridos,
            excursiones y experiencias turisticas en Ayacucho.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {agencias.map((agencia) => (
            <article
              key={agencia.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition duration-300"
            >
              <div className="h-56 bg-slate-100 overflow-hidden">
                <img
                  src={agencia.imagenes[0]}
                  alt={`Fotografia de ${agencia.nombre}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {agencia.nombre}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {agencia.descripcion}
                </p>

                <div className="flex items-start gap-2 text-sm text-slate-600 mb-3">
                  <MapPin
                    size={18}
                    className="text-amber-700 shrink-0 mt-0.5"
                  />
                  <span>{agencia.direccion}</span>
                </div>

                <p className="text-sm text-slate-600 mb-4">
                  Telefono: {agencia.telefono}
                </p>

                <div className="flex flex-col gap-2">
                  <a
                    href={agencia.enlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-amber-700 hover:bg-amber-800 text-white font-semibold py-3 px-4 rounded-xl transition"
                  >
                    <MapPin size={18} />
                    Como llegar con Google Maps
                  </a>

                  <a
                    href={agencia.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium py-3 px-4 rounded-xl transition"
                  >
                    Visitar pagina web
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
