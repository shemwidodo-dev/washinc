import { Router } from "express";
import { getTracking } from "../controllers/order.controller.js";
import { trackingLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.get("/:trackingCode", trackingLimiter, getTracking);

export default router;
