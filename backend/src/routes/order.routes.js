import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { requiredRole } from "../middleware/requireRole.js";
import {
  createOrder,
  updateOrderStatus,
  getMyOrders,
  getStaffOrders,
  getOrderDetail,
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
router.get("/:id", auth, getOrderDetail);
export default router;
