import express from "express";
import { generateColdEmail } from "../controllers/ai.controller.js";

const router = express.Router();

router.route("/generate-cold-email").post(generateColdEmail);

export default router;
