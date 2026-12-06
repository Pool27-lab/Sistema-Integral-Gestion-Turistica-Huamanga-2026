
export interface RutaTuristica {
  id: number;
  nombre: string;
  descripcion: string | null;
  duracion_estimada: string | null;
  distancia_km: number | null;
  estado: boolean;
  fecha_creacion: Date;
}

export interface CrearRutaTuristica {
  nombre: string;
  descripcion?: string;
  duracion_estimada?: string;
  distancia_km?: number;
}

export interface ActualizarRutaTuristica {
  nombre?: string;
  descripcion?: string;
  duracion_estimada?: string;
  distancia_km?: number;
}
