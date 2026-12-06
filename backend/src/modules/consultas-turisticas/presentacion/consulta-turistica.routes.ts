import { Router } from "express";
import { ConsultaTuristicaController } from "./consulta-turistica.controller";

const router = Router();
const consultaController = new ConsultaTuristicaController();

// Establecimientos turísticos
router.get("/establecimientos", (req, res) =>
  consultaController.listarEstablecimientos(req, res)
);

// Servicios turísticos
router.get("/servicios", (req, res) =>
  consultaController.listarServicios(req, res)
);

// Atractivos turísticos
router.get("/atractivos", (req, res) =>
  consultaController.listarAtractivos(req, res)
);

// Rutas turísticas
router.get("/rutas", (req, res) =>
  consultaController.listarRutas(req, res)
);

// Ubicaciones de una ruta
router.get("/rutas/:id/ubicaciones", (req, res) =>
  consultaController.listarUbicacionesRuta(req, res)
);

// Eventos y festividades
router.get("/eventos", (req, res) =>
  consultaController.listarEventos(req, res)
);

export default router;