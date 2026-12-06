
import { Router } from "express";

import {
  EstablecimientoController
} from "./establecimiento.controller";

import {
  verificarToken
} from "../../usuarios/presentacion/auth.middleware";

import {
  verificarRol
} from "../../usuarios/presentacion/rol.middleware";

const router = Router();

const establecimientoController =
  new EstablecimientoController();

// ============================================
// RUTAS DEL ADMINISTRADOR
// ============================================

// Registrar un establecimiento asignándolo a un prestador.
router.post(
  "/admin",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) =>
    establecimientoController.crearAdministrador(req, res)
);

// Consultar todos los establecimientos.
router.get(
  "/",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) =>
    establecimientoController.listarTodos(req, res)
);

// ============================================
// RUTAS DEL PRESTADOR
// ============================================

// Consultar solamente sus establecimientos.
router.get(
  "/mis-establecimientos",
  verificarToken,
  verificarRol("PRESTADOR"),
  (req, res) =>
    establecimientoController.listarPropios(req, res)
);

// Registrar establecimiento desde la cuenta del prestador.
router.post(
  "/",
  verificarToken,
  verificarRol("PRESTADOR"),
  (req, res) =>
    establecimientoController.crear(req, res)
);

// Actualizar solamente sus propios datos comerciales.
router.put(
  "/:id",
  verificarToken,
  verificarRol("PRESTADOR"),
  (req, res) =>
    establecimientoController.actualizar(req, res)
);

// ============================================
// RUTAS PUBLICAS
// ============================================

// Consultar un establecimiento publicado.
router.get(
  "/:id",
  (req, res) =>
    establecimientoController.buscarPorId(req, res)
);

export default router;
