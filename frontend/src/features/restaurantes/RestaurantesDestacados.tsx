
import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, ExternalLink } from "lucide-react";

const restaurantes = [
  {
    id: 1,
    nombre: "Restaurante Las Flores",
    tipo: "Comida tipica ayacuchana",
    descripcion: "Disfruta platos tradicionales como puca picante, cuy frito y chicharron huamanguino.",
    direccion: "Jr. Jose Olaya 106, Ayacucho",
    enlace: "https://ayacuchoemprende.munihuamanga.gob.pe/project/recreo-las-flores/",
    imagenes: [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/24/bb/13/ad/restaurante-las-flores.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/25/a7/74/aa/delicioso-mixto-cuy-chicharron.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/04/8c/77/caption.jpg?h=500&s=1&w=900",
],
  },
  {
    id: 2,
    nombre: "ViaVia Cafe Ayacucho",
    tipo: "Cocina peruana y cafeteria",
    descripcion: "Un espacio para disfrutar desayunos, platos a la carta, postres y bebidas.",
    direccion: "Jr. 28 de Julio 540, Ayacucho",
    enlace: "https://rutasdelperu.pe/servicio-turistico/viavia-cafe-ayacucho",
    imagenes: [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/f2/11/66/restaurante.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/61/54/ff/interior-del-via-via.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/69/c9/8b/enjoy-the-view.jpg?h=500&s=1&w=900",
],
  },
  {
    id: 3,
    nombre: "Sukre Restaurant",
    tipo: "Comida peruana",
    descripcion: "Disfruta de la gastronomia peruana en un ambiente cercano a la Plaza Mayor.",
    direccion: "Portal Constitucion 8, Plaza Mayor, Ayacucho",
    enlace: "https://www.google.com/maps/search/?api=1&query=Sukre+Restaurant+Ayacucho",
    imagenes: [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/d3/25/99/lovely-balcony.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/c9/37/60/img-20210903-084435-largejpg.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/69/1a/19/img-20191129-wa0010-largejpg.jpg?h=500&s=1&w=900",
],
  },
  {
    id: 4,
    nombre: "Mestizo Cafe Restaurante",
    tipo: "Cocina peruana y fusion",
    descripcion: "Combina sabores tradicionales y contemporaneos, con cafe y bebidas artesanales.",
    direccion: "Jr. Cusco 241, Ayacucho",
    enlace: "https://rutasdelperu.pe/servicio-turistico/mestizo-cafe-restaurante",
    imagenes: [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/0c/03/96/encuentranos-en-jr-cuzco.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/a8/4b/98/platos-tipicos.jpg?h=500&s=1&w=900",
  "https://img02.restaurantguru.com/cf77-Restaurant-Mestizo-food.jpg",
],
  },
 {
  id: 5,
  nombre: "Wayra Kusi",
  tipo: "Comida peruana",
  descripcion: "Una alternativa local para disfrutar desayunos y comidas en el centro de Ayacucho.",
  direccion: "Jr. 9 de Diciembre 143, Ayacucho",
  enlace: "https://www.google.com/maps/search/?api=1&query=Wayra+Kusi+Ayacucho",
imagenes: [
  "https://lh3.googleusercontent.com/grass-cs/AABkmLecZ-CPaGmmvYKrHiLZUbNbuwmplgLT8KA94mOvYTCnTu6ISn3XV_IxTPckMjETQc4DfU4qgnPgS8vaBFrQq28i73PTLNwKdFk47TzKyOo_TbQSjTmarAXy3dxPclQwxxg4YiV8zIlzcXu7=w1200-h900-k-no",
  "https://img4.restaurantguru.com/w166/rfc7-food-Wayra-Kusi.jpg",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/21/71/90/cc/musica-en-vivo.jpg?h=500&s=1&w=900",
],
},
  {
    id: 6,
    nombre: "Magia Negra Taberna Trattoria",
    tipo: "Pizzeria y trattoria",
    descripcion: "Un lugar para disfrutar pizzas y una propuesta de taberna en el centro de la ciudad.",
    direccion: "Jr. Bellido 349, Ayacucho",
    enlace: "https://www.google.com/maps/search/?api=1&query=Magia+Negra+Taberna+Trattoria+Ayacucho",
    imagenes: [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/43/ce/9c/bar.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/e1/17/9f/magia-negra.jpg?h=500&s=1&w=900",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/43/ce/9c/bar.jpg?h=500&s=1&w=900",
],
  },
];

export default function RestaurantesDestacados() {
  const [imagenesActuales, setImagenesActuales] = useState<Record<number, number>>({});

  const cambiarImagen = (id: number, cantidad: number) => {
    setImagenesActuales((actuales) => {
      const indiceActual = actuales[id] ?? 0;
      const nuevoIndice =
        (indiceActual + cantidad + 3) % 3;

      return { ...actuales, [id]: nuevoIndice };
    });
  };

  return (
    <section id="restaurantes" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Gastronomia local
          </span>

          <h2 className="mb-5 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Sabores de Huamanga
          </h2>

          <p className="text-base leading-7 text-slate-600 md:text-lg">
            Descubre restaurantes donde podras disfrutar la comida tradicional
            ayacuchana, la cocina peruana y nuevas experiencias gastronomicas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {restaurantes.map((restaurante) => {
            const indice = imagenesActuales[restaurante.id] ?? 0;

            return (
              <article
                key={restaurante.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <img
                    src={restaurante.imagenes[indice]}
                    alt={`Imagen referencial de ${restaurante.nombre}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-700 shadow">
                    Imagen referencial
                  </span>

                  <button
                    type="button"
                    onClick={() => cambiarImagen(restaurante.id, -1)}
                    aria-label="Fotografia anterior"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition hover:bg-white"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <button
                    type="button"
                    onClick={() => cambiarImagen(restaurante.id, 1)}
                    aria-label="Fotografia siguiente"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition hover:bg-white"
                  >
                    <ChevronRight size={20} />
                  </button>

                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
                    {indice + 1} de 3
                  </div>
                </div>

                <div className="p-6">
                  <span className="mb-3 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                    {restaurante.tipo}
                  </span>

                  <h3 className="mb-3 text-xl font-bold text-slate-900">
                    {restaurante.nombre}
                  </h3>

                  <p className="mb-5 min-h-[48px] text-sm leading-6 text-slate-600">
                    {restaurante.descripcion}
                  </p>

                  <div className="mb-5 flex items-start gap-2 text-sm text-slate-500">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-amber-600" />
                    <span>{restaurante.direccion}</span>
                  </div>

                  <a
                    href={restaurante.enlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
                  >
                    Mas informacion
                    <ExternalLink size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
