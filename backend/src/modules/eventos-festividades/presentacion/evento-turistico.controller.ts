import { Request, Response } from "express";
import { EventoTuristicoService } from "../aplicacion/evento-turistico.service";

const eventoService = new EventoTuristicoService();

export class EventoTuristicoController {

  async listarTodos(_req: Request, res: Response) {
    try {
      const eventos = await eventoService.listarTodos();

      return res.status(200).json({
        success: true,
        total: eventos.length,
        datos: eventos
      });
    } catch (error) {
      console.error("Error al listar eventos:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al listar eventos turisticos"
      });
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de evento no valido"
        });
      }

      const evento = await eventoService.buscarPorId(id);

      return res.status(200).json({
        success: true,
        datos: evento
      });
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : "";

      if (mensaje === "Evento turistico no encontrado") {
        return res.status(404).json({
          success: false,
          mensaje
        });
      }

      console.error("Error al buscar evento:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al buscar evento turistico"
      });
    }
  }

  async crear(req: Request, res: Response) {
    try {
      const {
        nombre,
        descripcion,
        tipo,
        lugar,
        fecha_inicio,
        fecha_fin,
        horario
      } = req.body ?? {};

      if (
        typeof nombre !== "string" || !nombre.trim() ||
        typeof tipo !== "string" || !tipo.trim() ||
        typeof lugar !== "string" || !lugar.trim() ||
        !fecha_inicio ||
        !fecha_fin
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Nombre, tipo, lugar, fecha de inicio y fecha de fin son obligatorios"
        });
      }

      const evento = await eventoService.crear({
        nombre: nombre.trim(),
        ...(descripcion !== undefined ? { descripcion } : {}),
        tipo: tipo.trim(),
        lugar: lugar.trim(),
        fecha_inicio,
        fecha_fin,
        ...(horario !== undefined ? { horario } : {})
      });

      return res.status(201).json({
        success: true,
        mensaje: "Evento turistico registrado correctamente",
        datos: evento
      });
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : "";

      if (mensaje.includes("fecha de fin")) {
        return res.status(400).json({
          success: false,
          mensaje
        });
      }

      console.error("Error al crear evento:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al registrar evento turistico"
      });
    }
  }

  async actualizar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de evento no valido"
        });
      }

      const {
        nombre,
        descripcion,
        tipo,
        lugar,
        fecha_inicio,
        fecha_fin,
        horario
      } = req.body ?? {};

      if (
        nombre === undefined &&
        descripcion === undefined &&
        tipo === undefined &&
        lugar === undefined &&
        fecha_inicio === undefined &&
        fecha_fin === undefined &&
        horario === undefined
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "Debe enviar al menos un campo para actualizar"
        });
      }

      if (nombre !== undefined && (typeof nombre !== "string" || !nombre.trim())) {
        return res.status(400).json({
          success: false,
          mensaje: "El nombre no puede estar vacio"
        });
      }

      if (tipo !== undefined && (typeof tipo !== "string" || !tipo.trim())) {
        return res.status(400).json({
          success: false,
          mensaje: "El tipo no puede estar vacio"
        });
      }

      if (lugar !== undefined && (typeof lugar !== "string" || !lugar.trim())) {
        return res.status(400).json({
          success: false,
          mensaje: "El lugar no puede estar vacio"
        });
      }

      const evento = await eventoService.actualizar(id, {
        ...(nombre !== undefined ? { nombre: nombre.trim() } : {}),
        ...(descripcion !== undefined ? { descripcion } : {}),
        ...(tipo !== undefined ? { tipo: tipo.trim() } : {}),
        ...(lugar !== undefined ? { lugar: lugar.trim() } : {}),
        ...(fecha_inicio !== undefined ? { fecha_inicio } : {}),
        ...(fecha_fin !== undefined ? { fecha_fin } : {}),
        ...(horario !== undefined ? { horario } : {})
      });

      return res.status(200).json({
        success: true,
        mensaje: "Evento turistico actualizado correctamente",
        datos: evento
      });
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : "";

      if (mensaje === "Evento turistico no encontrado") {
        return res.status(404).json({
          success: false,
          mensaje
        });
      }

      if (mensaje.includes("fecha de fin")) {
        return res.status(400).json({
          success: false,
          mensaje
        });
      }

      console.error("Error al actualizar evento:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al actualizar evento turistico"
      });
    }
  }

  async desactivar(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "ID de evento no valido"
        });
      }

      const evento = await eventoService.desactivar(id);

      return res.status(200).json({
        success: true,
        mensaje: "Evento turistico desactivado correctamente",
        datos: evento
      });
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : "";

      if (mensaje.includes("no encontrado")) {
        return res.status(404).json({
          success: false,
          mensaje
        });
      }

      console.error("Error al desactivar evento:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al desactivar evento turistico"
      });
    }
  }
}