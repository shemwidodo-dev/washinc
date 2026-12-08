import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requiredRole } from "../middleware/requireRole.js";
import { getSalesReport } from "../controllers/order.controller.js";

const router = Router();

router.get("/sales", auth, requiredRole("boss", "superadmin"), getSalesReport);

export default router;
