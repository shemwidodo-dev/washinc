import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requiredRole } from "../middleware/requireRole.js";
import {
  createOrder,
  updateOrderStatus,
  getMyOrders,
  getStaffOrders,
} from "../controllers/order.controller.js";

const router = Router();

router.post("/", auth, requiredRole("customer"), createOrder);
router.get(
  "/",
  auth,
  requiredRole("admin", "boss", "superadmin"),
  getStaffOrders,
);
router.patch(
  "/:id/status",
  auth,
  requiredRole("admin", "boss", "superadmin"),
  updateOrderStatus,
);
router.get("/me", auth, requiredRole("customer"), getMyOrders);
export default router;
