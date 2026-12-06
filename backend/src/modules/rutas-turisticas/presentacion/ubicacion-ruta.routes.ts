
import { Router } from "express";
import { UbicacionRutaController } from "./ubicacion-ruta.controller";

import { verificarToken } from "../../usuarios/presentacion/auth.middleware";
import { verificarRol } from "../../usuarios/presentacion/rol.middleware";

const router = Router();
const ubicacionController = new UbicacionRutaController();

// Registrar ubicacion (solo administrador)
router.post(
  "/",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => ubicacionController.crear(req, res)
);

// Actualizar ubicacion (solo administrador)
router.put(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => ubicacionController.actualizar(req, res)
);

// Eliminar ubicacion (solo administrador)
router.delete(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => ubicacionController.eliminar(req, res)
);

// Consultar ubicaciones de una ruta (publico)
router.get(
  "/ruta/:rutaId",
  (req, res) => ubicacionController.listarPorRuta(req, res)
);

// Consultar ubicacion por ID (publico)
router.get(
  "/:id",
  (req, res) => ubicacionController.buscarPorId(req, res)
);

export default router;
