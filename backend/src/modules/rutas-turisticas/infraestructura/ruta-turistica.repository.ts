
import pool from "../../../config/database";
import {
  RutaTuristica,
  CrearRutaTuristica,
  ActualizarRutaTuristica
} from "../dominio/ruta-turistica.entity";

export class RutaTuristicaRepository {
  async listarTodas(): Promise<RutaTuristica[]> {
    const consulta = `
      SELECT *
      FROM rutas_turisticas
      WHERE estado = TRUE
      ORDER BY id ASC
    `;

    const resultado = await pool.query<RutaTuristica>(consulta);
    return resultado.rows;
  }

  async buscarPorId(id: number): Promise<RutaTuristica | null> {
    const consulta = `
      SELECT *
      FROM rutas_turisticas
      WHERE id = $1 AND estado = TRUE
    `;

    const resultado = await pool.query<RutaTuristica>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }

  async crear(datos: CrearRutaTuristica): Promise<RutaTuristica> {
    const consulta = `
      INSERT INTO rutas_turisticas (
        nombre,
        descripcion,
        duracion_estimada,
        distancia_km
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

    const valores = [
      datos.nombre,
      datos.descripcion ?? null,
      datos.duracion_estimada ?? null,
      datos.distancia_km ?? null
    ];

    const resultado = await pool.query<RutaTuristica>(
      consulta,
      valores
    );

    return resultado.rows[0]!;
  }

  async actualizar(
    id: number,
    datos: ActualizarRutaTuristica
  ): Promise<RutaTuristica | null> {
    const consulta = `
      UPDATE rutas_turisticas
      SET
        nombre = COALESCE($2, nombre),
        descripcion = COALESCE($3, descripcion),
        duracion_estimada = COALESCE($4, duracion_estimada),
        distancia_km = COALESCE($5, distancia_km)
      WHERE id = $1 AND estado = TRUE
      RETURNING *
    `;

    const valores = [
      id,
      datos.nombre ?? null,
      datos.descripcion ?? null,
      datos.duracion_estimada ?? null,
      datos.distancia_km ?? null
    ];

    const resultado = await pool.query<RutaTuristica>(
      consulta,
      valores
    );

    return resultado.rows[0] ?? null;
  }

  async desactivar(id: number): Promise<RutaTuristica | null> {
    const consulta = `
      UPDATE rutas_turisticas
      SET estado = FALSE
      WHERE id = $1 AND estado = TRUE
      RETURNING *
    `;

    const resultado = await pool.query<RutaTuristica>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }
}
