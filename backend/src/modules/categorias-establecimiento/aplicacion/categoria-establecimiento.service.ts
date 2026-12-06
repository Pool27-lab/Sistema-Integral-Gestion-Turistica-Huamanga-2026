import {
  CategoriaEstablecimientoRepository
} from "../infraestructura/categoria-establecimiento.repository";

const categoriaRepository = new CategoriaEstablecimientoRepository();

export class CategoriaEstablecimientoService {

  // Listar todas las categorías
  async listarTodas() {
    return await categoriaRepository.listarTodas();
  }

  // Buscar categoría por ID
  async buscarPorId(id: number) {
    const categoria = await categoriaRepository.buscarPorId(id);

    if (!categoria) {
      throw new Error("Categoría de establecimiento no encontrada");
    }

    return categoria;
  }
}