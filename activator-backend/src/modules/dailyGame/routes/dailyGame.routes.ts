import { Router } from "express";
import { playDailyGame } from "../controllers/dailyGame.controller";
import { authMiddleware } from "../../../middlewares/auth.middleware";

const router = Router();

router.post("/play", authMiddleware, playDailyGame);

export default router;
