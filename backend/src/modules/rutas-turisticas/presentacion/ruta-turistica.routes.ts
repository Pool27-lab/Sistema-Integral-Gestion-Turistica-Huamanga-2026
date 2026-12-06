
import { Router } from "express";
import { RutaTuristicaController } from "./ruta-turistica.controller";

import { verificarToken } from "../../usuarios/presentacion/auth.middleware";
import { verificarRol } from "../../usuarios/presentacion/rol.middleware";

const router = Router();
const rutaController = new RutaTuristicaController();

// Registrar ruta (solo administrador)
router.post(
  "/",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => rutaController.crear(req, res)
);

// Actualizar ruta (solo administrador)
router.put(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => rutaController.actualizar(req, res)
);

// Desactivar ruta (solo administrador)
router.delete(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => rutaController.desactivar(req, res)
);

// Consultar todas las rutas (publico)
router.get(
  "/",
  (req, res) => rutaController.listarTodas(req, res)
);

// Consultar ruta por ID (publico)
router.get(
  "/:id",
  (req, res) => rutaController.buscarPorId(req, res)
);

export default router;
