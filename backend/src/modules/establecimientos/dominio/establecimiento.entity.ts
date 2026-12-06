
export interface Establecimiento {
  id: number;
  prestador_id: number;
  categoria_id: number;
  nombre: string;
  descripcion: string | null;
  direccion: string;
  telefono: string | null;
  correo: string | null;
  estado: boolean;
  fecha_creacion: Date;
}

export interface CrearEstablecimiento {
  prestador_id: number;
  categoria_id: number;
  nombre: string;
  descripcion?: string;
  direccion: string;
  telefono?: string;
  correo?: string;
}

export interface ActualizarEstablecimiento {
  categoria_id?: number;
  nombre?: string;
  descripcion?: string;
  direccion?: string;
  telefono?: string;
  correo?: string;
  estado?: boolean;
}
