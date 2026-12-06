import pool from "../../../config/database";
import { CategoriaServicio } from "../dominio/categoria-servicio.entity";

export class CategoriaServicioRepository {

  // Listar todas las categorías
  async listarTodas(): Promise<CategoriaServicio[]> {
    const consulta = `
      SELECT
        id,
        nombre,
        descripcion
      FROM categorias_servicio
      ORDER BY id ASC
    `;

    const resultado = await pool.query<CategoriaServicio>(consulta);

    return resultado.rows;
  }

  // Buscar categoría por ID
  async buscarPorId(
    id: number
  ): Promise<CategoriaServicio | null> {
    const consulta = `
      SELECT
        id,
        nombre,
        descripcion
      FROM categorias_servicio
      WHERE id = $1
      LIMIT 1
    `;

    const resultado = await pool.query<CategoriaServicio>(
      consulta,
      [id]
    );

    return resultado.rows[0] ?? null;
  }
}