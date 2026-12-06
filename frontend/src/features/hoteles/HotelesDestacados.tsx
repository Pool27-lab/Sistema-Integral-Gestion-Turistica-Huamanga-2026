
import { useState } from "react";
import {
  MapPin,
  Utensils,
  ChevronLeft,
  ChevronRight,
  Camera,
  ExternalLink,
  ImageOff,
} from "lucide-react";

interface Hotel {
  nombre: string;
  direccion: string;
  descripcion: string;
  alimentacion: string;
  comodidades: string[];
  web: string;
  imagenes: string[];
  imagenesReferenciales: boolean;
}

const hoteles: Hotel[] = [
  {
    nombre: "Altipacha Ayacucho Hotel",
    direccion: "Jr. 28 de Julio 527, Ayacucho",
    descripcion:
      "Hotel con identidad ayacuchana, habitaciones de distintas categorías y ubicación cercana a los atractivos del centro histórico.",
    alimentacion:
      "Ofrece desayuno buffet y cuenta con restaurante y cafetería. Consulta las condiciones del servicio al reservar.",
    comodidades: [
      "Wi-Fi",
      "Estacionamiento privado",
      "Limpieza diaria",
      "Servicio de planchado",
      "Ascensor",
      "Restaurante",
      "Bar",
    ],
    web: "https://www.kayak.com.pe/Ayacucho-Hoteles-Altipacha-Ayacucho-Hotel.4819362.ksp",
    imagenes: [
      "https://images.trvl-media.com/lodging/35000000/34370000/34367800/34367771/6a8539f5.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/a2/03/07/caption.jpg?h=500&s=1&w=900",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/77/e8/99/altipacha-hotel-ayacucho.jpg?h=-1&s=1&w=700",
    ],
    imagenesReferenciales: false,
  },
  {
    nombre: "DM Hoteles Ayacucho",
    direccion: "Jr. 9 de Diciembre 184, Ayacucho",
    descripcion:
      "Hotel tradicional ubicado frente a la Plaza de Armas de Huamanga, con habitaciones y espacios para eventos.",
    alimentacion:
      "Cuenta con restaurante y bar, con platos nacionales e internacionales. También ofrece desayuno buffet.",
    comodidades: [
      "Wi-Fi",
      "Estacionamiento gratuito",
      "Lavandería",
      "Salones para eventos",
      "Business center",
      "TV por cable",
      "Restaurante",
      "Bar",
    ],
    web: "https://www.kayak.com.pe/Ayacucho-Hoteles-Plaza-Hotel-Ayacucho.98794.ksp",
    imagenes: [
      "https://dmhoteles.pe/wp-content/uploads/2019/06/Portada-de-Facebook-Comida-para-Llevar-Mosaico-Negro.png",
      "https://dmhoteles.pe/wp-content/uploads/2019/06/Web-Habitaciones--1024x577.jpg",
      "https://dmhoteles.pe/wp-content/uploads/2019/06/dm-hoteles-peru-ayacucho-habitacion-triple-1.jpg",
    ],
    imagenesReferenciales: false,
  },
  {
    nombre: "Hotel Santa Rosa",
    direccion: "Jirón Lima 166, Ayacucho",
    descripcion:
      "Hotel ubicado en el centro de Huamanga, cerca de la Plaza de Armas y de los principales atractivos de la ciudad.",
    alimentacion:
      "Dispone de restaurante y bar-cafetería. Consulta directamente las condiciones del desayuno.",
    comodidades: [
      "Wi-Fi",
      "Recepción las 24 horas",
      "Bar-cafetería",
      "Servicio de limpieza",
      "Baño privado",
      "Salón de eventos",
    ],
    web: "https://www.trivago.pe/es-PE/oar/hotel-santa-rosa-ayacucho?search=100-1099860",
    imagenes: [
      "https://images.trvl-media.com/lodging/38000000/37240000/37233400/37233335/3754137b.jpg?impolicy=resizecrop&ra=fit&rw=598",
      "https://images.trvl-media.com/lodging/38000000/37240000/37233400/37233335/40b1bc93.jpg?impolicy=resizecrop&ra=fit&rw=297",
      "https://images.trvl-media.com/lodging/38000000/37240000/37233400/37233335/dc2f64e3.jpg?impolicy=resizecrop&ra=fit&rw=297",
    ],
    imagenesReferenciales: false,
  },
  {
    nombre: "Hotel La Colmena",
    direccion: "Jr. Cusco 140, Ayacucho",
    descripcion:
      "Establecimiento de hospedaje y alimentación ubicado cerca de la Plaza de Armas de Ayacucho.",
    alimentacion:
      "Cuenta con servicio de restaurante y opciones de desayuno. Consulta su carta, horarios y disponibilidad.",
    comodidades: [
      "Restaurante",
      "Habitaciones",
      "Desayuno",
      "Baño privado",
      "Wi-Fi",
      "Atención al huésped",
    ],
    web: "https://booknow.visitoman.om/es/accommodation/master-3312069/hotel-la-colmena",
    imagenes: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=900",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900",
    ],
    imagenesReferenciales: true,
  },
  {
    nombre: "Hotel Rivera",
    direccion: "Jr. Callao 316, Ayacucho",
    descripcion:
      "Hotel ubicado en el centro de Ayacucho, con habitaciones y servicios para visitantes.",
    alimentacion:
      "Consulta las condiciones del desayuno y los servicios de alimentación al momento de reservar.",
    comodidades: [
      "Habitaciones",
      "Baño privado",
      "Recepción",
      "Servicios de hospedaje",
      "Atención al huésped",
    ],
    web: "https://www.centraldereservas.com/hoteles/peru/ayacucho/ayacucho/hotel-rivera",
    imagenes: [
      "https://z.cdrst.com/foto/hotel-sf/cb04dba/granderesp/foto-hotel-cb04310.jpg",
      "https://z.cdrst.com/foto/hotel-sf/cb04dbc/granderesp/foto-hotel-cb04312.jpg",
      "https://z.cdrst.com/foto/hotel-sf/17c7972/granderesp/foto-hotel-17c6ec8.jpg",
    ],
    imagenesReferenciales: false,
  },
  {
    nombre: "Casa Andina Standard Ayacucho",
    direccion: "Portal Constitución 004, Plaza de Armas, Ayacucho",
    descripcion:
      "Hotel ubicado en la Plaza de Armas de Huamanga, con habitaciones inspiradas en la cultura ayacuchana y espacios de estilo contemporáneo.",
    alimentacion:
      "Cuenta con restaurante La Plaza y servicio de desayuno. Consulta si está incluido en la tarifa elegida.",
    comodidades: [
      "Wi-Fi",
      "Restaurante",
      "Desayuno",
      "Bar",
      "Servicio a la habitación",
      "Recepción",
      "Lavandería",
    ],
    web: "https://www.casa-andina.com/es/destinos/ayacucho/hoteles/casa-andina-standard-ayacucho",
    imagenes: [
      "https://live.staticflickr.com/65535/54504376459_4431cf75f5.jpg",
      "https://live.staticflickr.com/65535/54504190021_a5ceaf42e9.jpg",
      "https://live.staticflickr.com/65535/54503330312_c14c500fa0.jpg",
    ],
    imagenesReferenciales: false,
  },
];

