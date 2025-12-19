import { Request, Response } from "express";
import {
  createCampaign,
  listActiveCampaigns,
  joinCampaign,
} from "../services/campaign.service";
import { AuthRequest } from "../../../middlewares/auth.middleware";

export const create = async (req: Request, res: Response) => {
  try {
    const campaign = await createCampaign(req.body);
    res.status(201).json(campaign);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const list = async (_req: Request, res: Response) => {
  const campaigns = await listActiveCampaigns();
  res.json(campaigns);
};

export const join = async (req: AuthRequest, res: Response) => {
  try {
    const campaignId = req.params.id;
    const userId = req.userId;

    if (!campaignId) {
      return res.status(400).json({ error: "Campaign ID is required" });
    }

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const result = await joinCampaign(campaignId, userId);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
