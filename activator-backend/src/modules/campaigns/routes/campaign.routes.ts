import { Router } from "express";
import { create, list, join } from "../controllers/campaign.controller";
import { authMiddleware } from "../../../middlewares/auth.middleware";

const router = Router();

router.post("/", create);               // project creates campaign
router.get("/", list);                  // list active campaigns
router.post("/:id/join", authMiddleware, join); // user joins campaign

export default router;
