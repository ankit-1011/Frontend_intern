// authRoutes.js
import express from "express";
import { register, login, profile } from "../controllers/authControllers.js";
import {  verifyToken } from "../middleware/authMiddlewares.js";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.get("/me",verifyToken, profile);
export default router;
