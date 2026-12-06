import { Request, Response } from "express";

import {
  CategoriaServicioService
} from "../aplicacion/categoria-servicio.service";

const categoriaService = new CategoriaServicioService();

export class CategoriaServicioController {

  // Listar todas las categorías
  async listarTodas(_req: Request, res: Response) {
    try {
      const categorias = await categoriaService.listarTodas();

      return res.status(200).json({
        success: true,
        total: categorias.length,
        datos: categorias
      });

    } catch (error) {
      console.error("Error al listar categorías de servicios:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar las categorías de servicios"
      });
    }
  }

  // Buscar categoría por ID
  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID de la categoría no es válido"
        });
      }

      const categoria = await categoriaService.buscarPorId(id);

      return res.status(200).json({
        success: true,
        datos: categoria
      });

    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Categoría de servicio no encontrada"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al buscar categoría de servicio:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar la categoría de servicio"
      });
    }
  }
}