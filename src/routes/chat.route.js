import sendMessage from "../controllers/chat.controller.js";
import { Router } from "express";
import rateLimiter from "../middleware/chat.middleware.js";

const router = Router();

router.route("/chat").post(rateLimiter, sendMessage);

export default router;
