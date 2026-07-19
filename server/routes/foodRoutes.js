import express from "express";
import {
  getFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  getCategories,
} from "../controllers/foodController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/meta/categories", getCategories);
router.get("/", getFoods);
router.get("/:id", getFoodById);
router.post("/", protect, admin, createFood);
router.put("/:id", protect, admin, updateFood);
router.delete("/:id", protect, admin, deleteFood);

export default router;
