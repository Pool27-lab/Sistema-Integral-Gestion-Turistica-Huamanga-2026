
import pool from "../../../config/database";

import {
  AtractivoTuristico,
  CrearAtractivoTuristico,
  ActualizarAtractivoTuristico
} from "../dominio/atractivo-turistico.entity";

export class AtractivoTuristicoRepository {

  // Listar todos los atractivos activos
  async listarTodos(): Promise<AtractivoTuristico[]> {
    const consulta = `
      SELECT *
      FROM atractivos_turisticos
      WHERE estado = TRUE
      ORDER BY id ASC
    `;

    const resultado = await pool.query<AtractivoTuristico>(consulta);

    return resultado.rows;
  }

  // Buscar atractivo por ID
  async buscarPorId(id: number): Promise<AtractivoTuristico | null> {
    const consulta = `
      SELECT *
      FROM atractivos_turisticos
      WHERE id = $1
        AND estado = TRUE
      LIMIT 1
    `;

    const resultado = await pool.query<AtractivoTuristico>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }

  // Registrar atractivo
  async crear(
    datos: CrearAtractivoTuristico
  ): Promise<AtractivoTuristico> {
    const consulta = `
      INSERT INTO atractivos_turisticos (
        categoria_id,
        nombre,
        descripcion,
        direccion,
        latitud,
        longitud,
        horario_visita,
        costo_entrada
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;

    const valores = [
      datos.categoria_id,
      datos.nombre,
      datos.descripcion ?? null,
      datos.direccion,
      datos.latitud ?? null,
      datos.longitud ?? null,
      datos.horario_visita ?? null,
      datos.costo_entrada ?? null
    ];

    const resultado = await pool.query<AtractivoTuristico>(
      consulta,
      valores
    );

    return resultado.rows[0]!;
  }

  // Actualizar atractivo
  async actualizar(
    id: number,
    datos: ActualizarAtractivoTuristico
  ): Promise<AtractivoTuristico | null> {
    const consulta = `
      UPDATE atractivos_turisticos
      SET
        categoria_id = COALESCE($2, categoria_id),
        nombre = COALESCE($3, nombre),
        descripcion = COALESCE($4, descripcion),
        direccion = COALESCE($5, direccion),
        latitud = COALESCE($6, latitud),
        longitud = COALESCE($7, longitud),
        horario_visita = COALESCE($8, horario_visita),
        costo_entrada = COALESCE($9, costo_entrada)
      WHERE id = $1
        AND estado = TRUE
      RETURNING *
    `;

    const valores = [
      id,
      datos.categoria_id ?? null,
      datos.nombre ?? null,
      datos.descripcion ?? null,
      datos.direccion ?? null,
      datos.latitud ?? null,
      datos.longitud ?? null,
      datos.horario_visita ?? null,
      datos.costo_entrada ?? null
    ];

    const resultado = await pool.query<AtractivoTuristico>(
      consulta,
      valores
    );

    return resultado.rows[0] ?? null;
  }

  // Desactivar atractivo (eliminacion logica)
  async desactivar(id: number): Promise<AtractivoTuristico | null> {
    const consulta = `
      UPDATE atractivos_turisticos
      SET estado = FALSE
      WHERE id = $1
        AND estado = TRUE
      RETURNING *
    `;

    const resultado = await pool.query<AtractivoTuristico>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }
}
