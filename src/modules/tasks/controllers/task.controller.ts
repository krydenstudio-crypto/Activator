import { Response } from "express";
import prisma from "../../../config/prisma";
import { AuthRequest } from "../../../middlewares/auth.middleware";
import { awardPoints } from "../../points/services/points.service";
import { PointSource } from "../../points/types/points.types";

export const completeTask = async (req: AuthRequest, res: Response) => {
  try {
    const taskId = req.params.id;
    const userId = req.userId;

    if (!taskId) {
      return res.status(400).json({ error: "Task ID is required" });
    }

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const completion = await prisma.taskCompletion.findFirst({
      where: {
        taskId,
        userId,
      },
      include: {
        task: true,
      },
    });

    if (!completion) {
      return res.status(404).json({ error: "Task not found for user" });
    }

    if (completion.verified) {
      return res.status(400).json({ error: "Task already completed" });
    }

    // Mark task as verified
    await prisma.taskCompletion.update({
      where: { id: completion.id },
      data: { verified: true },
    });

    // Award points
    const pointsResult = await awardPoints({
      userId,
      points: completion.task.points,
      source: PointSource.TASK_COMPLETION,
      sourceId: completion.taskId,
    });

    res.json({
      completed: true,
      pointsAwarded: pointsResult.awarded,
      totalPoints: pointsResult.totalPoints,
    });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
