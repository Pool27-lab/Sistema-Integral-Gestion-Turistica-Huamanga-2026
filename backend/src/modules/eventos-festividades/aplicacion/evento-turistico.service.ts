import { EventoTuristicoRepository } from "../infraestructura/evento-turistico.repository";

import {
  CrearEventoTuristico,
  ActualizarEventoTuristico
} from "../dominio/evento-turistico.entity";

const eventoRepository = new EventoTuristicoRepository();

export class EventoTuristicoService {

  async listarTodos() {
    return await eventoRepository.listarTodos();
  }

  async buscarPorId(id: number) {
    const evento = await eventoRepository.buscarPorId(id);

    if (!evento) {
      throw new Error("Evento turistico no encontrado");
    }

    return evento;
  }

  async crear(datos: CrearEventoTuristico) {
    if (datos.fecha_fin < datos.fecha_inicio) {
      throw new Error("La fecha de fin no puede ser anterior a la fecha de inicio");
    }

    return await eventoRepository.crear(datos);
  }

  async actualizar(id: number, datos: ActualizarEventoTuristico) {
    const eventoActual = await eventoRepository.buscarPorId(id);

    if (!eventoActual) {
      throw new Error("Evento turistico no encontrado");
    }

    const fechaInicio = datos.fecha_inicio ?? eventoActual.fecha_inicio.toISOString().slice(0, 10);
    const fechaFin = datos.fecha_fin ?? eventoActual.fecha_fin.toISOString().slice(0, 10);

    if (fechaFin < fechaInicio) {
      throw new Error("La fecha de fin no puede ser anterior a la fecha de inicio");
    }

    const evento = await eventoRepository.actualizar(id, datos);

    if (!evento) {
      throw new Error("Evento turistico no encontrado");
    }

    return evento;
  }

  async desactivar(id: number) {
    const evento = await eventoRepository.desactivar(id);

    if (!evento) {
      throw new Error("Evento turistico no encontrado o ya desactivado");
    }

    return evento;
  }
}