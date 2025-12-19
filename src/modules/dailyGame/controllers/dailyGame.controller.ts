import { Response } from "express";
import prisma from "../../../config/prisma";
import { AuthRequest } from "../../../middlewares/auth.middleware";
import { awardPoints } from "../../points/services/points.service";
import { PointSource } from "../../points/types/points.types";

const COOLDOWN_HOURS = 24;

export const playDailyGame = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const now = new Date();

    const log = await prisma.dailyGameLog.findUnique({
      where: { userId },
    });

    if (log) {
      const diff =
        (now.getTime() - log.lastPlayedAt.getTime()) / (1000 * 60 * 60);

      if (diff < COOLDOWN_HOURS) {
        return res.status(400).json({
          error: "Daily game already played",
          nextAvailableInHours: Math.ceil(COOLDOWN_HOURS - diff),
        });
      }
    }

    // Random points (10–20)
const points = Math.floor(Math.random() * 11) + 10;

// Update or create log
await prisma.dailyGameLog.upsert({
  where: { userId },
  update: {
    lastPlayedAt: now,
    pointsEarned: points,
  },
  create: {
    userId,
    lastPlayedAt: now,
    pointsEarned: points,
  },
});

// One reward per day key
const dailyKey = now.toISOString().split("T")[0]!;

// Award points
const result = await awardPoints({
  userId,
  points,
  source: PointSource.DAILY_GAME,
  sourceId: dailyKey,
});

    res.json({
      played: true,
      pointsAwarded: result.awarded,
      totalPoints: result.totalPoints,
    });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
