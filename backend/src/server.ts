import "dotenv/config";
import app from "./api/app";
import pool from "./config/database";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, async () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);

  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Conexión a PostgreSQL exitosa");
    console.log("Fecha del servidor:", result.rows[0].now);
  } catch (error) {
    console.error("Error al conectar con PostgreSQL:", error);
  }
});