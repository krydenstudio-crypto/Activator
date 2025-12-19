import prisma from "../../../config/prisma";
import { PointSource } from "../types/points.types";

type AwardPointsInput = {
  userId: string;
  points: number;
  source: PointSource;
  sourceId?: string; // taskId, referralId, gameId, etc.
};

export const awardPoints = async ({
  userId,
  points,
  source,
  sourceId,
}: AwardPointsInput) => {
  if (points <= 0) {
    throw new Error("Points must be greater than zero");
  }

  // Prevent double-awarding (idempotency)
  if (sourceId) {
    const existing = await prisma.pointsLedger.findFirst({
      where: {
        userId,
        source,
        sourceId,
      },
    });

    if (existing) {
      return { awarded: false, reason: "Already awarded" };
    }
  }

  // Transaction: write ledger + update user total
  const result = await prisma.$transaction(async (tx) => {
    const ledger = await tx.pointsLedger.create({
  data: {
    userId,
    source,
    points,
    sourceId: sourceId ?? null,
  },
});


    const user = await tx.user.update({
      where: { id: userId },
      data: {
        points: {
          increment: points,
        },
      },
    });

    return { ledger, user };
  });

  return {
    awarded: true,
    totalPoints: result.user.points,
  };
};
