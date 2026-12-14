import { Router } from "express";
import temporadaController from "../../controllers/temporada/temporada.controller.js";

const router = Router();

// GET: OBTENER DATOS DEL TEMPORADAS
router.get("/", temporadaController.listarTemporadas);

export default router;