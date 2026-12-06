
import api from "../../services/api";

export interface Establecimiento {
  id: number;
  nombre: string;
  descripcion: string;
  direccion: string;
  telefono: string;
  correo: string;
  categoria: string;
}

interface RespuestaEstablecimientos {
  success: boolean;
  total: number;
  datos: Establecimiento[];
}

export const obtenerEstablecimientos = async (): Promise<Establecimiento[]> => {
  const respuesta = await api.get<RespuestaEstablecimientos>(
    "/consultas-turisticas/establecimientos"
  );

  return respuesta.data.datos;
};
