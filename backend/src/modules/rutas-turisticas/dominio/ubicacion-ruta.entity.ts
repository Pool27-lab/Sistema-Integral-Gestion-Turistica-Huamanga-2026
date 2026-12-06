
export interface UbicacionRuta {
  id: number;
  ruta_id: number;
  nombre: string;
  descripcion: string | null;
  direccion: string | null;
  latitud: number | null;
  longitud: number | null;
  orden_visita: number;
  fecha_creacion: Date;
}

export interface CrearUbicacionRuta {
  ruta_id: number;
  nombre: string;
  descripcion?: string;
  direccion?: string;
  latitud?: number;
  longitud?: number;
  orden_visita: number;
}

export interface ActualizarUbicacionRuta {
  nombre?: string;
  descripcion?: string;
  direccion?: string;
  latitud?: number;
  longitud?: number;
  orden_visita?: number;
}
