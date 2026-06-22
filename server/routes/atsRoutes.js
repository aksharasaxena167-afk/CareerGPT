import express from "express";
import { analyzeATS } from "../controllers/atsController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/analyze", protect, analyzeATS);

export default router;
