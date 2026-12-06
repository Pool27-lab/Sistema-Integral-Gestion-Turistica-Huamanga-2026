
import { Request, Response } from "express";
import { AuthService } from "../aplicacion/auth.service";

const authService = new AuthService();

export class AuthController {
  async iniciarSesion(req: Request, res: Response) {
    try {
      const { correo, password } = req.body ?? {};

      if (
        typeof correo !== "string" ||
        typeof password !== "string" ||
        !correo.trim() ||
        !password
      ) {
        return res.status(400).json({
          success: false,
          mensaje: "El correo y la contraseña son obligatorios"
        });
      }

      const resultado = await authService.iniciarSesion(
        correo.trim(),
        password
      );

      return res.status(200).json({
        success: true,
        ...resultado
      });

    } catch (error) {
      if (error instanceof Error) {
        // Credenciales incorrectas.
        if (error.message === "Credenciales incorrectas") {
          return res.status(401).json({
            success: false,
            mensaje: "Correo o contraseña incorrectos"
          });
        }

        // Cuenta pendiente, rechazada o suspendida.
        if (
          error.message.includes("pendiente") ||
          error.message.includes("rechazada") ||
          error.message.includes("suspendida") ||
          error.message.includes("no está habilitada")
        ) {
          return res.status(403).json({
            success: false,
            mensaje: error.message
          });
        }
      }

      console.error("Error en el inicio de sesión:", error);

      return res.status(500).json({
        success: false,
        mensaje: "Error interno del servidor"
      });
    }
  }
}
