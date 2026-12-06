
import { Request, Response } from "express";
import { UsuarioService } from "../aplicacion/usuario.service";

const usuarioService = new UsuarioService();

export class UsuarioController {

  // Listar usuarios
  async listarTodos(_req: Request, res: Response) {
    try {
      const usuarios = await usuarioService.listarTodos();

      return res.status(200).json({
        success: true,
        total: usuarios.length,
        datos: usuarios
      });
    } catch (error) {
      console.error("Error al listar usuarios:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Buscar usuario por ID
  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del usuario no es válido"
        });
      }

      const usuario = await usuarioService.buscarPorId(id);

      return res.status(200).json({
        success: true,
        datos: usuario
      });
    } catch (error) {
      if (error instanceof Error && error.message === "Usuario no encontrado") {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al buscar usuario:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Registrar prestador turístico
  async crearPrestador(req: Request, res: Response) {
    try {
      const {
        nombres,
        apellidos,
        correo,
        password,
        razon_social,
        telefono,
        direccion
      } = req.body ?? {};

      if (
        typeof nombres !== "string" ||
        typeof apellidos !== "string" ||
        typeof correo !== "string" ||
        typeof password !== "string" ||
        typeof razon_social !== "string" ||
        typeof telefono !== "string" ||
        typeof direccion !== "string" ||
        !nombres.trim() ||
        !apellidos.trim() ||
        !correo.trim() ||
        !password ||
        !razon_social.trim() ||
        !telefono.trim() ||
        !direccion.trim()
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Todos los campos son obligatorios y deben ser válidos"
        });
      }

      const resultado = await usuarioService.crearPrestador({
        nombres: nombres.trim(),
        apellidos: apellidos.trim(),
        correo: correo.trim().toLowerCase(),
        password,
        razon_social: razon_social.trim(),
        telefono: telefono.trim(),
        direccion: direccion.trim()
      });

      return res.status(201).json({
        success: true,
        mensaje: "Prestador turístico registrado correctamente",
        datos: resultado
      });
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505"
      ) {
        return res.status(409).json({
          success: false,
          mensaje: "El correo electrónico ya está registrado"
        });
      }

      console.error("Error al registrar prestador:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Registrar usuario
  async crear(req: Request, res: Response) {
    try {
      const { nombres, apellidos, correo, password, rol_id } = req.body ?? {};

      if (
        typeof nombres !== "string" ||
        typeof apellidos !== "string" ||
        typeof correo !== "string" ||
        typeof password !== "string" ||
        !nombres.trim() ||
        !apellidos.trim() ||
        !correo.trim() ||
        !password ||
        !Number.isInteger(rol_id)
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Todos los campos son obligatorios y deben ser válidos"
        });
      }

      const usuario = await usuarioService.crear({
        nombres: nombres.trim(),
        apellidos: apellidos.trim(),
        correo: correo.trim().toLowerCase(),
        password,
        rol_id
      });

      return res.status(201).json({
        success: true,
        mensaje: "Usuario registrado correctamente",
        datos: usuario
      });
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505"
      ) {
        return res.status(409).json({
          success: false,
          mensaje: "El correo electrónico ya está registrado"
        });
      }

      console.error("Error al registrar usuario:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Actualizar usuario
  async actualizar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del usuario no es válido"
        });
      }

      const { nombres, apellidos, correo, password, estado } = req.body ?? {};

      if (
        (nombres !== undefined && (typeof nombres !== "string" || !nombres.trim())) ||
        (apellidos !== undefined && (typeof apellidos !== "string" || !apellidos.trim())) ||
        (correo !== undefined && (typeof correo !== "string" || !correo.trim())) ||
        (password !== undefined && (typeof password !== "string" || !password)) ||
        (estado !== undefined && typeof estado !== "boolean")
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Los datos enviados no son válidos"
        });
      }

      // Evitar que el administrador desactive su propia cuenta
      if (estado === false && req.usuario?.id === id) {
        return res.status(403).json({
          success: false,
          mensaje: "No puedes desactivar tu propia cuenta"
        });
      }

      const usuario = await usuarioService.actualizar(id, {
        nombres: nombres?.trim(),
        apellidos: apellidos?.trim(),
        correo: correo?.trim().toLowerCase(),
        password,
        estado
      });

      return res.status(200).json({
        success: true,
        mensaje: "Usuario actualizado correctamente",
        datos: usuario
      });
    } catch (error) {
      if (error instanceof Error && error.message === "Usuario no encontrado") {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      if (
        error instanceof Error &&
        error.message === "No se puede desactivar al último administrador activo"
      ) {
        return res.status(409).json({
          success: false,
          mensaje: error.message
        });
      }

      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505"
      ) {
        return res.status(409).json({
          success: false,
          mensaje: "El correo electrónico ya está registrado"
        });
      }

      console.error("Error al actualizar usuario:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Desactivar usuario
  async desactivar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del usuario no es válido"
        });
      }

      // Evitar que el administrador desactive su propia cuenta
      if (req.usuario?.id === id) {
        return res.status(403).json({
          success: false,
          mensaje: "No puedes desactivar tu propia cuenta"
        });
      }

      const usuario = await usuarioService.desactivar(id);

      return res.status(200).json({
        success: true,
        mensaje: "Usuario desactivado correctamente",
        datos: usuario
      });
    } catch (error) {
      if (error instanceof Error && error.message === "Usuario no encontrado") {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      if (
        error instanceof Error &&
        error.message === "No se puede desactivar al último administrador activo"
      ) {
        return res.status(409).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al desactivar usuario:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }
}
