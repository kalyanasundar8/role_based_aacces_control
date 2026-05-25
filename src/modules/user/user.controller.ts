import type { Request, Response, NextFunction } from "express";
import { loginUser, registerUser } from "./user.service.js";

export const registerUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userData = req.body;
    const user = await registerUser(userData);
    if (user) {
      res.status(201).json({ message: "Account created", data: user });
    } else {
      res.status(400).json({ message: "Unable to create account" });
    }
  } catch (error) {
    console.log(error);
    next();
  }
};

export const loginUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    const user = await loginUser(email, password);
    if (user) {
      res.status(201).json({ message: "User logged in", data: user });
    } else {
      res.status(400).json({ message: "Unable to login" });
    }
  } catch (error) {
    console.log(error);
    next();
  }
};
