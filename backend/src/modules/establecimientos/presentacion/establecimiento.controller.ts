
import { Request, Response } from "express";

import {
  EstablecimientoService
} from "../aplicacion/establecimiento.service";

import {
  ActualizarEstablecimiento
} from "../dominio/establecimiento.entity";

const establecimientoService = new EstablecimientoService();

export class EstablecimientoController {

  // Listar todos los establecimientos para el administrador.
  async listarTodos(_req: Request, res: Response) {
    try {
      const establecimientos =
        await establecimientoService.listarTodos();

      return res.status(200).json({
        success: true,
        total: establecimientos.length,
        datos: establecimientos
      });
    } catch (error) {
      console.error("Error al listar establecimientos:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar los establecimientos"
      });
    }
  }

  // Buscar establecimiento visible publicamente.
  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del establecimiento no es valido"
        });
      }

      const establecimiento =
        await establecimientoService.buscarPorId(id);

      return res.status(200).json({
        success: true,
        datos: establecimiento
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Establecimiento no encontrado"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al buscar establecimiento:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar el establecimiento"
      });
    }
  }

  // Listar establecimientos del prestador autenticado.
  async listarPropios(req: Request, res: Response) {
    try {
      const usuarioId = req.usuario!.id;

      const establecimientos =
        await establecimientoService.listarPorUsuario(usuarioId);

      return res.status(200).json({
        success: true,
        total: establecimientos.length,
        datos: establecimientos
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "El usuario no tiene un registro de prestador"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error(
        "Error al listar establecimientos del prestador:",
        error
      );

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar sus establecimientos"
      });
    }
  }

  // Registrar establecimiento para el prestador autenticado.
  async crear(req: Request, res: Response) {
    try {
      const usuarioId = req.usuario!.id;

      const {
        categoria_id,
        nombre,
        descripcion,
        direccion,
        telefono,
        correo
      } = req.body ?? {};

      if (!categoria_id || !nombre || !direccion) {
        return res.status(400).json({
          success: false,
          mensaje: "La categoria, el nombre y la direccion son obligatorios"
        });
      }

      if (
        !Number.isInteger(Number(categoria_id)) ||
        Number(categoria_id) <= 0
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La categoria no es valida"
        });
      }

      if (
        typeof nombre !== "string" ||
        typeof direccion !== "string" ||
        !nombre.trim() ||
        !direccion.trim()
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "El nombre y la direccion deben ser textos validos"
        });
      }

      const establecimiento =
        await establecimientoService.crearPorUsuario(usuarioId, {
          categoria_id: Number(categoria_id),
          nombre: nombre.trim(),
          ...(typeof descripcion === "string"
            ? { descripcion: descripcion.trim() }
            : {}),
          direccion: direccion.trim(),
          ...(typeof telefono === "string"
            ? { telefono: telefono.trim() }
            : {}),
          ...(typeof correo === "string"
            ? { correo: correo.trim() }
            : {})
        });

      return res.status(201).json({
        success: true,
        mensaje: "Establecimiento registrado correctamente",
        datos: establecimiento
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "El usuario no tiene un registro de prestador"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al registrar establecimiento:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al registrar el establecimiento"
      });
    }
  }

  // Registrar establecimiento desde el panel del administrador.
  async crearAdministrador(req: Request, res: Response) {
    try {
      const {
        prestador_usuario_id,
        categoria_id,
        nombre,
        descripcion,
        direccion,
        telefono,
        correo
      } = req.body ?? {};

      if (
        !Number.isInteger(Number(prestador_usuario_id)) ||
        Number(prestador_usuario_id) <= 0 ||
        !Number.isInteger(Number(categoria_id)) ||
        Number(categoria_id) <= 0 ||
        typeof nombre !== "string" ||
        !nombre.trim() ||
        typeof direccion !== "string" ||
        !direccion.trim()
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Prestador, categoria, nombre y direccion son obligatorios"
        });
      }

      if (
        (descripcion !== undefined && typeof descripcion !== "string") ||
        (telefono !== undefined && typeof telefono !== "string") ||
        (correo !== undefined && typeof correo !== "string")
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Los datos opcionales deben ser textos validos"
        });
      }

      const establecimiento =
        await establecimientoService.crearPorAdministrador(
          Number(prestador_usuario_id),
          {
            categoria_id: Number(categoria_id),
            nombre: nombre.trim(),
            direccion: direccion.trim(),
            ...(typeof descripcion === "string"
              ? { descripcion: descripcion.trim() }
              : {}),
            ...(typeof telefono === "string"
              ? { telefono: telefono.trim() }
              : {}),
            ...(typeof correo === "string"
              ? { correo: correo.trim().toLowerCase() }
              : {})
          }
        );

      return res.status(201).json({
        success: true,
        mensaje: "Establecimiento registrado correctamente",
        datos: establecimiento
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("registro de prestador")
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error(
        "Error al registrar establecimiento desde administracion:",
        error
      );

      return res.status(500).json({
        success: false,
        mensaje: "Error al registrar el establecimiento"
      });
    }
  }

  // Actualizar unicamente los datos comerciales del prestador.
  async actualizar(req: Request, res: Response) {
    try {
      const usuarioId = req.usuario!.id;
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del establecimiento no es valido"
        });
      }

      const {
        nombre,
        descripcion,
        direccion,
        telefono,
        correo
      } = req.body ?? {};

      const datos: ActualizarEstablecimiento = {};

      if (nombre !== undefined) {
        if (typeof nombre !== "string" || !nombre.trim()) {
          return res.status(400).json({
            success: false,
            mensaje: "El nombre debe ser un texto valido"
          });
        }

        datos.nombre = nombre.trim();
      }

      if (direccion !== undefined) {
        if (typeof direccion !== "string" || !direccion.trim()) {
          return res.status(400).json({
            success: false,
            mensaje: "La direccion debe ser un texto valido"
          });
        }

        datos.direccion = direccion.trim();
      }

      if (descripcion !== undefined) {
        if (typeof descripcion !== "string") {
          return res.status(400).json({
            success: false,
            mensaje: "La descripcion debe ser un texto"
          });
        }

        datos.descripcion = descripcion.trim();
      }

      if (telefono !== undefined) {
        if (typeof telefono !== "string") {
          return res.status(400).json({
            success: false,
            mensaje: "El telefono debe ser un texto"
          });
        }

        datos.telefono = telefono.trim();
      }

      if (correo !== undefined) {
        if (typeof correo !== "string") {
          return res.status(400).json({
            success: false,
            mensaje: "El correo debe ser un texto"
          });
        }

        datos.correo = correo.trim();
      }

      if (Object.keys(datos).length === 0) {
        return res.status(400).json({
          success: false,
          mensaje: "Debe enviar al menos un campo permitido para actualizar"
        });
      }

      const establecimiento =
        await establecimientoService.actualizarPorUsuario(
          usuarioId,
          id,
          datos
        );

      return res.status(200).json({
        success: true,
        mensaje: "Datos del establecimiento actualizados correctamente",
        datos: establecimiento
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "El usuario no tiene un registro de prestador"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      if (
        error instanceof Error &&
        error.message ===
          "Establecimiento no encontrado o no pertenece al prestador"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: "Establecimiento no encontrado o no tiene permisos para modificarlo"
        });
      }

      console.error("Error al actualizar establecimiento:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al actualizar el establecimiento"
      });
    }
  }

  // Desactivar establecimiento propio.
  async desactivar(req: Request, res: Response) {
    try {
      const usuarioId = req.usuario!.id;
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del establecimiento no es valido"
        });
      }

      const establecimiento =
        await establecimientoService.desactivarPorUsuario(
          usuarioId,
          id
        );

      return res.status(200).json({
        success: true,
        mensaje: "Establecimiento desactivado correctamente",
        datos: establecimiento
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "El usuario no tiene un registro de prestador"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      if (
        error instanceof Error &&
        error.message.includes("no pertenece al prestador")
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al desactivar establecimiento:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al desactivar el establecimiento"
      });
    }
  }
}
