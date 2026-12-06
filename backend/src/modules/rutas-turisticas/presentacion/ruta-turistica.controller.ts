
import { Request, Response } from "express";
import { RutaTuristicaService } from "../aplicacion/ruta-turistica.service";

const rutaService = new RutaTuristicaService();

export class RutaTuristicaController {
  async listarTodas(_req: Request, res: Response) {
    try {
      const rutas = await rutaService.listarTodas();

      return res.status(200).json({
        success: true,
        total: rutas.length,
        datos: rutas
      });
    } catch (error) {
      console.error("Error al listar rutas:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al listar las rutas turisticas"
      });
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de ruta invalido"
        });
      }

      const ruta = await rutaService.buscarPorId(id);

      return res.status(200).json({
        success: true,
        datos: ruta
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

      console.error("Error al buscar ruta:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al buscar la ruta turistica"
      });
    }
  }

  async crear(req: Request, res: Response) {
    try {
      const {
        nombre,
        descripcion,
        duracion_estimada,
        distancia_km
      } = req.body ?? {};

      if (typeof nombre !== "string" || !nombre.trim()) {
        return res.status(400).json({
          success: false,
          mensaje: "El nombre de la ruta es obligatorio"
        });
      }

      if (
        distancia_km !== undefined &&
        distancia_km !== null &&
        (
          !Number.isFinite(Number(distancia_km)) ||
          Number(distancia_km) < 0
        )
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La distancia debe ser un numero mayor o igual a cero"
        });
      }

      const ruta = await rutaService.crear({
        nombre: nombre.trim(),
        ...(descripcion !== undefined ? { descripcion } : {}),
        ...(duracion_estimada !== undefined
          ? { duracion_estimada }
          : {}),
        ...(distancia_km !== undefined && distancia_km !== null
          ? { distancia_km: Number(distancia_km) }
          : {})
      });

      return res.status(201).json({
        success: true,
        mensaje: "Ruta turistica registrada correctamente",
        datos: ruta
      });
    } catch (error) {
      console.error("Error al crear ruta:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al registrar la ruta turistica"
      });
    }
  }

  async actualizar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de ruta invalido"
        });
      }

      const {
        nombre,
        descripcion,
        duracion_estimada,
        distancia_km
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
        distancia_km !== undefined &&
        distancia_km !== null &&
        (
          !Number.isFinite(Number(distancia_km)) ||
          Number(distancia_km) < 0
        )
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La distancia debe ser un numero mayor o igual a cero"
        });
      }

      if (
        nombre === undefined &&
        descripcion === undefined &&
        duracion_estimada === undefined &&
        distancia_km === undefined
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Debe enviar al menos un campo para actualizar"
        });
      }

      const ruta = await rutaService.actualizar(id, {
        ...(nombre !== undefined ? { nombre: nombre.trim() } : {}),
        ...(descripcion !== undefined ? { descripcion } : {}),
        ...(duracion_estimada !== undefined
          ? { duracion_estimada }
          : {}),
        ...(distancia_km !== undefined && distancia_km !== null
          ? { distancia_km: Number(distancia_km) }
          : {})
      });

      return res.status(200).json({
        success: true,
        mensaje: "Ruta turistica actualizada correctamente",
        datos: ruta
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

      console.error("Error al actualizar ruta:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al actualizar la ruta turistica"
      });
    }
  }

  async desactivar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de ruta invalido"
        });
      }

      const ruta = await rutaService.desactivar(id);

      return res.status(200).json({
        success: true,
        mensaje: "Ruta turistica desactivada correctamente",
        datos: ruta
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Ruta turistica no encontrada o ya desactivada"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al desactivar ruta:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al desactivar la ruta turistica"
      });
    }
  }
}
