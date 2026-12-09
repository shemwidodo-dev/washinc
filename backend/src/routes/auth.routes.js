import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { loginLimiter, registerLimiter } from "../middleware/rateLimiter.js";
import {
  login,
  getUserLogin,
  register,
} from "../controllers/auth.controller.js";
const router = Router();

router.post("/login", loginLimiter, login);
router.get("/me", auth, getUserLogin);
router.post("/register", registerLimiter, register);

export default router;
