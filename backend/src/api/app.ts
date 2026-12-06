
import express from "express";
import cors from "cors";
import routes from "./routes";

const app = express();

// Orígenes permitidos para acceder al backend
const origenesPermitidos = (
  process.env.FRONTEND_URL || "http://localhost:5173"
)
  .split(",")
  .map((origen) => origen.trim())
  .filter(Boolean);

// Configuración de CORS
app.use(
  cors({
    origin: (origin, callback) => {
      // Permite solicitudes sin origen, como herramientas de prueba
      if (!origin || origenesPermitidos.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origen no permitido por CORS"));
      }
    },
  })
);

// Interpretar solicitudes JSON
app.use(express.json());

// Interpretar formularios
app.use(express.urlencoded({ extended: true }));

// Rutas principales
app.use("/api", routes);

export default app;
