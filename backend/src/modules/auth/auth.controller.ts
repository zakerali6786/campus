import { Request, Response } from "express";
import { loginUser } from "./auth.service";

export const login = async (req: Request, res: Response) => {
  try {
    const { admissionNumber, password } = req.body;

    const result = await loginUser(admissionNumber, password);

    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};