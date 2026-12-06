
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UsuarioRepository } from "../infraestructura/usuario.repository";

const usuarioRepository = new UsuarioRepository();

export class AuthService {
  async iniciarSesion(correo: string, password: string) {
    const usuario = await usuarioRepository.buscarPorCorreo(correo);

    if (!usuario) {
      throw new Error("Credenciales incorrectas");
    }

    // Verificar que la cuenta del usuario esté activa.
    if (!usuario.estado) {
      throw new Error("Credenciales incorrectas");
    }

    // Verificar aprobación de prestadores.
    if (usuario.rol_nombre === "PRESTADOR") {
      if (usuario.estado_aprobacion === "PENDIENTE") {
        throw new Error(
          "Tu solicitud está pendiente de aprobación"
        );
      }

      if (usuario.estado_aprobacion === "RECHAZADO") {
        throw new Error(
          "Tu solicitud de prestador ha sido rechazada"
        );
      }

      if (usuario.estado_aprobacion === "SUSPENDIDO") {
        throw new Error(
          "Tu cuenta de prestador está suspendida"
        );
      }

      if (usuario.estado_aprobacion !== "APROBADO") {
        throw new Error(
          "Tu cuenta de prestador no está habilitada"
        );
      }
    }

    // Verificar contraseña.
    const passwordValida = await bcrypt.compare(
      password,
      usuario.password_hash
    );

    if (!passwordValida) {
      throw new Error("Credenciales incorrectas");
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("No está configurada la clave JWT");
    }

    // Generar token de acceso.
    const token = jwt.sign(
      {
        id: usuario.id,
        correo: usuario.correo,
        rol: usuario.rol_nombre
      },
      jwtSecret,
      { expiresIn: "1d" }
    );

    return {
      mensaje: "Inicio de sesión exitoso",
      usuario: {
        id: usuario.id,
        nombres: usuario.nombres,
        apellidos: usuario.apellidos,
        correo: usuario.correo,
        rol: usuario.rol_nombre
      },
      token
    };
  }
}
