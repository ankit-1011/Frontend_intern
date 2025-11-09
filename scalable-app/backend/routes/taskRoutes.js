// taskRoutes.js
import express from "express";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/taskControllers.js";
import {  verifyToken } from "../middleware/authMiddlewares.js";

const router = express.Router();
router.post("/", verifyToken, createTask);
router.get("/", verifyToken, getTasks);
router.put("/:id", verifyToken, updateTask);
router.delete("/:id", verifyToken, deleteTask);
export default router;
