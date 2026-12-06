export interface AtractivoCatalogo {
  slug: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  ubicacion: string;
  imagen: string;
  latitud: number;
  longitud: number;
}

export const atractivosCatalogo: AtractivoCatalogo[] = [
  {
    slug: "mirador-acuchimay",
    nombre: "Mirador Turistico de Acuchimay",
    categoria: "Naturaleza y paisaje",
    descripcion: "Mirador natural desde donde se aprecia una vista panoramica de la ciudad de Huamanga.",
    ubicacion: "Cerro Acuchimay, Ayacucho",
    imagen: "https://consultasenlinea.mincetur.gob.pe/fichaInventario/foto.aspx?cod=526914",
    latitud: -13.1735,
    longitud: -74.2168
  },
  {
    slug: "pampa-de-ayacucho",
    nombre: "Santuario Historico de la Pampa de Ayacucho",
    categoria: "Historia",
    descripcion: "Escenario de la Batalla de Ayacucho del 9 de diciembre de 1824. Destaca su obelisco conmemorativo.",
    ubicacion: "Distrito de Quinua, provincia de Huamanga",
    imagen: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2F20415157-3c33-4274-9ebd-b2c562c4abf3",
    latitud: -13.2214,
    longitud: -74.1686
  },
  {
    slug: "complejo-arqueologico-wari",
    nombre: "Complejo Arqueologico Wari",
    categoria: "Arqueologia",
    descripcion: "Antigua capital de la cultura Wari, con vestigios de construcciones, espacios ceremoniales y estructuras de piedra.",
    ubicacion: "Distrito de Quinua, Ayacucho",
    imagen: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2Fc088c020-e0c4-4efa-96f4-90824905137f",
    latitud: -13.0658,
    longitud: -74.1844
  },
  {
    slug: "aguas-turquesas-millpu",
    nombre: "Aguas Turquesas de Millpu",
    categoria: "Naturaleza",
    descripcion: "Conjunto de pozas naturales de tonos turquesa y verde esmeralda ubicadas entre formaciones rocosas.",
    ubicacion: "Comunidad de Circamarca, distrito de Huancaraylla, Ayacucho",
    imagen: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2F5df8f346-7696-4871-8c85-aa7320f61a42",
    latitud: -13.6269,
    longitud: -74.3114
  },
  {
    slug: "aguas-termales-ruqruqa",
    nombre: "Aguas Termales de Ruqruqa",
    categoria: "Naturaleza y bienestar",
    descripcion: "Pozas termales ubicadas en un entorno andino del distrito de Vilcashuaman.",
    ubicacion: "Vilcashuaman, Ayacucho",
    imagen: "https://gra.regionayacucho.gob.pe/api/proxy-image?url=https%3A%2F%2Ffiles.regionayacucho.gob.pe%2Fpublic%2Ffiles%2F1133e97c-b0ff-4835-a6b1-a231a85d72c3",
    latitud: -13.5686,
    longitud: -73.9189
  },
  {
    slug: "vilcashuaman",
    nombre: "Complejo Arqueologico de Vilcashuaman",
    categoria: "Patrimonio inca",
    descripcion: "Antiguo centro administrativo inca. Destacan el Ushno y el Templo del Sol y la Luna.",
    ubicacion: "Distrito y provincia de Vilcashuaman, Ayacucho",
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Vilcashuaman%20ruins%20and%20main%20plaza.jpg",
    latitud: -13.6581,
    longitud: -73.9544
  },
  {
    slug: "cueva-pikimachay",
    nombre: "Cueva de Pikimachay",
    categoria: "Arqueologia",
    descripcion: "Sitio arqueologico conocido por sus evidencias de ocupacion humana antigua en la region de Ayacucho.",
    ubicacion: "Cercanias de Huanta, Ayacucho",
    imagen: "https://commons.wikimedia.org/wiki/Special:FilePath/Cueva%20de%20Pikimachay%20360.jpg",
    latitud: -13.03862,
    longitud: -74.22839
  }
];
