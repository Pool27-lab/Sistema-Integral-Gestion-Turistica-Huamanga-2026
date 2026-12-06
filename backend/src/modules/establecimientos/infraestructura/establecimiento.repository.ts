
import pool from "../../../config/database";

import {
  Establecimiento,
  ActualizarEstablecimiento
} from "../dominio/establecimiento.entity";

export class EstablecimientoRepository {

  // Obtener todos los establecimientos para el administrador.
  async listarTodos(): Promise<Establecimiento[]> {
    const consulta = `
      SELECT *
      FROM establecimientos
      ORDER BY id DESC
    `;

    const resultado = await pool.query<Establecimiento>(consulta);

    return resultado.rows;
  }

  // Buscar cualquier establecimiento por ID (uso interno).
  async buscarPorId(id: number): Promise<Establecimiento | null> {
    const consulta = `
      SELECT *
      FROM establecimientos
      WHERE id = $1
      LIMIT 1
    `;

    const resultado = await pool.query<Establecimiento>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }

  // Buscar un establecimiento visible públicamente.
  // Debe estar activo, publicado y pertenecer a un prestador aprobado.
  async buscarPorIdPublicado(
    id: number
  ): Promise<Establecimiento | null> {
    const consulta = `
      SELECT e.*
      FROM establecimientos e
      INNER JOIN prestadores p
        ON p.id = e.prestador_id
      INNER JOIN usuarios u
        ON u.id = p.usuario_id
      WHERE e.id = $1
        AND e.estado = TRUE
        AND e.estado_publicacion = 'PUBLICADO'
        AND p.estado_aprobacion = 'APROBADO'
        AND u.estado = TRUE
      LIMIT 1
    `;

    const resultado = await pool.query<Establecimiento>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }

  // Listar establecimientos de un prestador.
  async listarPorPrestador(
    prestadorId: number
  ): Promise<Establecimiento[]> {
    const consulta = `
      SELECT *
      FROM establecimientos
      WHERE prestador_id = $1
      ORDER BY id DESC
    `;

    const resultado = await pool.query<Establecimiento>(
      consulta,
      [prestadorId]
    );

    return resultado.rows;
  }

  // Obtener el ID del prestador mediante el usuario.
  async buscarPrestadorIdPorUsuario(
    usuarioId: number
  ): Promise<number | null> {
    const consulta = `
      SELECT id
      FROM prestadores
      WHERE usuario_id = $1
      LIMIT 1
    `;

    const resultado = await pool.query<{ id: number }>(
      consulta,
      [usuarioId]
    );

    return resultado.rows[0]?.id ?? null;
  }

  // Registrar un establecimiento.
  // Se conserva para el futuro flujo administrativo.
  async crear(datos: {
    prestador_id: number;
    categoria_id: number;
    nombre: string;
    descripcion?: string;
    direccion: string;
    telefono?: string;
    correo?: string;
  }): Promise<Establecimiento> {
    const consulta = `
      INSERT INTO establecimientos (
        prestador_id,
        categoria_id,
        nombre,
        descripcion,
        direccion,
        telefono,
        correo
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const valores = [
      datos.prestador_id,
      datos.categoria_id,
      datos.nombre,
      datos.descripcion ?? null,
      datos.direccion,
      datos.telefono ?? null,
      datos.correo ?? null
    ];

    const resultado = await pool.query<Establecimiento>(
      consulta,
      valores
    );

    return resultado.rows[0]!;
  }

  // El prestador solamente puede actualizar sus datos comerciales.
  // No puede modificar categoría, estado ni publicación.
  async actualizarPorPrestador(
    id: number,
    prestadorId: number,
    datos: ActualizarEstablecimiento
  ): Promise<Establecimiento | null> {

    const consulta = `
      UPDATE establecimientos
      SET
        nombre = COALESCE($1, nombre),
        descripcion = COALESCE($2, descripcion),
        direccion = COALESCE($3, direccion),
        telefono = COALESCE($4, telefono),
        correo = COALESCE($5, correo)
      WHERE id = $6
        AND prestador_id = $7
      RETURNING *
    `;

    const valores = [
      datos.nombre ?? null,
      datos.descripcion ?? null,
      datos.direccion ?? null,
      datos.telefono ?? null,
      datos.correo ?? null,
      id,
      prestadorId
    ];

    const resultado = await pool.query<Establecimiento>(
      consulta,
      valores
    );

    return resultado.rows[0] ?? null;
  }

  // Desactivar establecimiento.
  // Se conserva para el futuro flujo administrativo.
  async desactivarPorPrestador(
    id: number,
    prestadorId: number
  ): Promise<Establecimiento | null> {

    const consulta = `
      UPDATE establecimientos
      SET estado = FALSE
      WHERE id = $1
        AND prestador_id = $2
        AND estado = TRUE
      RETURNING *
    `;

    const resultado = await pool.query<Establecimiento>(
      consulta,
      [id, prestadorId]
    );

    return resultado.rows[0] ?? null;
  }
}
