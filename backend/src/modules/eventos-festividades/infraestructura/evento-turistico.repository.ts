import pool from "../../../config/database";

import {
  EventoTuristico,
  CrearEventoTuristico,
  ActualizarEventoTuristico
} from "../dominio/evento-turistico.entity";

export class EventoTuristicoRepository {

  async listarTodos(): Promise<EventoTuristico[]> {
    const consulta = `
      SELECT *
      FROM eventos_turisticos
      WHERE estado = TRUE
      ORDER BY fecha_inicio ASC
    `;

    const resultado = await pool.query<EventoTuristico>(consulta);
    return resultado.rows;
  }

  async buscarPorId(id: number): Promise<EventoTuristico | null> {
    const consulta = `
      SELECT *
      FROM eventos_turisticos
      WHERE id = $1 AND estado = TRUE
    `;

    const resultado = await pool.query<EventoTuristico>(consulta, [id]);
    return resultado.rows[0] ?? null;
  }

  async crear(datos: CrearEventoTuristico): Promise<EventoTuristico> {
    const consulta = `
      INSERT INTO eventos_turisticos (
        nombre,
        descripcion,
        tipo,
        lugar,
        fecha_inicio,
        fecha_fin,
        horario
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const valores = [
      datos.nombre,
      datos.descripcion ?? null,
      datos.tipo,
      datos.lugar,
      datos.fecha_inicio,
      datos.fecha_fin,
      datos.horario ?? null
    ];

    const resultado = await pool.query<EventoTuristico>(consulta, valores);
    return resultado.rows[0]!;
  }

  async actualizar(
    id: number,
    datos: ActualizarEventoTuristico
  ): Promise<EventoTuristico | null> {
    const consulta = `
      UPDATE eventos_turisticos
      SET
        nombre = COALESCE($2, nombre),
        descripcion = COALESCE($3, descripcion),
        tipo = COALESCE($4, tipo),
        lugar = COALESCE($5, lugar),
        fecha_inicio = COALESCE($6, fecha_inicio),
        fecha_fin = COALESCE($7, fecha_fin),
        horario = COALESCE($8, horario)
      WHERE id = $1 AND estado = TRUE
      RETURNING *
    `;

    const valores = [
      id,
      datos.nombre ?? null,
      datos.descripcion ?? null,
      datos.tipo ?? null,
      datos.lugar ?? null,
      datos.fecha_inicio ?? null,
      datos.fecha_fin ?? null,
      datos.horario ?? null
    ];

    const resultado = await pool.query<EventoTuristico>(consulta, valores);
    return resultado.rows[0] ?? null;
  }

  async desactivar(id: number): Promise<EventoTuristico | null> {
    const consulta = `
      UPDATE eventos_turisticos
      SET estado = FALSE
      WHERE id = $1 AND estado = TRUE
      RETURNING *
    `;

    const resultado = await pool.query<EventoTuristico>(consulta, [id]);
    return resultado.rows[0] ?? null;
  }
}