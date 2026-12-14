import { Router } from "express";
import dashboardApiController from "../../controllers/dashboard/dashboard.api.controller.js";

const router = Router();

// GET: OBTENER DATOS DEL DASHBOARD
router.get("/", dashboardApiController.obtenerDashboard);

export default router;