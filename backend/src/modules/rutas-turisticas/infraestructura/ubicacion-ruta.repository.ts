
import pool from "../../../config/database";
import {
  UbicacionRuta,
  CrearUbicacionRuta,
  ActualizarUbicacionRuta
} from "../dominio/ubicacion-ruta.entity";

export class UbicacionRutaRepository {
  async listarPorRuta(rutaId: number): Promise<UbicacionRuta[]> {
    const consulta = `
      SELECT *
      FROM ubicaciones_ruta
      WHERE ruta_id = $1
      ORDER BY orden_visita ASC
    `;

    const resultado = await pool.query<UbicacionRuta>(
      consulta,
      [rutaId]
    );

    return resultado.rows;
  }

  async buscarPorId(id: number): Promise<UbicacionRuta | null> {
    const consulta = `
      SELECT *
      FROM ubicaciones_ruta
      WHERE id = $1
    `;

    const resultado = await pool.query<UbicacionRuta>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }

  async crear(datos: CrearUbicacionRuta): Promise<UbicacionRuta> {
    const consulta = `
      INSERT INTO ubicaciones_ruta (
        ruta_id,
        nombre,
        descripcion,
        direccion,
        latitud,
        longitud,
        orden_visita
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const valores = [
      datos.ruta_id,
      datos.nombre,
      datos.descripcion ?? null,
      datos.direccion ?? null,
      datos.latitud ?? null,
      datos.longitud ?? null,
      datos.orden_visita
    ];

    const resultado = await pool.query<UbicacionRuta>(
      consulta,
      valores
    );

    return resultado.rows[0]!;
  }

  async actualizar(
    id: number,
    datos: ActualizarUbicacionRuta
  ): Promise<UbicacionRuta | null> {
    const consulta = `
      UPDATE ubicaciones_ruta
      SET
        nombre = COALESCE($2, nombre),
        descripcion = COALESCE($3, descripcion),
        direccion = COALESCE($4, direccion),
        latitud = COALESCE($5, latitud),
        longitud = COALESCE($6, longitud),
        orden_visita = COALESCE($7, orden_visita)
      WHERE id = $1
      RETURNING *
    `;

    const valores = [
      id,
      datos.nombre ?? null,
      datos.descripcion ?? null,
      datos.direccion ?? null,
      datos.latitud ?? null,
      datos.longitud ?? null,
      datos.orden_visita ?? null
    ];

    const resultado = await pool.query<UbicacionRuta>(
      consulta,
      valores
    );

    return resultado.rows[0] ?? null;
  }

  async eliminar(id: number): Promise<UbicacionRuta | null> {
    const consulta = `
      DELETE FROM ubicaciones_ruta
      WHERE id = $1
      RETURNING *
    `;

    const resultado = await pool.query<UbicacionRuta>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }
}
