
import { UbicacionRutaRepository } from "../infraestructura/ubicacion-ruta.repository";
import {
  CrearUbicacionRuta,
  ActualizarUbicacionRuta
} from "../dominio/ubicacion-ruta.entity";
import { RutaTuristicaRepository } from "../infraestructura/ruta-turistica.repository";

const ubicacionRepository = new UbicacionRutaRepository();
const rutaRepository = new RutaTuristicaRepository();

export class UbicacionRutaService {
  async listarPorRuta(rutaId: number) {
    await rutaRepository.buscarPorId(rutaId);
    return await ubicacionRepository.listarPorRuta(rutaId);
  }

  async buscarPorId(id: number) {
    const ubicacion = await ubicacionRepository.buscarPorId(id);

    if (!ubicacion) {
      throw new Error("Ubicacion no encontrada");
    }

    return ubicacion;
  }

  async crear(datos: CrearUbicacionRuta) {
    const ruta = await rutaRepository.buscarPorId(datos.ruta_id);

    if (!ruta) {
      throw new Error("La ruta turistica no existe o esta desactivada");
    }

    return await ubicacionRepository.crear(datos);
  }

  async actualizar(id: number, datos: ActualizarUbicacionRuta) {
    const ubicacion = await ubicacionRepository.actualizar(id, datos);

    if (!ubicacion) {
      throw new Error("Ubicacion no encontrada");
    }

    return ubicacion;
  }

  async eliminar(id: number) {
    const ubicacion = await ubicacionRepository.eliminar(id);

    if (!ubicacion) {
      throw new Error("Ubicacion no encontrada");
    }

    return ubicacion;
  }
}