export default function HotelesDestacados() {
  const [indices, setIndices] = useState<number[]>(
    hoteles.map(() => 0)
  );

  const [imagenesFallidas, setImagenesFallidas] = useState<
    Record<string, boolean>
  >({});

  const cambiarImagen = (
    hotelIndex: number,
    direccion: number
  ) => {
    const total = hoteles[hotelIndex].imagenes.length;

    setIndices((actuales) =>
      actuales.map((indice, i) =>
        i === hotelIndex
          ? (indice + direccion + total) % total
          : indice
      )
    );
  };

  const seleccionarImagen = (
    hotelIndex: number,
    imagenIndex: number
  ) => {
    setIndices((actuales) =>
      actuales.map((valor, i) =>
        i === hotelIndex ? imagenIndex : valor
      )
    );
  };

  return (
    <section
      id="hoteles-destacados"
      className="bg-[#f4f6f8] py-20"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* ENCABEZADO */}
        <div className="mb-12 text-center">
          <p className="font-bold uppercase tracking-[.2em] text-[#b58b43]">
            Hospedajes recomendados
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#102b46] md:text-4xl">
            Hoteles destacados de Huamanga
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Conoce algunas alternativas de alojamiento, sus
            opciones de alimentación y las comodidades que
            ofrecen.
          </p>
        </div>

        {/* TARJETAS */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {hoteles.map((hotel, hotelIndex) => {
            const indiceActual = indices[hotelIndex];
            const claveImagen = `${hotelIndex}-${indiceActual}`;
            const imagenFallida =
              imagenesFallidas[claveImagen] ?? false;

            return (
              <article
                key={hotel.nombre}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* GALERIA */}
                <div className="group relative h-64 overflow-hidden bg-slate-200">

                  <a
                    href={hotel.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver información de ${hotel.nombre}`}
                    className="block h-full w-full"
                  >
                    {!imagenFallida ? (
                      <img
                        key={claveImagen}
                        src={hotel.imagenes[indiceActual]}
                        alt={`Fotografía ${indiceActual + 1} de ${hotel.nombre}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={() => {
                          setImagenesFallidas((actuales) => ({
                            ...actuales,
                            [claveImagen]: true,
                          }));
                        }}
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-3 bg-slate-200 text-slate-500">
                        <ImageOff size={42} />
                        <span className="text-sm font-medium">
                          Fotografía no disponible
                        </span>
                      </div>
                    )}
                  </a>

                  {/* ANTERIOR */}
                  <button
                    type="button"
                    onClick={() =>
                      cambiarImagen(hotelIndex, -1)
                    }
                    aria-label={`Fotografía anterior de ${hotel.nombre}`}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#102b46] shadow-md transition hover:bg-white"
                  >
                    <ChevronLeft size={23} />
                  </button>

                  {/* SIGUIENTE */}
                  <button
                    type="button"
                    onClick={() =>
                      cambiarImagen(hotelIndex, 1)
                    }
                    aria-label={`Fotografía siguiente de ${hotel.nombre}`}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#102b46] shadow-md transition hover:bg-white"
                  >
                    <ChevronRight size={23} />
                  </button>

                  {/* INDICADORES */}
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                    {hotel.imagenes.map((_, imagenIndex) => (
                      <button
                        key={imagenIndex}
                        type="button"
                        onClick={() =>
                          seleccionarImagen(
                            hotelIndex,
                            imagenIndex
                          )
                        }
                        aria-label={`Ver fotografía ${imagenIndex + 1} de ${hotel.nombre}`}
                        className={`h-2.5 w-2.5 rounded-full border border-white transition ${
                          indiceActual === imagenIndex
                            ? "bg-white"
                            : "bg-white/40 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>

                  {/* CONTADOR */}
                  <div className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
                    {indiceActual + 1} / {hotel.imagenes.length}
                  </div>
                </div>

                {/* INFORMACION */}
                <div className="p-6">

                  {hotel.imagenesReferenciales && (
                    <p className="mb-3 flex items-center gap-2 text-xs text-amber-700">
                      <Camera size={15} />
                      Fotografías ilustrativas o referenciales
                    </p>
                  )}

                  <h3 className="text-xl font-bold text-[#102b46]">
                    {hotel.nombre}
                  </h3>

                  {/* DIRECCION */}
                  <p className="mt-3 flex items-start gap-2 text-sm text-slate-500">
                    <MapPin
                      className="mt-0.5 shrink-0 text-[#b58b43]"
                      size={18}
                    />
                    <span>{hotel.direccion}</span>
                  </p>

                  {/* DESCRIPCION */}
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    {hotel.descripcion}
                  </p>

                  {/* ALIMENTACION */}
                  <div className="mt-5 rounded-xl bg-[#f8f7f4] p-4">
                    <h4 className="flex items-center gap-2 font-bold text-[#102b46]">
                      <Utensils
                        size={18}
                        className="text-[#b58b43]"
                      />
                      Alimentación
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {hotel.alimentacion}
                    </p>
                  </div>

                  {/* COMODIDADES */}
                  <div className="mt-5">
                    <h4 className="font-bold text-[#102b46]">
                      Comodidades y servicios
                    </h4>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {hotel.comodidades.map((comodidad) => (
                        <span
                          key={comodidad}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                        >
                          {comodidad}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* MAS INFORMACION */}
                  <a
                    href={hotel.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#102b46] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#b58b43]"
                  >
                    Más información
                    <ExternalLink size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* NOTA */}
        <p className="mt-8 text-center text-xs leading-6 text-slate-400">
          Los servicios, precios y condiciones pueden variar.
          Confirma directamente con cada establecimiento antes
          de reservar. Algunas fotografías son ilustrativas.
        </p>
      </div>
    </section>
  );
}
