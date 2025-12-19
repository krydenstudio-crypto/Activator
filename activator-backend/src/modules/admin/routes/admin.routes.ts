import { Router } from "express";
import prisma from "../../../config/prisma";
import { authMiddleware } from "../../../middlewares/auth.middleware";
import { adminMiddleware } from "../../../middlewares/admin.middleware";
import { awardPoints } from "../../points/services/points.service";
import { PointSource } from "../../points/types/points.types";

const router = Router();

// List users
router.get("/users", authMiddleware, adminMiddleware, async (_req, res) => {
  const users = await prisma.user.findMany({
    select: { id: true, email: true, points: true },
  });
  res.json(users);
});

// Adjust points
router.post("/adjust-points", authMiddleware, adminMiddleware, async (req, res) => {
  const { userId, points } = req.body;

  const result = await awardPoints({
    userId,
    points,
    source: PointSource.ADMIN,
    sourceId: `admin-${Date.now()}`,
  });

  res.json(result);
});

export default router;
