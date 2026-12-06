
export interface ServicioTuristico {
  id: number;
  establecimiento_id: number;
  categoria_id: number;
  nombre: string;
  descripcion: string | null;
  precio_referencial: number | null;
  estado: boolean;
  fecha_creacion: Date;
}

export interface CrearServicioTuristico {
  establecimiento_id: number;
  categoria_id: number;
  nombre: string;
  descripcion?: string;
  precio_referencial?: number;
}

export interface ActualizarServicioTuristico {
  categoria_id?: number;
  nombre?: string;
  descripcion?: string;
  precio_referencial?: number;
  estado?: boolean;
}
