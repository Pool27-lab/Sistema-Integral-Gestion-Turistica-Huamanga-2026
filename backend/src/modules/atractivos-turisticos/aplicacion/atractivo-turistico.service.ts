
import { AtractivoTuristicoRepository } from "../infraestructura/atractivo-turistico.repository";

import {
  CrearAtractivoTuristico,
  ActualizarAtractivoTuristico
} from "../dominio/atractivo-turistico.entity";

const atractivoRepository = new AtractivoTuristicoRepository();

export class AtractivoTuristicoService {

  // Listar atractivos turisticos activos
  async listarTodos() {
    return await atractivoRepository.listarTodos();
  }

  // Buscar atractivo por ID
  async buscarPorId(id: number) {
    const atractivo = await atractivoRepository.buscarPorId(id);

    if (!atractivo) {
      throw new Error("Atractivo turistico no encontrado");
    }

    return atractivo;
  }

  // Registrar atractivo turistico
  async crear(datos: CrearAtractivoTuristico) {
    return await atractivoRepository.crear(datos);
  }

  // Actualizar atractivo turistico
  async actualizar(
    id: number,
    datos: ActualizarAtractivoTuristico
  ) {
    const atractivo = await atractivoRepository.actualizar(id, datos);

    if (!atractivo) {
      throw new Error("Atractivo turistico no encontrado");
    }

    return atractivo;
  }

  // Desactivar atractivo turistico
  async desactivar(id: number) {
    const atractivo = await atractivoRepository.desactivar(id);

    if (!atractivo) {
      throw new Error("Atractivo turistico no encontrado o ya desactivado");
    }

    return atractivo;
  }
}
