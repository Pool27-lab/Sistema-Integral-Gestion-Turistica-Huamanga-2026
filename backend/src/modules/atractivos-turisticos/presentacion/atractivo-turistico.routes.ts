
import { Router } from "express";

import { AtractivoTuristicoController } from "./atractivo-turistico.controller";

import { verificarToken } from "../../usuarios/presentacion/auth.middleware";
import { verificarRol } from "../../usuarios/presentacion/rol.middleware";

const router = Router();

const atractivoController = new AtractivoTuristicoController();

// Registrar atractivo (solo administrador)
router.post(
  "/",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => atractivoController.crear(req, res)
);

// Actualizar atractivo (solo administrador)
router.put(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => atractivoController.actualizar(req, res)
);

// Desactivar atractivo (solo administrador)
router.delete(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => atractivoController.desactivar(req, res)
);

// Listar atractivos activos (consulta publica)
router.get(
  "/",
  (req, res) => atractivoController.listarTodos(req, res)
);

// Buscar atractivo por ID (consulta publica)
router.get(
  "/:id",
  (req, res) => atractivoController.buscarPorId(req, res)
);

export default router;
