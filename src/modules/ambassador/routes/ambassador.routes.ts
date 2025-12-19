import { Router } from "express";
import prisma from "../../../config/prisma";
import { authMiddleware, AuthRequest } from "../../../middlewares/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, async (req: AuthRequest, res) => {
  const userId = req.userId!;

  // Get referrals
  const referrals = await prisma.referral.findMany({
    where: { referrerId: userId },
  });

  // Get referred users
  const referredUsers = await prisma.user.findMany({
    where: {
      id: {
        in: referrals.map(r => r.referredUserId),
      },
    },
    select: {
      id: true,
      email: true,
    },
  });

  // Get referral points
  const referralPoints = await prisma.pointsLedger.aggregate({
    where: {
      userId,
      source: "REFERRAL",
    },
    _sum: {
      points: true,
    },
  });

  res.json({
    totalReferrals: referrals.length,
    totalReferralPoints: referralPoints._sum.points || 0,
    referrals: referredUsers,
  });
});

export default router;
