
import { Request, Response, NextFunction } from "express";

export const verificarRol = (...rolesPermitidos: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.usuario) {
      return res.status(401).json({
        success: false,
        mensaje: "Debe iniciar sesión para acceder"
      });
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        success: false,
        mensaje: "No tiene permisos para realizar esta acción"
      });
    }

    next();
  };
};
