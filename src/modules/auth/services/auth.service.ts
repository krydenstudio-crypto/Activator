import prisma from "../../../config/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { awardPoints } from "../../points/services/points.service";
import { PointSource } from "../../points/types/points.types";

const JWT_SECRET = process.env.JWT_SECRET as string;

export const registerUser = async (
  email: string,
  password: string,
  referralCode?: string
) => {

  const existing = await prisma.user.findUnique({
    where: { email },
  });

  if (existing) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
  data: {
    email,
    passwordHash,
    referralCode: crypto.randomUUID(),
  },
});

if (referralCode) {
  const referrer = await prisma.user.findUnique({
    where: { referralCode },
  });

  if (referrer) {
    await prisma.referral.create({
      data: {
        referrerId: referrer.id,
        referredUserId: user.id,
        code: referralCode,
      },
    });

    await awardPoints({
      userId: referrer.id,
      points: 20,
      source: PointSource.REFERRAL,
      sourceId: user.id, // idempotent per referred user
    });
  }
}


  const token = jwt.sign(
    { userId: user.id },
    JWT_SECRET,
    { expiresIn: "24h" }
  );

  return {
    user: {
      id: user.id,
      email: user.email,
      points: user.points,
    },
    token,
  };
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const valid = await bcrypt.compare(password, user.passwordHash);

  if (!valid) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { userId: user.id },
    JWT_SECRET,
    { expiresIn: "24h" }
  );

  return {
    user: {
      id: user.id,
      email: user.email,
      points: user.points,
    },
    token,
  };
};
