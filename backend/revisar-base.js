require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === "true"
    ? { rejectUnauthorized: false }
    : undefined,
});

async function revisar() {
  try {
    const resultado = await pool.query(`
      SELECT
        u.id AS usuario_id,
        u.nombres,
        u.apellidos,
        r.nombre AS rol,
        u.estado AS usuario_activo,
        p.id AS prestador_id,
        p.razon_social,
        e.id AS establecimiento_id,
        e.nombre AS establecimiento,
        e.estado AS establecimiento_activo
      FROM usuarios u
      INNER JOIN roles r ON r.id = u.rol_id
      LEFT JOIN prestadores p ON p.usuario_id = u.id
      LEFT JOIN establecimientos e ON e.prestador_id = p.id
      ORDER BY u.id, e.id
    `);

    console.table(resultado.rows);
  } catch (error) {
    console.error("ERROR:", error.message);
  } finally {
    await pool.end();
  }
}

revisar();
