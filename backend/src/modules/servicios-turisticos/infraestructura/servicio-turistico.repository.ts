
import pool from "../../../config/database";

import {
  ServicioTuristico,
  CrearServicioTuristico,
  ActualizarServicioTuristico
} from "../dominio/servicio-turistico.entity";

export class ServicioTuristicoRepository {

  // Listar todos los servicios activos
  async listarTodos(): Promise<ServicioTuristico[]> {
    const consulta = `
      SELECT *
      FROM servicios_turisticos
      WHERE estado = TRUE
      ORDER BY id ASC
    `;

    const resultado = await pool.query<ServicioTuristico>(consulta);

    return resultado.rows;
  }

  // Buscar un servicio por su ID
  async buscarPorId(id: number): Promise<ServicioTuristico | null> {
    const consulta = `
      SELECT *
      FROM servicios_turisticos
      WHERE id = $1
      LIMIT 1
    `;

    const resultado = await pool.query<ServicioTuristico>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }

  // Listar servicios de un establecimiento
  async listarPorEstablecimiento(
    establecimientoId: number
  ): Promise<ServicioTuristico[]> {
    const consulta = `
      SELECT *
      FROM servicios_turisticos
      WHERE establecimiento_id = $1
        AND estado = TRUE
      ORDER BY id ASC
    `;

    const resultado = await pool.query<ServicioTuristico>(
      consulta,
      [establecimientoId]
    );

    return resultado.rows;
  }

  // Registrar un servicio turístico
  async crear(
    datos: CrearServicioTuristico
  ): Promise<ServicioTuristico> {
    const consulta = `
      INSERT INTO servicios_turisticos (
        establecimiento_id,
        categoria_id,
        nombre,
        descripcion,
        precio_referencial
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const valores = [
      datos.establecimiento_id,
      datos.categoria_id,
      datos.nombre,
      datos.descripcion ?? null,
      datos.precio_referencial ?? null
    ];

    const resultado = await pool.query<ServicioTuristico>(
      consulta,
      valores
    );

    return resultado.rows[0]!;
  }

  // Actualizar un servicio de un establecimiento
  async actualizarPorEstablecimiento(
    id: number,
    establecimientoId: number,
    datos: ActualizarServicioTuristico
  ): Promise<ServicioTuristico | null> {
    const consulta = `
      UPDATE servicios_turisticos
      SET
        categoria_id = COALESCE($3, categoria_id),
        nombre = COALESCE($4, nombre),
        descripcion = COALESCE($5, descripcion),
        precio_referencial = COALESCE($6, precio_referencial)
      WHERE id = $1
        AND establecimiento_id = $2
        AND estado = TRUE
      RETURNING *
    `;

    const valores = [
      id,
      establecimientoId,
      datos.categoria_id ?? null,
      datos.nombre ?? null,
      datos.descripcion ?? null,
      datos.precio_referencial ?? null
    ];

    const resultado = await pool.query<ServicioTuristico>(
      consulta,
      valores
    );

    return resultado.rows[0] ?? null;
  }

  // Desactivar un servicio turístico
  async desactivarPorEstablecimiento(
    id: number,
    establecimientoId: number
  ): Promise<ServicioTuristico | null> {
    const consulta = `
      UPDATE servicios_turisticos
      SET estado = FALSE
      WHERE id = $1
        AND establecimiento_id = $2
        AND estado = TRUE
      RETURNING *
    `;

    const resultado = await pool.query<ServicioTuristico>(
      consulta,
      [id, establecimientoId]
    );

    return resultado.rows[0] ?? null;
  }
}
