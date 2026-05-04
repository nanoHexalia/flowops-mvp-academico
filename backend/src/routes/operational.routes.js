import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { createOperationalRecord } from "../controllers/operational.controller.js";

const router = Router();
router.post("/", authMiddleware, createOperationalRecord);

export default router;
