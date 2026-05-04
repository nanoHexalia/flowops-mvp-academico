import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { getSummary, getAlerts } from "../controllers/dashboard.controller.js";

const router = Router();
router.get("/summary", authMiddleware, getSummary);
router.get("/alerts", authMiddleware, getAlerts);

export default router;
