
import { Request, Response } from "express";
import { UbicacionRutaService } from "../aplicacion/ubicacion-ruta.service";

const ubicacionService = new UbicacionRutaService();

export class UbicacionRutaController {
  async listarPorRuta(req: Request, res: Response) {
    try {
      const rutaId = Number(req.params.rutaId);

      if (!Number.isInteger(rutaId) || rutaId <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de ruta invalido"
        });
      }

      const ubicaciones = await ubicacionService.listarPorRuta(rutaId);

      return res.status(200).json({
        success: true,
        total: ubicaciones.length,
        datos: ubicaciones
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Ruta turistica no encontrada"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al listar ubicaciones:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al listar las ubicaciones de la ruta"
      });
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de ubicacion invalido"
        });
      }

      const ubicacion = await ubicacionService.buscarPorId(id);

      return res.status(200).json({
        success: true,
        datos: ubicacion
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Ubicacion no encontrada"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al buscar ubicacion:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al buscar la ubicacion"
      });
    }
  }

  async crear(req: Request, res: Response) {
    try {
      const {
        ruta_id,
        nombre,
        descripcion,
        direccion,
        latitud,
        longitud,
        orden_visita
      } = req.body ?? {};

      if (
        !Number.isInteger(Number(ruta_id)) ||
        Number(ruta_id) <= 0 ||
        ruta_id === undefined ||
        ruta_id === null
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Debe proporcionar un ID de ruta valido"
        });
      }

      if (typeof nombre !== "string" || !nombre.trim()) {
        return res.status(400).json({
          success: false,
          mensaje: "El nombre de la ubicacion es obligatorio"
        });
      }

      if (
        !Number.isInteger(Number(orden_visita)) ||
        Number(orden_visita) <= 0 ||
        orden_visita === undefined ||
        orden_visita === null
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "El orden de visita debe ser un entero mayor que cero"
        });
      }

      if (
        latitud !== undefined &&
        latitud !== null &&
        (!Number.isFinite(Number(latitud)) ||
          Number(latitud) < -90 ||
          Number(latitud) > 90)
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La latitud debe estar entre -90 y 90"
        });
      }

      if (
        longitud !== undefined &&
        longitud !== null &&
        (!Number.isFinite(Number(longitud)) ||
          Number(longitud) < -180 ||
          Number(longitud) > 180)
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La longitud debe estar entre -180 y 180"
        });
      }

      const ubicacion = await ubicacionService.crear({
        ruta_id: Number(ruta_id),
        nombre: nombre.trim(),
        ...(descripcion !== undefined ? { descripcion } : {}),
        ...(direccion !== undefined ? { direccion } : {}),
        ...(latitud !== undefined && latitud !== null
          ? { latitud: Number(latitud) }
          : {}),
        ...(longitud !== undefined && longitud !== null
          ? { longitud: Number(longitud) }
          : {}),
        orden_visita: Number(orden_visita)
      });

      return res.status(201).json({
        success: true,
        mensaje: "Ubicacion registrada correctamente",
        datos: ubicacion
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "La ruta turistica no existe o esta desactivada"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al crear ubicacion:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al registrar la ubicacion"
      });
    }
  }

  async actualizar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de ubicacion invalido"
        });
      }

      const {
        nombre,
        descripcion,
        direccion,
        latitud,
        longitud,
        orden_visita
      } = req.body ?? {};

      if (
        nombre !== undefined &&
        (typeof nombre !== "string" || !nombre.trim())
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "El nombre debe ser un texto no vacio"
        });
      }

      if (
        latitud !== undefined &&
        latitud !== null &&
        (!Number.isFinite(Number(latitud)) ||
          Number(latitud) < -90 ||
          Number(latitud) > 90)
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La latitud debe estar entre -90 y 90"
        });
      }

      if (
        longitud !== undefined &&
        longitud !== null &&
        (!Number.isFinite(Number(longitud)) ||
          Number(longitud) < -180 ||
          Number(longitud) > 180)
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La longitud debe estar entre -180 y 180"
        });
      }

      if (
        orden_visita !== undefined &&
        (
          !Number.isInteger(Number(orden_visita)) ||
          Number(orden_visita) <= 0
        )
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "El orden de visita debe ser un entero mayor que cero"
        });
      }

      if (
        nombre === undefined &&
        descripcion === undefined &&
        direccion === undefined &&
        latitud === undefined &&
        longitud === undefined &&
        orden_visita === undefined
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Debe enviar al menos un campo para actualizar"
        });
      }

      const ubicacion = await ubicacionService.actualizar(id, {
        ...(nombre !== undefined ? { nombre: nombre.trim() } : {}),
        ...(descripcion !== undefined ? { descripcion } : {}),
        ...(direccion !== undefined ? { direccion } : {}),
        ...(latitud !== undefined && latitud !== null
          ? { latitud: Number(latitud) }
          : {}),
        ...(longitud !== undefined && longitud !== null
          ? { longitud: Number(longitud) }
          : {}),
        ...(orden_visita !== undefined
          ? { orden_visita: Number(orden_visita) }
          : {})
      });

      return res.status(200).json({
        success: true,
        mensaje: "Ubicacion actualizada correctamente",
        datos: ubicacion
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Ubicacion no encontrada"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al actualizar ubicacion:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al actualizar la ubicacion"
      });
    }
  }

  async eliminar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de ubicacion invalido"
        });
      }

      const ubicacion = await ubicacionService.eliminar(id);

      return res.status(200).json({
        success: true,
        mensaje: "Ubicacion eliminada correctamente",
        datos: ubicacion
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Ubicacion no encontrada"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al eliminar ubicacion:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al eliminar la ubicacion"
      });
    }
  }
}
