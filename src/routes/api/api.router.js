import { Router } from "express";
import jugadorRouter from "./jugador.router.js";
import multaRouter from "./multa.router.js";
import tipoMultaRouter from "./tipoMulta.router.js";
import historialRouter from "./historial.router.js";
import dashboardRouter from "./dashboard.router.js";
import temporadaRouter from "./temporada.router.js";
import authRouter from "./auth.router.js";
import isAuthenticated from "../../middlewares/isAuthenticated.middleware.js";
import isJugador from "../../middlewares/isJugador.middleware.js";
import isAdmin from "../../middlewares/isAdmin.middleware.js";

const router = Router();

router.use("/jugadores", isAuthenticated, jugadorRouter); //historial crear jugador, cambiar estado
router.use("/multas", isAuthenticated, isJugador, multaRouter);//historial crear anular pagar  modificar
router.use("/tiposMultas", isAuthenticated, isJugador, isAdmin, tipoMultaRouter); //historial crear anular  modificar
router.use("/historial", isAuthenticated, isJugador, isAdmin, historialRouter);
router.use("/dashboard", isAuthenticated, isJugador, isAdmin, dashboardRouter);
router.use("/temporadas", isAuthenticated, isJugador, isAdmin, temporadaRouter); //historial login, crear
router.use("/auth", authRouter); //historial login, crear

export default router;