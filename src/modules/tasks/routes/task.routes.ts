import { Router } from "express";
import { completeTask } from "../controllers/task.controller";
import { authMiddleware } from "../../../middlewares/auth.middleware";

const router = Router();

router.post("/:id/complete", authMiddleware, completeTask);

export default router;
