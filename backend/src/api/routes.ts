
import { Router } from "express";

import authRoutes from "../modules/usuarios/presentacion/auth.routes";
import establecimientoRoutes from "../modules/establecimientos/presentacion/establecimiento.routes";
import categoriaEstablecimientoRoutes from "../modules/categorias-establecimiento/presentacion/categoria-establecimiento.routes";
import categoriaServicioRoutes from "../modules/categorias-servicio/presentacion/categoria-servicio.routes";
import servicioTuristicoRoutes from "../modules/servicios-turisticos/presentacion/servicio-turistico.routes";
import atractivoTuristicoRoutes from "../modules/atractivos-turisticos/presentacion/atractivo-turistico.routes";
import rutaTuristicaRoutes from "../modules/rutas-turisticas/presentacion/ruta-turistica.routes";
import ubicacionRutaRoutes from "../modules/rutas-turisticas/presentacion/ubicacion-ruta.routes";
import eventoTuristicoRoutes from "../modules/eventos-festividades/presentacion/evento-turistico.routes";
import consultaTuristicaRoutes from "../modules/consultas-turisticas/presentacion/consulta-turistica.routes";

import usuarioRoutes from "../modules/usuarios/presentacion/usuario.routes";

const router = Router();

// Verificar funcionamiento de la API
router.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    mensaje: "API del Sistema Integral de Gestion Turistica de Huamanga funcionando",
    status: "OK"
  });
});

// Autenticacion
router.use("/auth", authRoutes);

router.use("/usuarios", usuarioRoutes);

// Establecimientos
router.use("/establecimientos", establecimientoRoutes);

// Categorias
router.use("/categorias-establecimiento", categoriaEstablecimientoRoutes);
router.use("/categorias-servicio", categoriaServicioRoutes);

// Servicios turisticos
router.use("/servicios-turisticos", servicioTuristicoRoutes);

// Atractivos turisticos
router.use("/atractivos-turisticos", atractivoTuristicoRoutes);

// Rutas y ubicaciones
router.use("/rutas-turisticas", rutaTuristicaRoutes);
router.use("/ubicaciones-ruta", ubicacionRutaRoutes);

// Eventos y festividades
router.use("/eventos-turisticos", eventoTuristicoRoutes);

// Consultas publicas
router.use("/consultas-turisticas", consultaTuristicaRoutes);

export default router;
