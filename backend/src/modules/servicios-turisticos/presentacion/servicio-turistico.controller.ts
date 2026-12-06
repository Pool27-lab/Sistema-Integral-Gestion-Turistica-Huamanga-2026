
import { Request, Response } from "express";

import {
  ServicioTuristicoService
} from "../aplicacion/servicio-turistico.service";

const servicioService = new ServicioTuristicoService();

export class ServicioTuristicoController {

  // Listar todos los servicios.
  async listarTodos(_req: Request, res: Response) {
    try {
      const servicios = await servicioService.listarTodos();

      return res.status(200).json({
        success: true,
        total: servicios.length,
        datos: servicios
      });
    } catch (error) {
      console.error("Error al listar servicios:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Buscar servicio por ID.
  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de servicio no valido"
        });
      }

      const servicio = await servicioService.buscarPorId(id);

      return res.status(200).json({
        success: true,
        datos: servicio
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Servicio turistico no encontrado"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al buscar servicio:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Listar servicios de un establecimiento propio.
  async listarPropios(req: Request, res: Response) {
    try {
      const establecimientoId = Number(req.params.establecimientoId);

      if (!Number.isInteger(establecimientoId) || establecimientoId <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de establecimiento no valido"
        });
      }

      const usuarioId = req.usuario!.id;

      const servicios = await servicioService.listarPorUsuario(
        usuarioId,
        establecimientoId
      );

      return res.status(200).json({
        success: true,
        total: servicios.length,
        datos: servicios
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("establecimiento")
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al listar servicios propios:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Registrar servicio desde la cuenta del prestador.
  async crear(req: Request, res: Response) {
    try {
      const {
        establecimiento_id,
        categoria_id,
        nombre,
        descripcion,
        precio_referencial
      } = req.body ?? {};

      if (
        !establecimiento_id ||
        !categoria_id ||
        typeof nombre !== "string" ||
        !nombre.trim()
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Establecimiento, categoria y nombre son obligatorios"
        });
      }

      if (
        !Number.isInteger(Number(establecimiento_id)) ||
        Number(establecimiento_id) <= 0 ||
        !Number.isInteger(Number(categoria_id)) ||
        Number(categoria_id) <= 0
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "El establecimiento o la categoria no son validos"
        });
      }

      if (
        descripcion !== undefined &&
        descripcion !== null &&
        typeof descripcion !== "string"
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La descripcion debe ser un texto"
        });
      }

      if (
        precio_referencial !== undefined &&
        precio_referencial !== null &&
        (
          typeof precio_referencial !== "number" ||
          !Number.isFinite(precio_referencial) ||
          precio_referencial < 0
        )
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "El precio referencial debe ser un numero valido y no negativo"
        });
      }

      const usuarioId = req.usuario!.id;

      const servicio = await servicioService.crearPorUsuario(
        usuarioId,
        {
          establecimiento_id: Number(establecimiento_id),
          categoria_id: Number(categoria_id),
          nombre: nombre.trim(),
          ...(typeof descripcion === "string"
            ? { descripcion: descripcion.trim() }
            : {}),
          ...(precio_referencial !== undefined
            ? { precio_referencial }
            : {})
        }
      );

      return res.status(201).json({
        success: true,
        mensaje: "Servicio turistico registrado correctamente",
        datos: servicio
      });
    } catch (error) {
      if (
        error instanceof Error &&
        (
          error.message.includes("establecimiento") ||
          error.message.includes("prestador")
        )
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al registrar servicio:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Registrar servicio desde el panel del administrador.
  async crearAdministrador(req: Request, res: Response) {
    try {
      const {
        establecimiento_id,
        categoria_id,
        nombre,
        descripcion,
        precio_referencial
      } = req.body ?? {};

      if (
        !Number.isInteger(Number(establecimiento_id)) ||
        Number(establecimiento_id) <= 0 ||
        !Number.isInteger(Number(categoria_id)) ||
        Number(categoria_id) <= 0 ||
        typeof nombre !== "string" ||
        !nombre.trim()
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Establecimiento, categoria y nombre son obligatorios"
        });
      }

      if (
        descripcion !== undefined &&
        descripcion !== null &&
        typeof descripcion !== "string"
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La descripcion debe ser un texto"
        });
      }

      let precio: number | undefined;

      if (
        precio_referencial !== undefined &&
        precio_referencial !== null &&
        precio_referencial !== ""
      ) {
        precio = Number(precio_referencial);

        if (!Number.isFinite(precio) || precio < 0) {
          return res.status(400).json({
            success: false,
            mensaje: "El precio referencial debe ser un numero valido y no negativo"
          });
        }
      }

      const servicio = await servicioService.crearPorAdministrador({
        establecimiento_id: Number(establecimiento_id),
        categoria_id: Number(categoria_id),
        nombre: nombre.trim(),
        ...(typeof descripcion === "string"
          ? { descripcion: descripcion.trim() }
          : {}),
        ...(precio !== undefined
          ? { precio_referencial: precio }
          : {})
      });

      return res.status(201).json({
        success: true,
        mensaje: "Servicio turistico registrado correctamente por el administrador",
        datos: servicio
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes("establecimiento")
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error(
        "Error al registrar servicio desde administracion:",
        error
      );

      return res.status(500).json({
        success: false,
        mensaje: "Error al registrar el servicio turistico"
      });
    }
  }

  // Actualizar servicio propio del prestador.
  async actualizar(req: Request, res: Response) {
    try {
      const servicioId = Number(req.params.id);

      if (!Number.isInteger(servicioId) || servicioId <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de servicio no valido"
        });
      }

      const usuarioId = req.usuario!.id;

      const servicio = await servicioService.actualizarPorUsuario(
        usuarioId,
        servicioId,
        req.body ?? {}
      );

      return res.status(200).json({
        success: true,
        mensaje: "Servicio turistico actualizado correctamente",
        datos: servicio
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("Servicio turistico")
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      if (
        error instanceof Error &&
        (
          error.message.includes("permiso") ||
          error.message.includes("prestador")
        )
      ) {
        return res.status(403).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al actualizar servicio:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }

  // Desactivar servicio propio del prestador.
  async desactivar(req: Request, res: Response) {
    try {
      const servicioId = Number(req.params.id);

      if (!Number.isInteger(servicioId) || servicioId <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de servicio no valido"
        });
      }

      const usuarioId = req.usuario!.id;

      const servicio = await servicioService.desactivarPorUsuario(
        usuarioId,
        servicioId
      );

      return res.status(200).json({
        success: true,
        mensaje: "Servicio turistico desactivado correctamente",
        datos: servicio
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("Servicio turistico")
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      if (
        error instanceof Error &&
        (
          error.message.includes("permiso") ||
          error.message.includes("prestador")
        )
      ) {
        return res.status(403).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al desactivar servicio:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }
}
