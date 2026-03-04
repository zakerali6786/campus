import { Request, Response } from "express";
import {
  loginUser,
  refreshAccessToken,
  logoutUser,
} from "./auth.service";

export const login = async (req: Request, res: Response) => {
  try {
    console.log("LOGIN HIT FROM:", req.headers["user-agent"]);
    console.log("REQUEST BODY:", req.body);

    const { admissionNumber, password } = req.body;

    const result = await loginUser(admissionNumber, password);

    res.json(result);

  } catch (error: any) {

    console.error("Login error:", error.message);

    res.status(401).json({
      message: error.message || "Invalid credentials",
    });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {

    const { refreshToken } = req.body;

    const result = await refreshAccessToken(refreshToken);

    res.json(result);

  } catch (error: any) {

    res.status(401).json({ message: error.message });

  }
};

export const logout = async (req: Request, res: Response) => {
  try {

    const { refreshToken } = req.body;

    await logoutUser(refreshToken);

    res.json({ message: "Logged out successfully" });

  } catch (error: any) {

    res.status(400).json({ message: error.message });

  }
};