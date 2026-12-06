import { Request, Response } from "express";
import { ConsultaTuristicaService } from "../aplicacion/consulta-turistica.service";

export class ConsultaTuristicaController {
  private service: ConsultaTuristicaService;

  constructor() {
    this.service = new ConsultaTuristicaService();
  }

  async listarEstablecimientos(_req: Request, res: Response) {
    try {
      const datos = await this.service.listarEstablecimientos();

      return res.status(200).json({
        success: true,
        total: datos.length,
        datos
      });
    } catch (error) {
      console.error("Error al consultar establecimientos:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar establecimientos turisticos"
      });
    }
  }

  async listarServicios(_req: Request, res: Response) {
    try {
      const datos = await this.service.listarServicios();

      return res.status(200).json({
        success: true,
        total: datos.length,
        datos
      });
    } catch (error) {
      console.error("Error al consultar servicios:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar servicios turisticos"
      });
    }
  }

  async listarAtractivos(_req: Request, res: Response) {
    try {
      const datos = await this.service.listarAtractivos();

      return res.status(200).json({
        success: true,
        total: datos.length,
        datos
      });
    } catch (error) {
      console.error("Error al consultar atractivos:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar atractivos turisticos"
      });
    }
  }

  async listarRutas(_req: Request, res: Response) {
    try {
      const datos = await this.service.listarRutas();

      return res.status(200).json({
        success: true,
        total: datos.length,
        datos
      });
    } catch (error) {
      console.error("Error al consultar rutas:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar rutas turisticas"
      });
    }
  }

  async listarUbicacionesRuta(req: Request, res: Response) {
    try {
      const rutaId = Number(req.params.id);

      if (!Number.isInteger(rutaId) || rutaId <= 0) {
        return res.status(400).json({
          success: false,
          mensaje: "El ID de la ruta no es valido"
        });
      }

      const datos = await this.service.listarUbicacionesRuta(rutaId);

      return res.status(200).json({
        success: true,
        total: datos.length,
        datos
      });
    } catch (error) {
      console.error("Error al consultar ubicaciones:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar ubicaciones de la ruta"
      });
    }
  }

  async listarEventos(_req: Request, res: Response) {
    try {
      const datos = await this.service.listarEventos();

      return res.status(200).json({
        success: true,
        total: datos.length,
        datos
      });
    } catch (error) {
      console.error("Error al consultar eventos:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error al consultar eventos y festividades"
      });
    }
  }
}