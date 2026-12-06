
import api from "../../services/api";

export interface ServicioTuristico {
  id: number;
  nombre: string;
  descripcion: string;
  precio_referencial: string | number;
  establecimiento_id: number;
  establecimiento: string;
  categoria: string;
}

interface RespuestaServicios {
  success: boolean;
  total: number;
  datos: ServicioTuristico[];
}

export const obtenerServicios = async (): Promise<ServicioTuristico[]> => {
  const respuesta = await api.get<RespuestaServicios>(
    "/consultas-turisticas/servicios"
  );

  return respuesta.data.datos;
};
