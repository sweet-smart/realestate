import express from "express";
import {
  createProperty,
  getProperties,
} from "../controller/propertyController.js";
import { protect } from "../middleware/authMiddleware.js";
import { restrictTo } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, restrictTo("agent", "admin"), createProperty);
router.get("/", getProperties);

export default router;
