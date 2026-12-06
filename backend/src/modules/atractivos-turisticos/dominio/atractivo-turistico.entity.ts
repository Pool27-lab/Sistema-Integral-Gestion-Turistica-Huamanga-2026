
export interface AtractivoTuristico {
  id: number;
  categoria_id: number;
  nombre: string;
  descripcion: string | null;
  direccion: string;
  latitud: number | null;
  longitud: number | null;
  horario_visita: string | null;
  costo_entrada: number | null;
  estado: boolean;
  fecha_creacion: Date;
}

export interface CrearAtractivoTuristico {
  categoria_id: number;
  nombre: string;
  descripcion?: string;
  direccion: string;
  latitud?: number;
  longitud?: number;
  horario_visita?: string;
  costo_entrada?: number;
}

export interface ActualizarAtractivoTuristico {
  categoria_id?: number;
  nombre?: string;
  descripcion?: string;
  direccion?: string;
  latitud?: number;
  longitud?: number;
  horario_visita?: string;
  costo_entrada?: number;
}
