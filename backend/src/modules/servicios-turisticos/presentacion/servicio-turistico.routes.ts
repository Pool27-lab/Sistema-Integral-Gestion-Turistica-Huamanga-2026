
import { Router } from "express";

import {
  ServicioTuristicoController
} from "./servicio-turistico.controller";

import {
  verificarToken
} from "../../usuarios/presentacion/auth.middleware";

import {
  verificarRol
} from "../../usuarios/presentacion/rol.middleware";

const router = Router();

const servicioController =
  new ServicioTuristicoController();

// ============================================
// RUTAS DEL ADMINISTRADOR
// ============================================

// Registrar servicio en cualquier establecimiento.
router.post(
  "/admin",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) =>
    servicioController.crearAdministrador(req, res)
);

// Listar todos los servicios.
router.get(
  "/",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) =>
    servicioController.listarTodos(req, res)
);

// ============================================
// RUTAS DEL PRESTADOR
// ============================================

// Registrar servicio en su establecimiento.
router.post(
  "/",
  verificarToken,
  verificarRol("PRESTADOR"),
  (req, res) =>
    servicioController.crear(req, res)
);

// Listar servicios de un establecimiento propio.
router.get(
  "/mis-servicios/:establecimientoId",
  verificarToken,
  verificarRol("PRESTADOR"),
  (req, res) =>
    servicioController.listarPropios(req, res)
);

// Actualizar servicio propio.
router.put(
  "/:id",
  verificarToken,
  verificarRol("PRESTADOR"),
  (req, res) =>
    servicioController.actualizar(req, res)
);

// Desactivar servicio propio.
router.delete(
  "/:id",
  verificarToken,
  verificarRol("PRESTADOR"),
  (req, res) =>
    servicioController.desactivar(req, res)
);

// ============================================
// RUTA PUBLICA
// ============================================

// Buscar servicio por ID.
router.get(
  "/:id",
  (req, res) =>
    servicioController.buscarPorId(req, res)
);

export default router;
