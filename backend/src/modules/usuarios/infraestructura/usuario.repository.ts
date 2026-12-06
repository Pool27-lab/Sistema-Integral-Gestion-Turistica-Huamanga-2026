
import pool from "../../../config/database";

import {
  Usuario,
  CrearUsuario,
  ActualizarUsuario,
  CrearPrestador
} from "../dominio/usuario.entity";

export class UsuarioRepository {

  // Buscar usuario por correo (inicio de sesión)
  async buscarPorCorreo(correo: string): Promise<Usuario | null> {
    const consulta = `
      SELECT
        u.id,
        u.nombres,
        u.apellidos,
        u.correo,
        u.password_hash,
        u.rol_id,
        r.nombre AS rol_nombre,
        u.estado,
        p.estado_aprobacion
      FROM usuarios u
      INNER JOIN roles r ON u.rol_id = r.id
      LEFT JOIN prestadores p ON p.usuario_id = u.id
      WHERE LOWER(u.correo) = LOWER($1)
      LIMIT 1
    `;

    const resultado = await pool.query<Usuario>(consulta, [correo]);

    return resultado.rows[0] ?? null;
  }

  // Consultar el estado actual de acceso de un usuario
  async buscarEstadoAccesoPorId(id: number) {
    const consulta = `
      SELECT
        u.id,
        u.estado,
        r.nombre AS rol_nombre,
        p.estado_aprobacion
      FROM usuarios u
      INNER JOIN roles r
        ON r.id = u.rol_id
      LEFT JOIN prestadores p
        ON p.usuario_id = u.id
      WHERE u.id = $1
      LIMIT 1
    `;

    const resultado = await pool.query(consulta, [id]);

    return resultado.rows[0] ?? null;
  }

  // Listar todos los usuarios
  async listarTodos() {
    const consulta = `
      SELECT
        u.id,
        u.nombres,
        u.apellidos,
        u.correo,
        u.rol_id,
        r.nombre AS rol_nombre,
        u.estado,
        u.fecha_creacion
      FROM usuarios u
      INNER JOIN roles r ON u.rol_id = r.id
      ORDER BY u.id ASC
    `;

    const resultado = await pool.query(consulta);

    return resultado.rows;
  }

  // Buscar usuario por ID
  async buscarPorId(id: number) {
    const consulta = `
      SELECT
        u.id,
        u.nombres,
        u.apellidos,
        u.correo,
        u.rol_id,
        r.nombre AS rol_nombre,
        u.estado,
        u.fecha_creacion
      FROM usuarios u
      INNER JOIN roles r ON u.rol_id = r.id
      WHERE u.id = $1
    `;

    const resultado = await pool.query(consulta, [id]);

    return resultado.rows[0] ?? null;
  }

  // Contar administradores activos
  async contarAdministradoresActivos(): Promise<number> {
    const consulta = `
      SELECT COUNT(*) AS total
      FROM usuarios u
      INNER JOIN roles r ON u.rol_id = r.id
      WHERE r.nombre = 'ADMINISTRADOR'
        AND u.estado = TRUE
    `;

    const resultado = await pool.query(consulta);

    return Number(resultado.rows[0].total);
  }

  // Registrar usuario
  async crear(datos: CrearUsuario) {
    const consulta = `
      INSERT INTO usuarios (
        nombres,
        apellidos,
        correo,
        password_hash,
        rol_id
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING
        id,
        nombres,
        apellidos,
        correo,
        rol_id,
        estado,
        fecha_creacion
    `;

    const valores = [
      datos.nombres,
      datos.apellidos,
      datos.correo,
      datos.password,
      datos.rol_id
    ];

    const resultado = await pool.query(consulta, valores);

    return resultado.rows[0];
  }

  // Registrar prestador y su cuenta de usuario
  async crearPrestador(datos: CrearPrestador) {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      // Buscar el rol PRESTADOR
      const rolResultado = await client.query(
        `SELECT id FROM roles WHERE nombre = 'PRESTADOR'`
      );

      if (rolResultado.rows.length === 0) {
        throw new Error("El rol PRESTADOR no está registrado");
      }

      const rolId = rolResultado.rows[0].id;

      // Crear cuenta de usuario
      const usuarioResultado = await client.query(
        `
          INSERT INTO usuarios (
            nombres,
            apellidos,
            correo,
            password_hash,
            rol_id
          )
          VALUES ($1, $2, $3, $4, $5)
          RETURNING
            id,
            nombres,
            apellidos,
            correo,
            rol_id,
            estado,
            fecha_creacion
        `,
        [
          datos.nombres,
          datos.apellidos,
          datos.correo,
          datos.password,
          rolId
        ]
      );

      const usuario = usuarioResultado.rows[0];

      // Crear perfil del prestador
      const prestadorResultado = await client.query(
        `
          INSERT INTO prestadores (
            usuario_id,
            razon_social,
            telefono,
            direccion
          )
          VALUES ($1, $2, $3, $4)
          RETURNING
            id,
            usuario_id,
            razon_social,
            telefono,
            direccion,
            fecha_registro
        `,
        [
          usuario.id,
          datos.razon_social,
          datos.telefono,
          datos.direccion
        ]
      );

      await client.query("COMMIT");

      return {
        ...usuario,
        prestador: prestadorResultado.rows[0]
      };

    } catch (error) {
      await client.query("ROLLBACK");
      throw error;

    } finally {
      client.release();
    }
  }

  // Actualizar usuario
  async actualizar(id: number, datos: ActualizarUsuario) {
    const consulta = `
      WITH usuario_actualizado AS (
        UPDATE usuarios
        SET
          nombres = COALESCE($2, nombres),
          apellidos = COALESCE($3, apellidos),
          correo = COALESCE($4, correo),
          password_hash = COALESCE($5, password_hash),
          estado = COALESCE($6, estado)
        WHERE id = $1
        RETURNING
          id,
          nombres,
          apellidos,
          correo,
          rol_id,
          estado,
          fecha_creacion
      )
      SELECT
        ua.id,
        ua.nombres,
        ua.apellidos,
        ua.correo,
        ua.rol_id,
        r.nombre AS rol_nombre,
        ua.estado,
        ua.fecha_creacion
      FROM usuario_actualizado ua
      INNER JOIN roles r ON ua.rol_id = r.id
    `;

    const valores = [
      id,
      datos.nombres ?? null,
      datos.apellidos ?? null,
      datos.correo ?? null,
      datos.password ?? null,
      datos.estado ?? null
    ];

    const resultado = await pool.query(consulta, valores);

    return resultado.rows[0] ?? null;
  }

  // Desactivar usuario
  async desactivar(id: number) {
    const consulta = `
      WITH usuario_desactivado AS (
        UPDATE usuarios
        SET estado = FALSE
        WHERE id = $1 AND estado = TRUE
        RETURNING
          id,
          nombres,
          apellidos,
          correo,
          rol_id,
          estado,
          fecha_creacion
      )
      SELECT
        ud.id,
        ud.nombres,
        ud.apellidos,
        ud.correo,
        ud.rol_id,
        r.nombre AS rol_nombre,
        ud.estado,
        ud.fecha_creacion
      FROM usuario_desactivado ud
      INNER JOIN roles r ON ud.rol_id = r.id
    `;

    const resultado = await pool.query(consulta, [id]);

    return resultado.rows[0] ?? null;
  }
}
