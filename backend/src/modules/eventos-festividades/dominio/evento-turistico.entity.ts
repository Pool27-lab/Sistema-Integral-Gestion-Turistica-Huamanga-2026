export interface EventoTuristico {
  id: number;
  nombre: string;
  descripcion: string | null;
  tipo: string;
  lugar: string;
  fecha_inicio: Date;
  fecha_fin: Date;
  horario: string | null;
  estado: boolean;
  fecha_creacion: Date;
}

export interface CrearEventoTuristico {
  nombre: string;
  descripcion?: string;
  tipo: string;
  lugar: string;
  fecha_inicio: string;
  fecha_fin: string;
  horario?: string;
}

export interface ActualizarEventoTuristico {
  nombre?: string;
  descripcion?: string;
  tipo?: string;
  lugar?: string;
  fecha_inicio?: string;
  fecha_fin?: string;
  horario?: string;
}