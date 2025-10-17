import { merchantSignup } from "../utils/api/index.js";
import type { Request, Response } from "express";

export const signupController = async (req: Request, res: Response) => {
  const parsedInputs = merchantSignup.safeParse(req.body);
  if (!parsedInputs.success) {
    return res.status(400).json({
      message: "Incorrect input format",
    });
  }
};
