import { Router } from "express";
import { authMiddleware, AuthRequest } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, (req: AuthRequest, res) => {
  res.json({
    message: "Authenticated",
    userId: req.userId,
  });
});

export default router;
