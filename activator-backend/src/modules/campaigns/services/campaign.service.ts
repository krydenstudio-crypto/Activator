import prisma from "../../../config/prisma";
import { CampaignType, CampaignStatus, TaskType } from "@prisma/client";

type CreateCampaignInput = {
  projectId: string;
  type: CampaignType;
  rewardPool: number;
  startDate: Date;
  endDate: Date;
  tasks: {
    type: TaskType;
    points: number;
  }[];
};

export const createCampaign = async ({
  projectId,
  type,
  rewardPool,
  startDate,
  endDate,
  tasks,
}: CreateCampaignInput) => {
  return prisma.campaign.create({
    data: {
      projectId,
      type,
      rewardPool,
      startDate,
      endDate,
      status: CampaignStatus.ACTIVE,
      tasks: {
        create: tasks,
      },
    },
    include: {
      tasks: true,
    },
  });
};

export const listActiveCampaigns = async () => {
  return prisma.campaign.findMany({
    where: {
      status: CampaignStatus.ACTIVE,
    },
    include: {
      tasks: true,
      project: true,
    },
  });
};

export const joinCampaign = async (campaignId: string, userId: string) => {
  const campaign = await prisma.campaign.findUnique({
    where: { id: campaignId },
    include: { tasks: true },
  });

  if (!campaign) {
    throw new Error("Campaign not found");
  }

  // Create task completion records as placeholders
  await prisma.taskCompletion.createMany({
    data: campaign.tasks.map((task) => ({
      userId,
      taskId: task.id,
      campaignId,
      verified: false,
    })),
    skipDuplicates: true,
  });

  return { joined: true };
};
