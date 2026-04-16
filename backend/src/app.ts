import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import { requireAuth, requireRole } from "./middleware/auth.middleware";
import prisma from "./config/db";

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

// Bus tracking API endpoints
app.get("/api/buses", async (req, res) => {
  try {
    const buses = await prisma.bus.findMany({
      orderBy: { updatedAt: 'desc' }
    });
    res.json(buses);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch buses" });
  }
});

app.get("/api/notifications", async (req, res) => {
  try {
    const notifications = await prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50 // Latest 50 notifications
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

export default app;