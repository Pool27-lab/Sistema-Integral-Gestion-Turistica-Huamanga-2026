import { ConsultaTuristicaRepository } from "../infraestructura/consulta-turistica.repository";

export class ConsultaTuristicaService {
  private repository: ConsultaTuristicaRepository;

  constructor() {
    this.repository = new ConsultaTuristicaRepository();
  }

  async listarEstablecimientos() {
    return await this.repository.listarEstablecimientos();
  }

  async listarServicios() {
    return await this.repository.listarServicios();
  }

  async listarAtractivos() {
    return await this.repository.listarAtractivos();
  }

  async listarRutas() {
    return await this.repository.listarRutas();
  }

  async listarUbicacionesRuta(rutaId: number) {
    return await this.repository.listarUbicacionesRuta(rutaId);
  }

  async listarEventos() {
    return await this.repository.listarEventos();
  }
}