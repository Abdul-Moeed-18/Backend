import express from "express";
import { getUserProfile, getAllUsers } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/me", protect, getUserProfile);
router.get("/", protect, getAllUsers);

export default router;