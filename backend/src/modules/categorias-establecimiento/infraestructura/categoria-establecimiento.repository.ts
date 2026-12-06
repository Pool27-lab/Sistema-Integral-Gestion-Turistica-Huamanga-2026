import pool from "../../../config/database";
import {
  CategoriaEstablecimiento
} from "../dominio/categoria-establecimiento.entity";

export class CategoriaEstablecimientoRepository {

  // Listar todas las categorías
  async listarTodas(): Promise<CategoriaEstablecimiento[]> {
    const consulta = `
      SELECT
        id,
        nombre,
        descripcion
      FROM categorias_establecimiento
      ORDER BY id ASC
    `;

    const resultado =
      await pool.query<CategoriaEstablecimiento>(consulta);

    return resultado.rows;
  }

  // Buscar categoría por ID
  async buscarPorId(
    id: number
  ): Promise<CategoriaEstablecimiento | null> {

    const consulta = `
      SELECT
        id,
        nombre,
        descripcion
      FROM categorias_establecimiento
      WHERE id = $1
      LIMIT 1
    `;

    const resultado =
      await pool.query<CategoriaEstablecimiento>(consulta, [id]);

    return resultado.rows[0] ?? null;
  }
}