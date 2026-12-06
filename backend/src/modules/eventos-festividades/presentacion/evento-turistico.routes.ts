import { Router } from "express";
import { EventoTuristicoController } from "./evento-turistico.controller";

import { verificarToken } from "../../usuarios/presentacion/auth.middleware";
import { verificarRol } from "../../usuarios/presentacion/rol.middleware";

const router = Router();
const eventoController = new EventoTuristicoController();

// Registrar evento (solo administrador)
router.post(
  "/",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => eventoController.crear(req, res)
);

// Actualizar evento (solo administrador)
router.put(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => eventoController.actualizar(req, res)
);

// Desactivar evento (solo administrador)
router.delete(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => eventoController.desactivar(req, res)
);

// Consultar todos los eventos (publico)
router.get("/", (req, res) => eventoController.listarTodos(req, res));

// Consultar evento por ID (publico)
router.get("/:id", (req, res) => eventoController.buscarPorId(req, res));

export default router;