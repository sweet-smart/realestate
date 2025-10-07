// routes/userRoutes.js
import express from "express";
import {
  getUserProfile,
  updateUserProfile,
} from "../controller/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ GET user profile (protected)
router.get("/profile", protect, getUserProfile);

// ✅ PUT (update) user profile (protected)
router.put("/profile", protect, updateUserProfile);

export default router;
