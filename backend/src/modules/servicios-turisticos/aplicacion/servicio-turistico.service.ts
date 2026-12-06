
import {
  ServicioTuristicoRepository
} from "../infraestructura/servicio-turistico.repository";

import {
  CrearServicioTuristico,
  ActualizarServicioTuristico
} from "../dominio/servicio-turistico.entity";

import {
  EstablecimientoRepository
} from "../../establecimientos/infraestructura/establecimiento.repository";

const servicioRepository = new ServicioTuristicoRepository();
const establecimientoRepository = new EstablecimientoRepository();

export class ServicioTuristicoService {

  async listarTodos() {
    return await servicioRepository.listarTodos();
  }

  async buscarPorId(id: number) {
    const servicio = await servicioRepository.buscarPorId(id);

    if (!servicio || !servicio.estado) {
      throw new Error("Servicio turistico no encontrado");
    }

    return servicio;
  }

  async listarPorUsuario(usuarioId: number, establecimientoId: number) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(usuarioId);

    if (!prestadorId) {
      throw new Error("El usuario no tiene un registro de prestador");
    }

    const establecimiento =
      await establecimientoRepository.buscarPorId(establecimientoId);

    if (
      !establecimiento ||
      establecimiento.prestador_id !== prestadorId ||
      !establecimiento.estado
    ) {
      throw new Error(
        "Establecimiento no encontrado o no pertenece al prestador"
      );
    }

    return await servicioRepository.listarPorEstablecimiento(
      establecimientoId
    );
  }

  // Registro realizado por el prestador autenticado.
  async crearPorUsuario(
    usuarioId: number,
    datos: CrearServicioTuristico
  ) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(usuarioId);

    if (!prestadorId) {
      throw new Error("El usuario no tiene un registro de prestador");
    }

    const establecimiento =
      await establecimientoRepository.buscarPorId(datos.establecimiento_id);

    if (
      !establecimiento ||
      establecimiento.prestador_id !== prestadorId ||
      !establecimiento.estado
    ) {
      throw new Error(
        "No puede registrar servicios en este establecimiento"
      );
    }

    return await servicioRepository.crear(datos);
  }

  // Registro realizado por el administrador.
  async crearPorAdministrador(datos: CrearServicioTuristico) {
    const establecimiento =
      await establecimientoRepository.buscarPorId(datos.establecimiento_id);

    if (!establecimiento || !establecimiento.estado) {
      throw new Error("El establecimiento no existe o está inactivo");
    }

    return await servicioRepository.crear(datos);
  }

  async actualizarPorUsuario(
    usuarioId: number,
    servicioId: number,
    datos: ActualizarServicioTuristico
  ) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(usuarioId);

    if (!prestadorId) {
      throw new Error("El usuario no tiene un registro de prestador");
    }

    const servicio = await servicioRepository.buscarPorId(servicioId);

    if (!servicio || !servicio.estado) {
      throw new Error("Servicio turistico no encontrado");
    }

    const establecimiento =
      await establecimientoRepository.buscarPorId(
        servicio.establecimiento_id
      );

    if (
      !establecimiento ||
      establecimiento.prestador_id !== prestadorId
    ) {
      throw new Error("No tiene permiso para actualizar este servicio");
    }

    return await servicioRepository.actualizarPorEstablecimiento(
      servicioId,
      servicio.establecimiento_id,
      datos
    );
  }

  async desactivarPorUsuario(
    usuarioId: number,
    servicioId: number
  ) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(usuarioId);

    if (!prestadorId) {
      throw new Error("El usuario no tiene un registro de prestador");
    }

    const servicio = await servicioRepository.buscarPorId(servicioId);

    if (!servicio || !servicio.estado) {
      throw new Error("Servicio turistico no encontrado");
    }

    const establecimiento =
      await establecimientoRepository.buscarPorId(
        servicio.establecimiento_id
      );

    if (
      !establecimiento ||
      establecimiento.prestador_id !== prestadorId
    ) {
      throw new Error("No tiene permiso para desactivar este servicio");
    }

    return await servicioRepository.desactivarPorEstablecimiento(
      servicioId,
      servicio.establecimiento_id
    );
  }
}
