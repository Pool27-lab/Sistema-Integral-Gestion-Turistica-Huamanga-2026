import { Router } from "express";
import { CategoriaServicioController } from "./categoria-servicio.controller";

import { verificarToken } from "../../usuarios/presentacion/auth.middleware";
import { verificarRol } from "../../usuarios/presentacion/rol.middleware";

const router = Router();
const categoriaController = new CategoriaServicioController();

// Listar categorías (administrador)
router.get(
  "/",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => categoriaController.listarTodas(req, res)
);

// Buscar categoría por ID (administrador)
router.get(
  "/:id",
  verificarToken,
  verificarRol("ADMINISTRADOR"),
  (req, res) => categoriaController.buscarPorId(req, res)
);

export default router;