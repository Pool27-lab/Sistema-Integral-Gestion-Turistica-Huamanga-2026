
import api from "../../services/api";

export interface EventoTuristico {
  id: number;
  nombre: string;
  descripcion: string;
  tipo: string;
  lugar: string;
  fecha_inicio: string;
  fecha_fin: string;
  horario: string;
}

interface RespuestaEventos {
  success: boolean;
  total: number;
  datos: EventoTuristico[];
}

export const obtenerEventos = async (): Promise<EventoTuristico[]> => {
  const respuesta = await api.get<RespuestaEventos>(
    "/consultas-turisticas/eventos"
  );

  return respuesta.data.datos;
};
