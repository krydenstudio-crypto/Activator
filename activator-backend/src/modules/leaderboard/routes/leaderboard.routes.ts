import { Router } from "express";
import prisma from "../../../config/prisma";

const router = Router();

// GET /leaderboard
router.get("/", async (_req, res) => {
  const users = await prisma.user.findMany({
    orderBy: { points: "desc" },
    select: {
      id: true,
      email: true,
      points: true,
    },
  });

  res.json(users);
});

export default router;
