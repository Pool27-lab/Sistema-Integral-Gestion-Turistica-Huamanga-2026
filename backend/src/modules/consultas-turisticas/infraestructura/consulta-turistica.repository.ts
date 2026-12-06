
import pool from "../../../config/database";

export class ConsultaTuristicaRepository {

  // Listar establecimientos aprobados y publicados.
  async listarEstablecimientos() {
    const consulta = `
      SELECT
        e.id,
        e.nombre,
        e.descripcion,
        e.direccion,
        e.telefono,
        e.correo,
        ce.nombre AS categoria
      FROM establecimientos e
      INNER JOIN categorias_establecimiento ce
        ON e.categoria_id = ce.id
      INNER JOIN prestadores p
        ON p.id = e.prestador_id
      INNER JOIN usuarios u
        ON u.id = p.usuario_id
      WHERE e.estado = TRUE
        AND e.estado_publicacion = 'PUBLICADO'
        AND p.estado_aprobacion = 'APROBADO'
        AND u.estado = TRUE
      ORDER BY e.nombre ASC
    `;

    const resultado = await pool.query(consulta);
    return resultado.rows;
  }

  // Listar servicios de establecimientos aprobados y publicados.
  async listarServicios() {
    const consulta = `
      SELECT
        s.id,
        s.nombre,
        s.descripcion,
        s.precio_referencial,
        s.establecimiento_id,
        e.nombre AS establecimiento,
        cs.nombre AS categoria
      FROM servicios_turisticos s
      INNER JOIN establecimientos e
        ON s.establecimiento_id = e.id
      INNER JOIN categorias_servicio cs
        ON s.categoria_id = cs.id
      INNER JOIN prestadores p
        ON p.id = e.prestador_id
      INNER JOIN usuarios u
        ON u.id = p.usuario_id
      WHERE s.estado = TRUE
        AND e.estado = TRUE
        AND e.estado_publicacion = 'PUBLICADO'
        AND p.estado_aprobacion = 'APROBADO'
        AND u.estado = TRUE
      ORDER BY s.nombre ASC
    `;

    const resultado = await pool.query(consulta);
    return resultado.rows;
  }

  // Listar atractivos turísticos.
  async listarAtractivos() {
    const consulta = `
      SELECT
        a.id,
        a.nombre,
        a.descripcion,
        a.direccion,
        a.latitud,
        a.longitud,
        a.horario_visita,
        a.costo_entrada,
        ca.nombre AS categoria
      FROM atractivos_turisticos a
      INNER JOIN categorias_atractivo ca
        ON a.categoria_id = ca.id
      WHERE a.estado = TRUE
      ORDER BY a.nombre ASC
    `;

    const resultado = await pool.query(consulta);
    return resultado.rows;
  }

  // Listar rutas turísticas.
  async listarRutas() {
    const consulta = `
      SELECT
        r.id,
        r.nombre,
        r.descripcion,
        r.duracion_estimada,
        r.distancia_km
      FROM rutas_turisticas r
      WHERE r.estado = TRUE
      ORDER BY r.nombre ASC
    `;

    const resultado = await pool.query(consulta);
    return resultado.rows;
  }

  // Listar ubicaciones de una ruta activa.
  async listarUbicacionesRuta(rutaId: number) {
    const consulta = `
      SELECT
        u.id,
        u.ruta_id,
        u.nombre,
        u.descripcion,
        u.direccion,
        u.latitud,
        u.longitud,
        u.orden_visita
      FROM ubicaciones_ruta u
      INNER JOIN rutas_turisticas r
        ON u.ruta_id = r.id
      WHERE u.ruta_id = $1
        AND r.estado = TRUE
      ORDER BY u.orden_visita ASC
    `;

    const resultado = await pool.query(consulta, [rutaId]);
    return resultado.rows;
  }

  // Listar eventos turísticos.
  async listarEventos() {
    const consulta = `
      SELECT
        id,
        nombre,
        descripcion,
        tipo,
        lugar,
        fecha_inicio,
        fecha_fin,
        horario
      FROM eventos_turisticos
      WHERE estado = TRUE
      ORDER BY fecha_inicio ASC
    `;

    const resultado = await pool.query(consulta);
    return resultado.rows;
  }
}
