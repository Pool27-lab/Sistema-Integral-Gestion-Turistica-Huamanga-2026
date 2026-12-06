
 export interface Usuario {
  id: number;
  nombres: string;
  apellidos: string;
  correo: string;
  password_hash: string;
  rol_id: number;
  rol_nombre: string;
  estado: boolean;
  estado_aprobacion?: string | null;
}

  export interface CrearUsuario {
    nombres: string;
    apellidos: string;
    correo: string;
    password: string;
    rol_id: number;
  }

  export interface ActualizarUsuario {
    nombres?: string;
    apellidos?: string;
    correo?: string;
    password?: string;
    estado?: boolean;
  }

  // Datos para registrar un prestador turístico
  export interface CrearPrestador {
    nombres: string;
    apellidos: string;
    correo: string;
    password: string;
    razon_social: string;
    telefono: string;
    direccion: string;
  }
