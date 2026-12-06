
import api from "../../services/api";

export interface RutaTuristica {
  id: number;
  nombre: string;
  descripcion: string;
  duracion_estimada: string;
  distancia_km: string | number;
}

export interface UbicacionRuta {
  id: number;
  ruta_id: number;
  nombre: string;
  descripcion: string;
  direccion: string;
  latitud: number;
  longitud: number;
  orden_visita: number;
}

interface RespuestaRutas {
  success: boolean;
  total: number;
  datos: RutaTuristica[];
}

interface RespuestaUbicaciones {
  success: boolean;
  total: number;
  datos: {
    id: number;
    ruta_id: number;
    nombre: string;
    descripcion: string;
    direccion: string;
    latitud: string | number;
    longitud: string | number;
    orden_visita: number;
  }[];
}

export const obtenerRutas = async (): Promise<RutaTuristica[]> => {
  const respuesta = await api.get<RespuestaRutas>(
    "/consultas-turisticas/rutas"
  );

  return respuesta.data.datos;
};

export const obtenerUbicacionesPorRuta = async (
  rutaId: number
): Promise<UbicacionRuta[]> => {
  const respuesta = await api.get<RespuestaUbicaciones>(
    `/ubicaciones-ruta/ruta/${rutaId}`
  );

  return respuesta.data.datos
    .map((ubicacion) => ({
      ...ubicacion,
      latitud: Number(ubicacion.latitud),
      longitud: Number(ubicacion.longitud),
    }))
    .sort((a, b) => a.orden_visita - b.orden_visita);
};
