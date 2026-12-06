import {
  CategoriaServicioRepository
} from "../infraestructura/categoria-servicio.repository";

const categoriaRepository = new CategoriaServicioRepository();

export class CategoriaServicioService {

  // Listar todas las categorías
  async listarTodas() {
    return await categoriaRepository.listarTodas();
  }

  // Buscar categoría por ID
  async buscarPorId(id: number) {
    const categoria = await categoriaRepository.buscarPorId(id);

    if (!categoria) {
      throw new Error("Categoría de servicio no encontrada");
    }

    return categoria;
  }
}