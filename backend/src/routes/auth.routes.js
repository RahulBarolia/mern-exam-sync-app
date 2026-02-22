import express from "express";
import {
  register,
  login,
  forgotPassword,
  confirmResetPassword,
  checkAuth,
  logout,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", confirmResetPassword);
router.get("/check-auth", authMiddleware, checkAuth);
router.delete("/logout", authMiddleware, logout);
export default router;
