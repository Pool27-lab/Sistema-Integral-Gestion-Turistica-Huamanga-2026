
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { UsuarioRepository } from "../infraestructura/usuario.repository";

const usuarioRepository = new UsuarioRepository();

export interface UsuarioAutenticado {
  id: number;
  correo: string;
  rol: string;
}

declare global {
  namespace Express {
    interface Request {
      usuario?: UsuarioAutenticado;
    }
  }
}

export const verificarToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const encabezado = req.headers.authorization;

  if (!encabezado || !encabezado.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      mensaje: "Token de acceso no proporcionado"
    });
  }

  const token = encabezado.split(" ")[1];
  const jwtSecret = process.env.JWT_SECRET;

  if (!token || !jwtSecret) {
    return res.status(401).json({
      success: false,
      mensaje: "Token inválido o configuración incorrecta"
    });
  }

  let contenido: jwt.JwtPayload;

  try {
    const verificado = jwt.verify(token, jwtSecret);

    if (
      typeof verificado === "string" ||
      typeof verificado.id !== "number" ||
      typeof verificado.correo !== "string" ||
      typeof verificado.rol !== "string"
    ) {
      return res.status(401).json({
        success: false,
        mensaje: "Contenido del token inválido"
      });
    }

    contenido = verificado;
  } catch {
    return res.status(401).json({
      success: false,
      mensaje: "Token inválido o expirado"
    });
  }

  try {
    // Consultar el estado actual directamente en PostgreSQL.
    const usuario = await usuarioRepository.buscarEstadoAccesoPorId(
      contenido.id
    );

    if (!usuario || !usuario.estado) {
      return res.status(403).json({
        success: false,
        mensaje: "Tu cuenta está deshabilitada"
      });
    }

    // Comprobar que el rol del token siga siendo el mismo.
    if (usuario.rol_nombre !== contenido.rol) {
      return res.status(403).json({
        success: false,
        mensaje: "Tu sesión ya no tiene permisos válidos"
      });
    }

    // Verificar aprobación actual de los prestadores.
    if (
      usuario.rol_nombre === "PRESTADOR" &&
      usuario.estado_aprobacion !== "APROBADO"
    ) {
      return res.status(403).json({
        success: false,
        mensaje: "Tu cuenta de prestador no está habilitada"
      });
    }

    // Solo se permiten los roles definidos para el sistema.
    if (
      usuario.rol_nombre !== "ADMINISTRADOR" &&
      usuario.rol_nombre !== "PRESTADOR"
    ) {
      return res.status(403).json({
        success: false,
        mensaje: "No tienes permisos para acceder al sistema"
      });
    }

    req.usuario = {
      id: contenido.id,
      correo: contenido.correo,
      rol: contenido.rol
    };

    return next();

  } catch (error) {
    return next(error);
  }
};
