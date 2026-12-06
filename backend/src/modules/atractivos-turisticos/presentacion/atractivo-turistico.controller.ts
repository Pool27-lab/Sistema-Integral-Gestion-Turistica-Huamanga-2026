
import { Request, Response } from "express";
import { AtractivoTuristicoService } from "../aplicacion/atractivo-turistico.service";

import {
  CrearAtractivoTuristico,
  ActualizarAtractivoTuristico
} from "../dominio/atractivo-turistico.entity";

const atractivoService = new AtractivoTuristicoService();

export class AtractivoTuristicoController {

  // Listar atractivos turisticos
  async listarTodos(req: Request, res: Response) {
    try {
      const atractivos = await atractivoService.listarTodos();

      return res.status(200).json({
        success: true,
        total: atractivos.length,
        datos: atractivos
      });

    } catch (error) {
      console.error("Error al listar atractivos:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al obtener los atractivos turisticos"
      });
    }
  }

  // Buscar atractivo por ID
  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del atractivo no es valido"
        });
      }

      const atractivo = await atractivoService.buscarPorId(id);

      return res.status(200).json({
        success: true,
        datos: atractivo
      });

    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Atractivo turistico no encontrado"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al buscar atractivo:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al buscar el atractivo turistico"
      });
    }
  }

  // Registrar atractivo turistico
  async crear(req: Request, res: Response) {
    try {
      const {
        categoria_id,
        nombre,
        descripcion,
        direccion,
        latitud,
        longitud,
        horario_visita,
        costo_entrada
      } = req.body ?? {};

      if (
        !Number.isInteger(Number(categoria_id)) ||
        Number(categoria_id) <= 0 ||
        typeof nombre !== "string" ||
        !nombre.trim() ||
        typeof direccion !== "string" ||
        !direccion.trim()
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "La categoria, el nombre y la direccion son obligatorios"
        });
      }

      const datos: CrearAtractivoTuristico = {
        categoria_id: Number(categoria_id),
        nombre: nombre.trim(),
        ...(typeof descripcion === "string" ? { descripcion } : {}),
        direccion: direccion.trim(),
        ...(latitud !== undefined ? { latitud: Number(latitud) } : {}),
        ...(longitud !== undefined ? { longitud: Number(longitud) } : {}),
        ...(typeof horario_visita === "string" ? { horario_visita } : {}),
        ...(costo_entrada !== undefined ? { costo_entrada: Number(costo_entrada) } : {})
      };

      if (
        (datos.latitud !== undefined &&
          (!Number.isFinite(datos.latitud) || datos.latitud < -90 || datos.latitud > 90)) ||
        (datos.longitud !== undefined &&
          (!Number.isFinite(datos.longitud) || datos.longitud < -180 || datos.longitud > 180)) ||
        (datos.costo_entrada !== undefined &&
          (!Number.isFinite(datos.costo_entrada) || datos.costo_entrada < 0))
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Las coordenadas o el costo de entrada no son validos"
        });
      }

      const atractivo = await atractivoService.crear(datos);

      return res.status(201).json({
        success: true,
        mensaje: "Atractivo turistico registrado correctamente",
        datos: atractivo
      });

    } catch (error) {
      console.error("Error al registrar atractivo:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al registrar el atractivo turistico. Verifique la categoria."
      });
    }
  }

  // Actualizar atractivo turistico
  async actualizar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del atractivo no es valido"
        });
      }

      const {
        categoria_id,
        nombre,
        descripcion,
        direccion,
        latitud,
        longitud,
        horario_visita,
        costo_entrada
      } = req.body ?? {};

      const datos: ActualizarAtractivoTuristico = {};

      if (categoria_id !== undefined) {
        if (!Number.isInteger(Number(categoria_id)) || Number(categoria_id) <= 0) {
          return res.status(400).json({
            success: false,
            mensaje: "La categoria no es valida"
          });
        }
        datos.categoria_id = Number(categoria_id);
      }

      if (nombre !== undefined) {
        if (typeof nombre !== "string" || !nombre.trim()) {
          return res.status(400).json({
            success: false,
            mensaje: "El nombre no es valido"
          });
        }
        datos.nombre = nombre.trim();
      }

      if (descripcion !== undefined) {
        if (typeof descripcion !== "string") {
          return res.status(400).json({
            success: false,
            mensaje: "La descripcion no es valida"
          });
        }
        datos.descripcion = descripcion;
      }

      if (direccion !== undefined) {
        if (typeof direccion !== "string" || !direccion.trim()) {
          return res.status(400).json({
            success: false,
            mensaje: "La direccion no es valida"
          });
        }
        datos.direccion = direccion.trim();
      }

      if (latitud !== undefined) {
        datos.latitud = Number(latitud);
      }

      if (longitud !== undefined) {
        datos.longitud = Number(longitud);
      }

      if (horario_visita !== undefined) {
        if (typeof horario_visita !== "string") {
          return res.status(400).json({
            success: false,
            mensaje: "El horario no es valido"
          });
        }
        datos.horario_visita = horario_visita;
      }

      if (costo_entrada !== undefined) {
        datos.costo_entrada = Number(costo_entrada);
      }

      if (
        (datos.latitud !== undefined &&
          (!Number.isFinite(datos.latitud) || datos.latitud < -90 || datos.latitud > 90)) ||
        (datos.longitud !== undefined &&
          (!Number.isFinite(datos.longitud) || datos.longitud < -180 || datos.longitud > 180)) ||
        (datos.costo_entrada !== undefined &&
          (!Number.isFinite(datos.costo_entrada) || datos.costo_entrada < 0))
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Las coordenadas o el costo de entrada no son validos"
        });
      }

      if (Object.keys(datos).length === 0) {
        return res.status(400).json({
          success: false,
          mensaje: "Debe proporcionar al menos un campo para actualizar"
        });
      }

      const atractivo = await atractivoService.actualizar(id, datos);

      return res.status(200).json({
        success: true,
        mensaje: "Atractivo turistico actualizado correctamente",
        datos: atractivo
      });

    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Atractivo turistico no encontrado"
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al actualizar atractivo:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al actualizar el atractivo turistico. Verifique la categoria."
      });
    }
  }

  // Desactivar atractivo turistico
  async desactivar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID del atractivo no es valido"
        });
      }

      const atractivo = await atractivoService.desactivar(id);

      return res.status(200).json({
        success: true,
        mensaje: "Atractivo turistico desactivado correctamente",
        datos: atractivo
      });

    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("Atractivo turistico no encontrado")
      ) {
        return res.status(404).json({
          success: false,
          mensaje: error.message
        });
      }

      console.error("Error al desactivar atractivo:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al desactivar el atractivo turistico"
      });
    }
  }
}
