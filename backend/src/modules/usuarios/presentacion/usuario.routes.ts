
import { Router } from "express";
import { UsuarioController } from "./usuario.controller";
import { verificarToken } from "./auth.middleware";
import { verificarRol } from "./rol.middleware";

const router = Router();
const usuarioController = new UsuarioController();

// Todas las rutas requieren autenticación
router.use(verificarToken);

// Solo los administradores pueden gestionar usuarios y prestadores
router.use(verificarRol("ADMINISTRADOR"));

// Registrar prestador turístico
router.post("/prestadores", (req, res) =>
  usuarioController.crearPrestador(req, res)
);

// Listar usuarios
router.get("/", (req, res) =>
  usuarioController.listarTodos(req, res)
);

// Buscar usuario por ID
router.get("/:id", (req, res) =>
  usuarioController.buscarPorId(req, res)
);

// Actualizar usuario
router.put("/:id", (req, res) =>
  usuarioController.actualizar(req, res)
);

// Desactivar usuario
router.patch("/:id/desactivar", (req, res) =>
  usuarioController.desactivar(req, res)
);

export default router;
