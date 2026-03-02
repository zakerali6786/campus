import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import { requireAuth, requireRole } from "./middleware/auth.middleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log("REQ:", req.method, req.url);
  next();
});

app.use("/api/auth", authRoutes);

app.get("/api/test", requireAuth, (req, res) => {
  res.json({ message: "Protected route works", user: (req as any).user });
});

app.get("/api/admin", requireAuth, requireRole("admin"), (req, res) => {
  res.json({ message: "Admin access granted" });
});

export default app;