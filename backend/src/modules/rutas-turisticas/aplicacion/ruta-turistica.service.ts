
import { RutaTuristicaRepository } from "../infraestructura/ruta-turistica.repository";
import {
  CrearRutaTuristica,
  ActualizarRutaTuristica
} from "../dominio/ruta-turistica.entity";

const rutaRepository = new RutaTuristicaRepository();

export class RutaTuristicaService {
  async listarTodas() {
    return await rutaRepository.listarTodas();
  }

  async buscarPorId(id: number) {
    const ruta = await rutaRepository.buscarPorId(id);

    if (!ruta) {
      throw new Error("Ruta turistica no encontrada");
    }

    return ruta;
  }

  async crear(datos: CrearRutaTuristica) {
    return await rutaRepository.crear(datos);
  }

  async actualizar(id: number, datos: ActualizarRutaTuristica) {
    const ruta = await rutaRepository.actualizar(id, datos);

    if (!ruta) {
      throw new Error("Ruta turistica no encontrada");
    }

    return ruta;
  }

  async desactivar(id: number) {
    const ruta = await rutaRepository.desactivar(id);

    if (!ruta) {
      throw new Error("Ruta turistica no encontrada o ya desactivada");
    }

    return ruta;
  }
}
