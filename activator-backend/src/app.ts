import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/routes/auth.routes";
import protectedRoutes from "./routes/protected.route";
import campaignRoutes from "./modules/campaigns/routes/campaign.routes";
import taskRoutes from "./modules/tasks/routes/task.routes";
import dailyGameRoutes from "./modules/dailyGame/routes/dailyGame.routes";
import leaderboardRoutes from "./modules/leaderboard/routes/leaderboard.routes";
import ambassadorRoutes from "./modules/ambassador/routes/ambassador.routes";
import adminRoutes from "./modules/admin/routes/admin.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/protected", protectedRoutes);
app.use("/campaigns", campaignRoutes);
app.use("/tasks", taskRoutes);
app.use("/daily-game", dailyGameRoutes);
app.use("/leaderboard", leaderboardRoutes);
app.use("/ambassador", ambassadorRoutes);
app.use("/admin", adminRoutes);

export default app;
