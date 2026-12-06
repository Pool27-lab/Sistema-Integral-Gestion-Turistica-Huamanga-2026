
import bcrypt from "bcrypt";

import {
  CrearUsuario,
  ActualizarUsuario,
  CrearPrestador
} from "../dominio/usuario.entity";

import { UsuarioRepository } from "../infraestructura/usuario.repository";

const usuarioRepository = new UsuarioRepository();

export class UsuarioService {

  // Listar usuarios
  async listarTodos() {
    return await usuarioRepository.listarTodos();
  }

  // Buscar usuario por ID
  async buscarPorId(id: number) {
    const usuario = await usuarioRepository.buscarPorId(id);

    if (!usuario) {
      throw new Error("Usuario no encontrado");
    }

    return usuario;
  }

  // Registrar usuario
  async crear(datos: CrearUsuario) {
    const passwordHash = await bcrypt.hash(datos.password, 10);

    return await usuarioRepository.crear({
      ...datos,
      password: passwordHash
    });
  }

  // Registrar prestador turístico
  async crearPrestador(datos: CrearPrestador) {
    const passwordHash = await bcrypt.hash(datos.password, 10);

    return await usuarioRepository.crearPrestador({
      ...datos,
      password: passwordHash
    });
  }

  // Actualizar usuario
  async actualizar(id: number, datos: ActualizarUsuario) {
    const usuarioExistente = await this.buscarPorId(id);

    // Evitar desactivar al último administrador activo
    if (
      datos.estado === false &&
      usuarioExistente.rol_nombre === "ADMINISTRADOR" &&
      usuarioExistente.estado === true
    ) {
      const totalAdministradores =
        await usuarioRepository.contarAdministradoresActivos();

      if (totalAdministradores <= 1) {
        throw new Error("No se puede desactivar al último administrador activo");
      }
    }

    const datosActualizados: ActualizarUsuario = {
      ...datos
    };

    if (datos.password) {
      datosActualizados.password = await bcrypt.hash(
        datos.password,
        10
      );
    }

    const usuario = await usuarioRepository.actualizar(
      id,
      datosActualizados
    );

    if (!usuario) {
      throw new Error("No se pudo actualizar el usuario");
    }

    return usuario;
  }

  // Desactivar usuario
  async desactivar(id: number) {
    const usuarioExistente = await this.buscarPorId(id);

    // Evitar desactivar al último administrador activo
    if (
      usuarioExistente.rol_nombre === "ADMINISTRADOR" &&
      usuarioExistente.estado === true
    ) {
      const totalAdministradores =
        await usuarioRepository.contarAdministradoresActivos();

      if (totalAdministradores <= 1) {
        throw new Error("No se puede desactivar al último administrador activo");
      }
    }

    const usuario = await usuarioRepository.desactivar(id);

    if (!usuario) {
      throw new Error("No se pudo desactivar el usuario");
    }

    return usuario;
  }
}
