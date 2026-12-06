
import api from "../../services/api";

export interface AtractivoTuristico {
  id: number;
  nombre: string;
  descripcion: string;
  direccion: string;
  latitud: string;
  longitud: string;
  horario_visita: string;
  costo_entrada: string;
  categoria: string;
}

interface RespuestaAtractivos {
  success: boolean;
  total: number;
  datos: AtractivoTuristico[];
}

export const obtenerAtractivos = async (): Promise<AtractivoTuristico[]> => {
  const respuesta = await api.get<RespuestaAtractivos>(
    "/consultas-turisticas/atractivos"
  );

  return respuesta.data.datos;
};
