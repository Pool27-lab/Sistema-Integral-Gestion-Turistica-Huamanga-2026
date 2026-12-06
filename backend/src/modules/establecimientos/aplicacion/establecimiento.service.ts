
import {
  EstablecimientoRepository
} from "../infraestructura/establecimiento.repository";

import {
  ActualizarEstablecimiento
} from "../dominio/establecimiento.entity";

const establecimientoRepository = new EstablecimientoRepository();

export class EstablecimientoService {

  async listarTodos() {
    return await establecimientoRepository.listarTodos();
  }

  async listarPorUsuario(usuarioId: number) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(usuarioId);

    if (!prestadorId) {
      throw new Error("El usuario no tiene un registro de prestador");
    }

    return await establecimientoRepository.listarPorPrestador(prestadorId);
  }

  async buscarPorId(id: number) {
    const establecimiento =
      await establecimientoRepository.buscarPorIdPublicado(id);

    if (!establecimiento) {
      throw new Error("Establecimiento no encontrado");
    }

    return establecimiento;
  }

  // Registro realizado por el prestador autenticado.
  async crearPorUsuario(
    usuarioId: number,
    datos: {
      categoria_id: number;
      nombre: string;
      descripcion?: string;
      direccion: string;
      telefono?: string;
      correo?: string;
    }
  ) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(usuarioId);

    if (!prestadorId) {
      throw new Error("El usuario no tiene un registro de prestador");
    }

    return await establecimientoRepository.crear({
      prestador_id: prestadorId,
      ...datos
    });
  }

  // Registro realizado por el administrador para un prestador seleccionado.
  async crearPorAdministrador(
    usuarioPrestadorId: number,
    datos: {
      categoria_id: number;
      nombre: string;
      descripcion?: string;
      direccion: string;
      telefono?: string;
      correo?: string;
    }
  ) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(
        usuarioPrestadorId
      );

    if (!prestadorId) {
      throw new Error("El usuario seleccionado no tiene un registro de prestador");
    }

    return await establecimientoRepository.crear({
      prestador_id: prestadorId,
      ...datos
    });
  }

  async actualizarPorUsuario(
    usuarioId: number,
    establecimientoId: number,
    datos: ActualizarEstablecimiento
  ) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(usuarioId);

    if (!prestadorId) {
      throw new Error("El usuario no tiene un registro de prestador");
    }

    const establecimiento =
      await establecimientoRepository.actualizarPorPrestador(
        establecimientoId,
        prestadorId,
        datos
      );

    if (!establecimiento) {
      throw new Error(
        "Establecimiento no encontrado o no pertenece al prestador"
      );
    }

    return establecimiento;
  }

  async desactivarPorUsuario(
    usuarioId: number,
    establecimientoId: number
  ) {
    const prestadorId =
      await establecimientoRepository.buscarPrestadorIdPorUsuario(usuarioId);

    if (!prestadorId) {
      throw new Error("El usuario no tiene un registro de prestador");
    }

    const establecimiento =
      await establecimientoRepository.desactivarPorPrestador(
        establecimientoId,
        prestadorId
      );

    if (!establecimiento) {
      throw new Error(
        "Establecimiento no encontrado, no pertenece al prestador o ya está desactivado"
      );
    }

    return establecimiento;
  }
}
